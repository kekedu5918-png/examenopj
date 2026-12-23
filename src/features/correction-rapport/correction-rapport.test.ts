import { describe, expect, it } from 'vitest';

import type { QuotaReservationStore } from '@/lib/quota-reservations';

import {
  CORRECTION_RAPPORT_LIMITS,
  correctionRapportDailyLimit,
  type CorrectionRapportDeps,
  handleCorrectionRapport,
} from './correction-rapport';

class MemoryStore implements QuotaReservationStore {
  slots = new Set<number>();
  released: number[] = [];

  async listSlots() {
    return [...this.slots];
  }
  async claimSlot(_u: string, _k: never, _d: string, slot: number) {
    if (this.slots.has(slot)) return false;
    this.slots.add(slot);
    return true;
  }
  async releaseSlot(_u: string, _k: never, _d: string, slot: number) {
    this.released.push(slot);
    this.slots.delete(slot);
  }
}

const structuredCorrection = JSON.stringify({
  note: 12,
  elements: [
    {
      intitule: 'Éléments à décharge',
      statut: 'absent',
      commentaire: 'Pièce n° 4 (audition du mis en cause) non exploitée : la légitime défense invoquée est omise.',
    },
  ],
  pointsForts: ['Chronologie claire'],
  pointsAmeliorer: ['Rapporter les éléments à décharge'],
  commentaireGeneral: 'Rapport structuré, décharge à compléter.',
});

const okFetch = (async () =>
  new Response(
    JSON.stringify({ choices: [{ message: { content: structuredCorrection } }] }),
    { status: 200, headers: { 'Content-Type': 'application/json' } },
  )) as typeof fetch;

function deps(overrides: Partial<CorrectionRapportDeps> = {}): CorrectionRapportDeps {
  return {
    getUserId: async () => 'user-1',
    hasPremium: async () => true,
    store: new MemoryStore(),
    apiKey: 'sk-test',
    model: 'gpt-4o-mini',
    dailyLimit: 5,
    now: new Date('2026-12-20T10:00:00Z'),
    fetchFn: okFetch,
    ...overrides,
  };
}

