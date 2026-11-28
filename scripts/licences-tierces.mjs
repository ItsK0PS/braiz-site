#!/usr/bin/env node
// Licences tierces de l'application Braiz : écrit
// src/content/legal/licences-tierces.md (page /licences-tierces).
//
//   node scripts/licences-tierces.mjs <dossier de l'application>
//
// Le dossier est la copie de l'application qui part chez les testeurs
// (celle de la mise à jour publiée), avec ses node_modules installés. Mode
// d'emploi et moments où relancer : README.md.
//
// Ce qui est listé, et d'où ça vient :
//   . les paquets réellement livrés : ceux du bundle JavaScript, lus dans
//     les source maps d'un export de production (iOS et Android), plus les
//     modules natifs liés automatiquement (autolinking d'Expo) ;
//   . ce qu'aucun paquet ne déclare (ressources et code recopiés, code natif
//     tiers) : scripts/licences-manuelles.json, liste tenue à la main et
//     vérifiée pour une version native donnée.
//
// Titulaire des droits d'un paquet, dans l'ordre : les mentions
// « Copyright » de ses fichiers LICENSE ou COPYING ; sinon la première
// mention de ses sources livrées ; sinon l'auteur de son package.json ;
// sinon « déclaré <licence> par le paquet ». Les mentions sont reproduites
// telles quelles. Un fichier NOTICE est reproduit en entier.
//
// Dans le dossier de l'application, le script n'écrit que le journal de
// l'export (.expo/, ignoré par git) : l'export et le cache du bundler vont
// dans un dossier temporaire neuf, et l'état git du dossier est comparé
// avant et après. Il échoue sans rien écrire si une
// licence n'a pas de texte connu, si un paquet ne déclare pas de licence, ou
// si un fichier livré hors des paquets porte une mention de licence absente
// de la liste tenue à la main.
//
// La page ne doit contenir ni chemin local, ni information du dépôt de
// l'application : seuls des noms de composants, des versions, des licences
// et des mentions de droits y entrent.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SITE = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SORTIE = join(SITE, "src", "content", "legal", "licences-tierces.md");
const TEXTES = join(SITE, "scripts", "licences");
const MANUELLES = join(SITE, "scripts", "licences-manuelles.json");

// Licences sans texte recopié ici : la page renvoie au texte officiel.
const LIENS = {
  "CC-BY-4.0": ["Creative Commons Attribution 4.0 International", "https://creativecommons.org/licenses/by/4.0/legalcode"],
  "SDK-Android": ["Android Software Development Kit License", "https://developer.android.com/studio/terms"],
};
// Les familles de licences demandées (MIT, BSD, Apache, ISC) : tout le reste
// est signalé dans le résumé de la console.
const FAMILLES = /^(MIT|BSD-[0-9]-Clause|0BSD|Apache-2\.0|ISC)$/;

// Le dossier temporaire de l'export (une centaine de Mo) est effacé à la
// sortie du script : à la fin normale, après echec(), et sur une exception.
// Ctrl-C : sans gestionnaire, Node s'arrêterait net, sans ménage (mesuré).
// Avec lui, un Ctrl-C pendant l'export arrête l'export (même groupe de
// processus), ce qui lève une exception, et la sortie efface le dossier
// (mesuré) ; de même pendant les autres commandes lancées (autolinking,
// git), sans que la page soit écrite (déduit). Pendant le calcul en
// JavaScript, le script étant synchrone, le Ctrl-C n'est traité qu'à la fin
// du passage : la page peut être écrite, puis le dossier effacé (déduit).
// Un kill (SIGTERM) ou un kill -9 laisse le dossier. Aucun autre dossier
// que celui de ce passage n'est effacé.
let tmp = null;
function menage() {
  if (!tmp) return;
  rmSync(tmp, { recursive: true, force: true });
  tmp = null;
}
process.on("exit", menage);
process.on("SIGINT", () => process.exit(130));

