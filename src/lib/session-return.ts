import { addDaysToDayId, diffDayIds, parisDayId } from './habit';

/**
 * Boucle retour de fin de session (lot A) : ce qui vient d'être sécurisé,
 * ce qui revient demain, le point faible réel et la progression.
 *
 * Fonctions pures, données réelles uniquement :
 * - « demain » est calculé depuis les échéances SM-2 réelles du planning
 *   (jour Europe/Paris), jamais estimé depuis le seul ressenti de session ;
 * - un point faible n'est nommé que si la session contient assez de
 *   résultats sur le thème pour le dire sans deviner ;
 * - aucun chiffre n'est inventé : les états vides sont dits tels quels.
 * La progression compte (mission, indice, série) vient des moteurs
 * existants (`mission.ts`, `readiness.ts`, `habit.ts`) via
 * `getSessionReturnProgressAction`, pas d'ici.
 */

export type SessionReturnKind = 'quiz' | 'flashcards' | 'par-coeur' | 'examen-blanc';

export type SessionReturnLine = {
  /** Valeur courte et chiffrée quand elle existe (ex. « 7/10 »). */
  value: string;
  detail: string;
};

export type SessionReturnSummary = {
  kind: SessionReturnKind;
  /** Ce que la session vient de sécuriser (fait réel, pas une promesse). */
  secured: SessionReturnLine;
  /** Ce qui sera dû demain au plus tard, ou l'état vide honnête. */
  tomorrow: SessionReturnLine;
  /** Point faible de la session, ou `null` si les données ne permettent pas de trancher. */
  weakPoint: SessionReturnLine | null;
};

export type DueTomorrowCount = {
  /** Échéances dues demain au plus tard (retard inclus), jour Paris. */
  dueByTomorrow: number;
  /** Parmi elles, celles déjà en retard ou dues aujourd'hui. */
  overdueOrToday: number;
  /** Parmi elles, celles programmées exactement demain. */
  dueTomorrow: number;
};

/**
 * Compte les échéances SM-2 réelles dues demain au plus tard.
 * Une carte notée « je savais » pour la première fois revient aussi
 * demain (intervalle initial d'1 jour) : seul le planning fait foi.
 */
export function countDueByTomorrow(
  nextReviewAts: readonly (string | null | undefined)[],
  now: Date = new Date(),
): DueTomorrowCount {
  const today = parisDayId(now);
  const tomorrow = addDaysToDayId(today, 1);
  let overdueOrToday = 0;
  let dueTomorrow = 0;
  for (const iso of nextReviewAts) {
    if (!iso) continue;
    const at = new Date(iso);
    if (!Number.isFinite(at.getTime())) continue;
    const day = parisDayId(at);
    if (diffDayIds(day, today) >= 0) overdueOrToday += 1;
    else if (day === tomorrow) dueTomorrow += 1;
  }
  return { dueByTomorrow: overdueOrToday + dueTomorrow, overdueOrToday, dueTomorrow };
}

export type ThemeOutcome = { themeLabel: string; ok: boolean };

/**
 * Point faible de session : thème au taux de réussite le plus bas parmi
 * ceux travaillés au moins deux fois avec au moins un échec. Égalité
 * parfaite entre deux thèmes = pas de point faible nommé (on ne devine
 * pas), une seule question sur un thème ne suffit jamais à le juger.
 */
export function weakestThemeFromOutcomes(
  outcomes: readonly ThemeOutcome[],
): { themeLabel: string; failed: number; total: number } | null {
  const byTheme = new Map<string, { failed: number; total: number }>();
  for (const outcome of outcomes) {
    const label = outcome.themeLabel?.trim();
    if (!label) continue;
    const entry = byTheme.get(label) ?? { failed: 0, total: 0 };
    entry.total += 1;
    if (!outcome.ok) entry.failed += 1;
    byTheme.set(label, entry);
  }
  let best: { themeLabel: string; failed: number; total: number } | null = null;
  let tied = false;
  for (const [themeLabel, { failed, total }] of byTheme) {
    if (total < 2 || failed === 0) continue;
    if (!best) {
      best = { themeLabel, failed, total };
      tied = false;
      continue;
    }
    // Compare les taux d'échec sans flottant : failed/total croisés.
    const lhs = failed * best.total;
    const rhs = best.failed * total;
    if (lhs > rhs || (lhs === rhs && failed > best.failed)) {
      best = { themeLabel, failed, total };
      tied = false;
    } else if (lhs === rhs && failed === best.failed) {
      tied = true;
    }
  }
  return tied ? null : best;
}

