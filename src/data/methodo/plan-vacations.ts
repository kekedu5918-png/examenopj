import { EXAM_PLAN_PLAFONDS, type ExamPlanPhase, planPhaseForSignedDays } from '@/lib/exam-session';

import 'server-only';

/**
 * Plan hebdomadaire adapté aux vacations — lot Méthodologie 5.
 *
 * Principe (conception §7) : le planning suit les vacations, pas
 * l'inverse. Jours de vacation = micro-exercice 10-15 min ; premier
 * repos = partiel 45-60 min ; grand repos = sujet entier en conditions
 * réelles ; oral hebdomadaire ; revue d'erreurs. Charge hebdomadaire
 * plafonnée et affichée. Échéances : 8 janvier 2027 (confirmée par
 * Kevin, voir `src/constants/site.ts`) et session de juin 2027 sans
 * jour communiqué — l'hypothèse de travail « début juin » est étiquetée
 * comme telle, jamais présentée comme un jour officiel.
 */

export type CycleVacations = 'jour-repos' | 'nuit' | 'administratif';

export const CYCLES: { id: CycleVacations; label: string; description: string }[] = [
  {
    id: 'jour-repos',
    label: 'Cycle jour / repos alternés',
    description: 'Vacations de jour (environ 12 h) alternant avec des jours de repos, type brigade de police secours.',
  },
  {
    id: 'nuit',
    label: 'Cycle de nuit',
    description: 'Vacations de nuit : aucun travail de rédaction après une nuit, micro-exercices avant la prise de service uniquement.',
  },
  {
    id: 'administratif',
    label: 'Semaine administrative',
    description: 'Horaires de bureau du lundi au vendredi : créneaux courts en semaine, bloc long le week-end.',
  },
];

/**
 * Intensité du plan hebdomadaire. Depuis le chantier « date et phase
 * unifiées » (2026-12-28), ce n'est plus un système de phase autonome :
 * c'est une intensité dérivée, par `exam-session.ts` (source unique),
 * du même écart signé que la phase canonique Consolider / Simulations.
 * L'intensité `affutage` — et sa règle « aucune notion nouvelle » — ne
 * s'applique QUE dans la fenêtre Simulations (J-7 → J-0), exactement
 * quand la mission cesse de servir des leçons nouvelles. Avant, un
 * candidat à J-11 lisait « affutage » ici et « Consolider » (avec
 * leçon nouvelle) dans sa mission, le même jour.
 */
export type PhaseEcheance = ExamPlanPhase;

export const PHASES: { id: PhaseEcheance; label: string; regle: string }[] = [
  { id: 'lointaine', label: 'Phase Consolider — plus de 4 mois avant l’échéance', regle: 'Formes par cœur et gestes un par un ; 1 partiel par semaine, aucun sujet entier.' },
  { id: 'intermediaire', label: 'Phase Consolider — 2 à 4 mois avant', regle: 'Partiels chronométrés ; 1 sujet entier toutes les 2 semaines ; oral toutes les 2 semaines.' },
  { id: 'proche', label: 'Phase Consolider — de 8 jours à 2 mois avant', regle: 'Notions nouvelles encore au programme ; 1 sujet entier par semaine en alternance épreuve 1 / épreuve 2 ; oral hebdomadaire ; grilles systématiques.' },
  { id: 'affutage', label: 'Phase Simulations — dernière semaine avant l’épreuve', regle: 'Affûtage : aucune notion nouvelle ; relecture des erreurs personnelles, formes par cœur, 1 sujet entier par semaine maximum, oral hebdomadaire, sommeil et logistique jour J.' },
];

/**
 * Périodisation : distance à l'échéance (en jours) → intensité du plan.
 * Délègue à la source unique (`exam-session.ts`) : mêmes seuils pour
 * toutes les surfaces du site.
 */
export function phasePourEcheance(joursRestants: number): PhaseEcheance {
  return planPhaseForSignedDays(joursRestants);
}

export type JourType = 'vacation' | 'repos-1' | 'grand-repos' | 'semaine';

