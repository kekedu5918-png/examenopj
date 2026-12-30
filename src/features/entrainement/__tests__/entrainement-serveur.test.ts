import { describe, expect, it } from 'vitest';

import { flashcardsData } from '@/data/flashcards-data';
import type { Flashcard } from '@/data/flashcards-types';
import { quizQuestions } from '@/data/quiz-questions';
import type { QuizQuestion } from '@/data/types';
import { READINESS_TOTALS } from '@/lib/readiness';

import { balancedByTheme, countByTheme } from '../selection';
import {
  type Actor,
  createFlashcardsSession,
  createQuizSession,
  type EntrainementDeps,
  EntrainementError,
  gradeQuizAnswer,
  isNoAnswer,
  legalVerso,
  previewFlashcardsSession,
  type QuotaStore,
  readQuota,
  revealFlashcard,
  splitMaterielMoral,
} from '../server';
import {
  decodeSessionToken,
  encodeVisitorState,
  publicItemId,
  readVisitorState,
} from '../token';
import type { QuotaKind } from '../types';

const SECRET = 'secret-de-test';
const NOW = new Date('2026-12-20T10:00:00Z'); // 11 h à Paris
const DAY = '2026-12-20';

/** RNG déterministe (mulberry32) pour des sélections reproductibles. */
function seededRng(seed = 42) {
  let state = seed;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Magasin de slots en mémoire, avec la même sémantique d'unicité que la base. */
class MemoryQuotaStore implements QuotaStore {
  slots = new Map<string, Set<number>>();
  legacy = new Map<string, number>();
  legacyReservedMap = new Map<string, number>();

  private key(userId: string, kind: QuotaKind, day: string) {
    return `${userId}:${kind}:${day}`;
  }

  async listClaimedSlots(userId: string, kind: QuotaKind, day: string) {
    return [...(this.slots.get(this.key(userId, kind, day)) ?? [])];
  }

  async claimSlot(userId: string, kind: QuotaKind, day: string, slot: number) {
    const key = this.key(userId, kind, day);
    const set = this.slots.get(key) ?? new Set<number>();
    if (set.has(slot)) return false;
    set.add(slot);
    this.slots.set(key, set);
    return true;
  }

  async legacyUsed(userId: string, kind: QuotaKind, day: string) {
    return this.legacy.get(this.key(userId, kind, day)) ?? 0;
  }

  async legacyReserved(userId: string, kind: QuotaKind, day: string) {
    return this.legacyReservedMap.get(this.key(userId, kind, day)) ?? 0;
  }
}

function deps(store: QuotaStore | null, overrides: Partial<EntrainementDeps> = {}): EntrainementDeps {
  return {
    store,
    secret: SECRET,
    now: NOW,
    rng: seededRng(),
    quizBank: quizQuestions,
    flashcardBank: flashcardsData,
    ...overrides,
  };
}

function freeUser(id = 'user-1'): Actor {
  return {
    subject: `user:${id}`,
    userId: id,
    tier: 'freemium',
    visitor: { v: 1, id: 'visitor-1', day: DAY, quizUsed: 0, flashcardsUsed: 0 },
  };
}

function premiumUser(id = 'user-premium'): Actor {
  return { ...freeUser(id), tier: 'full' };
}

function visitor(quizUsed = 0, flashcardsUsed = 0): Actor {
  return {
    subject: 'visitor:visitor-1',
    userId: null,
    tier: 'freemium',
    visitor: { v: 1, id: 'visitor-1', day: DAY, quizUsed, flashcardsUsed },
  };
}

const quizInput = { mode: 'global' as const, limit: 10 as const, answerMode: 'mcq' as const };
const flashcardsInput = { category: 'all' as const, theme: 'all' as const, contentMode: 'mixed' as const };

describe('quota serveur quiz + flashcards (5 + 5, jour Europe/Paris)', () => {
  it('compte gratuit : 5 questions émises maximum, puis 429', async () => {
    const store = new MemoryQuotaStore();
    const actor = freeUser();
    const session = await createQuizSession(actor, quizInput, deps(store));
    expect(session.questions).toHaveLength(5);
    expect(session.quota).toEqual({ used: 5, limit: 5, remaining: 0 });
    expect(session.parisDay).toBe(DAY);

    await expect(createQuizSession(actor, quizInput, deps(store))).rejects.toMatchObject({
      code: 'quota_exhausted',
      status: 429,
    });
  });

  it('compte gratuit : les sessions partielles cumulent jusqu’au plafond', async () => {
    const store = new MemoryQuotaStore();
    const actor = freeUser();
    const first = await createQuizSession(
      actor,
      { mode: 'module', theme: 15, limit: 10, answerMode: 'mcq' },
      deps(store),
    );
    expect(first.questions).toHaveLength(5);
    // Thème faible renfort : 10 questions au total, session plafonnée à 5.
    expect(first.questions.every((q) => q.theme === 15)).toBe(true);
  });

  it('flashcards gratuit : deck plafonné à 5, quota indépendant du quiz', async () => {
    const store = new MemoryQuotaStore();
    const actor = freeUser();
    await createQuizSession(actor, quizInput, deps(store));
    const deck = await createFlashcardsSession(actor, flashcardsInput, deps(store));
    expect(deck.cards).toHaveLength(5);
    expect(deck.quota).toEqual({ used: 5, limit: 5, remaining: 0 });
    await expect(createFlashcardsSession(actor, flashcardsInput, deps(store))).rejects.toMatchObject(
      { code: 'quota_exhausted' },
    );
  });

  it('Premium / essai (tier full) : illimité, aucune réservation', async () => {
    const store = new MemoryQuotaStore();
    const actor = premiumUser();
    const session = await createQuizSession(
      actor,
      { mode: 'global', limit: 30, answerMode: 'mcq' },
      deps(store),
    );
    expect(session.questions).toHaveLength(30);
    expect(session.quota).toEqual({ used: 0, limit: null, remaining: null });
    const deck = await createFlashcardsSession(actor, flashcardsInput, deps(store));
    expect(deck.cards).toHaveLength(20);
    expect(store.slots.size).toBe(0);
  });

  it('visiteur : compteur signé, plafond appliqué sans compte', async () => {
    const actor = visitor(4, 0);
    const session = await createQuizSession(actor, quizInput, deps(null));
    expect(session.questions).toHaveLength(1);
    expect(actor.visitor.quizUsed).toBe(5);
    await expect(createQuizSession(actor, quizInput, deps(null))).rejects.toMatchObject({
      code: 'quota_exhausted',
    });
  });

  it('cookie visiteur falsifié ou d’un autre jour : compteur repart à zéro', () => {
    const state = { v: 1 as const, id: 'visitor-1', day: DAY, quizUsed: 5, flashcardsUsed: 5 };
    const encoded = encodeVisitorState(state, SECRET);
    expect(readVisitorState(encoded, DAY, SECRET).state.quizUsed).toBe(5);
    // Falsification : signature invalide → nouvel état vierge.
    expect(readVisitorState(`${encoded}x`, DAY, SECRET).state.quizUsed).toBe(0);
    // Nouveau jour Paris : même identifiant, compteurs remis à zéro.
    const nextDay = readVisitorState(encoded, '2026-12-21', SECRET).state;
    expect(nextDay.id).toBe('visitor-1');
    expect(nextDay.quizUsed).toBe(0);
  });

  it('transition : l’usage du jour déjà enregistré amorce le quota', async () => {
    const store = new MemoryQuotaStore();
    store.legacy.set(`user-1:quiz:${DAY}`, 3);
    const actor = freeUser();
    const snapshot = await readQuota(actor, deps(store));
    expect(snapshot.quiz).toEqual({ used: 3, limit: 5, remaining: 2 });
    const session = await createQuizSession(actor, quizInput, deps(store));
    expect(session.questions).toHaveLength(2);
  });

  it('transition P0-2 : réservations anciennes (journal quota:) amorcent le quota dédié', async () => {
    const store = new MemoryQuotaStore();
    // 5 questions réservées ce matin dans l'ancien emplacement, aucune
    // réponse : le quota du jour reste épuisé après bascule.
    store.legacyReservedMap.set(`user-1:quiz:${DAY}`, 5);
    store.legacyReservedMap.set(`user-1:flashcards:${DAY}`, 3);
    const actor = freeUser();
    const snapshot = await readQuota(actor, deps(store));
    expect(snapshot.quiz).toEqual({ used: 5, limit: 5, remaining: 0 });
    expect(snapshot.flashcards).toEqual({ used: 3, limit: 5, remaining: 2 });
    await expect(createQuizSession(actor, quizInput, deps(store))).rejects.toMatchObject({
      code: 'quota_exhausted',
      status: 429,
    });
  });

  it('connexion après usage visiteur : transfert dans le quota du compte', async () => {
    const store = new MemoryQuotaStore();
    const actor = freeUser();
    actor.visitor = { ...actor.visitor, quizUsed: 5, flashcardsUsed: 2 };
    const snapshot = await readQuota(actor, deps(store));
    expect(snapshot.quiz.used).toBe(5);
    expect(snapshot.flashcards.used).toBe(2);
    expect(actor.visitor.quizUsed).toBe(0);
    await expect(createQuizSession(actor, quizInput, deps(store))).rejects.toMatchObject({
      code: 'quota_exhausted',
    });
  });

  it('réservations concurrentes : jamais plus de 5 unités au total', async () => {
    const store = new MemoryQuotaStore();
    const actor = freeUser();
    const results = await Promise.allSettled([
      createQuizSession(actor, quizInput, deps(store)),
      createQuizSession(actor, quizInput, deps(store)),
      createQuizSession(actor, quizInput, deps(store)),
    ]);
    const issued = results.reduce(
      (sum, r) => sum + (r.status === 'fulfilled' ? r.value.questions.length : 0),
      0,
    );
    expect(issued).toBeLessThanOrEqual(5);
    expect(issued).toBeGreaterThan(0);
  });
});

describe('distribution sans réponse avant réponse', () => {
  it('DTO quiz QCM : ni bonne réponse, ni explication, ni article, ni code interne', async () => {
    const actor = premiumUser();
    const session = await createQuizSession(actor, quizInput, deps(null));
    for (const q of session.questions) {
      expect(Object.keys(q).sort()).toEqual(['domaine', 'id', 'options', 'question', 'theme']);
      expect(q.id).toMatch(/^[0-9a-f]{16}$/);
      expect(q.options).toHaveLength(4);
    }
    const payload = JSON.stringify(session.questions);
    expect(payload).not.toMatch(/correctIndex|explication|hardcoreAliases/);
  });

  it('réponse libre : les propositions ne sont même pas envoyées', async () => {
    const actor = premiumUser();
    const session = await createQuizSession(
      actor,
      { mode: 'global', limit: 10, answerMode: 'hardcore' },
      deps(null),
    );
    expect(session.questions.every((q) => q.options.length === 0)).toBe(true);
  });

  it('correction QCM après réponse, refus hors session ou autre sujet', async () => {
    const actor = premiumUser();
    const d = deps(null);
    const session = await createQuizSession(actor, quizInput, d);
    const question = session.questions[0]!;
    const feedback = gradeQuizAnswer(
      actor,
      { sessionToken: session.sessionToken, questionId: question.id, selectedIndex: 0 },
      d,
    );
    expect(feedback.explanation.length).toBeGreaterThan(0);
    expect(feedback.correctIndex).not.toBeNull();
    expect(question.options[feedback.correctIndex!]).toBe(feedback.expectedAnswer);

    // Question non distribuée dans cette session.
    expect(() =>
      gradeQuizAnswer(
        actor,
        { sessionToken: session.sessionToken, questionId: '0000000000000000', selectedIndex: 0 },
        d,
      ),
    ).toThrow(EntrainementError);
    // Jeton d’un autre sujet.
    expect(() =>
      gradeQuizAnswer(
        premiumUser('autre'),
        { sessionToken: session.sessionToken, questionId: question.id, selectedIndex: 0 },
        d,
      ),
    ).toThrow(EntrainementError);
    // Jeton falsifié.
    expect(() =>
      gradeQuizAnswer(
        actor,
        { sessionToken: `${session.sessionToken}x`, questionId: question.id, selectedIndex: 0 },
        d,
      ),
    ).toThrow(EntrainementError);
  });

  it('correction réponse libre côté serveur (alias et fautes légères)', async () => {
    const bank: QuizQuestion[] = [
      {
        id: 'test-1',
        question: 'Durée initiale de la garde à vue de droit commun ?',
        options: ['12 heures', '24 heures', '48 heures', '96 heures'],
        correctIndex: 1,
        theme: 11,
        domaine: 'Procédure pénale',
        explication: '24 heures avant prolongation.',
        hardcoreAliases: ['vingt-quatre heures'],
      },
    ];
    const actor = premiumUser();
    const d = deps(null, { quizBank: bank });
    const session = await createQuizSession(
      actor,
      { mode: 'global', limit: 10, answerMode: 'hardcore' },
      d,
    );
    const ok = gradeQuizAnswer(
      actor,
      {
        sessionToken: session.sessionToken,
        questionId: session.questions[0]!.id,
        hardcoreText: '24 heures',
      },
      d,
    );
    expect(ok.isCorrect).toBe(true);
    const ko = gradeQuizAnswer(
      actor,
      {
        sessionToken: session.sessionToken,
        questionId: session.questions[0]!.id,
        hardcoreText: '12 heures',
      },
      d,
    );
    expect(ko.isCorrect).toBe(false);
    expect(ko.expectedAnswer).toBe('24 heures');
  });

  it('flashcards : recto seul à l’émission, verso à la révélation, facette seule', async () => {
    const actor = premiumUser();
    const d = deps(null);
    const deck = await createFlashcardsSession(
      actor,
      { category: 'all', theme: 8, contentMode: 'mixed' },
      d,
    );
    expect(deck.cards.length).toBeGreaterThan(0);
    for (const card of deck.cards) {
      expect(Object.keys(card).sort()).toEqual([
        'categorieSlug',
        'domaine',
        'due',
        'facet',
        'id',
        'legal',
        'nom',
        'theme',
      ]);
    }
    const verso = revealFlashcard(
      actor,
      { sessionToken: deck.sessionToken, cardId: deck.cards[0]!.id },
      d,
    );
    expect(verso.lines.length + (verso.richText ? 1 : 0)).toBeGreaterThan(0);
    expect(() =>
      revealFlashcard(actor, { sessionToken: deck.sessionToken, cardId: '0000000000000000' }, d),
    ).toThrow(EntrainementError);
  });

  it('aperçu flashcards : compteurs exacts sans réserver de quota', async () => {
    const store = new MemoryQuotaStore();
    const actor = freeUser();
    const preview = await previewFlashcardsSession(actor, flashcardsInput, deps(store));
    expect(preview.playableCount).toBeGreaterThan(20);
    expect(preview.quota).toEqual({ used: 0, limit: 5, remaining: 5 });
    expect(store.slots.size).toBe(0);
  });

  it('jeton de session expiré refusé', async () => {
    const actor = premiumUser();
    const session = await createQuizSession(actor, quizInput, deps(null));
    const later = deps(null, { now: new Date(NOW.getTime() + 25 * 60 * 60 * 1000) });
    expect(decodeSessionToken(session.sessionToken, SECRET, later.now)).toBeNull();
    expect(() =>
      gradeQuizAnswer(
        actor,
        {
          sessionToken: session.sessionToken,
          questionId: session.questions[0]!.id,
          selectedIndex: 0,
        },
        later,
      ),
    ).toThrow(EntrainementError);
  });
});

describe('rééquilibrage des thèmes', () => {
  it('chaque thème du quiz compte au moins 10 questions après renfort', () => {
    // Depuis le lot exceptionnel (2026-12-30), la banque Fondamentaux ajoute
    // les 46 chapitres du programme dans un espace de numérotation distinct
    // (theme = 100 + chapitre de la fiche, voir themes-public.ts) : 61 thèmes
    // au total. Les 15 thèmes historiques gardent leur plancher de
    // 10 questions ; les chapitres fondamentaux portent au minimum les
    // questions de leur fiche (≥ 5).
    const counts = countByTheme(quizQuestions);
    expect(counts).toHaveLength(61);
    for (const { numero, count } of counts) {
      expect(count, `thème ${numero}`).toBeGreaterThanOrEqual(numero <= 15 ? 10 : 5);
    }
    expect(quizQuestions).toHaveLength(611);
  });

  it('flashcards : aucun thème du programme sans carte', () => {
    const counts = new Map(countByTheme(flashcardsData).map((c) => [c.numero, c.count]));
    for (let theme = 1; theme <= 15; theme += 1) {
      expect(counts.get(theme) ?? 0, `thème ${theme}`).toBeGreaterThan(0);
    }
    expect(flashcardsData).toHaveLength(425);
    const ids = flashcardsData.map((c: Flashcard) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    // Compteur public aligné sur la banque réelle : 425 cartes, pas 418.
    expect(READINESS_TOTALS.flashcards).toBe(425);
    expect(READINESS_TOTALS.flashcards).toBe(flashcardsData.length);
  });

  it('sélection globale stratifiée : 10 questions, 10 thèmes distincts', async () => {
    const actor = premiumUser();
    const session = await createQuizSession(actor, quizInput, deps(null));
    expect(new Set(session.questions.map((q) => q.theme)).size).toBe(10);
  });

  it('balancedByTheme : round-robin, thèmes faibles d’abord, sans doublon', () => {
    const pool = [
      ...Array.from({ length: 30 }, (_, i) => ({ theme: 1, id: `a${i}` })),
      ...Array.from({ length: 2 }, (_, i) => ({ theme: 2, id: `b${i}` })),
      ...Array.from({ length: 2 }, (_, i) => ({ theme: 3, id: `c${i}` })),
    ];
    const picked = balancedByTheme(pool, 6, seededRng(7));
    expect(picked).toHaveLength(6);
    expect(new Set(picked.map((p) => p.id)).size).toBe(6);
    // Les deux thèmes faibles sont servis dans les premiers tours.
    expect(picked.slice(0, 3).filter((p) => p.theme !== 1).length).toBeGreaterThanOrEqual(2);
  });

  it('identifiants publics opaques et stables', () => {
    expect(publicItemId('quiz', 'f15-01')).toMatch(/^[0-9a-f]{16}$/);
    expect(publicItemId('quiz', 'f15-01')).toBe(publicItemId('quiz', 'f15-01'));
    expect(publicItemId('quiz', 'f15-01')).not.toBe(publicItemId('flashcard', 'f15-01'));
  });
});

describe('corrections flashcards 2026-12-23 (cartes -legal, facettes, N/A)', () => {
  it('compteur de cartes jouables : les 425 cartes, dans les trois modes', async () => {
    const actor = premiumUser();
    for (const contentMode of ['mixed', 'materiel', 'moral'] as const) {
      const preview = await previewFlashcardsSession(
        actor,
        { category: 'all', theme: 'all', contentMode },
        deps(null),
      );
      expect(preview.sourceCount, contentMode).toBe(425);
      // Avant ce lot : 272 jouables en mixte/matériel, 266 en moral —
      // les 153 cartes `-legal` échouaient au filtre dans tous les modes.
      expect(preview.playableCount, contentMode).toBe(425);
    }
  });

  it('fc-f12-01 : la GAV de droit commun cite l’art. 63 CPP, pas le régime dérogatoire', () => {
    const card = flashcardsData.find((c) => c.id === 'fc-f12-01')!;
    expect(card.legal).toContain('art. 63 CPP');
    expect(card.legal).not.toContain('706-88');
  });

  it('non-réponses « N/A (…) » : rejetées comme la chaîne exacte', () => {
    expect(isNoAnswer('N/A')).toBe(true);
    expect(isNoAnswer('N/A (mesure d’enquête)')).toBe(true);
    expect(isNoAnswer('N/A (mission institutionnelle)')).toBe(true);
    expect(isNoAnswer('Intention homicide (animus necandi)')).toBe(false);
    expect(isNoAnswer('')).toBe(false);
  });

  it('une carte dont le seul moral est « N/A (…) » n’est pas jouable en mode moral', async () => {
    const bank: Flashcard[] = [
      {
        id: 'fc-test-na',
        theme: 12,
        domaine: 'DPS',
        nom: 'Carte test N/A',
        materiel: [],
        moral: 'N/A (mesure d’enquête)',
        legal: '',
      },
    ];
    const actor = premiumUser();
    const preview = await previewFlashcardsSession(
      actor,
      { category: 'all', theme: 'all', contentMode: 'moral' },
      deps(null, { flashcardBank: bank }),
    );
    expect(preview.playableCount).toBe(0);
  });

  it('carte -legal : facette legal, verso structuré depuis les champs existants', async () => {
    const actor = premiumUser();
    const d = deps(null);
    const deck = await createFlashcardsSession(
      actor,
      { ...flashcardsInput, cardIds: ['fc-f02-vol-legal'] },
      d,
    );
    expect(deck.cards).toHaveLength(1);
    expect(deck.cards[0]!.facet).toBe('legal');
    const verso = revealFlashcard(actor, { sessionToken: deck.sessionToken, cardId: deck.cards[0]!.id }, d);
    expect(verso.facet).toBe('legal');
    expect(verso.richText).toContain('DÉFINITION');
    expect(verso.richText).toContain('CADRE LÉGAL');
    expect(verso.richText).toContain('311-1');
    const card = flashcardsData.find((c) => c.id === 'fc-f02-vol-legal')!;
    expect(legalVerso(card)).toContain(card.definitionCourte!);
  });

  it('scission matériel/moral : chaque mode ne sert que sa partie', async () => {
    const card = flashcardsData.find((c) => c.id === 'fc-f02-vol-mm')!;
    const split = splitMaterielMoral(card);
    expect(split).not.toBeNull();
    expect(split!.materiel).toContain('ÉLÉMENT MATÉRIEL');
    expect(split!.materiel).not.toContain('ÉLÉMENT MORAL');
    expect(split!.moral).toContain('ÉLÉMENT MORAL');
    expect(split!.moral).not.toContain('LA SOUSTRACTION');

    const actor = premiumUser();
    for (const [contentMode, attendu, absent] of [
      ['materiel', 'LA SOUSTRACTION', 'ÉLÉMENT MORAL'],
      ['moral', 'ÉLÉMENT MORAL', 'LA SOUSTRACTION'],
    ] as const) {
      const d = deps(null);
      const deck = await createFlashcardsSession(
        actor,
        { category: 'all', theme: 'all', contentMode, cardIds: ['fc-f02-vol-mm'] },
        d,
      );
      expect(deck.cards).toHaveLength(1);
      expect(deck.cards[0]!.facet).toBe(contentMode);
      const verso = revealFlashcard(
        actor,
        { sessionToken: deck.sessionToken, cardId: deck.cards[0]!.id },
        d,
      );
      expect(verso.richText).toContain(attendu);
      expect(verso.richText).not.toContain(absent);
    }
    // Mode mixte : le verso fusionné complet reste servi.
    const d = deps(null);
    const deck = await createFlashcardsSession(
      actor,
      { ...flashcardsInput, cardIds: ['fc-f02-vol-mm'] },
      d,
    );
    expect(deck.cards[0]!.facet).toBe('materielMoral');
    const verso = revealFlashcard(actor, { sessionToken: deck.sessionToken, cardId: deck.cards[0]!.id }, d);
    expect(verso.richText).toContain('ÉLÉMENT MATÉRIEL');
    expect(verso.richText).toContain('ÉLÉMENT MORAL');
  });

  it('toutes les cartes -mm de la banque sont scindables proprement', () => {
    const mm = flashcardsData.filter((c) => c.materielMoralComplet?.trim());
    expect(mm.length).toBe(153);
    for (const card of mm) {
      expect(splitMaterielMoral(card), card.id).not.toBeNull();
    }
  });
});
