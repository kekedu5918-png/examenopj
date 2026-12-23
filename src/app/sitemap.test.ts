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
});
