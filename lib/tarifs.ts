// lib/tarifs.ts — Source unique des prix TTC (en vigueur au 1er janvier 2027)

export const TARIFS_DATE = "1er janvier 2027";

export const HEURE_SUPPLEMENTAIRE = 50;

// Tarifs unitaires — Théorie
export const UNITAIRES_THEORIE = [
  { prestation: "Inscription", duree: "—", prix: 60 },
  { prestation: "Livre de code", duree: "—", prix: 10 },
  { prestation: "Formation théorique (cours + tests en salle)", duree: "38 heures", prix: 195 },
  { prestation: "Prépacode (accès en ligne)", duree: "—", prix: 40 },
  { prestation: "Code mobile", duree: "—", prix: 10 },
  { prestation: "Tests de code en salle / en ligne", duree: "—", prix: 60 },
  { prestation: "Frais d'accompagnement examen du code", duree: "—", prix: null, label: "Offert" },
  { prestation: "Redevance État (examen du code)", duree: "—", prix: 30 },
] as const;

// Tarifs unitaires — Pratique
export const UNITAIRES_PRATIQUE = [
  { prestation: "Évaluation de départ", duree: "1 heure", prix: 45 },
  { prestation: "Livret et fiche de suivi", duree: "—", prix: 25 },
  { prestation: "Leçon de conduite (boîte manuelle)", duree: "1 heure", prix: 50 },
  { prestation: "Leçon de conduite (boîte automatique)", duree: "1 heure", prix: 50 },
  { prestation: "Vérifications int./ext. et 1ers secours", duree: "2 heures", prix: 50 },
  { prestation: "PrépaPermis", duree: "4 heures", prix: 90 },
  { prestation: "Rendez-vous préalable", duree: "2 heures", prix: 100 },
  { prestation: "1er rendez-vous pédagogique", duree: "3 heures", prix: 130 },
  { prestation: "2e rendez-vous pédagogique", duree: "3 heures", prix: 130 },
  { prestation: "Accompagnement pratique (manuelle / automatique)", duree: "—", prix: 50 },
] as const;

// Forfaits
export const FORFAIT_CODE = {
  nom: "Forfait Code",
  prix: 345,
  contenu: [
    "Inscription",
    "Livre de code",
    "Formation théorique (38h)",
    "Prépacode (accès en ligne)",
    "Tests de code",
    "Accompagnement examen du code offert",
    "Redevance État",
  ],
};

export const FORFAIT_MANUELLE_20H = {
  nom: "Forfait Pratique Manuelle (20h)",
  prix: 1_260,
  aPartirDe: true,
  contenu: [
    "Évaluation de départ",
    "Livret numérique",
    "20 leçons de conduite (1h)",
    "Vérifications et 1ers secours (2h)",
    "PrépaPermis (4h)",
    "Accompagnement pratique",
  ],
};

export const FORFAIT_AUTO_13H = {
  nom: "Forfait Pratique Automatique (13h)",
  prix: 910,
  aPartirDe: true,
  contenu: [
    "Évaluation de départ",
    "Livret numérique",
    "13 leçons de conduite (1h)",
    "Vérifications et 1ers secours (2h)",
    "PrépaPermis (4h)",
    "Accompagnement pratique",
  ],
};

export const OPTION_SUPERVISEE = {
  nom: "Conduite supervisée",
  prix: 100,
  description:
    "À ajouter à un forfait Pratique (manuelle ou automatique). Inclut le rendez-vous préalable de 2 heures et la plaque CA.",
};

export const OPTION_ACCOMPAGNEE = {
  nom: "Conduite accompagnée",
  prix: 360,
  description:
    "À ajouter à un forfait Pratique (manuelle ou automatique). Inclut le rendez-vous préalable, les 2 rendez-vous pédagogiques et la plaque CA.",
};

export const PASSERELLE = {
  nom: "Passerelle auto → manuelle",
  prix: 375,
  description:
    "Formation de 7 heures pour conduire aussi en boîte manuelle après avoir obtenu le permis sur boîte automatique.",
};

// Forfaits combinés
export const COMBINE_MANUELLE_20H = {
  nom: "Code + Conduite 20h (manuelle)",
  prix: FORFAIT_CODE.prix + FORFAIT_MANUELLE_20H.prix,
  description: "Forfait Théorie complet + Forfait Pratique Manuelle 20 heures.",
};

export const COMBINE_AUTO_13H = {
  nom: "Code + Conduite 13h (automatique)",
  prix: FORFAIT_CODE.prix + FORFAIT_AUTO_13H.prix,
  description: "Forfait Théorie complet + Forfait Pratique Automatique 13 heures.",
};

// Utilitaire d'affichage
export function formatPrix(prix: number): string {
  return prix.toLocaleString("fr-FR") + " €";
}
