import { beforeEach, describe, expect, it, vi } from 'vitest';

const { hasPremiumAccess, getSession, upsert } = vi.hoisted(() => ({
  hasPremiumAccess: vi.fn(),
  getSession: vi.fn(),
  upsert: vi.fn(),
}));

vi.mock('@/features/account/controllers/has-premium-access', () => ({
  hasPremiumAccess,
}));
vi.mock('@/features/account/controllers/get-session', () => ({
  getSession,
}));
vi.mock('@/libs/supabase/supabase-server-client', () => ({
  createSupabaseServerClient: async () => ({
    from: () => ({ upsert }),
  }),
}));

import { POST } from './route';

function post(body: unknown): Request {
  return new Request('http://localhost/api/premium/examen-blanc', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

const COPIE_LONGUE = 'Introduction. '.repeat(20);

describe('route Premium examen blanc — corrigé après soumission', () => {
  beforeEach(() => {
    hasPremiumAccess.mockReset();
    getSession.mockReset();
    upsert.mockReset();
    getSession.mockResolvedValue({ user: { id: 'user-1' } });
    upsert.mockResolvedValue({ error: null });
  });

  it('403 sans droit Premium, aucun corrigé, no-store', async () => {
    hasPremiumAccess.mockResolvedValue(false);
    const res = await POST(
      post({ action: 'submit', sujetId: 'jeu2-ecrit-1', redaction: COPIE_LONGUE, reponsesJury: {} }),
    );
    expect(res.status).toBe(403);
    expect(res.headers.get('cache-control')).toContain('no-store');
    const body = (await res.json()) as Record<string, unknown>;
    expect(body.correction).toBeUndefined();
    expect(upsert).not.toHaveBeenCalled();
  });

  it('copie trop courte : 422, aucun corrigé livré', async () => {
    hasPremiumAccess.mockResolvedValue(true);
    const res = await POST(
      post({ action: 'submit', sujetId: 'jeu2-ecrit-1', redaction: 'Trop court.', reponsesJury: {} }),
    );
    expect(res.status).toBe(422);
    const body = (await res.json()) as Record<string, unknown>;
    expect(body.correction).toBeUndefined();
  });

  it('soumission valide : grille sur 20, corrigé et sauvegarde compte', async () => {
    hasPremiumAccess.mockResolvedValue(true);
    const res = await POST(
      post({ action: 'submit', sujetId: 'jeu2-ecrit-1', redaction: COPIE_LONGUE, reponsesJury: {} }),
    );
    expect(res.status).toBe(200);
    expect(res.headers.get('cache-control')).toContain('no-store');
    const body = (await res.json()) as {
      correction: { grille: { points: number }[]; corrige: unknown[]; autoEvaluation: string[] };
      savedAccount: boolean;
      submittedAt: string;
    };
    expect(body.correction.grille.reduce((sum, g) => sum + g.points, 0)).toBe(20);
    expect(body.correction.corrige.length).toBeGreaterThanOrEqual(2);
    expect(body.correction.autoEvaluation.length).toBeGreaterThanOrEqual(6);
    expect(body.savedAccount).toBe(true);
    expect(body.submittedAt).toBeTruthy();
    expect(upsert).toHaveBeenCalledWith(
      expect.objectContaining({ user_id: 'user-1', sujet_id: 'jeu2-ecrit-1' }),
      expect.objectContaining({ onConflict: 'user_id,sujet_id' }),
    );
  });

  it('oral : les attendus du jury ne sont livrés qu’à la soumission', async () => {
    hasPremiumAccess.mockResolvedValue(true);
    const res = await POST(
      post({
        action: 'submit',
        sujetId: 'jeu2-oral',
        redaction: COPIE_LONGUE,
        reponsesJury: { 'j2o-q1': 'La bascule a lieu à 9 h 40.' },
      }),
    );
    expect(res.status).toBe(200);
    const body = (await res.json()) as {
      correction: { juryAttendus: { id: string; attendu: string }[] };
    };
    expect(body.correction.juryAttendus.length).toBeGreaterThanOrEqual(6);
    for (const attendu of body.correction.juryAttendus) {
      expect(attendu.attendu.trim().length).toBeGreaterThan(0);
    }
  });

  it('sauvegarde compte indisponible : soumission quand même honorée, signalée', async () => {
    hasPremiumAccess.mockResolvedValue(true);
    upsert.mockResolvedValue({ error: { message: 'relation does not exist' } });
    const res = await POST(
      post({ action: 'submit', sujetId: 'ecrit-1', redaction: COPIE_LONGUE, reponsesJury: {} }),
    );
    expect(res.status).toBe(200);
    const body = (await res.json()) as { correction?: unknown; savedAccount: boolean };
    expect(body.correction).toBeDefined();
    expect(body.savedAccount).toBe(false);
  });

  it('nouvelle tentative : la sauvegarde efface la soumission côté compte', async () => {
    hasPremiumAccess.mockResolvedValue(true);
    const res = await POST(
      post({
        action: 'save',
        sujetId: 'ecrit-1',
        redaction: COPIE_LONGUE,
        reponsesJury: {},
        submitted: false,
      }),
    );
    expect(res.status).toBe(200);
    expect(upsert).toHaveBeenCalledWith(
      expect.objectContaining({ sujet_id: 'ecrit-1', submitted_at: null }),
      expect.objectContaining({ onConflict: 'user_id,sujet_id' }),
    );
  });

  it('sujet inconnu : 404, aucun corrigé', async () => {
    hasPremiumAccess.mockResolvedValue(true);
    const res = await POST(
      post({ action: 'submit', sujetId: 'inconnu', redaction: COPIE_LONGUE, reponsesJury: {} }),
    );
    expect(res.status).toBe(404);
    const body = (await res.json()) as Record<string, unknown>;
    expect(body.correction).toBeUndefined();
  });
});
