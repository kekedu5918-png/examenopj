import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Verrouillage des trois corrections factuelles du lot P0-1 (20/12/2026),
 * sourcées sur le texte des articles du code pénal (122-1, 324-2,
 * 421-2-1, 421-5 et 421-6) et le cours officiel de responsabilité pénale
 * pour le principe abolition / altération. Si une ancienne valeur
 * réapparaît (régénération, copier-coller), le test échoue.
 */
const root = process.cwd();
const read = (rel: string) => fs.readFileSync(path.join(root, rel), 'utf8');
const cours = (slug: string) => read(`content/cours/${slug}.md`);
const banque = () =>
  read('src/features/fondamentaux-autotest/banque-serveur-parties-4-6.ts');

describe('Corrections factuelles P0-1 — valeurs verrouillées', () => {
  it('Art. 122-1 al. 2 : peine réduite du tiers, pas des deux tiers', () => {
    const fiche = cours('causes-irresponsabilite-attenuation');
    expect(fiche).not.toContain('réduite des deux tiers');
    expect(fiche).not.toContain('divisée par 2/3');
    expect(fiche).not.toContain('atténuation 2/3');
    expect(fiche).toContain('réduite du tiers');
    expect(fiche).toContain('perpétuité ramenée à 30 ans');
    expect(fiche).toContain('décision spécialement motivée');
    expect(banque()).not.toContain('réduite des deux tiers');
    expect(banque()).toContain('réduite du tiers, perpétuité ramenée à trente ans');
    expect(read('src/data/lecons-chapters.ts')).not.toContain('Peine réduite 1/3');
    expect(read('src/data/lecons-chapters.ts')).toContain('réduite du tiers');
  });

  it('Art. 324-2 : deux cas d’aggravation, aucune circonstance « vulnérable »', () => {
    for (const slug of ['blanchiment-infractions-economiques', 'atteintes-aux-biens']) {
      const fiche = cours(slug);
      expect(fiche, slug).not.toContain('BO, vulnérable');
      expect(fiche, slug).not.toContain('bande organisée, vulnérable');
      expect(fiche, slug).toContain(
        'de façon habituelle ou en utilisant les facilités que procure',
      );
      expect(fiche, slug).toContain('activité professionnelle');
      expect(fiche, slug).toContain('commis en bande organisée');
    }
  });

  it('Art. 421-2-1 / 421-5 / 421-6 : participation et direction distinguées', () => {
    const nation = cours('atteintes-nation-terrorisme');
    const blanchiment = cours('blanchiment-infractions-economiques');
    for (const fiche of [nation, blanchiment, banque()]) {
      expect(fiche).not.toContain('20 ou 30 ans selon');
      expect(fiche).not.toContain('20/30 ans selon');
    }
    // Participation : 10 ans + 225 000 € (421-5), 30 ans + 450 000 € (421-6).
    expect(nation).toContain('10 ans + 225 000 €');
    expect(nation).toContain('(art. 421-5 C. pén.)');
    expect(nation).toContain('30 ans + 450 000 €');
    expect(nation).toContain('(art. 421-6 C. pén.)');
    // Direction ou organisation : 30 ans + 500 000 €, perpétuité + 500 000 € (421-6).
    expect(nation).toContain('**Diriger ou organiser**');
    expect(nation).toContain('30 ans + 500 000 €');
    expect(nation).toContain('perpétuité + 500 000 €');
    expect(nation).toContain('direction : 30 ans, perpétuité si 421-6');
    expect(blanchiment).toContain('direction ou organisation : 30 ans + 500 000 €');
    expect(banque()).toContain('10 ans et 225 000 euros');
    expect(banque()).toContain('Art. 421-2-1, 421-5 et 421-6 C.P.');
  });
});
