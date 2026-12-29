import { describe, expect, it } from 'vitest';

import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { enrichInfractionCatalog } from '@/utils/enrich-infractions-catalog';
import {
  abbreviateCardSegment,
  abbreviateCardSegments,
} from '@/utils/infraction-display-derive';
import { toPublicInfractionSummaryCatalog } from '@/utils/public-infractions-catalog';

/**
 * Garde de l'ajustement « cartes abrégées » (validé par Kevin le
 * 2026-12-29 pour le push groupé accueil + infractions).
 *
 * Les cartes de /infractions affichent une forme courte des segments
 * « mot pour mot », dérivée mécaniquement (`abbreviateCardSegment`)
 * des segments publics — la MÊME source unique que le héros de fiche
 * et le mode Par cœur (garde B1 de `infractions-segments-garde`).
 * Cette garde verrouille, sur les 168 fiches :
 *  - l'inventaire : la forme carte compte exactement le même nombre
 *    de segments, dans le même ordre, que la source ;
 *  - la dérivation : chaque forme carte est en minuscules, sans
 *    marqueur `**`, pas plus longue que sa source, et commence par le
 *    même premier mot que sa source (aucune invention de contenu) ;
 *  - le cas de référence (le Vol, fiche de la prévisualisation
 *    validée) : la forme carte matériel reproduit exactement la
 *    prévisualisation — « la soustraction · la chose · d'autrui ».
 */

const raw = getInfractionsCatalog();
const catalog = toPublicInfractionSummaryCatalog(enrichInfractionCatalog(raw), raw);

describe('cartes abrégées — dérivation de la source unique (168 fiches)', () => {
  it('le catalogue de référence compte 168 fiches', () => {
    expect(catalog).toHaveLength(168);
  });

  it('inventaire identique à la source, fiche par fiche', () => {
    for (const item of catalog) {
      const src = item.motPourMot ?? { materiel: [], moral: [] };
      expect(abbreviateCardSegments(src.materiel), item.id).toHaveLength(src.materiel.length);
      expect(abbreviateCardSegments(src.moral), item.id).toHaveLength(src.moral.length);
    }
  });

  it('chaque forme carte dérive de son segment source, sans invention', () => {
    for (const item of catalog) {
      const src = item.motPourMot ?? { materiel: [], moral: [] };
      for (const segments of [src.materiel, src.moral]) {
        for (const full of segments) {
          const short = abbreviateCardSegment(full);
          expect(short.length, `${item.id} : ${full}`).toBeGreaterThan(0);
          expect(short.length, `${item.id} : ${full}`).toBeLessThanOrEqual(
            full.replace(/\*\*/g, '').length,
          );
          expect(short, `${item.id} : ${full}`).not.toContain('**');
          // Minuscules uniquement (forme courte de la prévisualisation).
          expect(short, `${item.id} : ${full}`).toBe(short.toLocaleLowerCase('fr-FR'));
          // Même premier mot que la source : la forme carte est une
          // réduction de la source, jamais un texte nouveau.
          const firstWord = (t: string) =>
            t
              .replace(/\*\*/g, '')
              .trim()
              .split(/\s+/)[0]!
              .replace(/[,;.]+$/, '')
              .toLocaleLowerCase('fr-FR');
          expect(short.split(/\s+/)[0]!.replace(/[,;.]+$/, ''), `${item.id} : ${full}`).toBe(
            firstWord(full),
          );
        }
      }
    }
  });

  it('le Vol reproduit la prévisualisation validée', () => {
    const vol = catalog.find((i) => i.slug === 'vol');
    expect(vol).toBeTruthy();
    expect(abbreviateCardSegments(vol!.motPourMot!.materiel)).toEqual([
      'la soustraction',
      'la chose',
      "d'autrui",
    ]);
    expect(abbreviateCardSegments(vol!.motPourMot!.moral)).toEqual([
      'conscience de soustraire une chose',
      'volonté de se comporter en maître de la chose',
    ]);
  });
});
