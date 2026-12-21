import { describe, expect, it } from 'vitest';

import { quizQuestions } from '@/data/quiz-questions';

/**
 * Garde statistique contre le biais de longueur du quiz (P1-C).
 *
 * Mesure initiale (2026-12-20, banque distribuée `quizQuestions`,
 * n = 253) : la bonne réponse était la plus longue dans 77,1 % des
 * questions, longueur moyenne 77,8 caractères contre 32,3 pour les
 * distracteurs (écart moyen +45,5) — un candidat pouvait répondre
 * juste en choisissant systématiquement la proposition la plus longue.
 * (La position, elle, ne fuyait pas : les propositions sont mélangées
 * côté serveur à chaque session, et `correctIndex` valait 1 dans
 * 85,8 % de la banque brute.)
 *
 * Rééquilibrage : pour les questions biaisées, les deux distracteurs
 * les plus courts ont été remplacés par des définitions d'autres
 * notions du même thème, déjà présentes dans la banque (donc issues
 * du cours) — aucun texte inventé, aucune bonne réponse modifiée,
 * aucun `correctIndex` déplacé. Les questions d'articles/durées
 * (réponses courtes par nature) et les questions dont le remplacement
 * aurait altéré le filtre d'exclusion « cadre légal » sont exclues
 * du traitement.
 *
 * Application de la relecture pédagogique des distracteurs
 * (2026-12-21) : les 161 questions dont un distracteur emprunté était
 * « clairement hors-sujet » ont reçu des distracteurs reconstruits
 * (faux, plausibles, même champ), avec contrôle de longueur pour ne
 * pas réintroduire le biais — mesure après application sur la banque
 * distribuée reconstruite (n = 252) : bonne réponse strictement la
 * plus longue dans 15,9 % des questions (21,4 % avant application).
 *
 * Seuils verrouillés (mesure après rééquilibrage entre parenthèses) :
 * part « bonne réponse strictement la plus longue » ≤ 35 % (21 %),
 * écart moyen de longueur ≤ +25 caractères (+14), et part des
 * questions où la bonne réponse dépasse la moyenne des distracteurs
 * ≤ 85 % (77 %). Toute régression massive réintroduisant le biais
 * fait échouer ce test.
 */
describe('quiz — biais de longueur des bonnes réponses', () => {
  const qs = quizQuestions;
  const stats = (() => {
    let strictlyLongest = 0;
    let diffSum = 0;
    let longerThanAvg = 0;
    for (const q of qs) {
      const correctLen = q.options[q.correctIndex]!.length;
      const distractors = q.options.filter((_, i) => i !== q.correctIndex).map((o) => o.length);
      if (correctLen > Math.max(...distractors)) strictlyLongest += 1;
      const avg = distractors.reduce((a, b) => a + b, 0) / distractors.length;
      diffSum += correctLen - avg;
      if (correctLen > avg) longerThanAvg += 1;
    }
    return {
      n: qs.length,
      strictlyLongestPct: (strictlyLongest / qs.length) * 100,
      meanDiff: diffSum / qs.length,
      longerThanAvgPct: (longerThanAvg / qs.length) * 100,
    };
  })();

  it('la bonne réponse est la plus longue dans au plus 35 % des questions', () => {
    expect(stats.n).toBeGreaterThan(200);
    expect(stats.strictlyLongestPct).toBeLessThanOrEqual(35);
  });

  it('écart moyen de longueur bonne réponse vs distracteurs ≤ +25 caractères', () => {
    expect(stats.meanDiff).toBeLessThanOrEqual(25);
  });

  it('la bonne réponse dépasse la moyenne des distracteurs dans au plus 85 % des questions', () => {
    expect(stats.longerThanAvgPct).toBeLessThanOrEqual(85);
  });
});