export type SessionPlan = {
  jour: string;
  type: JourType;
  dureeMinutes: number;
  activite: string;
  format: 'micro' | 'partiel' | 'sujet-entier' | 'oral' | 'revue' | 'repos';
};

export type SemainePlan = {
  cycle: CycleVacations;
  phase: PhaseEcheance;
  sessions: SessionPlan[];
  /** Charge totale hebdomadaire, plafonnée — affichée au candidat. */
  chargeTotaleMinutes: number;
  plafondMinutes: number;
  regles: string[];
};

/** Plafonds de charge hebdomadaire affichés (minutes), par intensité — définis dans la source unique. */
export const PLAFONDS: Record<PhaseEcheance, number> = EXAM_PLAN_PLAFONDS;

const REGLES_COMMUNES = [
  'Jour de vacation : micro-exercice de 10 à 15 minutes maximum, jamais de rédaction longue.',
  'Chaque semaine : 1 oral (même court), 1 exercice de repérage dans le code vierge, 1 revue d’erreurs de 15 minutes.',
  'Sujet entier = conditions réelles : papier, code vierge, téléphone éteint, correction à froid le lendemain.',
  'Semaine de vacations lourde = semaine allégée : on supprime le partiel avant de toucher au sommeil.',
  'Le plan promet une régularité tenable, pas une note ni une réussite.',
];

function semaineJourRepos(phase: PhaseEcheance): SessionPlan[] {
  const sujetEntier = phase === 'proche' || phase === 'affutage';
  return [
    { jour: 'Vacation 1', type: 'vacation', dureeMinutes: 12, activite: 'Micro-exercice (qualification ou cartouche) avant la prise de service.', format: 'micro' },
    { jour: 'Vacation 2', type: 'vacation', dureeMinutes: 12, activite: 'Micro-exercice (délai ou droits) ou flashcards formes.', format: 'micro' },
    { jour: 'Premier repos', type: 'repos-1', dureeMinutes: 55, activite: 'Exercice partiel 45-60 min + correction avec la grille.', format: 'partiel' },
    { jour: 'Premier repos (soir)', type: 'repos-1', dureeMinutes: 20, activite: 'Oral court : un chapeau + 3 questions de la banque, enregistré.', format: 'oral' },
    {
      jour: 'Grand repos',
      type: 'grand-repos',
      dureeMinutes: sujetEntier ? 240 : 60,
      activite: sujetEntier
        ? 'Sujet entier chronométré en conditions réelles (alterner épreuve 1 et épreuve 2 d’une semaine sur l’autre).'
        : 'Partiel long ou articulation complète chronométrée ; pas encore de sujet entier à ce stade.',
      format: sujetEntier ? 'sujet-entier' : 'partiel',
    },
    { jour: 'Grand repos (lendemain)', type: 'grand-repos', dureeMinutes: 15, activite: 'Revue d’erreurs de la semaine : classer chaque faute par famille, choisir les 3 prochains micro-exercices.', format: 'revue' },
    { jour: 'Repérage code vierge', type: 'semaine', dureeMinutes: 10, activite: 'Un article à retrouver dans le code vierge en moins de 2 minutes, répété sur 3 articles.', format: 'micro' },
  ];
}

function semaineNuit(phase: PhaseEcheance): SessionPlan[] {
  const sujetEntier = phase === 'proche' || phase === 'affutage';
  return [
    { jour: 'Nuit 1', type: 'vacation', dureeMinutes: 10, activite: 'Micro-exercice avant la prise de service uniquement — rien après la nuit.', format: 'micro' },
    { jour: 'Nuit 2', type: 'vacation', dureeMinutes: 10, activite: 'Flashcards formes/qualifications avant la prise de service.', format: 'micro' },
    { jour: 'Nuit 3', type: 'vacation', dureeMinutes: 0, activite: 'Repos protégé : aucune session. La récupération fait partie du plan.', format: 'repos' },
    { jour: 'Premier repos (après-midi)', type: 'repos-1', dureeMinutes: 50, activite: 'Exercice partiel + correction avec la grille, jamais le matin du retour de nuit.', format: 'partiel' },
    { jour: 'Premier repos (après-midi)', type: 'repos-1', dureeMinutes: 20, activite: 'Oral court enregistré (chapeau + questions).', format: 'oral' },
    {
      jour: 'Grand repos',
      type: 'grand-repos',
      dureeMinutes: sujetEntier ? 240 : 60,
      activite: sujetEntier
        ? 'Sujet entier chronométré en conditions réelles, en journée, après une nuit de sommeil complète.'
        : 'Partiel long chronométré, en journée.',
      format: sujetEntier ? 'sujet-entier' : 'partiel',
    },
    { jour: 'Grand repos', type: 'grand-repos', dureeMinutes: 15, activite: 'Revue d’erreurs de la semaine (15 min).', format: 'revue' },
  ];
}

