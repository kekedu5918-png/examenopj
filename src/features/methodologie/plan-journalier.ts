/**
 * Plan méthodologie personnalisé jour par jour, daté Europe/Paris.
 *
 * Extension du plan hebdomadaire existant (`plan-vacations.ts`) : au lieu
 * d'une semaine type non datée, on déroule une rotation de types de jours
 * sur des dates réelles. Règles héritées du plan hebdomadaire, appliquées
 * sans exception :
 * - jour de vacation : micro-exercice uniquement (10-15 min) ;
 * - premier repos : sujet partiel (45-60 min) + oral hebdomadaire ;
 * - grand repos : sujet entier si la phase le prévoit (proche/affûtage),
 *   sinon partiel long ;
 * - charge plafonnée par semaine calendaire (lundi-dimanche, Paris) :
 *   quand le plafond serait dépassé, on rétrograde partiel → micro puis
 *   sujet entier → partiel → micro ; jamais l'oral, jamais le repos ;
 * - repos protégé : en cycle de nuit, la 3e vacation consécutive devient
 *   un repos protégé (0 min), comme la semaine type de nuit existante.
 *
 * Fonction pure : l'appelant fournit le cycle, la phase et le plafond
 * hebdomadaire (ceux de `PLAFONDS` dans `plan-vacations.ts`).
 */

import { addDaysToDayId, diffDayIds, isValidDayId, type ParisDayId } from '@/lib/habit';

export type PlanCycle = 'jour-repos' | 'nuit' | 'administratif';
export type PlanPhase = 'lointaine' | 'intermediaire' | 'proche' | 'affutage';
export type PlanJourType = 'vacation' | 'repos-1' | 'grand-repos' | 'repos-protege';
export type PlanFormat = 'micro' | 'partiel' | 'sujet-entier' | 'oral' | 'revue' | 'repos';

export type PlanJour = {
  /** Date Europe/Paris (`YYYY-MM-DD`). */
  date: ParisDayId;
  /** Libellé français du jour (« lundi 21 décembre »), calculé en UTC calendaire. */
  label: string;
  type: PlanJourType;
  format: PlanFormat;
  dureeMinutes: number;
  activite: string;
  /** Vrai si la séance a été réduite pour respecter le plafond hebdomadaire. */
  plafonnee: boolean;
};

export type PlanSemaineResume = {
  /** Lundi de la semaine calendaire (Paris). */
  semaineDebut: ParisDayId;
  totalMinutes: number;
  plafondMinutes: number;
};

export type PlanJournalier = {
  cycle: PlanCycle;
  phase: PlanPhase;
  plafondMinutes: number;
  jours: PlanJour[];
  semaines: PlanSemaineResume[];
  totalMinutes: number;
};

const jourLabel = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  timeZone: 'UTC',
});

function labelFor(dayId: ParisDayId): string {
  const [y, m, d] = dayId.split('-').map(Number);
  return jourLabel.format(new Date(Date.UTC(y, m - 1, d)));
}