function req(body: unknown): Request {
  return new Request('http://localhost/api/correction-rapport', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

const validBody = {
  kind: 'rapport-synthese',
  texte: 'Rapport de synthèse du candidat, faits établis et suites proposées. '.repeat(4),
  contexte: 'Dossier vol aggravé, pièces 1 à 8.',
};

describe('correction rapport IA — Premium, quota, contexte borné, erreurs honnêtes', () => {
  it('succès Premium : correction + usage du jour, slot réservé', async () => {
    const store = new MemoryStore();
    const res = await handleCorrectionRapport(req(validBody), deps({ store }));
    expect(res.status).toBe(200);
    expect(res.body.correction).toContain('12/20');
    expect(res.body.usage).toEqual({ today: 1, limit: 5, remaining: 4 });
    expect(store.slots.size).toBe(1);
  });

  it('sortie structurée alignée sur l’atelier PV : result.elements Rubrique | Statut | Pièce citée', async () => {
    const res = await handleCorrectionRapport(req(validBody), deps());
    expect(res.status).toBe(200);
    const result = res.body.result as {
      note: number;
      elements: { intitule: string; statut: string; commentaire: string }[];
    };
    expect(result.note).toBe(12);
    expect(result.elements).toHaveLength(1);
    expect(result.elements[0]?.statut).toBe('absent');
    expect(result.elements[0]?.commentaire).toContain('Pièce n° 4');
  });

  it('sujet d’atelier : le prompt reçoit les pièces du dossier et le corrigé annoté, correction persistée', async () => {
    const store = new MemoryStore();
    let prompt = '';
    const fetchFn = (async (_url: unknown, init?: { body?: string }) => {
      prompt = String(init?.body ?? '');
      return new Response(
        JSON.stringify({ choices: [{ message: { content: structuredCorrection } }] }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    }) as unknown as typeof fetch;
    const persisted: unknown[] = [];
    const res = await handleCorrectionRapport(
      req({ ...validBody, sujetId: 'sujet-test' }),
      deps({
        store,
        fetchFn,
        getSujetRapport: async () => ({
          id: 'sujet-test',
          titre: 'Affaire TEST',
          contexte: 'Contexte du dossier test.',
          structureAttendue: ['Faits', 'Éléments à décharge'],
          pieces: [
            {
              numero: 'Pièce n° 4',
              type: "PV d'audition du mis en cause",
              contenu: 'CONTENU-PIECE-UNIQUE : le mis en cause invoque la légitime défense.',
            },
          ],
          corrigeAnnote: {
            plan: ['Faits puis décharge'],
            mentionsCles: ['MENTION-CLE-UNIQUE : ne pas omettre la légitime défense invoquée.'],
            pieges: ['Écarter la version du mis en cause'],
            articulation: ['Rapport de synthèse'],
          },
        }),
        persistCorrection: async (entry) => {
          persisted.push(entry);
        },
      }),
    );
    expect(res.status).toBe(200);
    expect(prompt).toContain('CONTENU-PIECE-UNIQUE');
    expect(prompt).toContain('MENTION-CLE-UNIQUE');
    expect(prompt).toContain('Pièces du dossier');
    expect(prompt).toContain('Corrigé annoté du dossier');
    expect(persisted).toHaveLength(1);
    expect(persisted[0]).toMatchObject({ sujetId: 'sujet-test', note: 12 });
  });

  it('sujet inconnu : 404 avant réservation, aucun appel IA', async () => {
    const store = new MemoryStore();
    let fetchCalls = 0;
    const fetchFn = (async () => {
      fetchCalls += 1;
      return new Response('{}', { status: 200 });
    }) as typeof fetch;
    const res = await handleCorrectionRapport(
      req({ ...validBody, sujetId: 'inconnu' }),
      deps({ store, fetchFn, getSujetRapport: async () => undefined }),
    );
    expect(res.status).toBe(404);
    expect(res.body.code).toBe('sujet_not_found');
    expect(fetchCalls).toBe(0);
    expect(store.slots.size).toBe(0);
  });

  it('réponse IA non structurée pour un rapport : 503 et slot libéré, aucune fausse correction', async () => {
    const store = new MemoryStore();
    const fetchFn = (async () =>
      new Response(
        JSON.stringify({ choices: [{ message: { content: 'Note : 12/20 en texte libre.' } }] }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      )) as typeof fetch;
    const res = await handleCorrectionRapport(req(validBody), deps({ store, fetchFn }));
    expect(res.status).toBe(503);
    expect(res.body.result).toBeUndefined();
    expect(store.slots.size).toBe(0);
  });

  it('non connecté 401, non Premium 403, aucun appel IA ni réservation', async () => {
    const store = new MemoryStore();
    let fetchCalls = 0;
    const fetchFn = (async () => {
      fetchCalls += 1;
      return new Response('{}', { status: 200 });
    }) as typeof fetch;

    const anon = await handleCorrectionRapport(
      req(validBody),
      deps({ store, fetchFn, getUserId: async () => null }),
    );
    expect(anon.status).toBe(401);

    const free = await handleCorrectionRapport(
      req(validBody),
      deps({ store, fetchFn, hasPremium: async () => false }),
    );
    expect(free.status).toBe(403);
    expect(free.body.code).toBe('premium_required');
    expect(fetchCalls).toBe(0);
    expect(store.slots.size).toBe(0);
  });

  it('contexte borné : copie ou contexte trop longs rejetés 400, rien tronqué', async () => {
    const store = new MemoryStore();
    const tooLongTexte = await handleCorrectionRapport(
      req({ ...validBody, texte: 'x'.repeat(CORRECTION_RAPPORT_LIMITS.texteMax + 1) }),
      deps({ store }),
    );
    expect(tooLongTexte.status).toBe(400);
    expect(String(tooLongTexte.body.error)).toContain('Rien n\'a été tronqué');

    const tooLongContexte = await handleCorrectionRapport(
      req({ ...validBody, contexte: 'y'.repeat(CORRECTION_RAPPORT_LIMITS.contexteMax + 1) }),
      deps({ store }),
    );
    expect(tooLongContexte.status).toBe(400);
    expect(store.slots.size).toBe(0);
  });

  it('quota journalier : 429 au-delà du plafond, concurrence bornée', async () => {
    const store = new MemoryStore();
    const d = deps({ store, dailyLimit: 2 });
    const results = await Promise.all([
      handleCorrectionRapport(req(validBody), d),
      handleCorrectionRapport(req(validBody), d),
      handleCorrectionRapport(req(validBody), d),
      handleCorrectionRapport(req(validBody), d),
    ]);
    expect(results.filter((r) => r.status === 200)).toHaveLength(2);
    const refused = results.filter((r) => r.status === 429);
    expect(refused).toHaveLength(2);
    expect(refused[0]?.body.usage).toEqual({ today: 2, limit: 2, remaining: 0 });
    expect(store.slots.size).toBe(2);
  });

  it('sans clé IA : 503 honnête avant réservation, quota intact', async () => {
    const store = new MemoryStore();
    const res = await handleCorrectionRapport(req(validBody), deps({ store, apiKey: undefined }));
    expect(res.status).toBe(503);
    expect(res.body.correction).toBeUndefined();
    expect(String(res.body.error)).toContain('quota non consommé');
    expect(store.slots.size).toBe(0);
  });

  it('panne fournisseur : 503, pas de fausse correction, slot libéré', async () => {
    const store = new MemoryStore();
    const fetchFn = (async () =>
      new Response('détail fournisseur secret', { status: 500 })) as typeof fetch;
    const res = await handleCorrectionRapport(req(validBody), deps({ store, fetchFn }));
    expect(res.status).toBe(503);
    expect(res.body.correction).toBeUndefined();
    expect(JSON.stringify(res.body)).not.toContain('secret');
    expect(res.body.usage).toEqual({ today: 0, limit: 5, remaining: 5 });
    expect(store.slots.size).toBe(0);
    expect(store.released).toHaveLength(1);
  });

  it('réponse IA vide : 503 et slot libéré, aucune note inventée', async () => {
    const store = new MemoryStore();
    const fetchFn = (async () =>
      new Response(JSON.stringify({ choices: [{ message: { content: '  ' } }] }), {
        status: 200,
      })) as typeof fetch;
    const res = await handleCorrectionRapport(req(validBody), deps({ store, fetchFn }));
    expect(res.status).toBe(503);
    expect(store.slots.size).toBe(0);
  });

  it('plafond journalier env borné', () => {
    expect(correctionRapportDailyLimit({})).toBe(5);
    expect(correctionRapportDailyLimit({ RAPPORT_CORRECTION_DAILY_LIMIT: '3' })).toBe(3);
    expect(correctionRapportDailyLimit({ RAPPORT_CORRECTION_DAILY_LIMIT: '999' })).toBe(20);
    expect(correctionRapportDailyLimit({ RAPPORT_CORRECTION_DAILY_LIMIT: 'abc' })).toBe(5);
    expect(correctionRapportDailyLimit({ RAPPORT_CORRECTION_DAILY_LIMIT: '0' })).toBe(5);
  });
});
