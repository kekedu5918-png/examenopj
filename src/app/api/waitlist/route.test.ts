/** @vitest-environment node */

/**
 * Cap-9 A-L2/A-C1 — la waitlist n'expose plus de compteur public :
 * pas de handler GET, aucune réponse POST ne contient `count`, et le
 * placement (`source`) est transmis à l'insertion.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

const insert = vi.fn(async () => ({ error: null }));
vi.mock('@/libs/supabase/supabase-admin', () => ({
  getSupabaseAdminClient: () => ({ from: () => ({ insert }) }),
}));

import { POST } from './route';

function req(body: unknown) {
  return new Request('http://localhost/api/waitlist', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

describe('/api/waitlist', () => {
  it("n'exporte aucun handler GET (compteur public fermé)", () => {
    const src = readFileSync(join(process.cwd(), 'src/app/api/waitlist/route.ts'), 'utf8');
    expect(src).not.toMatch(/export async function GET/);
    expect(src).not.toContain('count');
  });

  it('POST insère avec la source du placement et ne renvoie aucun compteur', async () => {
    const res = await POST(req({ email: 'Candidat@Example.fr', source: 'pricing' }));
    expect(res.status).toBe(200);
    const json = (await res.json()) as Record<string, unknown>;
    expect(json).toEqual({ ok: true });
    expect(insert).toHaveBeenCalledWith({ email: 'candidat@example.fr', source: 'pricing' });
  });

  it('POST sans source retombe sur examen-blanc ; e-mail invalide = 400', async () => {
    const res = await POST(req({ email: 'a@b.fr' }));
    expect(res.status).toBe(200);
    expect(insert).toHaveBeenLastCalledWith({ email: 'a@b.fr', source: 'examen-blanc' });
    const bad = await POST(req({ email: 'pas-un-email' }));
    expect(bad.status).toBe(400);
  });
});
