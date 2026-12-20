import { describe, expect, it } from 'vitest';

import { estimateReadingMinutes, extractFasciculeTag, isPublicTag } from './course-plan-meta';

describe('extractFasciculeTag', () => {
  it('retourne le premier tag fascicule F08–F15', () => {
    expect(extractFasciculeTag(['procédure', 'F11', 'CPP'])).toBe('F11');
    expect(extractFasciculeTag(['F08'])).toBe('F08');
    expect(extractFasciculeTag(['F15', 'F11'])).toBe('F15');
  });

  it('ignore les tags hors plage', () => {
    expect(extractFasciculeTag(['F07', 'fondamentaux'])).toBeUndefined();
    expect(extractFasciculeTag([])).toBeUndefined();
  });
});

describe('isPublicTag', () => {
  it('purge les tags internes et 2026, garde les tags publics', () => {
    for (const t of ['synthèse-46', '2F.1.b', '2F.1.a', 'OPJ 2026', 'F11', 'F03', 'Partie V']) {
      expect(isPublicTag(t), t).toBe(false);
    }
    for (const t of ['fondamentaux', 'droit pénal spécial', 'procédure', 'CPP']) {
      expect(isPublicTag(t), t).toBe(true);
    }
  });
});

describe('estimateReadingMinutes', () => {
  const words = (n: number) => Array.from({ length: n }, () => 'mot').join(' ');

  it('calcule sur le texte affiché à 180 mots/minute, arrondi supérieur', () => {
    expect(estimateReadingMinutes({}, words(180))).toBe(1);
    expect(estimateReadingMinutes({}, words(181))).toBe(2);
    expect(estimateReadingMinutes({}, words(900))).toBe(5);
  });

  it('inclut les blocs et articles clés du frontmatter', () => {
    const data = { blocs: { definition: words(90) }, articlesCles: [words(90)] };
    expect(estimateReadingMinutes(data, '')).toBe(1);
    expect(estimateReadingMinutes(data, words(1))).toBe(2);
  });

  it("n'invente pas de plancher : une fiche courte annonce 1 minute", () => {
    expect(estimateReadingMinutes({}, words(20))).toBe(1);
    expect(estimateReadingMinutes({}, '')).toBe(1);
  });
});
