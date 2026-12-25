import { describe, expect, it } from 'vitest';

import { getInfractionEssentiel } from '@/data/infractions-essentiel';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import {
  articlesOf,
  buildElementsRestitutionFiche,
  buildRestitutionFiche,
  citesArticle,
  ficheTheme,
  flashcardForFiche,
  isRevelationVide,
  quizQuestionsForFiche,
  quizRattachementsForFiche,
  regrouperParentheses,
  sameReveal,
  segmentsElements,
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

  it('synthèse (chantier 3) : que des quiz, SANS plafond — toutes les questions rattachées, jamais de réponse dans le DTO', () => {
    for (const item of catalog) {
      const items = buildRestitutionFiche(item);
      // Aucun plafond : le bloc reçoit l'intégralité des questions
      // strictement rattachées (avant le chantier 3, MAX_ITEMS = 3
      // était partagé avec flashcard + piège et évincait des quiz).
      expect(items.length, item.id).toBe(quizRattachementsForFiche(item).length);
      for (const it of items) {
        expect(it.kind, item.id).toBe('quiz');
        if (it.kind === 'quiz') {
          expect(it).not.toHaveProperty('correctIndex');
          expect(it.options.length).toBeGreaterThanOrEqual(4);
          expect(new Set(it.options).size).toBe(it.options.length);
        }
      }
    }
  });

  it('déduplication (chantier 3) : ni piège ni flashcard re-servis dans la synthèse', () => {
    // Le piège est déjà la 5e ligne de l'essentiel (tête de fiche) et
    // le verso flashcard re-servait matériel + moral déjà affichés :
    // aucun des deux ne doit réapparaître comme « révélation ».
    for (const item of catalog) {
      const kinds = buildRestitutionFiche(item).map((i) => i.kind);
      expect(kinds, item.id).not.toContain('piege');
      expect(kinds, item.id).not.toContain('flashcard');
    }
  });

  it('auto-test précoce : chaque élément matériel et moral de chaque fiche est testé', () => {
    for (const item of catalog) {
      const items = buildElementsRestitutionFiche(item);
      const materiel = segmentsElements(item.materiel);
      const moral = segmentsElements(item.moral).filter((t) => !materiel.includes(t));
      // Couverture complète, sans plafond : autant d'items que
      // d'éléments affichés (hors doublon inter-catégories exact).
      const attendu = new Set([...materiel, ...moral]);
      expect(new Set(items.map((i) => i.element)), item.id).toEqual(attendu);
      expect(items.length, item.id).toBeGreaterThanOrEqual(2);
      for (const it of items) {
        // Chaque item est classé dans la catégorie où la fiche l'affiche.
        const source = it.categorie === 'materiel' ? materiel : moral;
        expect(source, `${item.id} <- ${it.element}`).toContain(it.element);
        // Aucun énoncé inventé : le texte vient des données de la fiche.
        expect(`${item.materiel} ${item.moral}`.replace(/\*\*/g, '')).toContain(
          it.element.split(' / ')[0]!,
        );
      }
    }
  });

  it('regroupement des parenthèses coupées par le découpage en « / »', () => {
    expect(
      regrouperParentheses(['USAGE ILLICITE (consommation', 'absorption)', 'UNE SUBSTANCE']),
    ).toEqual(['USAGE ILLICITE (consommation / absorption)', 'UNE SUBSTANCE']);
    expect(regrouperParentheses(['A', 'B'])).toEqual(['A', 'B']);
  });

  it('couverture réelle mesurée sur le catalogue (seuils = plancher anti-régression)', () => {
    let fichesAvecQuiz = 0;
    let totalQuiz = 0;
    let totalElements = 0;
    for (const item of catalog) {
      const items = buildRestitutionFiche(item);
      if (items.some((i) => i.kind === 'quiz')) fichesAvecQuiz += 1;
      totalQuiz += items.length;
      totalElements += buildElementsRestitutionFiche(item).length;
    }
    // Historique : 2026-12-22 quiz 22/168 fiches ; 2026-12-23 après
    // frontières strictes : quiz 21/168, questions étrangères 0.
    // Chantier 3 (2026-12-25) : synthèse = quiz seuls sans plafond,
    // 27 questions sur 21 fiches ; auto-test précoce = 100 % des
    // éléments constitutifs de 168/168 fiches.
    expect(fichesAvecQuiz).toBeGreaterThanOrEqual(20);
    expect(totalQuiz).toBeGreaterThanOrEqual(27);
    expect(totalElements).toBeGreaterThan(800);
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
    // Tortures (222-1) : plus aucune question étrangère ; la synthèse
    // est vide (aucun quiz) et ses éléments passent par l'auto-test
    // précoce — ni piège ni flashcard re-servis (chantier 3).
    const tortures = byId('f01-p1-r22');
    expect(quizRattachementsForFiche(tortures)).toHaveLength(0);
    expect(buildRestitutionFiche(tortures)).toHaveLength(0);
    expect(buildElementsRestitutionFiche(tortures).length).toBeGreaterThanOrEqual(2);
    // ASN (222-15) : la question embuscade (222-15-1) n'est plus rattachée,
    // sa propre question et sa propre flashcard sont présentes.
    const asn = byId('f01-p1-r9');
    const asnIds = quizRattachementsForFiche(asn).map((r) => r.question.id);
    expect(asnIds).not.toContain('f01p1-26');
    expect(asnIds).toContain('f01p1-16');
    const itemsAsn = buildRestitutionFiche(asn);
    expect(itemsAsn.some((i) => i.kind === 'quiz')).toBe(true);
    expect(itemsAsn.some((i) => i.kind === 'flashcard')).toBe(false);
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

  it('révélations vides : le détecteur reste verrouillé (le piège n’est plus un item de restitution)', () => {
    // Le piège de l'essentiel n'est plus assemblé en item (chantier 3) :
    // plus aucune révélation — vide ou non — n'est servie par la synthèse.
    expect(isRevelationVide('Socle programme — citez la définition au mot près')).toBe(true);
    expect(isRevelationVide('La soustraction doit être frauduleuse.')).toBe(false);
    for (const item of catalog) {
      expect(buildRestitutionFiche(item).some((i) => i.kind === 'piege'), item.id).toBe(false);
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

  it('fiche témoin : le meurtre garde son piège dans l’essentiel, pas en restitution', () => {
    const meurtre = catalog.find((i) => i.id === 'f01-p1-r0')!;
    expect(getInfractionEssentiel(meurtre.id)!.piege.length).toBeGreaterThan(10);
    expect(buildRestitutionFiche(meurtre).some((i) => i.kind === 'piege')).toBe(false);
    // Et ses éléments constitutifs sont couverts par l'auto-test précoce.
    const elements = buildElementsRestitutionFiche(meurtre);
    expect(elements.some((i) => i.categorie === 'materiel')).toBe(true);
    expect(elements.some((i) => i.categorie === 'moral')).toBe(true);
  });

  it('fiche témoin : le vol — auto-test précoce couvre soustraction, chose, autrui et le moral', () => {
    const vol = catalog.find((i) => i.id === 'f02-vol-r0')!;
    const elements = buildElementsRestitutionFiche(vol);
    const materiel = elements.filter((i) => i.categorie === 'materiel').map((i) => i.element);
    const moral = elements.filter((i) => i.categorie === 'moral').map((i) => i.element);
    expect(materiel).toContain('LA SOUSTRACTION');
    expect(materiel).toContain('LA CHOSE');
    expect(materiel).toContain("D'AUTRUI");
    expect(moral.length).toBeGreaterThanOrEqual(1);
    expect(elements.length).toBeGreaterThan(3);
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