function semaineAdministratif(phase: PhaseEcheance): SessionPlan[] {
  const sujetEntier = phase === 'proche' || phase === 'affutage';
  return [
    { jour: 'Lundi', type: 'vacation', dureeMinutes: 12, activite: 'Micro-exercice (qualification).', format: 'micro' },
    { jour: 'Mardi', type: 'vacation', dureeMinutes: 12, activite: 'Micro-exercice (procédure) + repérage code vierge.', format: 'micro' },
    { jour: 'Mercredi', type: 'vacation', dureeMinutes: 15, activite: 'Oral court enregistré (chapeau + 3 questions).', format: 'oral' },
    { jour: 'Jeudi', type: 'vacation', dureeMinutes: 12, activite: 'Micro-exercice (délais ou forme).', format: 'micro' },
    { jour: 'Vendredi', type: 'vacation', dureeMinutes: 15, activite: 'Revue d’erreurs de la semaine.', format: 'revue' },
    { jour: 'Samedi', type: 'repos-1', dureeMinutes: 55, activite: 'Exercice partiel + correction avec la grille.', format: 'partiel' },
    {
      jour: 'Dimanche',
      type: 'grand-repos',
      dureeMinutes: sujetEntier ? 240 : 45,
      activite: sujetEntier
        ? 'Sujet entier chronométré en conditions réelles (alternance épreuve 1 / épreuve 2).'
        : 'Partiel ou repos complet : à ce stade, la régularité compte plus que le volume.',
      format: sujetEntier ? 'sujet-entier' : 'partiel',
    },
  ];
}

/**
 * Génère la semaine type pour un cycle et une phase. La charge totale
 * est plafonnée : si le brut dépasse le plafond de la phase, le partiel
 * du premier repos est réduit en micro-exercice (jamais le sommeil,
 * jamais l'oral hebdomadaire).
 */
export function genererSemaine(cycle: CycleVacations, phase: PhaseEcheance): SemainePlan {
  const brut =
    cycle === 'nuit' ? semaineNuit(phase) : cycle === 'administratif' ? semaineAdministratif(phase) : semaineJourRepos(phase);
  const plafond = PLAFONDS[phase];
  let sessions = brut;
  let total = brut.reduce((n, s) => n + s.dureeMinutes, 0);
  if (total > plafond) {
    sessions = brut.map((s) =>
      s.format === 'partiel' && s.dureeMinutes >= 50
        ? { ...s, dureeMinutes: 15, activite: 'Semaine plafonnée : le partiel est remplacé par un micro-exercice ciblé sur la famille d’erreurs dominante.', format: 'micro' as const }
        : s,
    );
    total = sessions.reduce((n, s) => n + s.dureeMinutes, 0);
  }
  return { cycle, phase, sessions, chargeTotaleMinutes: total, plafondMinutes: plafond, regles: REGLES_COMMUNES };
}

export const ECHEANCES_PLAN = [
  {
    id: 'janvier-2027',
    label: 'Session du 8 janvier 2027',
    detail: 'Date communiquée aux candidats de la session 2027 (source unique : constantes du site). Planifier à rebours depuis le 8 janvier, sous réserve de la convocation.',
  },
  {
    id: 'juin-2027',
    label: 'Session de juin 2027 — jour à confirmer',
    detail: 'Aucun jour n’est communiqué à ce stade : le plan travaille sur l’hypothèse « début juin », étiquetée comme hypothèse de travail, et se recale dès la convocation. Ne jamais afficher un jour inventé.',
  },
] as const;
