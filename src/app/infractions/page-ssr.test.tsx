/** @vitest-environment jsdom */

/**
 * Lot cap-9 SEO/SSR — A-S1 (garde-fou).
 *
 * Régression mesurée le 2026-12-23 (AUDIT-4) : le HTML servi de
 * /infractions ne contenait que « Chargement… » — 0 nom de fiche, 0 lien,
 * 0 Hn — à cause du bailout CSR provoqué par `useSearchParams` dans
 * InfractionsPageClient / ViewToggle, derrière un Suspense.
 *
 * Ce test rend la page côté « serveur » (renderToString : aucun effet
 * ne s'exécute, comme le HTML initial) et ÉCHOUE si le sommaire complet
 * n'y figure pas : h1, noms des fiches et liens vers chaque fiche.
 */

import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

vi.mock('@/features/infractions/actions/infraction-mastery-actions', () => ({
  setInfractionMasteryAction: vi.fn(async () => ({ ok: true })),
  syncInfractionMasteryAction: vi.fn(async () => ({ mode: 'visitor', ids: [] })),
}));

import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { buildInfractionSlugMap, plainInfractionName } from '@/utils/infraction-slug';

import InfractionsPage from './page';

describe('/infractions — HTML initial (SSR)', () => {
  const html = renderToString(<InfractionsPage />);
  const catalog = getInfractionsCatalog();
  const slugMap = buildInfractionSlugMap(catalog);

  it('ne contient plus le fallback « Chargement… »', () => {
    expect(html).not.toContain('Chargement…');
  });

  it('contient le h1 du sommaire', () => {
    expect(html).toMatch(/<h1[^>]*>Infractions<\/h1>/);
  });

  it('contient le nom et le lien de CHACUNE des fiches du catalogue', () => {
    expect(catalog.length).toBeGreaterThan(100);
    // Texte visible du HTML : balises retirées, entités décodées — les
    // noms riches (FlashcardRichText) sont segmentés en <span>/<strong>
    // dans le HTML brut, ils redeviennent contigus dans le texte.
    const texte = html
      .replace(/<[^>]+>/g, '')
      .replace(/&#x27;/g, "'")
      .replace(/&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&')
      .replace(/\s+/g, ' ');
    for (const item of catalog) {
      const slug = slugMap.get(item.id);
      expect(slug, `slug manquant pour ${item.id}`).toBeTruthy();
      expect(html, `lien absent pour ${slug}`).toContain(`href="/infractions/${slug}"`);
      expect(texte, `nom absent pour ${slug}`).toContain(
        plainInfractionName(item.infraction).replace(/\s+/g, ' '),
      );
    }
  });

  it('contient au moins autant de liens de fiches que de fiches au catalogue', () => {
    const liens = html.match(/href="\/infractions\/[^"]+"/g) ?? [];
    expect(liens.length).toBeGreaterThanOrEqual(catalog.length);
  });

  it('aucun useSearchParams dans l’arbre de la page (cause du bailout CSR)', async () => {
    const { readFileSync } = await import('node:fs');
    const path = await import('node:path');
    for (const rel of [
      'src/app/infractions/page.tsx',
      'src/components/infractions/InfractionsPageClient.tsx',
      'src/components/infractions/ViewToggle.tsx',
    ]) {
      const src = readFileSync(path.resolve(process.cwd(), rel), 'utf8');
      expect(src, rel).not.toMatch(/from 'next\/navigation'[^;]*useSearchParams/);
      expect(src, rel).not.toContain('useSearchParams()');
    }
  });
});
