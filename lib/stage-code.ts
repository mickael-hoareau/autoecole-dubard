// lib/stage-code.ts
//
// Données de la page remise aux élèves pendant le stage théorique (Code Challenge).
// C'est le seul fichier à modifier entre deux sessions : dates, liens, contenu des thèmes.

export type Journee = {
  id: string; // "J1"
  theme: string; // "Législation 1/2"
  resume: string;
  points: string[];
};

/* ─── La session en cours ─── */

export const SESSION = {
  /** Lundi de la première semaine, au format AAAA-MM-JJ. Tout le planning en découle. */
  debut: "2026-09-14",
  label: "Session du 14 au 25 septembre 2026",
  lieu: "Auto-école Dubard — 59 rue Saint-Louis, 97450 Saint-Louis",
  horaires: [
    { creneau: "9h00 – 12h00", contenu: "Cours en salle, explications et entraînements guidés" },
    { creneau: "13h00 – 15h00", contenu: "Séries de tests, corrections et examens blancs" },
  ],
  jourLibre:
    "Le jeudi, pas de cours : la salle reste ouverte pour t'entraîner librement, à ton rythme.",
  aApporter: [
    "Ton téléphone chargé (entraînements sur l'appli Kopilote)",
    "De quoi noter : un cahier et un stylo",
    "Ta pièce d'identité",
    "De l'eau et un en-cas pour la pause",
  ],
};

/* ─── Les liens partagés aux élèves ─── */

export const LIENS = {
  /** Lien d'invitation du groupe WhatsApp de la session (https://chat.whatsapp.com/...).
   *  À renouveler à chaque session : le lien précédent doit être révoqué dans WhatsApp
   *  (Infos du groupe › Inviter via un lien › Révoquer le lien).
   *  Laisser vide affiche « communiqué en salle » au lieu d'un bouton mort. */
  whatsapp: "https://chat.whatsapp.com/KF678JSgQNu64mYuqrQNxP?mode=gi_t",
  whatsappNom: "260914-Code Challenge",
  /** Optionnel : QR du groupe placé dans /public, ex. "/stage-code/qr-whatsapp.png".
   *  Utile quand la page est projetée en salle. */
  qrWhatsapp: "",
  kopiloteAndroid:
    "https://play.google.com/store/apps/details?id=com.ediser.kopilote",
  kopiloteIos: "https://apps.apple.com/fr/app/kopilote/id6470357929",
  telephone: "0262261157",
  telephoneAffiche: "0262 26 11 57",
  email: "saintlouis@ecdubard.com",
};

/* ─── Le programme des 8 journées ─── */

