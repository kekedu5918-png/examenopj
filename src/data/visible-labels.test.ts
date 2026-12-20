import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { ALL_INFRACTION_PEINES } from '@/data/infractions-peines';
import { getInfractionsCatalog, recapSections } from '@/data/recapitulatif-data';
import { enrichInfractionCatalog } from '@/utils/enrich-infractions-catalog';

/**
 * Nommage candidat : aucun code interne de support (type F08, ME2) ni le mot
 * « fascicule » ne doit apparaître dans les chaînes visibles. Les codes restent
 * autorisés en interne : valeurs exactes entre quotes, clés d'objet, commentaires.
 */
const CODE = /\b(F0[1-9]|F1[0-5]|ME[12])\b/;
const FASCICULE_PROSE =
  /\b(le|la|les|du|des|au|aux|un|une|ce|cette|votre|notre|son|par|chaque)\s+fascicules?\b|\bfascicules?\s+(officiel|officiels|SDCP)\b/i;

function walk(dir: string, exts: string[]): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name !== '_sources') out.push(...walk(p, exts));
    } else if (exts.some((e) => name.endsWith(e)) && !name.includes('.test.')) {
      out.push(p);
    }
  }
  return out;
}

function visibleOffences(file: string): string[] {
  const offences: string[] = [];
  const lines = readFileSync(file, 'utf8').split('\n');
  lines.forEach((raw, i) => {
    const stripped = raw.trim();
    if (stripped.startsWith('//') || stripped.startsWith('/*') || stripped.startsWith('*')) return;
    if (/^\s*(import|export .* from)/.test(raw)) return;
    if (/^\s*(F0[1-9]|F1[0-5]|ME[12])\s*:/.test(raw)) return; // clé d'objet interne
    // Valeurs internes exactes entre quotes : 'F01', "ME2", 'fascicule'…
    const line = raw
      .replace(/'(F0[1-9]|F1[0-5]|ME[12]|fascicule)'/g, "''")
      .replace(/"(F0[1-9]|F1[0-5]|ME[12]|fascicule)"/g, '""');
    if (CODE.test(line) || FASCICULE_PROSE.test(line)) {
      offences.push(`${file}:${i + 1}: ${stripped.slice(0, 120)}`);
    }
  });
  return offences;
}

describe('nommage visible candidat', () => {
  it('aucun code interne ni « fascicule » dans les chaînes visibles', () => {
    const files = [
      ...walk('src/app', ['.ts', '.tsx']),
      ...walk('src/components', ['.ts', '.tsx']),
      ...walk('src/features', ['.ts', '.tsx']),
      ...walk('src/data', ['.ts']),
      ...walk('content', ['.md']),
    ];
    const offences = files.flatMap(visibleOffences);
    expect(offences).toEqual([]);
  });
});

/**
 * Verrouillage données affichables : le scan de fichiers ci-dessus ne voit pas
 * les chaînes issues des JSON (peines, audit) ni les champs assemblés à
 * l'exécution. Ici on scanne les valeurs réellement rendues au candidat —
 * catalogue infractions enrichi (matériel/moral affichés), tableau
 * récapitulatif et peines (source incluse) — et on échoue sur « fascicule »
 * ou un code Fxx.
 *
 * Exclusions justifiées (identifiants internes, jamais rendus tels quels :
 * l'UI les traduit en libellés thème ou ne les affiche pas) : `id`,
 * `fascicule`, `alsoInFascicules`, `flashcardsCat`, `elementsSource`,
 * `headerClass`, `peines.fascicule`.
 */
const LEAK = /fascicule|\bF\d{2}\b/i;

function collect(label: string, values: (string | null | undefined)[], offences: string[]): void {
  for (const value of values) {
    if (value && LEAK.test(value)) offences.push(`${label} : ${value.slice(0, 140)}`);
  }
}

describe('données affichables candidat (catalogue, récap, peines)', () => {
  it('aucun « fascicule » ni code Fxx dans les chaînes rendues', () => {
    const offences: string[] = [];

    for (const item of enrichInfractionCatalog(getInfractionsCatalog())) {
      collect(`catalogue ${item.id}`, [
        item.groupTitle,
        item.fasciculePart,
        item.infraction,
        item.legal,
        item.materiel,
        item.moral,
        item.noteExamen,
        item.tentative,
        item.complicite,
      ], offences);
    }

    for (const section of recapSections) {
      collect(`récap section ${section.id}`, [section.groupTitle, section.fasciculePart], offences);
      for (const row of section.rows) {
        collect(`récap ${section.id}`, [
          row.infraction,
          row.legal,
          row.materiel,
          row.moral,
          row.noteExamen,
        ], offences);
      }
    }

    for (const peines of ALL_INFRACTION_PEINES) {
      collect(`peines ${peines.infraction}`, [
        peines.infraction,
        peines.legal,
        peines.peineSimple,
        peines.complicite,
        peines.immunite,
        peines.source,
        ...peines.aggravantes.flatMap((a) => [a.circonstance, a.peine]),
      ], offences);
    }

    expect(offences).toEqual([]);
  });
});
