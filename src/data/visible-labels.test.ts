import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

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