function plural(n: number, singular: string, pluralForm: string): string {
  return n > 1 ? pluralForm : singular;
}

function tomorrowLine(
  dues: DueTomorrowCount,
  unit: { singular: string; plural: string },
  emptyDetail: string,
): SessionReturnLine {
  if (dues.dueByTomorrow === 0) {
    return { value: 'Rien de dû', detail: emptyDetail };
  }
  const parts: string[] = [];
  if (dues.dueTomorrow > 0) {
    parts.push(
      `${dues.dueTomorrow} ${plural(dues.dueTomorrow, unit.singular, unit.plural)} programmée${dues.dueTomorrow > 1 ? 's' : ''} pour demain`,
    );
  }
  if (dues.overdueOrToday > 0) {
    parts.push(
      `${dues.overdueOrToday} déjà due${dues.overdueOrToday > 1 ? 's' : ''} aujourd’hui ou en retard`,
    );
  }
  return {
    value: `${dues.dueByTomorrow} ${plural(dues.dueByTomorrow, unit.singular, unit.plural)}`,
    detail: `${parts.join(' · ')}. Reprenez-les à froid, avant toute nouvelle session.`,
  };
}

function weakPointLine(
  outcomes: readonly ThemeOutcome[],
  failWord: string,
): SessionReturnLine | null {
  const weak = weakestThemeFromOutcomes(outcomes);
  if (!weak) return null;
  return {
    value: weak.themeLabel,
    detail: `${weak.failed}/${weak.total} ${failWord} sur ce thème dans cette session. C’est le premier à retravailler.`,
  };
}

/** Quiz : sécurisé = bonnes réponses ; demain = file d'erreurs réelle. */
export function buildQuizReturn(input: {
  correct: number;
  total: number;
  /** Taille réelle de la file d'erreurs après la session. */
  mistakeQueueCount: number;
  outcomes: readonly ThemeOutcome[];
}): SessionReturnSummary {
  const { correct, total, mistakeQueueCount } = input;
  return {
    kind: 'quiz',
    secured: {
      value: `${correct}/${total}`,
      detail:
        total > 0 && correct === total
          ? 'Questions réussies dans cette session, sans erreur en file.'
          : 'Questions réussies dans cette session. Les erreurs sont conservées en file, pas perdues.',
    },
    tomorrow:
      mistakeQueueCount > 0
        ? {
            value: `${mistakeQueueCount} question${mistakeQueueCount > 1 ? 's' : ''}`,
            detail: `En file d’erreurs. Reprenez-${mistakeQueueCount > 1 ? 'les' : 'la'} demain, à froid, avant toute nouvelle session.`,
          }
        : {
            value: 'Rien en file',
            detail:
              'Aucune erreur en file après cette session. Demain, une session courte sur un autre thème suffira à entretenir.',
          },
    weakPoint: weakPointLine(input.outcomes, 'manquées'),
  };
}

