/** @vitest-environment jsdom */

/**
 * Garde-fous SSR de /infractions.
 *
 * Régression historique mesurée le 2026-12-23 (AUDIT-4) : le HTML servi
 * ne contenait que « Chargement… » à cause du bailout CSR provoqué par
 * `useSearchParams`. Ce risque reste verrouillé ici.
 *
 * Direction A renforcée (2026-12-28) : le rendu initial ne contient
 * volontairement plus les 168 fiches. Le serveur rend directement la
 * première fenêtre de 30 fiches, triées par priorité d'examen puis par
 * ordre du catalogue. Il n'y a donc plus de catalogue complet rendu
 * puis contracté à l'hydratation (reflux 168 → 30).
 */

import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

vi.mock('@/features/infractions/actions/infraction-mastery-actions', () => ({
  setInfractionMasteryAction: vi.fn(async () => ({ ok: true })),
  syncInfractionMasteryAction: vi.fn(async () => ({ mode: 'visitor', ids: [] })),
}));

import { PRIORITE_ORDER } from '@/data/infractions-public';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { enrichInfractionCatalog } from '@/utils/enrich-infractions-catalog';
import { abbreviateCardSegment } from '@/utils/infraction-display-derive';
import { plainInfractionName } from '@/utils/infraction-slug';
import { toPublicInfractionSummaryCatalog } from '@/utils/public-infractions-catalog';

import InfractionsPage from './page';

describe('/infractions — HTML initial (SSR)', () => {
  const html = renderToString(<InfractionsPage />);
  const rawCatalog = getInfractionsCatalog();
  const publicCatalog = toPublicInfractionSummaryCatalog(
    enrichInfractionCatalog(rawCatalog),
    rawCatalog,
  );
  const expectedFirstWindow = [...publicCatalog]
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      const pa = PRIORITE_ORDER[a.item.priorite ?? 'secours'];
      const pb = PRIORITE_ORDER[b.item.priorite ?? 'secours'];
      return pa === pb ? a.index - b.index : pa - pb;
    })
    .slice(0, 30)
    .map(({ item }) => item);
  const texte = html
    .replace(/<[^>]+>/g, '')
    .replace(/&#x27;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ');

  it('ne contient plus le fallback « Chargement… »', () => {
    expect(html).not.toContain('Chargement…');
  });

  it('contient le h1 du sommaire', () => {
    expect(html).toMatch(/<h1[^>]*>Infractions<\/h1>/);
  });

  it('rend directement 30 cartes : les fiches prioritaires d’abord', () => {
    const cards = html.match(/data-testid="infraction-card"/g) ?? [];
    expect(cards).toHaveLength(30);
    expect(expectedFirstWindow).toHaveLength(30);
    expect(expectedFirstWindow.slice(0, 15).every((item) => (item.priorite ?? 'secours') === 'core')).toBe(true);
    for (const item of expectedFirstWindow) {
      expect(html, `lien absent pour ${item.slug}`).toContain(`href="/infractions/${item.slug}"`);
      expect(texte, `nom absent pour ${item.slug}`).toContain(
        plainInfractionName(item.infraction).replace(/\s+/g, ' '),
      );
    }
  });

  it('chaque carte de la première fenêtre affiche ses segments par cœur et son accès Par cœur (direction A)', () => {
    const blocks = html.match(/data-testid="infraction-card-par-coeur"/g) ?? [];
    expect(blocks).toHaveLength(30);
    const links = html.match(/data-testid="infraction-card-par-coeur-link"/g) ?? [];
    expect(links).toHaveLength(30);
    for (const item of expectedFirstWindow) {
      // Segments de la fiche, étiquetés sur la carte en forme abrégée
      // (ajustement cartes abrégées du 2026-12-29 : dérivation mécanique
      // des segments mot pour mot, gardée par infraction-card-segments).
      const segments = [...(item.motPourMot?.materiel ?? []), ...(item.motPourMot?.moral ?? [])];
      expect(segments.length, `segments manquants pour ${item.id}`).toBeGreaterThan(0);
      expect(texte).toContain(abbreviateCardSegment(segments[0]!).replace(/\s+/g, ' '));
      // Lien profond Par cœur ciblé sur cette fiche.
      expect(html).toContain(
        `href="/infractions?vue=mot-pour-mot&amp;focus=${item.slug}"`,
      );
    }
    // La ligne d'essentiel (définition) a cédé la place sur les cartes.
    expect(html.match(/data-testid="infraction-card-essentiel"/g) ?? []).toHaveLength(0);
  });

  it('ne rend pas le reste du catalogue dans le HTML initial', () => {
    const liens = [...html.matchAll(/href="\/infractions\/([^"]+)"/g)]
      .map((match) => match[1]!)
      .filter((capture) => !capture.startsWith('?'));
    const uniqueLiens = new Set(liens);
    expect(uniqueLiens.size).toBe(30);
    for (const item of expectedFirstWindow) expect(uniqueLiens.has(item.slug)).toBe(true);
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
