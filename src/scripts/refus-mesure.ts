// Bouton « Refuser la mesure d'audience » de la politique de confidentialité.
// Sans ce script, le bouton reste caché et la phrase du document dit vrai :
// sans JavaScript, la mesure n'est pas chargée non plus.
import { choisirMesure, mesureRefusee } from "./mesure.ts";

const bouton = document.querySelector<HTMLButtonElement>("[data-mesure-bouton]");
const etat = document.querySelector<HTMLElement>("[data-mesure-etat]");

function afficher() {
  const refus = mesureRefusee();
  if (bouton) bouton.textContent = refus ? "Accepter de nouveau la mesure" : "Refuser la mesure d'audience";
  if (etat) etat.textContent = refus ? "Refus enregistré : tes visites ne sont plus comptées." : "Tes visites sont comptées.";
}

if (bouton && etat) {
  bouton.hidden = false;
  afficher();
  bouton.addEventListener("click", () => {
    const garde = choisirMesure(!mesureRefusee());
    afficher();
    if (!garde) etat.textContent = "Ton navigateur n'a pas gardé ce choix. Écris à contact@getbraiz.com.";
  });
}
