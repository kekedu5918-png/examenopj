import { describe, expect, it } from 'vitest';

import { INFRACTION_LEGACY_REDIRECTS } from '@/data/infraction-legacy-redirects';
import {
  getInfractionsCatalog,
  parseRecapFilterUrlParam,
  RECAP_FILTER_URL_PARAMS,
} from '@/data/recapitulatif-data';
import {
  buildInfractionSlugMap,
  LEGACY_INFRACTION_SLUG_PATTERN,
  resolveInfractionSlug,
  slugifyInfractionName,
} from '@/utils/infraction-slug';
import { fitSeoDescription, infractionSeoDescription } from '@/utils/seo-description';

describe('slugs publics des fiches infractions', () => {
  const catalog = getInfractionsCatalog();
  const slugMap = buildInfractionSlugMap(catalog);
  const slugs = [...slugMap.values()];

  it('dérive le slug du nom de l’infraction, sans accents ni markdown', () => {
    expect(slugifyInfractionName('**La non-assistance à personne en péril**')).toBe(
      'non-assistance-a-personne-en-peril',
    );
    expect(slugifyInfractionName('**Le meurtre**')).toBe('meurtre');
    expect(slugifyInfractionName('**Les blessures involontaires — ITT > 3 mois**')).toBe(
      'blessures-involontaires-itt-plus-de-3-mois',
    );
  });

  it('produit un slug lisible et unique pour chaque fiche', () => {
    expect(slugs).toHaveLength(catalog.length);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(slug).not.toMatch(LEGACY_INFRACTION_SLUG_PATTERN);
      expect(slug).not.toMatch(/^f\d{2}/);
    }
  });

  it('table de redirections synchronisée avec le catalogue (301 des anciens slugs)', () => {
    expect(INFRACTION_LEGACY_REDIRECTS).toEqual({
      ...Object.fromEntries(slugMap),
      // Ancien doublon homicide routier fusionné : redirection vers la fiche unique.
      'f03-circulation-r4': 'homicide-routier',
    });
    for (const [legacy, readable] of Object.entries(INFRACTION_LEGACY_REDIRECTS)) {
      expect(legacy).toMatch(LEGACY_INFRACTION_SLUG_PATTERN);
      expect(readable).not.toMatch(LEGACY_INFRACTION_SLUG_PATTERN);
    }
  });

  it('résout le slug lisible et signale l’ancien slug codé à rediriger', () => {
    const readable = resolveInfractionSlug(catalog, 'non-assistance-a-personne-en-peril');
    expect(readable?.isLegacy).toBe(false);
    expect(readable?.item.infraction).toContain('non-assistance');

    const legacyId = readable!.item.id;
    const legacy = resolveInfractionSlug(catalog, legacyId);
    expect(legacy?.isLegacy).toBe(true);
    expect(legacy?.slug).toBe('non-assistance-a-personne-en-peril');

    expect(resolveInfractionSlug(catalog, 'infraction-inexistante')).toBeNull();
  });

  it('paramètre récap lisible, ancien code accepté en lecture', () => {
    for (const param of Object.values(RECAP_FILTER_URL_PARAMS)) {
      expect(param).not.toMatch(/^f\d{2}/);
      expect(parseRecapFilterUrlParam(param)).not.toBe('all');
    }
    expect(parseRecapFilterUrlParam('personnes-partie-1')).toBe('f01p1');
    expect(parseRecapFilterUrlParam('f01p1')).toBe('f01p1');
    expect(parseRecapFilterUrlParam('nimporte-quoi')).toBe('all');
  });
});

describe('descriptions SEO des fiches infractions', () => {
  const catalog = getInfractionsCatalog();

  it('uniques, complètes, sans markdown ni troncature', () => {
    const descriptions = catalog.map(infractionSeoDescription);
    expect(new Set(descriptions).size).toBe(descriptions.length);
    for (const description of descriptions) {
      expect(description.length).toBeLessThanOrEqual(160);
      expect(description).not.toContain('**');
      expect(description).not.toContain('…');
      expect(description.endsWith('.')).toBe(true);
    }
  });

  it('fitSeoDescription coupe à une frontière de phrase ou de mot', () => {
    const long = `${'Phrase complète et utile. '.repeat(10)}Fin`;
    const fitted = fitSeoDescription(long);
    expect(fitted.length).toBeLessThanOrEqual(160);
    expect(fitted.endsWith('.')).toBe(true);
    expect(fitted).not.toContain('…');
    expect(fitSeoDescription('**Gras** et *italique*')).toBe('Gras et italique');
  });
});