function echec(message) {
  console.error(`licences-tierces : ${message}\nPage non écrite.`);
  process.exit(1);
}

const APP = process.argv[2] ? resolve(process.argv[2]) : echec("donner le dossier de l'application");
if (!existsSync(join(APP, "package-lock.json")) || !existsSync(join(APP, "app.json"))) {
  echec("ce dossier n'est pas l'application (package-lock.json ou app.json absent)");
}

function lancer(commande, args, options = {}) {
  return execFileSync(commande, args, { cwd: APP, encoding: "utf8", maxBuffer: 1 << 28, ...options });
}
const etatGit = () => lancer("git", ["status", "--porcelain"]);

// --- 1. Ce qui est livré ------------------------------------------------

const etatAvant = etatGit();
tmp = mkdtempSync(join(tmpdir(), "licences-tierces-"));
const tmpBundler = join(tmp, "tmp");
mkdirSync(tmpBundler);
// TMPDIR neuf : le cache du bundler (os.tmpdir()/metro-cache) ne doit
// jamais être celui que partagent les mises à jour publiées.
const env = { ...process.env, TMPDIR: tmpBundler, CI: "1", EXPO_NO_TELEMETRY: "1" };
console.log("Export de production (iOS et Android), une à deux minutes…");
lancer("npx", ["--no-install", "expo", "export", "-p", "ios", "-p", "android", "--source-maps", "external",
  "--output-dir", join(tmp, "export")], { env, stdio: ["ignore", "ignore", "pipe"] });

const paquets = new Map(); // dossier du paquet -> { sources: [contenus] }
const horsPaquets = []; // [chemin, contenu] des fichiers livrés hors node_modules
const dossierJs = join(tmp, "export", "_expo", "static", "js");
for (const plateforme of readdirSync(dossierJs)) {
  for (const nom of readdirSync(join(dossierJs, plateforme)).filter((n) => n.endsWith(".map"))) {
    const carte = JSON.parse(readFileSync(join(dossierJs, plateforme, nom), "utf8"));
    carte.sources.forEach((source, i) => {
      const contenu = carte.sourcesContent?.[i] ?? "";
      const k = source.lastIndexOf("node_modules/");
      if (k < 0) {
        if (source.startsWith("/")) horsPaquets.push([source, contenu]);
        return;
      }
      const reste = source.slice(k + "node_modules/".length).split("/");
      const nomPaquet = reste[0].startsWith("@") ? `${reste[0]}/${reste[1]}` : reste[0];
      const dossier = join(APP, source.slice(0, k), "node_modules", nomPaquet);
      const e = paquets.get(dossier) ?? { sources: [] };
      e.sources.push(contenu);
      paquets.set(dossier, e);
    });
  }
}

for (const plateforme of ["ios", "android"]) {
  const expo = JSON.parse(lancer("npx", ["--no-install", "expo-modules-autolinking", "resolve", "-p", plateforme, "--json"], { env }));
  for (const module of expo.modules) {
    // debugOnly : lié aux seules versions de développement (iOS).
    if (module.debugOnly) continue;
    const dossier = join(APP, "node_modules", module.packageName);
    if (!paquets.has(dossier)) paquets.set(dossier, { sources: [] });
  }
  const rn = JSON.parse(lancer("npx", ["--no-install", "expo-modules-autolinking", "react-native-config", "-p", plateforme, "--json"], { env }));
  for (const nom of Object.keys(rn.dependencies)) {
    const dossier = join(APP, "node_modules", nom);
    if (!paquets.has(dossier)) paquets.set(dossier, { sources: [] });
  }
}

// --- 2. Licence et titulaire de chaque paquet --------------------------

const MENTION = /^(copyright\s*(\(c\)|©)|copyright\s+\d|\(c\)\s*\d|©\s*\d)/i;
const PAS_UNE_MENTION = /notice|holders|permission|\[yyyy\]|<year>/i;