/** Flashcards : sécurisé = cartes « je savais » ; demain = échéances SM-2 réelles du planning. */
export function buildFlashcardsReturn(input: {
  know: number;
  review: number;
  dontKnow: number;
  /** Échéances réelles de tout le planning connu (local + compte fusionnés). */
  scheduleNextReviewAts: readonly (string | null | undefined)[];
  outcomes: readonly ThemeOutcome[];
  now?: Date;
}): SessionReturnSummary {
  const dues = countDueByTomorrow(input.scheduleNextReviewAts, input.now);
  const toRework = input.review + input.dontKnow;
  return {
    kind: 'flashcards',
    secured: {
      value: `${input.know} carte${input.know > 1 ? 's' : ''}`,
      detail:
        input.know > 0
          ? `Récitée${input.know > 1 ? 's' : ''} juste${input.know > 1 ? 's' : ''} et reprogrammée${input.know > 1 ? 's' : ''} en répétition espacée${toRework > 0 ? ` · ${toRework} à retravailler, déjà reprogrammée${toRework > 1 ? 's' : ''} aussi` : ''}.`
          : 'Aucune carte récitée juste cette fois : elles sont reprogrammées au plus tôt, c’est le fonctionnement normal de la répétition espacée.',
    },
    tomorrow: tomorrowLine(
      dues,
      { singular: 'carte', plural: 'cartes' },
      'Aucune carte due demain dans votre planning : les prochaines échéances sont plus loin.',
    ),
    weakPoint: weakPointLine(input.outcomes, 'non maîtrisées'),
  };
}

/** Par cœur : sécurisé = définitions « je savais » du paquet ; demain = échéances réelles de la file. */
export function buildParCoeurReturn(input: {
  /** Définitions notées « je savais » dans le paquet qui vient de se terminer. */
  knowInPack: number;
  gradedInPack: number;
  /** Total maîtrisé dans la sélection affichée (état réel, pas que le paquet). */
  masteredTotal: number;
  selectionTotal: number;
  scheduleNextReviewAts: readonly (string | null | undefined)[];
  outcomes: readonly ThemeOutcome[];
  now?: Date;
}): SessionReturnSummary {
  const dues = countDueByTomorrow(input.scheduleNextReviewAts, input.now);
  return {
    kind: 'par-coeur',
    secured: {
      value: `${input.knowInPack}/${input.gradedInPack} définitions`,
      detail: `Récitées mot pour mot dans ce paquet · ${input.masteredTotal}/${input.selectionTotal} maîtrisées dans la sélection affichée.`,
    },
    tomorrow: tomorrowLine(
      dues,
      { singular: 'définition', plural: 'définitions' },
      'Aucune définition due demain dans votre file : les prochaines échéances sont plus loin.',
    ),
    weakPoint: weakPointLine(input.outcomes, 'non récitées juste'),
  };
}

/**
 * Examen blanc : pas de planning SM-2 propre à l'épreuve, donc pas
 * d'échéance inventée. Le « demain » réel, ce sont les points
 * d'auto-évaluation pas encore validés par le candidat lui-même.
 */
export function buildExamenBlancReturn(input: {
  wordCount: number;
  totalPoints: number;
  autoEvalChecked: number;
  autoEvalTotal: number;
  /** Premier point d'auto-évaluation non coché, tel quel, ou `null`. */
  firstUncheckedAutoEval: string | null;
}): SessionReturnSummary {
  const unchecked = Math.max(0, input.autoEvalTotal - input.autoEvalChecked);
  return {
    kind: 'examen-blanc',
    secured: {
      value: 'Copie soumise',
      detail: `${input.wordCount} mot${input.wordCount > 1 ? 's' : ''} rédigés, corrigé et grille de ${input.totalPoints} points débloqués. Auto-évaluation : ${input.autoEvalChecked}/${input.autoEvalTotal} points validés par vous-même.`,
    },
    tomorrow:
      unchecked > 0
        ? {
            value: `${unchecked} point${unchecked > 1 ? 's' : ''} à reprendre`,
            detail:
              'Aucune révision automatique n’est programmée pour un examen blanc. Demain, reprenez ces points d’auto-évaluation à froid, corrigé fermé, puis vérifiez.',
          }
        : {
            value: 'Auto-évaluation bouclée',
            detail:
              'Tous les points sont validés. Demain, une nouvelle tentative chronométrée vaudra mieux qu’une relecture.',
          },
    weakPoint:
      unchecked > 0 && input.firstUncheckedAutoEval
        ? {
            value: 'Premier point non validé',
            detail: input.firstUncheckedAutoEval,
          }
        : null,
  };
}
