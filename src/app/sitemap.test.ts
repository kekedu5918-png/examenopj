import { describe, expect, it } from 'vitest';

import sitemap from './sitemap';

describe('sitemap', () => {
  it("inclut l'atterrissage entraînement indexable, pas les outils noindex", async () => {
    const entries = await sitemap();
    const urls = entries.map((e) => new URL(e.url).pathname);
    expect(urls).toContain('/entrainement');
    expect(urls).toContain('/entrainement/redaction-pv');
    expect(urls).not.toContain('/entrainement/quiz');
    expect(urls).not.toContain('/entrainement/flashcards');
    expect(urls).not.toContain('/entrainement/examen-blanc');
  });

  it('inclut les pages légales, dont la politique de confidentialité', async () => {
    const entries = await sitemap();
    const urls = entries.map((e) => new URL(e.url).pathname);
    expect(urls).toContain('/mentions-legales');
    expect(urls).toContain('/cgv');
    expect(urls).toContain('/politique-de-confidentialite');
  });

  it('lastModified réel : jamais la date du jour, fiches datées par leur frontmatter', async () => {
    const entries = await sitemap();
    const today = new Date().toISOString().slice(0, 10);
    for (const e of entries) {
      if (e.lastModified) {
        const iso = new Date(e.lastModified).toISOString().slice(0, 10);
        // Seules les fiches réellement mises à jour le 2026-12-20 portent cette date.
        if (iso === today) {
          expect(new URL(e.url).pathname).toMatch(
            /stupefiants-usage|delits-circulation-routiere|homicide-routier|grand-exces-de-vitesse/,
          );
        }
      }
    }
    const usage = entries.find((e) => e.url.endsWith('/fondamentaux/stupefiants-usage'));
    expect(new Date(usage!.lastModified!).toISOString().slice(0, 10)).toBe('2026-12-20');
    const homicide = entries.filter((e) => e.url.includes('homicide-routier'));
    expect(homicide).toHaveLength(1);
  });

  it('lastmod réels uniquement : la date fictive de masse 2025-12-01 n’apparaît plus jamais', async () => {
    const entries = await sitemap();
    for (const e of entries) {
      if (e.lastModified) {
        expect(new Date(e.lastModified).toISOString().slice(0, 10)).not.toBe('2025-12-01');
      }
    }
  });

  it('lastmod présent quand une date réelle existe (mises à jour documentées du 2026-12-20)', async () => {
    const entries = await sitemap();
    const byPath = new Map(entries.map((e) => [new URL(e.url).pathname, e]));
    for (const p of [
      '/fondamentaux/stupefiants-usage',
      '/fondamentaux/delits-circulation-routiere',
      '/infractions/homicide-routier',
      '/infractions/grand-exces-de-vitesse',
    ]) {
      const entry = byPath.get(p);
      expect(entry, p).toBeDefined();
      expect(new Date(entry!.lastModified!).toISOString().slice(0, 10)).toBe('2026-12-20');
    }
  });

  it('lastmod omis quand les données ne portent aucune date réelle propre au contenu', async () => {
    const entries = await sitemap();
    const byPath = new Map(entries.map((e) => [new URL(e.url).pathname, e]));
    // Fiche fondamentaux dont le frontmatter porte la date de masse 2025-12-01.
    expect(byPath.get('/fondamentaux/garde-a-vue')!.lastModified).toBeUndefined();
    // Fiche infraction sans mise à jour documentée : le catalogue n’a pas de date par fiche.
    const infractions = entries.filter((e) => /^\/infractions\/.+/.test(new URL(e.url).pathname));
    const sansDate = infractions.filter((e) => !e.url.includes('homicide-routier') && !e.url.includes('grand-exces-de-vitesse'));
    expect(sansDate.length).toBeGreaterThan(100);
    for (const e of sansDate) expect(e.lastModified).toBeUndefined();
    // Pages statiques et enquêtes : pas de date fiable, lastmod omis.
    expect(byPath.get('/')!.lastModified).toBeUndefined();
    expect(byPath.get('/pricing')!.lastModified).toBeUndefined();
  });
});
