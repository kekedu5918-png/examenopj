import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { applyTargetedSessionToMission, buildDailyMission, type DailyMissionInput } from './mission';
import type { RetestRecord } from './retest';
import {
  buildExamenBlancReturn,
  buildFlashcardsReturn,
  buildParCoeurReturn,
  buildQuizReturn,
} from './session-return';
import { findTomorrowCandidate, justificationFor } from './tomorrow-session';

/**
 * Lot 6 du plan « parcours candidat » — garde-fous de libellés sur les
 * justifications de quête ciblée / de session :
 *
 * 1. Le seuil E1 non sourcé depuis les documents de formation n'apparaît
 *    dans AUCUNE justification générée : ni le mot interdit, ni le
 *    total « 60/120 ».
 * 2. Toute justification citant un poste du barème E2 (articulation,
 *    PV rédigés, rapport de synthèse, avec son nombre de points) doit
 *    porter l'étiquette « barème du site — reconstruit ».
 *
 * État réel au moment du lot : aucun point du registre n'est rattaché à
 * une épreuve E2 (pointKey `quiz-theme:`, `card-theme:`, `par-coeur:`),
 * donc aucune justification générée ne cite de poste E2 — le garde-fou
 * n° 2 est aujourd'hui satisfait par absence, et il verrouille le jour
 * où un point « épreuve » existera.
 */

export const BAREME_E2_LIBELLE_COURT = 'barème du site — reconstruit';

const FORBIDDEN = [/éliminatoire/i, /60\s*\/\s*120/];

function citesE2Poste(text: string): boolean {
  const poste = /articulation|procès-verbaux|pv rédigés|rapport de synthèse/i.test(text);
  const points = /\b12\s*(points?|\/\s*20)|\b4\s*(points?|\/\s*20)/i.test(text);
  return poste && points;
}

function allStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) for (const v of value) allStrings(v, out);
  else if (value && typeof value === 'object')
    for (const v of Object.values(value)) allStrings(v, out);
  return out;
}

const TODAY = '2026-12-23';

function record(pointKey: string, pointLabel: string): RetestRecord {
  return {
    itemKey: `item-${pointKey}`,
    source: 'quiz',
    pointKey,
    pointLabel,
    label: 'Item',
    themeLabel: pointLabel,
    status: 'a-retester',
    markedDay: '2026-12-22',
    markedSessionId: 's2',
    resolvedDay: null,
    errorEvents: [
      { day: '2026-12-21', sessionId: 's1' },
      { day: '2026-12-22', sessionId: 's2' },
    ],
    retestEvents: [],
  };
}

const baseInput: DailyMissionInput = {
  parisDay: TODAY,
  hasFullAccess: false,
  dueCards: [],
  now: new Date('2026-12-23T10:00:00Z'),
  mistakeCount: 3,
  weakestTheme: null,
  masteredDefinitions: 10,
  totalDefinitions: 164,
  nextLesson: { title: 'Garde à vue — placement', href: '/dashboard/parcours' },
  usedToday: { quizQuestions: 0, flashcards: 0 },
  doneToday: { flashcardsReviewed: 0, quizQuestions: 0, definitionsMastered: 0, lessonsCompleted: 0 },
};

/** Toutes les chaînes de justification / détail réellement générées. */
function generatedJustifications(): string[] {
  const strings: string[] = [];
  strings.push(justificationFor('les délais de prolongation de la GAV', 2, 2));
  strings.push(justificationFor('les scellés', 5, 3));
  // Un candidat par préfixe de pointKey réellement produit par le registre.
  for (const [key, label] of [
    ['quiz-theme:7', 'les délais de prolongation de la GAV'],
    ['card-theme:audition', 'les auditions'],
    ['par-coeur:vol', 'la définition du vol'],
  ] as const) {
    const candidate = findTomorrowCandidate([record(key, label)], [], TODAY);
    expect(candidate, key).not.toBeNull();
    strings.push(candidate!.justification);
    const mission = buildDailyMission(baseInput);
    const targeted = applyTargetedSessionToMission(
      mission,
      {
        pointKey: candidate!.pointKey,
        pointLabel: candidate!.pointLabel,
        href: candidate!.href,
        justification: candidate!.justification,
        errorCount: candidate!.errorCount,
        targetDay: TODAY,
      },
      0,
    );
    strings.push(...allStrings(targeted.quests));
  }
  // Bilans de session (tous les kinds, examen blanc inclus).
  const outcomes = [
    { themeLabel: 'Garde à vue', ok: false, itemKey: 'q1', itemLabel: 'Question GAV' },
    { themeLabel: 'Garde à vue', ok: false, itemKey: 'q2', itemLabel: 'Question délais' },
    { themeLabel: 'Garde à vue', ok: true, itemKey: 'q3', itemLabel: 'Question cadre' },
  ];
  strings.push(...allStrings(buildQuizReturn({ correct: 1, total: 3, mistakeQueueCount: 2, outcomes })));
  strings.push(
    ...allStrings(
      buildFlashcardsReturn({ know: 2, review: 1, dontKnow: 0, scheduleNextReviewAts: [], outcomes }),
    ),
  );
  strings.push(
    ...allStrings(
      buildParCoeurReturn({
        knowInPack: 2,
        gradedInPack: 3,
        masteredTotal: 10,
        selectionTotal: 164,
        scheduleNextReviewAts: [],
        outcomes,
      }),
    ),
  );
  strings.push(
    ...allStrings(
      buildExamenBlancReturn({
        wordCount: 1200,
        totalPoints: 20,
        autoEvalChecked: 1,
        autoEvalTotal: 3,
        firstUncheckedAutoEval: null,
      }),
    ),
  );
  return strings;
}

describe('lot 6 — garde-fous des justifications générées', () => {
  it('aucune justification générée ne contient le seuil interdit ni « 60/120 »', () => {
    const strings = generatedJustifications();
    expect(strings.length).toBeGreaterThan(10);
    for (const s of strings) {
      for (const pattern of FORBIDDEN) expect(s, s).not.toMatch(pattern);
    }
  });

  it('toute justification citant un poste E2 porte « barème du site — reconstruit »', () => {
    for (const s of generatedJustifications()) {
      if (citesE2Poste(s)) expect(s, s).toContain(BAREME_E2_LIBELLE_COURT);
    }
    // Le prédicat n'est pas vide : il détecte bien une citation de poste.
    expect(citesE2Poste('articulation 12 points')).toBe(true);
    expect(citesE2Poste('rapport de synthèse 4 points')).toBe(true);
    // Et l'étiquette rend une telle citation conforme.
    const conforme = `articulation 12 points — ${BAREME_E2_LIBELLE_COURT}`;
    expect(citesE2Poste(conforme) && conforme.includes(BAREME_E2_LIBELLE_COURT)).toBe(true);
  });

  it('balayage de chaînes : les modules de justification sont propres', () => {
    const modules = [
      'src/lib/mission.ts',
      'src/lib/tomorrow-session.ts',
      'src/lib/session-return.ts',
      'src/components/session/SessionReturnPanel.tsx',
      'src/components/session/SessionFocus.tsx',
    ];
    for (const path of modules) {
      const src = readFileSync(join(process.cwd(), path), 'utf8');
      for (const pattern of FORBIDDEN) expect(src, path).not.toMatch(pattern);
      // Ligne par ligne : une citation de poste E2 n'est tolérée que
      // si la ligne porte l'étiquette courte harmonisée.
      for (const line of src.split('\n')) {
        if (citesE2Poste(line)) expect(line, `${path}: ${line}`).toContain(BAREME_E2_LIBELLE_COURT);
      }
    }
  });
});
