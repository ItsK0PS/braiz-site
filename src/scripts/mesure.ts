// Refus de la mesure d'audience, gardé dans ce navigateur seulement.
// localStorage peut lever une erreur (stockage bloqué, navigation privée) :
// jamais laissée remonter, ce fichier est chargé par toutes les pages.
const CLE = "braiz-mesure";

export function mesureRefusee(): boolean {
  try {
    return localStorage.getItem(CLE) === "non";
  } catch {
    return false;
  }
}

/** Rend false si le navigateur n'a pas voulu garder le choix. */
export function choisirMesure(refus: boolean): boolean {
  try {
    if (refus) localStorage.setItem(CLE, "non");
    else localStorage.removeItem(CLE);
    return mesureRefusee() === refus;
  } catch {
    return false;
  }
}