/** Jour de semaine calendaire (0 = lundi … 6 = dimanche) d'un jour Paris. */
function weekdayIndex(dayId: ParisDayId): number {
  const [y, m, d] = dayId.split('-').map(Number);
  return (new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7;
}

function mondayOf(dayId: ParisDayId): ParisDayId {
  return addDaysToDayId(dayId, -weekdayIndex(dayId));
}

/** Rotations par défaut, alignées sur les semaines types existantes. */
export const ROTATIONS: Record<Exclude<PlanCycle, 'administratif'>, readonly PlanJourType[]> = {
  'jour-repos': ['vacation', 'vacation', 'repos-1', 'grand-repos'],
  nuit: ['vacation', 'vacation', 'vacation', 'repos-1', 'grand-repos', 'grand-repos'],
};

function typePourJour(
  cycle: PlanCycle,
  rotation: readonly PlanJourType[],
  startDay: ParisDayId,
  day: ParisDayId,
): PlanJourType {
  if (cycle === 'administratif') {
    const wd = weekdayIndex(day);
    if (wd <= 4) return 'vacation';
    return wd === 5 ? 'repos-1' : 'grand-repos';
  }
  const offset = diffDayIds(startDay, day);
  return rotation[((offset % rotation.length) + rotation.length) % rotation.length];
}

function seancePour(
  type: PlanJourType,
  cycle: PlanCycle,
  phase: PlanPhase,
  oralDejaPlace: boolean,
): { format: PlanFormat; dureeMinutes: number; activite: string } {
  const sujetEntier = phase === 'proche' || phase === 'affutage';
  switch (type) {
    case 'repos-protege':
      return { format: 'repos', dureeMinutes: 0, activite: 'Repos protégé : aucune session. La récupération fait partie du plan.' };
    case 'vacation':
      return cycle === 'nuit'
        ? { format: 'micro', dureeMinutes: 10, activite: 'Micro-exercice avant la prise de service uniquement — rien après la nuit.' }
        : { format: 'micro', dureeMinutes: 12, activite: 'Micro-exercice (qualification, cartouche ou délai) avant la prise de service.' };
    case 'repos-1':
      return oralDejaPlace
        ? {
            format: 'partiel',
            dureeMinutes: cycle === 'nuit' ? 50 : 55,
            activite: 'Exercice partiel chronométré + correction avec la grille, à froid si possible.',
          }
        : {
            format: 'partiel',
            dureeMinutes: cycle === 'nuit' ? 50 : 55,
            activite: 'Exercice partiel chronométré + correction avec la grille, puis oral court enregistré (chapeau + 3 questions).',
          };
    case 'grand-repos':
      return sujetEntier
        ? {
            format: 'sujet-entier',
            dureeMinutes: 240,
            activite: 'Sujet entier chronométré en conditions réelles (papier, code vierge, téléphone éteint), correction à froid le lendemain.',
          }
        : {
            format: 'partiel',
            dureeMinutes: 60,
            activite: 'Partiel long ou articulation complète chronométrée ; pas encore de sujet entier à ce stade.',
          };
  }
}

/** Rétrogradation appliquée quand le plafond hebdomadaire serait dépassé. */
function retrograder(jour: PlanJour): PlanJour | null {
  if (jour.format === 'partiel') {
    return {
      ...jour,
      format: 'micro',
      dureeMinutes: 15,
      activite:
        jour.type === 'repos-1'
          ? 'Semaine plafonnée : le partiel est remplacé par un micro-exercice ciblé sur la famille d’erreurs dominante ; l’oral court hebdomadaire est conservé.'
          : 'Semaine plafonnée : le partiel est remplacé par un micro-exercice ciblé sur la famille d’erreurs dominante.',
      plafonnee: true,
    };
  }
  if (jour.format === 'sujet-entier') {
    return {
      ...jour,
      format: 'partiel',
      dureeMinutes: 60,
      activite: 'Semaine plafonnée : le sujet entier est remplacé par un partiel long chronométré ; le sujet entier passe à la semaine suivante.',
      plafonnee: true,
    };
  }
  return null;
}

export function genererPlanJournalier(input: {
  startDay: ParisDayId;
  nombreJours: number;
  cycle: PlanCycle;
  phase: PlanPhase;
  /** Plafond hebdomadaire en minutes (celui de la phase, voir `PLAFONDS`). */
  plafondMinutes: number;
  /** Rotation personnalisée (cycle jour/nuit) ; défaut : `ROTATIONS[cycle]`. */
  rotation?: readonly PlanJourType[];
}): PlanJournalier {
  const jours: PlanJour[] = [];
  const semaines = new Map<ParisDayId, PlanSemaineResume>();
  const rotation =
    input.cycle === 'administratif'
      ? ROTATIONS['jour-repos']
      : (input.rotation ?? ROTATIONS[input.cycle]);
  const count = Math.max(0, Math.min(62, Math.trunc(input.nombreJours)));
  let vacationsConsecutives = 0;
  let oralSemaine = '';

  for (let i = 0; i < count; i += 1) {
    const date = addDaysToDayId(input.startDay, i);
    if (!isValidDayId(date)) break;
    let type = typePourJour(input.cycle, rotation, input.startDay, date);
    // Repos protégé de nuit : jamais de session après 2 nuits d'affilée
    // sur la 3e vacation du cycle (miroir de la semaine type de nuit).
    if (type === 'vacation') {
      vacationsConsecutives += 1;
      if (input.cycle === 'nuit' && vacationsConsecutives >= 3) {
        type = 'repos-protege';
        vacationsConsecutives = 0;
      }
    } else {
      vacationsConsecutives = 0;
    }

    const lundi = mondayOf(date);
    if (!semaines.has(lundi)) {
      semaines.set(lundi, { semaineDebut: lundi, totalMinutes: 0, plafondMinutes: input.plafondMinutes });
    }
    const semaine = semaines.get(lundi)!;
    const seance = seancePour(type, input.cycle, input.phase, oralSemaine === lundi);
    if (type === 'repos-1' && oralSemaine !== lundi) oralSemaine = lundi;

    const jour: PlanJour = {
      date,
      label: labelFor(date),
      type,
      format: seance.format,
      dureeMinutes: seance.dureeMinutes,
      activite: seance.activite,
      plafonnee: false,
    };
    semaine.totalMinutes += jour.dureeMinutes;
    jours.push(jour);
  }

  // Plafond hebdomadaire, en seconde passe par semaine calendaire : on
  // rétrograde les plus grosses séances rétrogradables de la semaine
  // (partiels et sujets entiers) jusqu'à passer sous le plafond. Les
  // micros de vacation et les repos protégés ne sont jamais touchés :
  // un plafond inférieur à leur somme resterait dépassé et serait
  // visible dans le résumé plutôt que masqué.
  for (const semaine of semaines.values()) {
    while (semaine.totalMinutes > semaine.plafondMinutes) {
      const candidats = jours
        .filter((j) => mondayOf(j.date) === semaine.semaineDebut && retrograder(j) !== null)
        .sort((a, b) => b.dureeMinutes - a.dureeMinutes);
      const cible = candidats[0];
      if (!cible) break;
      const plusPetit = retrograder(cible)!;
      semaine.totalMinutes -= cible.dureeMinutes - plusPetit.dureeMinutes;
      Object.assign(cible, plusPetit);
    }
  }

  return {
    cycle: input.cycle,
    phase: input.phase,
    plafondMinutes: input.plafondMinutes,
    jours,
    semaines: [...semaines.values()],
    totalMinutes: jours.reduce((n, j) => n + j.dureeMinutes, 0),
  };
}