export const JOURNEES: Journee[] = [
  {
    id: "J1",
    theme: "Législation 1/2",
    resume:
      "Les règles qui organisent la circulation : signalisation, priorités, vitesses. La base sur laquelle tout le reste s'appuie.",
    points: [
      "Les familles de panneaux et les marquages au sol",
      "Les règles de priorité et l'ordre de passage aux intersections",
      "Les limitations de vitesse selon la route, la météo et ton statut de conducteur",
      "Les feux tricolores et les injonctions des forces de l'ordre",
    ],
  },
  {
    id: "J2",
    theme: "Législation 2/2",
    resume:
      "Circuler, s'arrêter, croiser, dépasser : ce que la loi autorise, ce qu'elle interdit, et ce que ça coûte.",
    points: [
      "Croisement, dépassement et changement de direction",
      "Arrêt et stationnement : gênant, très gênant, dangereux, abusif",
      "Les documents obligatoires du conducteur et du véhicule",
      "Permis à points, sanctions, alcool et stupéfiants au volant",
    ],
  },
  {
    id: "J3",
    theme: "La route",
    resume:
      "Lire la route : son tracé, son état, ses pièges — et adapter ta conduite avant d'y être obligé.",
    points: [
      "Les types de routes et leurs particularités : ville, route, voie rapide, montagne",
      "Adhérence, distance d'arrêt et distance de sécurité",
      "Conduire de nuit, sous la pluie, dans le brouillard ou le vent",
      "Tunnels, passages à niveau et zones de travaux",
    ],
  },
  {
    id: "J4",
    theme: "Usagers & Assistance",
    resume:
      "Partager la route avec les autres, et savoir exactement quoi faire quand ça tourne mal.",
    points: [
      "Piétons, cyclistes, deux-roues : leurs fragilités et tes obligations",
      "Poids lourds, bus, engins agricoles : angles morts et gabarit",
      "Protéger, alerter, secourir : la conduite à tenir en cas d'accident",
      "Le constat amiable, l'assurance et l'assistance",
    ],
  },
  {
    id: "J5",
    theme: "Le conducteur",
    resume:
      "Le facteur humain : ce qui te rend lucide au volant… et ce qui te rend dangereux sans que tu t'en rendes compte.",
    points: [
      "Fatigue, sommeil et temps de réaction",
      "Alcool, stupéfiants et médicaments : effets réels et seuils légaux",
      "Vue, audition et distractions : téléphone, GPS, passagers",
      "Stress, émotions et pression du groupe",
    ],
  },
  {
    id: "J6",
    theme: "Mécanique & équipements",
    resume:
      "Connaître ton véhicule pour l'utiliser en sécurité et repérer une anomalie avant qu'elle ne devienne une panne.",
    points: [
      "Les vérifications courantes : pneus, niveaux, éclairage, freins",
      "Les aides à la conduite (ABS, ESP, régulateur, limiteur) et leurs limites",
      "Les voyants du tableau de bord et la bonne réaction",
      "Entretien, contrôle technique et immobilisation au bord de la route",
    ],
  },
  {
    id: "J7",
    theme: "Environnement & Divers",
    resume:
      "Conduire en polluant moins et en dépensant moins, plus toutes les notions qui tombent régulièrement à l'examen.",
    points: [
      "Éco-conduite : anticipation, rapports engagés, consommation",
      "Motorisations, Crit'Air et zones à faibles émissions",
      "Covoiturage et mobilités alternatives",
      "Notions diverses : plaques, remorque, chargement, conduite à l'étranger",
    ],
  },
  {
    id: "J8",
    theme: "Précautions & Sécurité",
    resume:
      "Prendre et quitter son véhicule, protéger ses passagers et son chargement. Puis bilan général avant l'examen.",
    points: [
      "Prendre et quitter le véhicule en sécurité",
      "Ceinture, airbags, sièges enfants et transport de passagers",
      "Chargement, arrimage et tractage d'une remorque",
      "Bilan des 10 thèmes + examen blanc dans les conditions réelles",
    ],
  },
];

/* ─── Calcul du planning ─── */

/** Jours de cours : lundi, mardi, mercredi, vendredi (le jeudi est libre). */
const JOURS_DE_COURS = [1, 2, 3, 5];

/**
 * Renvoie les dates (AAAA-MM-JJ) des `nb` journées de cours à partir de `debut`.
 * On travaille en UTC pour que le résultat soit identique côté serveur et côté client.
 */
export function datesDesJournees(debut: string, nb: number): string[] {
  const dates: string[] = [];
  const curseur = new Date(`${debut}T12:00:00Z`);

  while (dates.length < nb) {
    if (JOURS_DE_COURS.includes(curseur.getUTCDay())) {
      dates.push(curseur.toISOString().slice(0, 10));
    }
    curseur.setUTCDate(curseur.getUTCDate() + 1);
  }

  return dates;
}

/** "2026-09-14" → "lundi 14 septembre" */
export function formaterDate(iso: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(`${iso}T12:00:00Z`));
}

/** Le planning complet : une journée = un thème + sa date réelle. */
const DATES = datesDesJournees(SESSION.debut, JOURNEES.length);

export const PLANNING = JOURNEES.map((journee, index) => ({
  ...journee,
  date: DATES[index],
}));
