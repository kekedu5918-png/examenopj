import { describe, expect, it } from 'vitest';

import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import {
  articlesOf,
  buildRestitutionFiche,
  ficheTheme,
  flashcardForFiche,
  quizQuestionsForFiche,
} from '@/data/restitution-fiche';
import { enrichInfractionCatalog } from '@/utils/enrich-infractions-catalog';

/**
 * Couverture réelle du bloc « Vérifie que tu sais », calculée sur le
 * catalogue complet (lot apprentissage actif, 2026-12-22). Le
 * rattachement est strict (même fascicule + article principal de la
 * fiche cité dans l'énoncé ou les propositions) : ces seuils verrouillent
 * l'ordre de grandeur audité, pas un objectif à gonfler en relâchant le
 * signal.
 */
describe('restitution-fiche — assemblage et couverture', () => {
  const catalog = enrichInfractionCatalog(getInfractionsCatalog());

  it('extrait les articles du texte légal dans l’ordre', () => {
    expect(articlesOf('Art. 311-1 C.P. — définit et réprime')).toEqual(['311-1']);
    expect(articlesOf('Art. 222-23 et 222-24 C.P.')).toEqual(['222-23', '222-24']);
    expect(articlesOf('Art. L.234-1 C.R.')).toEqual(['234-1']);
  });

  it('chaque fiche a entre 1 et 3 items, jamais de réponse dans le DTO quiz', () => {
    for (const item of catalog) {
      const items = buildRestitutionFiche(item);
      expect(items.length, item.id).toBeGreaterThanOrEqual(1);
      expect(items.length, item.id).toBeLessThanOrEqual(3);
      for (const it of items) {
        if (it.kind === 'quiz') {
          expect(it).not.toHaveProperty('correctIndex');
          expect(it.options.length).toBeGreaterThanOrEqual(4);
          expect(new Set(it.options).size).toBe(it.options.length);
        }
      }
    }
  });

  it('couverture réelle mesurée sur le catalogue (seuils = plancher anti-régression)', () => {
    let fichesAvecQuiz = 0;
    let fichesAvecFlashcard = 0;
    let fichesAvec3 = 0;
    for (const item of catalog) {
      const items = buildRestitutionFiche(item);
      if (items.some((i) => i.kind === 'quiz')) fichesAvecQuiz += 1;
      if (items.some((i) => i.kind === 'flashcard')) fichesAvecFlashcard += 1;
      if (items.length === 3) fichesAvec3 += 1;
    }
    // Mesuré le 2026-12-22 sur ce catalogue : quiz strict 22/168 fiches
    // (la banque quiz est organisée par fascicule, pas par fiche — le
    // rattachement large a été écarté par l'audit car il rattachait des
    // infractions voisines), flashcard 158/168, bloc complet (3 items)
    // 22/168, 2 items 136/168, piège seul 10/168.
    expect(fichesAvecQuiz).toBeGreaterThanOrEqual(20);
    expect(fichesAvecFlashcard).toBeGreaterThanOrEqual(145);
    expect(fichesAvec3).toBeGreaterThanOrEqual(20);
  });

  it('rattachement strict : pas de question d’un autre fascicule', () => {
    for (const item of catalog) {
      for (const q of quizQuestionsForFiche(item)) {
        expect(q.theme).toBe(ficheTheme(item));
      }
    }
  });

  it('fiche témoin : le meurtre a son piège documenté', () => {
    const meurtre = catalog.find((i) => i.id === 'f01-p1-r0')!;
    const items = buildRestitutionFiche(meurtre);
    expect(items.some((i) => i.kind === 'piege')).toBe(true);
  });

  it('flashcard témoin : le meurtre retrouve sa carte, sans réponse QCM dedans', () => {
    const meurtre = catalog.find((i) => i.id === 'f01-p1-r0')!;
    const card = flashcardForFiche(meurtre);
    expect(card).not.toBeNull();
    expect(card!.nom).toContain('meurtre');
    expect(card!.reveal.length).toBeGreaterThan(20);
    expect(card!.scope).toBe('c:atteintes-aux-personnes');
  });
});
