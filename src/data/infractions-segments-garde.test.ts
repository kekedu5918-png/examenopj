import { describe, expect, it } from 'vitest';

import { flashcardsData } from '@/data/flashcards-data';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { enrichInfractionCatalog } from '@/utils/enrich-infractions-catalog';
import { extractMotPourMotSegments } from '@/utils/mot-pour-mot';
import {
  toPublicInfractionItem,
  toPublicInfractionSummaryCatalog,
  toPublicRecapSections,
} from '@/utils/public-infractions-catalog';
import { splitRecapElements } from '@/utils/recap-bullets';

/**
 * Garde du lot « Par cœur d'abord » (2026-12-29) : balaie les 168 fiches.
 *
 * 1. Aucun segment matériel/moral, une fois découpé pour l'affichage
 *    (`splitRecapElements`, le chemin de rendu des fiches), ne doit
 *    contenir de marqueur markdown `**` orphelin — c'est le défaut vu
 *    par le candidat sur la fiche Violences (« **CONSCIENCE DE
 *    COMMETTRE…** » affiché avec les astérisques, le « / » de « ET/OU »
 *    ayant scindé le gras).
 * 2. Le bloc « À savoir par cœur » et le mode Par cœur vivent des
 *    segments mot pour mot : chaque fiche doit en fournir au moins un,
 *    et la couverture complète (matériel ET moral) est verrouillée à
 *    son niveau mesuré (166/168, les 2 partielles sont connues).
 * 3. SOURCE UNIQUE (écart B1 de l'évaluation, corrigé le 2026-12-29) :
 *    le héros de la fiche, les cartes de liste et le mode Par cœur
 *    doivent afficher EXACTEMENT les mêmes segments, fiche par fiche —
 *    le lot initial extrayait le héros du catalogue enrichi et les
 *    deux autres du catalogue brut : 13 fiches divergeaient, dont le
 *    Vol.
 * 4. Garde `**` complète (écart I3) : le balayage couvre aussi les
 *    lignes récapitulatif BRUTES (page Récapitulatif) et les versos
 *    moral des flashcards (construits depuis `flashcardsData`).
 * 5. Appariement officiel (cas `f01-p1-r11`, corrigé à la racine) :
 *    l'enregistrement « LE VIOL » ne doit plus jamais écraser les
 *    éléments de « L'agression sexuelle (autre que le viol) », dont la
 *    clé contient « leviol » en suffixe — l'appariement exige un
 *    préfixe, pas une inclusion libre.
 */
describe('garde segments — 168 fiches infractions', () => {
  const rawCatalog = getInfractionsCatalog();
  const catalog = enrichInfractionCatalog(rawCatalog);
  const rawById = new Map(rawCatalog.map((i) => [i.id, i]));

  it('le catalogue compte 168 fiches', () => {
    expect(catalog).toHaveLength(168);
  });

  it('aucun marqueur ** orphelin dans les segments affichés (matériel et moral)', () => {
    const fautives: string[] = [];
    for (const item of catalog) {
      for (const field of ['materiel', 'moral'] as const) {
        for (const part of splitRecapElements(item[field])) {
          const residu = part.replace(/\*\*[^*]+\*\*/g, '');
          if (residu.includes('**')) fautives.push(`${item.id}:${field}:${part.slice(0, 60)}`);
        }
      }
    }
    expect(fautives).toEqual([]);
  });

  it('chaque fiche fournit des segments mot pour mot (matériel ou moral)', () => {
    const sansSegment = catalog
      .filter(
        (item) =>
          extractMotPourMotSegments(item.materiel).length === 0 &&
          extractMotPourMotSegments(item.moral).length === 0,
      )
      .map((item) => item.id);
    expect(sansSegment).toEqual([]);
  });

  it('couverture complète (matériel ET moral) : 166 fiches sur 168', () => {
    const completes = catalog.filter(
      (item) =>
        extractMotPourMotSegments(item.materiel).length > 0 &&
        extractMotPourMotSegments(item.moral).length > 0,
    );
    expect(completes.length).toBe(166);
  });

  it('B1 — héros = cartes = Par cœur : segments identiques fiche par fiche (168)', () => {
    // Chemin « héros » : celui de la page fiche (catalogue enrichi +
    // brut en appoint, via toPublicInfractionItem).
    // Chemin « cartes / Par cœur » : le catalogue résumé de la liste.
    const summaries = toPublicInfractionSummaryCatalog(catalog, rawCatalog);
    const summaryById = new Map(summaries.map((s) => [s.id, s]));
    const divergentes: string[] = [];
    for (const item of catalog) {
      const hero = toPublicInfractionItem(item, rawById.get(item.id)).motPourMot;
      const carte = summaryById.get(item.id)?.motPourMot;
      if (JSON.stringify(hero) !== JSON.stringify(carte)) divergentes.push(item.id);
    }
    expect(divergentes).toEqual([]);
  });

  it('B1 — le Vol : le héros affiche les deux segments longs du Par cœur', () => {
    const vol = catalog.find((i) => i.id === 'f02-vol-r0')!;
    const hero = toPublicInfractionItem(vol, rawById.get(vol.id)).motPourMot;
    expect(hero.moral).toEqual([
      'CONSCIENCE DE SOUSTRAIRE UNE CHOSE QUI NE LUI APPARTIENT PAS',
      'VOLONTÉ DE SE COMPORTER, MÊME MOMENTANÉMENT, EN MAÎTRE DE LA CHOSE',
    ]);
  });

  it('r11 — l’agression sexuelle garde SES éléments (pas ceux du viol)', () => {
    const raw = rawById.get('f01-p1-r11')!;
    const enriched = catalog.find((i) => i.id === 'f01-p1-r11')!;
    expect(enriched.materiel).toBe(raw.materiel);
    expect(enriched.moral).toBe(raw.moral);
    expect(enriched.materiel).toContain("AUTRE QU'UNE PÉNÉTRATION");
    expect(enriched.elementsSource).not.toBe('fascicule_audit');
  });

  it('appariement officiel légitime conservé : assassinat, viol sur mineur, viol incestueux', () => {
    for (const id of ['f01-p1-r1', 'f01-p1-r33', 'f01-p1-r34']) {
      const enriched = catalog.find((i) => i.id === id)!;
      expect(enriched.elementsSource, id).toBe('fascicule_audit');
    }
  });

  it('I3 — aucun ** orphelin dans les lignes récapitulatif brutes affichées', () => {
    const fautives: string[] = [];
    for (const section of toPublicRecapSections()) {
      for (const row of section.rows) {
        for (const field of ['materiel', 'moral'] as const) {
          for (const part of splitRecapElements(row[field])) {
            const residu = part.replace(/\*\*[^*]+\*\*/g, '');
            if (residu.includes('**'))
              fautives.push(`${section.id}:${row.infraction}:${field}:${part.slice(0, 60)}`);
          }
        }
      }
    }
    expect(fautives).toEqual([]);
  });

  it('I3 — aucun ** orphelin dans les versos moral des flashcards', () => {
    const fautives: string[] = [];
    for (const card of flashcardsData) {
      if (!card.moral?.trim()) continue;
      // Même construction que le serveur d'entraînement : lines = [card.moral],
      // découpées par splitRecapElements dans FlashcardInterface.
      for (const part of splitRecapElements(card.moral)) {
        const residu = part.replace(/\*\*[^*]+\*\*/g, '');
        if (residu.includes('**')) fautives.push(`${card.id ?? card.nom}:${part.slice(0, 60)}`);
      }
    }
    expect(fautives).toEqual([]);
  });
});
