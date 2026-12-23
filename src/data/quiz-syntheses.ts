import type { QuizSynthese } from '@/data/types';

/**
 * Tableaux de synthèse affichés en feedback du quiz sur les clusters
 * comparatifs (lot corrections-entrainements-2026-12-23, conversion n° 13
 * de l’audit du même jour). Chaque cellule est construite uniquement à
 * partir des règles déjà énoncées dans les explications des questions du
 * cluster : aucun contenu nouveau n’est ajouté.
 */

export const SYNTHESE_PERQUISITIONS: QuizSynthese = {
  titre: 'Synthèse — Perquisitions au domicile selon le cadre',
  colonnes: ['Cadre', 'Assentiment', 'Sans assentiment', 'Horaires / formes'],
  lignes: [
    [
      'Flagrance',
      'Non requis',
      'Perquisition possible sans assentiment',
      '6 h – 21 h (art. 59 C.P.P.) ; nuit seulement dans les cas de l’art. 59-1 (flagrance de crime contre les personnes, autorisation du JLD)',
    ],
    [
      'Enquête préliminaire',
      'Assentiment exprès de l’occupant, en principe',
      'Autorisation écrite et motivée du JLD (art. 76 al. 4 C.P.P.) : crime, délit puni d’au moins 3 ans d’emprisonnement ou recherche de biens confiscables',
      'L’autorisation du seul procureur ne suffit pas',
    ],
    [
      'Cabinet ou domicile d’avocat',
      '—',
      'Perquisition par un magistrat uniquement, en présence du bâtonnier ou de son délégué (art. 56-1 C.P.P.)',
      'Seuls les documents sans lien avec les droits de la défense peuvent être saisis',
    ],
  ],
};

export const SYNTHESE_PRESCRIPTIONS: QuizSynthese = {
  titre: 'Synthèse — Prescription de l’action publique',
  colonnes: ['Catégorie', 'Délai de droit commun', 'Texte', 'Exceptions signalées dans le quiz'],
  lignes: [
    ['Crime', '20 ans', 'Art. 7 C.P.P.', '30 ans pour certains crimes (dont trafic de stupéfiants en bande organisée) ; imprescriptibilité des crimes contre l’humanité'],
    ['Délit', '6 ans', 'Art. 8 C.P.P.', 'Délai courant du jour de l’infraction, sous réserve des actes interruptifs'],
    ['Contravention', '1 an', 'Art. 9 C.P.P.', '—'],
  ],
};

export const SYNTHESE_TENTATIVE: QuizSynthese = {
  titre: 'Synthèse — Tentative selon la catégorie (art. 121-5 C. pén.)',
  colonnes: ['Catégorie', 'Tentative punissable ?'],
  lignes: [
    ['Crime', 'Toujours'],
    ['Délit', 'Seulement si un texte spécial le prévoit'],
    ['Contravention', 'Jamais'],
  ],
};

export const SYNTHESE_APPEL_OPPOSITION: QuizSynthese = {
  titre: 'Synthèse — Appel, opposition, pourvoi',
  colonnes: ['Voie', 'Contre quelle décision', 'Délai de droit commun', 'Effet'],
  lignes: [
    ['Appel', 'Jugement contradictoire', '10 jours à compter du prononcé (art. 498 C.P.P.)', 'L’affaire est rejugée au fond par la cour d’appel'],
    ['Opposition', 'Jugement rendu par défaut (personne absente)', '10 jours à compter de la signification (art. 489 C.P.P.)', 'La même juridiction rejuge l’affaire contradictoirement'],
    ['Pourvoi en cassation', 'Décision en dernier ressort', '—', 'La Cour de cassation contrôle le droit, elle ne rejuge pas les faits'],
  ],
};

export const SYNTHESE_MANDATS: QuizSynthese = {
  titre: 'Synthèse — Les mandats (art. 122 et s. C.P.P.)',
  colonnes: ['Mandat', 'Qui le décerne', 'Effet'],
  lignes: [
    [
      'Recherche',
      'Juge d’instruction (information) ; procureur de la République en flagrance (art. 70) ou en préliminaire (art. 77-4), pour un crime ou un délit puni d’au moins 3 ans',
      'La personne trouvée est placée en garde à vue, le procureur avisé dès le début de la mesure',
    ],
    [
      'Amener',
      'Juge d’instruction (art. 122 al. 5)',
      'Conduire la personne devant le juge pour interrogatoire ; rétention maximale de 24 h si l’interrogatoire immédiat est impossible — ce n’est pas une détention provisoire',
    ],
    [
      'Arrêt',
      'Juge d’instruction (art. 122 al. 6)',
      'Personne en fuite ou résidant à l’étranger, fait puni d’un emprisonnement correctionnel ou d’une peine plus grave : conduite en maison d’arrêt',
    ],
    [
      'Dépôt',
      'Juge des libertés et de la détention (art. 122 al. 8)',
      'Ordre au chef d’établissement pénitentiaire, en exécution de l’ordonnance de placement en détention provisoire (art. 145) ; le juge d’instruction demande le placement, il ne décerne pas ce mandat',
    ],
  ],
};
