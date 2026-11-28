# braiz-site

Le site getbraiz.com : Astro, pages statiques, déployé par Vercel à chaque
push sur `main`.

```sh
npm run dev      # serveur de développement
npm run build    # site dans dist/
```

Les pages légales (`/confidentialite`, `/cgu`, `/mentions-legales`,
`/licences-tierces`) sont écrites en Markdown dans `src/content/legal/`.
Le gabarit `src/pages/[legal].astro` ne touche jamais à leur texte.

## Licences tierces

La page `/licences-tierces` liste les composants tiers que l'application
Braiz livre, avec leur version, leur licence, le titulaire des droits, et le
texte de chaque licence. Elle est **générée** : ne pas modifier
`src/content/legal/licences-tierces.md` à la main.

```sh
node scripts/licences-tierces.mjs <dossier de l'application>
```

Le dossier est la copie de l'application qui part chez les testeurs, celle
de la mise à jour publiée, avec ses `node_modules` installés. Le script :

- fait un export de production (iOS et Android) dans un dossier temporaire
  et lit les paquets présents dans ses source maps ;
- ajoute les modules natifs liés automatiquement (autolinking d'Expo) ;
- ajoute `scripts/licences-manuelles.json`, la liste tenue à la main de ce
  qu'aucun paquet ne déclare : ressources et code recopiés (icônes,
  drapeaux, police), code natif tiers (Hermes, Skia et ce qu'il embarque,
  bibliothèques Android) ;
- écrit la page, puis affiche le nombre de composants, la répartition par
  licence, et ce qui n'est ni MIT, ni BSD, ni Apache, ni ISC. Si rien
  d'autre que la date ne change, la page existante reste telle quelle : sa
  date est celle du dernier changement de contenu.

Il échoue sans rien écrire si une licence n'a pas de texte dans
`scripts/licences/`, si un paquet ne déclare pas de licence, si un fichier
livré hors des paquets porte une mention de licence absente de la liste
tenue à la main, ou si cette liste n'est pas vérifiée pour la version native
de l'application (`runtimeVersion` de son `app.json`). Le dossier temporaire
de l'export est effacé en fin de passage, même en cas d'échec.

### Quand la relancer

- **Avant chaque mise à jour publiée** : relancer le script sur la copie
  de l'application qui part en mise à jour. La page doit rester identique
  à celle en ligne : `git diff origin/main -- src/content/legal/licences-tierces.md`
  vide, et aucun commit en avance sur `origin/main`. Sinon : montrer le
  diff, mettre le site en ligne, et seulement ensuite publier la mise à
  jour. L'empreinte de
  `package-lock.json` affichée par la page (par groupes de 8 caractères)
  ne suffit pas : elle ne change ni quand une mise à jour importe pour la
  première fois un paquet déjà installé, ni quand elle recopie une
  ressource.
- **À chaque nouvelle version native** (changement de `runtimeVersion`) :
  revérifier d'abord la liste tenue à la main (pods iOS, dépendances Gradle
  de release et leurs licences, bibliothèques embarquées par Skia,
  ressources recopiées), passer son champ `versionNative` à la nouvelle
  version, puis relancer le script.

Les textes de `scripts/licences/` sont ceux de la liste SPDX
(`spdx/license-list-data`, version 3.27.0).
