import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { HOME_PAGE_FAQ_ITEMS } from '@/data/home-faq';

/**
 * Verrouillage « confiance visible » : aucune fuite technique, aucune date
 * périmée, aucune note interne, descriptions SEO uniques et non tronquées.
 */
function read(path: string): string {
  return readFileSync(path, 'utf8');
}

describe('confiance visible', () => {
  it('contact : aucune variable d’environnement affichée', () => {
    const page = read('src/app/contact/page.tsx');
    expect(page).not.toMatch(/NEXT_PUBLIC_[A-Z_]+(?![A-Z_]*\s*[?=])/);
    expect(page).not.toContain('variable d&apos;environnement');
    expect(page).not.toContain('variable d’environnement');
    // Le nom de la variable ne doit apparaître que dans le code serveur, jamais dans le JSX rendu.
    const jsx = page.slice(page.indexOf('return ('));
    expect(jsx).not.toContain('NEXT_PUBLIC');
    expect(jsx).not.toContain('process.env');
  });

  it('CGV et mentions : pas de note interne, pas de date périmée, offres exactes', () => {
    const cgv = read('src/app/cgv/page.tsx');
    const mentions = read('src/app/mentions-legales/page.tsx');
    for (const page of [cgv, mentions]) {
      expect(page).not.toContain('Document type');
      expect(page).not.toContain('avant mise en production');
      expect(page).not.toContain('avril 2026');
      expect(page).toContain('décembre 2026');
    }
    expect(cgv).toContain('4,99 € TTC par mois');
    expect(cgv).toContain('30 € TTC');
    expect(cgv).toContain('12 mois');
    expect(cgv).toContain('14 jours');
    expect(cgv).toContain('remboursement intégral');
    // Aucune identité inventée : les champs passent par LEGAL_IDENTITY.
    expect(mentions).not.toContain('Entrepreneur individuel');
    expect(mentions).not.toContain('Paris, France');
    expect(mentions).toContain('LEGAL_IDENTITY.siren');
    expect(cgv).toContain('LEGAL_IDENTITY.mediateur');
  });

  it('dates : pas de « avril 2026 » affiché, FAQ alignée sur les examens 2027', () => {
    const site = read('src/constants/site.ts');
    expect(site).not.toContain("'2026-04-08'");
    const faq = HOME_PAGE_FAQ_ITEMS.map((i) => `${i.question} ${i.answer}`).join('\n');
    expect(faq).toContain('8 janvier 2027');
    expect(faq).toContain('juin 2027');
    expect(faq).not.toMatch(/pas encore publiée|non publiée/);
    // Conditions d'accès : art. A. 13 CPP (arrêté du 10 mars 2026) — dès la
    // nomination comme gardien de la paix stagiaire, sans condition d'ancienneté.
    expect(faq).toContain('dès leur nomination en qualité de gardiens de la paix stagiaires');
    expect(faq).not.toContain('casier judiciaire vierge');
    expect(faq).not.toContain('3 ans de services effectifs');
  });

  it('middleware : anciens slugs infractions redirigés en 301', () => {
    const middleware = read('src/middleware.ts');
    expect(middleware).toContain('INFRACTION_LEGACY_REDIRECTS');
    expect(middleware).toContain('NextResponse.redirect(url, 301)');
  });

  it('fiche directe : markdown rendu, pas de slug codé dans les liens', () => {
    const page = read('src/app/infractions/[slug]/page.tsx');
    expect(page).toContain('RecapBulletCell');
    expect(page).toContain('FlashcardRichText');
    expect(page).not.toContain('line-clamp');
    expect(page).not.toContain('item.id}');
    expect(page).not.toMatch(/\.slice\(0, \d+\)/);
  });

  it('descriptions des fiches fondamentaux : uniques, complètes, sans markdown', () => {
    const dir = 'content/cours';
    const descriptions = readdirSync(dir)
      .filter((f) => f.endsWith('.md'))
      .map((f) => {
        const text = read(join(dir, f));
        const match = text.match(/^description: >-?\n((?:[ ]+.*\n)+)/m);
        expect(match, f).not.toBeNull();
        return match![1]!
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean)
          .join(' ');
      });
    expect(descriptions.length).toBeGreaterThanOrEqual(46);
    expect(new Set(descriptions).size).toBe(descriptions.length);
    for (const description of descriptions) {
      expect(description.length).toBeLessThanOrEqual(160);
      expect(description).not.toContain('**');
      expect(description).not.toContain('…');
      expect(description.endsWith('.')).toBe(true);
    }
  });

  it('descriptions des épreuves : uniques et complètes', () => {
    const descriptions = ['epreuve-1', 'epreuve-2', 'epreuve-3'].map((slug) => {
      const match = read(`content/epreuves/${slug}.md`).match(/^description: "([^"]+)"/m);
      expect(match, slug).not.toBeNull();
      return match![1]!;
    });
    expect(new Set(descriptions).size).toBe(3);
    for (const description of descriptions) {
      expect(description.length).toBeGreaterThan(80);
      expect(description.length).toBeLessThanOrEqual(160);
    }
  });
});
