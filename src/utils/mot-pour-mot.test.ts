import { describe, expect, it } from 'vitest';

import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { extractMotPourMotSegments, getMotPourMot, motPourMotCoverage } from '@/utils/mot-pour-mot';
import { toPublicInfractionsCatalog } from '@/utils/public-infractions-catalog';

describe('extractMotPourMotSegments', () => {
  it('garde les segments en gras et écarte le détail en minuscules', () => {
    expect(
      extractMotPourMotSegments(
        '**OBLIGATION PARTICULIÈRE DE PRUDENCE** / **EXPOSITION DIRECTE AU RISQUE**',
      ),
    ).toEqual(['OBLIGATION PARTICULIÈRE DE PRUDENCE', 'EXPOSITION DIRECTE AU RISQUE']);
    expect(
      extractMotPourMotSegments('Six situations (art. 225-2) / **LES MOTIFS DISCRIMINATOIRES** / **UNE VICTIME**'),
    ).toEqual(['LES MOTIFS DISCRIMINATOIRES', 'UNE VICTIME']);
  });

  it('garde les formulations en capitales sans marqueur gras (convention des PDF)', () => {
    expect(extractMotPourMotSegments("LA SOUSTRACTION / LA CHOSE / D'AUTRUI")).toEqual([
      'LA SOUSTRACTION',
      'LA CHOSE',
      "D'AUTRUI",
    ]);
  });

  it('écarte les sous-points en minuscules des fiches détaillées', () => {
    expect(
      extractMotPourMotSegments('**LA PRODUCTION ILLICITE**\n- La production\n- La fabrication\n**DE STUPÉFIANTS**'),
    ).toEqual(['LA PRODUCTION ILLICITE', 'DE STUPÉFIANTS']);
  });

  it('ne fabrique rien quand il n’y a ni gras ni capitales', () => {
    expect(extractMotPourMotSegments('une formulation ordinaire sans mise en évidence')).toEqual([]);
    expect(extractMotPourMotSegments('')).toEqual([]);
  });
});

describe('couverture mot pour mot du catalogue', () => {
  it('couvre la quasi-totalité des fiches avec matériel et moral', () => {
    const catalog = toPublicInfractionsCatalog(getInfractionsCatalog());
    const coverage = motPourMotCoverage(catalog);
    // Chiffres vérifiés le 2026-12-20 sur les 168 fiches (homicide routier fusionné).
    expect(coverage.total).toBe(168);
    expect(coverage.complete).toBe(166);
    expect(coverage.partial).toBe(2);
    expect(coverage.missing).toBe(0);
  });

  it('le vol donne ses formulations exactes des tableaux', () => {
    const catalog = toPublicInfractionsCatalog(getInfractionsCatalog());
    const vol = catalog.find((i) => i.infraction.includes('Le vol'));
    expect(vol).toBeDefined();
    const m = getMotPourMot(vol!);
    expect(m.materiel).toContain('LA SOUSTRACTION');
    expect(m.moral.join(' ')).toContain('CONSCIENCE DE SOUSTRAIRE');
  });
});
