/**
 * Lot cap-9 SEO/SSR — A-S2 / A-S3 / A-S5 (garde-fous métadonnées).
 *
 * - A-S3 : suffixe « 2027 » sur les titres des fiches ; marque unique
 *   (jamais doublée par le template du layout) sur pricing, GAV,
 *   fondamentaux et méthodologie.
 * - A-S2 : canonical de /entrainement/recapitulatif -> /infractions.
 * - A-S5 : descriptions inscription/login au tutoiement, chiffres
 *   actuels, canonical propre ; noindex conservé (layout auth).
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import { infractionSeoTitle } from '@/utils/seo-description';

const read = (rel: string) => readFileSync(path.resolve(process.cwd(), rel), 'utf8');

describe('A-S3 — titres des fiches infractions', () => {
  it('suffixe 2027 et article quand il tient', () => {
    const t = infractionSeoTitle({
      infraction: 'Le meurtre',
      legal: 'Art. 221-1 C.P. — Le fait de donner volontairement la mort à autrui',
    });
    expect(t).toBe('Le meurtre — Art. 221-1 C.P. | ExamenOPJ 2027');
  });

  it('une seule occurrence de la marque, longueur maîtrisée', () => {
    const t = infractionSeoTitle({
      infraction: 'Le vol aggravé par deux circonstances',
      legal: 'Art. 311-4 C.P.',
    });
    expect(t.match(/ExamenOPJ/g)).toHaveLength(1);
    expect(t).toContain('2027');
    expect(t.length).toBeLessThanOrEqual(70);
  });
});

describe('A-S3 — marque dédupliquée (titres absolus)', () => {
  const files = [
    'src/app/pricing/page.tsx',
    'src/app/methodologie/page.tsx',
    'src/app/fondamentaux/[slug]/page.tsx',
    'src/app/fondamentaux/garde-a-vue-audition-libre/page.tsx',
  ];
  for (const rel of files) {
    it(rel, () => {
      expect(read(rel)).toContain('absolute');
    });
  }

  it('pricing : titre final exact, marque unique', () => {
    expect(read('src/app/pricing/page.tsx')).toContain("'Tarifs | ExamenOPJ 2027'");
  });
});

describe('A-S2 — canonical du récapitulatif', () => {
  it('pointe vers /infractions', () => {
    const src = read('src/app/entrainement/recapitulatif/page.tsx');
    expect(src).toContain("alternates: { canonical: '/infractions' }");
  });
});

describe('A-S5 — métadonnées inscription / login', () => {
  for (const rel of ['src/app/(auth)/login/page.tsx', 'src/app/(auth)/inscription/page.tsx']) {
    it(rel, () => {
      const src = read(rel);
      expect(src).toContain('export const metadata');
      expect(src).toContain('tu');
      expect(src).not.toContain('Préparez');
      expect(src).not.toContain('200+ questions');
    });
  }

  it('canonicals propres et noindex conservé via le layout auth', () => {
    expect(read('src/app/(auth)/login/page.tsx')).toContain("canonical: '/login'");
    expect(read('src/app/(auth)/inscription/page.tsx')).toContain("canonical: '/inscription'");
    expect(read('src/app/(auth)/layout.tsx')).toContain('index: false');
  });
});