// Lignes « Copyright » d'un texte, telles quelles ; une mention coupée en
// fin de ligne (« Copyright (C) 2008 ») reprend la ligne suivante.
function mentions(texte) {
  const lignes = texte.split(/\r?\n/).map((l) => l.trim().replace(/^(\/\/|\/?\*+|#)\s*/, "").trim());
  const out = [];
  lignes.forEach((ligne, i) => {
    if (!MENTION.test(ligne) || PAS_UNE_MENTION.test(ligne)) return;
    const nue = ligne.replace(/copyright|\(c\)|©|all rights reserved|[\d\s,.\-–]/gi, "");
    out.push(nue === "" && lignes[i + 1] ? `${ligne} ${lignes[i + 1]}` : ligne);
  });
  return [...new Set(out)];
}

// Le premier mot qui nomme le titulaire d'une mention (« deno » dans
// « Copyright 2018-2023 the Deno authors »), pour ne pas répéter un
// titulaire déjà cité sous une autre année ou une autre graphie.
const MOTS_VIDES = new Set(["the", "and", "inc", "its", "aka", "ltd", "llc", "all", "rights", "reserved", "present", "for", "portions", "license", "mit"]);
function titulaireCle(mention) {
  return mention
    .toLowerCase()
    .replace(/copyright|\(c\)|©/g, " ")
    .split(/[^a-z]+/)
    .find((mot) => mot.length > 2 && !MOTS_VIDES.has(mot));
}

function licenceDe(pj) {
  if (typeof pj.license === "string") return pj.license;
  if (pj.license?.type) return pj.license.type;
  if (Array.isArray(pj.licenses) && pj.licenses.length) return pj.licenses.map((l) => l.type ?? l).join(" OR ");
  return null;
}

function auteurDe(pj) {
  const a = pj.author;
  if (!a) return null;
  if (typeof a === "string") return a;
  return [a.name, a.email && `<${a.email}>`, a.url && `(${a.url})`].filter(Boolean).join(" ") || null;
}

const lignesPaquets = [];
const notices = [];
for (const [dossier, { sources }] of paquets) {
  const pj = JSON.parse(readFileSync(join(dossier, "package.json"), "utf8"));
  const licence = licenceDe(pj) ?? echec(`${pj.name}@${pj.version} ne déclare pas de licence`);
  const fichiers = readdirSync(dossier);
  let titulaire = fichiers
    .filter((f) => /^(licen[cs]e|copying)/i.test(f))
    .flatMap((f) => mentions(readFileSync(join(dossier, f), "utf8")));
  for (const f of fichiers.filter((f) => /^notice/i.test(f))) {
    notices.push({ nom: `${pj.name} ${pj.version}`, texte: readFileSync(join(dossier, f), "utf8") });
  }
  // Les sources livrées : du code repris d'autres auteurs y garde sa propre
  // mention (Deno dans @expo/metro-runtime, Closure Compiler dans
  // source-map…). Elle s'ajoute à celles du LICENSE si son titulaire n'y
  // figure pas encore.
  for (const m of sources.flatMap(mentions)) {
    const cle = titulaireCle(m);
    if (cle && !titulaire.some((t) => t.toLowerCase().includes(cle))) titulaire.push(m);
  }
  titulaire = [...new Set(titulaire)];
  if (!titulaire.length && auteurDe(pj)) titulaire = [auteurDe(pj)];
  if (!titulaire.length) titulaire = [`déclaré ${licence} par le paquet`];
  lignesPaquets.push({ composant: pj.name, version: pj.version, licence, titulaire: titulaire.join(" / ") });
}
const vus = new Set();
const listePaquets = lignesPaquets
  .filter((l) => !vus.has(`${l.composant}@${l.version}`) && vus.add(`${l.composant}@${l.version}`))
  .sort((a, b) => a.composant.localeCompare(b.composant) || a.version.localeCompare(b.version));

// --- 3. La liste tenue à la main ----------------------------------------

const appJson = JSON.parse(readFileSync(join(APP, "app.json"), "utf8")).expo;
const manuelles = JSON.parse(readFileSync(MANUELLES, "utf8"));
const runtime = String(typeof appJson.runtimeVersion === "string" ? appJson.runtimeVersion : appJson.runtimeVersion?.policy);
if (manuelles.versionNative !== runtime) {
  echec(`la liste tenue à la main est vérifiée pour la version native ${manuelles.versionNative}, ` +
    `l'application est en ${runtime} : la revérifier d'abord (README.md)`);
}

// Un fichier livré hors des paquets qui porte une mention de licence doit
// avoir son entrée (son « marqueur » se trouve dans le fichier).
const LICENCE_RECOPIEE = /\bcopyright\b\s*(\(c\)|©|\d)|permission is hereby granted|licensed under the/i;
const marqueurs = manuelles.composants.map((c) => c.marqueur).filter(Boolean);
for (const [chemin, contenu] of horsPaquets) {
  if (LICENCE_RECOPIEE.test(contenu) && !marqueurs.some((m) => contenu.includes(m))) {
    echec(`${chemin} porte une mention de licence sans entrée dans licences-manuelles.json`);
  }
}

// --- 4. Les textes de licence ------------------------------------------

const identifiants = (expression) =>
  expression.replace(/[()]/g, " ").split(/\s+/).filter((t) => t && !/^(AND|OR|WITH)$/.test(t));
const toutes = [...listePaquets, ...manuelles.composants];
const utilisees = [...new Set(toutes.flatMap((l) => identifiants(l.licence)))].sort();
for (const id of utilisees) {
  if (!LIENS[id] && !existsSync(join(TEXTES, `${id}.txt`))) {
    echec(`aucun texte connu pour la licence « ${id} » (scripts/licences/${id}.txt)`);
  }
}

// Les mentions « Copyright <année> <titulaire> » des modèles SPDX sont
// retirées (les titulaires sont dans les tableaux) ; pour Apache-2.0, le
// texte s'arrête aux conditions, avant l'annexe « How to apply ».
function texteLicence(id) {
  let t = readFileSync(join(TEXTES, `${id}.txt`), "utf8").replace(/\r/g, "");
  const fin = t.indexOf("END OF TERMS AND CONDITIONS");
  if (fin >= 0) t = t.slice(0, fin + "END OF TERMS AND CONDITIONS".length);
  return t
    .split("\n")
    .filter((l) => !/^\s*copyright\b/i.test(l.trim()))
    .join("\n");
}

// --- 5. La page ----------------------------------------------------------

const echapperCellule = (s) =>
  String(s)
    .replace(/\\/g, "\\\\")
    .replace(/[|*_`[\]]/g, (c) => `\\${c}`)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\s+/g, " ")
    .trim();

// Un texte de licence en paragraphes : l'indentation d'origine casserait
// le Markdown (blocs de code, listes).
function paragraphes(texte) {
  return texte
    .split(/\n\s*\n/)
    .map((p) => p.split("\n").map((l) => l.trim()).filter(Boolean).join(" "))
    .filter(Boolean)
    .map((p) =>
      p
        .replace(/\\/g, "\\\\")
        .replace(/[*_`[\]|#]/g, (c) => `\\${c}`)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/^(\d+)\./, "$1\\.")
        .replace(/^([-+])/, "\\$1")
    )
    .join("\n\n");
}

const tableau = (lignes) =>
  [
    "| Composant | Version | Licence | Titulaire des droits |",
    "| --- | --- | --- | --- |",
    ...lignes.map((l) => `| ${[l.composant, l.version, l.licence, l.titulaire].map(echapperCellule).join(" | ")} |`),
  ].join("\n");

const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const aujourdhui = new Date();
const date = `${aujourdhui.getDate()} ${MOIS[aujourdhui.getMonth()]} ${aujourdhui.getFullYear()}`;
const empreinte = createHash("sha256").update(readFileSync(join(APP, "package-lock.json"))).digest("hex");
const groupe = (filtre) => manuelles.composants.filter(filtre);
const recopies = groupe((c) => c.groupe === "recopie");
const natifs = groupe((c) => c.groupe !== "recopie");
const total = listePaquets.length + manuelles.composants.length;

const page = [
  "<!-- Fichier généré par scripts/licences-tierces.mjs : ne pas le modifier à la main (README.md). -->",
  "",
  "# Licences tierces",
  "",
  `**Dernière mise à jour : ${date}**`,
  "",
  `L'application Braiz (version ${appJson.version} et ses mises à jour) contient les composants tiers ci-dessous, ` +
    "utilisés sous leur licence d'origine. Pour chacun : sa version quand elle est connue, sa licence et le titulaire " +
    "des droits tel que le composant le déclare. Les textes des licences suivent les tableaux, en anglais, seule " +
    "version qui fait foi.",
  "",
  // Empreinte par groupes de 8 : d'un seul tenant, ses 64 caractères
  // débordent de l'écran d'un téléphone (mesuré sur iPhone SE).
  `${total} lignes en tout. Liste vérifiée pour la version native ${manuelles.versionNative} de l'application. ` +
    `Empreinte des dépendances (SHA-256 de package-lock.json, par groupes de 8 caractères) : ` +
    `${empreinte.match(/.{8}/g).join(" ")}.`,
  "",
  "## Paquets de l'application",
  "",
  tableau(listePaquets),
  "",
  "## Ressources et code repris",
  "",
  tableau(recopies),
  "",
  "## Composants natifs",
  "",
  "Composants compilés dans l'application sans paquet JavaScript. Pour Android, une ligne par famille de bibliothèques.",
  "",
  tableau(natifs),
  "",
  ...(notices.length
    ? ["## Notices", "", ...notices.flatMap((n) => [`### ${echapperCellule(n.nom)}`, "", paragraphes(n.texte), ""])]
    : []),
  "## Textes des licences",
  "",
  ...utilisees.flatMap((id) =>
    LIENS[id]
      ? [`### ${LIENS[id][0]}`, "", `Texte officiel : <${LIENS[id][1]}>`, ""]
      : [`### ${id}`, "", paragraphes(texteLicence(id)), ""]
  ),
].join("\n");

// --- 6. Contrôles, puis écriture ------------------------------------------

if (etatGit() !== etatAvant) echec("l'état git du dossier de l'application a changé pendant l'export");
if (/\/Users\/|\/home\/|\/private\/|\/var\/folders\/|[A-Z]:\\\\/.test(page)) echec("la page contient un chemin local");
if (page.includes("—")) echec("la page contient un tiret cadratin");
// Rien d'autre que la date n'a changé : la page existante reste telle
// quelle, date comprise. La règle « page identique avant chaque mise à
// jour publiée » (README.md) ne doit pas sauter sur le seul changement de
// jour.
const sansDate = (texte) => texte.replace(/\*\*Dernière mise à jour : [^*]*\*\*/, "");
const avant = existsSync(SORTIE) ? readFileSync(SORTIE, "utf8") : null;
const inchangee = avant !== null && sansDate(avant) === sansDate(page);
if (!inchangee) writeFileSync(SORTIE, page);

const parLicence = {};
for (const l of toutes) parLicence[l.licence] = (parLicence[l.licence] ?? 0) + 1;
const horsFamilles = toutes.filter((l) => !identifiants(l.licence).every((id) => FAMILLES.test(id)));
console.log(`${listePaquets.length} paquets livrés, ${manuelles.composants.length} lignes tenues à la main, ${total} en tout.`);
console.log("Par licence :", Object.entries(parLicence).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join(", "));
console.log(`Hors MIT, BSD, Apache, ISC (${horsFamilles.length}) :`);
for (const l of horsFamilles) console.log(`  ${l.composant} ${l.version} : ${l.licence}`);
console.log(`Notices reproduites : ${notices.length}. ${inchangee ? "Page inchangée" : "Page écrite"} : src/content/legal/licences-tierces.md`);
