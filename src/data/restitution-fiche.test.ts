import { describe, expect, it } from 'vitest';

import { getInfractionEssentiel } from '@/data/infractions-essentiel';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import {
  articlesOf,
  buildRestitutionFiche,
  citesArticle,
  ficheTheme,
  flashcardForFiche,
  isRevelationVide,
  quizQuestionsForFiche,
  quizRattachementsForFiche,
  sameReveal,
} from '@/data/restitution-fiche';
import { enrichInfractionCatalog } from '@/utils/enrich-infractions-catalog';

/**
 * Couverture réelle du bloc « Vérifie que tu sais », calculée sur le
 * catalogue complet (lot apprentissage actif, 2026-12-22 ; corrections
 * entraînements, 2026-12-23). Le rattachement est strict (même
 * fascicule + article principal de la fiche cité à frontières strictes
 * dans l'énoncé ou les propositions) : ces seuils verrouillent l'ordre
 * de grandeur audité, pas un objectif à gonfler en relâchant le signal.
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
    // Mesuré le 2026-12-22 : quiz 22/168 fiches, flashcard 158/168,
    // 3 items 22/168, 2 items 136/168, piège seul 10/168.
    // Remesuré le 2026-12-23 après frontières strictes d'article :
    // quiz 21/168 (les tortures perdent leurs 3 questions étrangères —
    // ASN, embuscade, violences ITT ≤ 8 j — et retrouvent piège +
    // flashcard), flashcard 158/168, 3 items 21/168, 2 items 137/168,
    // piège seul 10/168, questions étrangères rattachées : 0 (5 avant).
    expect(fichesAvecQuiz).toBeGreaterThanOrEqual(20);
    expect(fichesAvecFlashcard).toBeGreaterThanOrEqual(145);
    expect(fichesAvec3).toBeGreaterThanOrEqual(20);
  });

  it('frontières strictes : « 222-1 » ne cite ni 222-15, ni 222-1-1, ni 1222-1', () => {
    expect(citesArticle('Art. 222-1 C.P.', '222-1')).toBe(true);
    expect(citesArticle('les art. 222-15 et 222-15-1 C.P.', '222-1')).toBe(false);
    expect(citesArticle('Art. 222-1-1 C.P.', '222-1')).toBe(false);
    expect(citesArticle('Art. 1222-1 C.P.', '222-1')).toBe(false);
    expect(citesArticle('Art. L. 3421-1 C.S.P.', '3421-1')).toBe(true);
    expect(articlesOf('Art. L. 3421-1 al. 1 C.S.P.')).toEqual(['3421-1']);
  });

  it('garde-fou 168 fiches : aucune question rattachée étrangère à la fiche', () => {
    for (const item of catalog) {
      const article = articlesOf(item.legal)[0];
      expect(article, item.id).toBeTruthy();
      for (const r of quizRattachementsForFiche(item)) {
        const text = `${r.question.question} ${r.question.options.join(' ')}`;
        // La question cite exactement l'article de la fiche (énoncé ou
        // proposition) — jamais un article différent par préfixe.
        expect(citesArticle(text, article!), `${item.id} <- ${r.question.id}`).toBe(true);
        expect(r.distinction).toBe(!citesArticle(r.question.question, article!));
      }
    }
  });

  it('collisions mesurées par l’audit : tortures, ASN, harcèlement sexuel', () => {
    const byId = (id: string) => catalog.find((i) => i.id === id)!;
    // Tortures (222-1) : plus aucune question étrangère, bloc = piège + sa flashcard.
    const tortures = byId('f01-p1-r22');
    expect(quizRattachementsForFiche(tortures)).toHaveLength(0);
    const itemsTortures = buildRestitutionFiche(tortures);
    expect(itemsTortures.some((i) => i.kind === 'flashcard')).toBe(true);
    expect(itemsTortures.some((i) => i.kind === 'piege')).toBe(true);
    // ASN (222-15) : la question embuscade (222-15-1) n'est plus rattachée,
    // sa propre question et sa propre flashcard sont présentes.
    const asn = byId('f01-p1-r9');
    const asnIds = quizRattachementsForFiche(asn).map((r) => r.question.id);
    expect(asnIds).not.toContain('f01p1-26');
    expect(asnIds).toContain('f01p1-16');
    const itemsAsn = buildRestitutionFiche(asn);
    expect(itemsAsn.some((i) => i.kind === 'flashcard')).toBe(true);
    // Harcèlement sexuel (222-33) : la diffusion d'images (222-33-3) n'est plus rattachée.
    const harcelement = byId('f01-p1-r14');
    expect(quizRattachementsForFiche(harcelement).map((r) => r.question.id)).not.toContain(
      'f01p1-34',
    );
  });

  it('distinction : le meurtre reçoit la question assassinat étiquetée distinction', () => {
    const meurtre = catalog.find((i) => i.id === 'f01-p1-r0')!;
    const rattachements = quizRattachementsForFiche(meurtre);
    expect(rattachements).toHaveLength(1);
    expect(rattachements[0]!.distinction).toBe(true);
    const item = buildRestitutionFiche(meurtre).find((i) => i.kind === 'quiz');
    expect(item && 'distinction' in item && item.distinction).toBe(true);
    // Une question directe n'est pas une distinction (ASN, art. dans l'énoncé).
    const asn = catalog.find((i) => i.id === 'f01-p1-r9')!;
    expect(quizRattachementsForFiche(asn).every((r) => !r.distinction)).toBe(true);
  });

  it('révélations vides : aucune servie ; meurtre et usurpation remplacés par la définition', () => {
    for (const item of catalog) {
      for (const it of buildRestitutionFiche(item)) {
        if (it.kind === 'piege') {
          expect(isRevelationVide(it.reveal), item.id).toBe(false);
          expect(it.reveal.trim().length, item.id).toBeGreaterThan(20);
        }
      }
    }
    for (const id of ['f01-p1-r0', 'f04-etat-r14', 'f01-p1-r6']) {
      const fiche = catalog.find((i) => i.id === id)!;
      const piege = buildRestitutionFiche(fiche).find((i) => i.kind === 'piege');
      expect(piege && 'reveal' in piege ? piege.reveal : null).toBe(
        getInfractionEssentiel(id)!.quoi,
      );
    }
  });

  it('déduplication : jamais un piège et une flashcard au même contenu dans un bloc', () => {
    expect(sameReveal('Le meurtre est un crime.', '**Le meurtre est un crime.**')).toBe(true);
    expect(sameReveal('La soustraction frauduleuse.', 'La soustraction frauduleuse de la chose.')).toBe(
      true,
    );
    expect(sameReveal('La soustraction frauduleuse.', 'La préméditation caractérise l’assassinat.')).toBe(
      false,
    );
    for (const item of catalog) {
      const items = buildRestitutionFiche(item);
      const piege = items.find((i) => i.kind === 'piege');
      const flash = items.find((i) => i.kind === 'flashcard');
      if (piege && flash && 'reveal' in piege && 'reveal' in flash) {
        expect(sameReveal(piege.reveal, flash.reveal), item.id).toBe(false);
      }
    }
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
