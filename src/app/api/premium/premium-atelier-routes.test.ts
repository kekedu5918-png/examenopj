import { readFileSync } from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { hasPremiumAccess } = vi.hoisted(() => ({ hasPremiumAccess: vi.fn() }));

vi.mock('@/features/account/controllers/has-premium-access', () => ({
  hasPremiumAccess,
}));

import { GET as getAtelierPv } from './atelier-pv/route';
import { GET as getRapportSynthese } from './rapport-synthese/route';

describe('routes Premium ateliers PV / rapport de synthèse', () => {
  beforeEach(() => {
    hasPremiumAccess.mockReset();
  });

  it('atelier-pv : 403 sans droit Premium, aucun contenu, no-store', async () => {
    hasPremiumAccess.mockResolvedValue(false);
    const res = await getAtelierPv();
    expect(res.status).toBe(403);
    expect(res.headers.get('cache-control')).toContain('no-store');
    const body = (await res.json()) as Record<string, unknown>;
    expect(body.sujets).toBeUndefined();
    expect(body.modeles).toBeUndefined();
  });

  it('atelier-pv : 200 avec droit Premium (sujets + modèles), no-store', async () => {
    hasPremiumAccess.mockResolvedValue(true);
    const res = await getAtelierPv();
    expect(res.status).toBe(200);
    expect(res.headers.get('cache-control')).toContain('no-store');
    const body = (await res.json()) as { sujets: unknown[]; modeles: unknown[] };
    expect(body.sujets).toHaveLength(15);
    expect(body.modeles).toHaveLength(40);
    // Aucun repère interne de classement dans le payload servi.
    expect(JSON.stringify(body)).not.toContain('"fascicule"');
  });

  it('rapport-synthese : 403 sans droit Premium, aucun contenu, no-store', async () => {
    hasPremiumAccess.mockResolvedValue(false);
    const res = await getRapportSynthese();
    expect(res.status).toBe(403);
    expect(res.headers.get('cache-control')).toContain('no-store');
    const body = (await res.json()) as Record<string, unknown>;
    expect(body.sujets).toBeUndefined();
  });

  it('rapport-synthese : 200 avec droit Premium, pièces converties côté serveur', async () => {
    hasPremiumAccess.mockResolvedValue(true);
    const res = await getRapportSynthese();
    expect(res.status).toBe(200);
    expect(res.headers.get('cache-control')).toContain('no-store');
    const body = (await res.json()) as {
      sujets: { pieces: unknown[]; piecesModeles: { corps: unknown[] }[] }[];
    };
    expect(body.sujets).toHaveLength(6);
    expect(JSON.stringify(body)).not.toContain('"fascicule"');
    for (const sujet of body.sujets) {
      expect(sujet.piecesModeles).toHaveLength(sujet.pieces.length);
      for (const modele of sujet.piecesModeles) {
        expect(modele.corps.length).toBeGreaterThan(0);
      }
    }
  });
});

/**
 * Garde-fou statique : les clients des ateliers (bundle public) ne doivent
 * importer aucune donnée Premium en valeur — types uniquement — et les
 * pages ne doivent pas importer les sujets dans le rendu serveur.
 */
describe('absence de données Premium dans les clients des ateliers', () => {
  const read = (rel: string) => readFileSync(path.resolve(process.cwd(), rel), 'utf8');

  const clients = [
    'src/components/redaction-pv/RedactionPVAtelierClient.tsx',
    'src/components/rapport-synthese/RapportSyntheseAtelierClient.tsx',
  ];

  it.each(clients)('%s : aucun import de valeur depuis @/data', (file) => {
    const src = read(file);
    const dataImports = src
      .split('\n')
      .filter((line) => /from\s+'@\/data\//.test(line));
    for (const line of dataImports) {
      expect(line.trim()).toMatch(/^import type /);
    }
    expect(src).not.toMatch(/SUJETS_REDACTION_PV|SUJETS_RAPPORT_SYNTHESE|MODELES_PV/);
  });

  it('rapport : plus de DossierPiecesAccordion (tirait plainte-sdcp-shared)', () => {
    const src = read('src/components/rapport-synthese/RapportSyntheseAtelierClient.tsx');
    expect(src).not.toContain('DossierPiecesAccordion');
    expect(src).not.toContain('piece-jointe-to-modele');
  });

  it('pages ateliers : aucun import @/data, ModesSection réservée Premium', () => {
    const pvPage = read('src/app/entrainement/redaction-pv/page.tsx');
    expect(pvPage).not.toMatch(/from\s+'@\/data\//);

    const rapportPage = read('src/app/entrainement/rapport-synthese/page.tsx');
    expect(rapportPage).not.toMatch(/from\s+'@\/data\//);
    expect(rapportPage).toContain('{ok ? <RapportSyntheseModesSection /> : null}');
  });
});
