import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Garde-fous des scopes de chrome FRÉQUENCE (Lot 3 bis, 2026-12-31).
 *
 * Le lot « cohérence chrome » bascule tout le site en nuit par
 * redéfinition des tokens `--ij-*` dans trois scopes de
 * `src/styles/frequence.css` : `.fq-night` (chrome global), 
 * `.fq-paper-scope` (couche document des fiches) et `.fq-light-scope`
 * (restauration DA H pour les pages internes /design-system).
 *
 * Ce test verrouille :
 *   1. l'exhaustivité — chaque scope redéfinit TOUS les tokens `--ij-*`
 *      que `:root` définit dans globals.css (aucun token oublié ne doit
 *      rester clair dans le scope nuit) ;
 *   2. les contrastes AA des couples réellement consommés (texte ≥ 4,5,
 *      UI ≥ 3), calculés depuis les valeurs du fichier, comme
 *      `ij-tokens.test.ts` le fait pour la DA H ;
 *   3. la fidélité du scope clair — ses valeurs sont celles de la DA H.
 */

const fqCss = readFileSync(join(process.cwd(), 'src', 'styles', 'frequence.css'), 'utf8');
const globalCss = readFileSync(join(process.cwd(), 'src', 'styles', 'globals.css'), 'utf8');

function parseScope(source: string, scope: string): Record<string, string> {
  const pattern = new RegExp(`${scope.replace('.', '\\.')}\\s*\\{([^}]*)\\}`, 'g');
  const tokens: Record<string, string> = {};
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(source)) !== null) {
    const tokenRegex = /(--[a-z0-9-]+)\s*:\s*([^;]+);/g;
    let tokenMatch: RegExpExecArray | null;
    while ((tokenMatch = tokenRegex.exec(match[1])) !== null) {
      tokens[tokenMatch[1]] = tokenMatch[2].trim();
    }
  }
  return tokens;
}

function triplet(value: string): [number, number, number] {
  const parts = value.trim().split(/\s+/).map((x) => Number.parseInt(x, 10));
  if (parts.length !== 3 || parts.some((p) => !Number.isFinite(p))) {
    throw new Error(`Triplet RGB invalide : "${value}"`);
  }
  return [parts[0], parts[1], parts[2]];
}

function luminance([r, g, b]: [number, number, number]): number {
  const toLinear = (c: number) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function ratio(fg: string, bg: string): number {
  const lA = luminance(triplet(fg));
  const lB = luminance(triplet(bg));
  const [hi, lo] = lA >= lB ? [lA, lB] : [lB, lA];
  return (hi + 0.05) / (lo + 0.05);
}

const rootTokens = parseScope(globalCss, ':root');
const rootIjKeys = Object.keys(rootTokens).filter((k) => k.startsWith('--ij-'));
const night = parseScope(fqCss, '.fq-night');
const paper = parseScope(fqCss, '.fq-paper-scope');
const light = parseScope(fqCss, '.fq-light-scope');

describe('scopes de chrome FRÉQUENCE — exhaustivité des tokens', () => {
  it('chaque scope redéfinit tous les tokens --ij-* de :root', () => {
    for (const [name, scope] of [
      ['.fq-night', night],
      ['.fq-paper-scope', paper],
      ['.fq-light-scope', light],
    ] as const) {
      const missing = rootIjKeys.filter((k) => !(k in scope));
      expect(missing, `${name} oublie : ${missing.join(', ')}`).toEqual([]);
    }
  });

  it('.fq-light-scope restaure les valeurs DA H à l’identique', () => {
    for (const key of rootIjKeys) {
      expect(light[key], key).toBe(rootTokens[key]);
    }
  });
});

describe('.fq-night — contrastes AA', () => {
  const couples: [string, string, string][] = [
    ['--ij-text', '--ij-bg', 'texte sur fond'],
    ['--ij-text', '--ij-surface', 'texte sur carte N1'],
    ['--ij-text', '--ij-surface-2', 'texte sur carte N2'],
    ['--ij-text-muted', '--ij-bg', 'secondaire sur fond'],
    ['--ij-text-muted', '--ij-surface', 'secondaire sur carte'],
    ['--ij-text-subtle', '--ij-bg', 'tertiaire sur fond'],
    ['--ij-text-subtle', '--ij-surface', 'tertiaire sur carte N1'],
    ['--ij-text-subtle', '--ij-surface-2', 'tertiaire sur carte N2'],
    ['--ij-accent', '--ij-bg', 'gyro (liens) sur fond'],
    ['--ij-accent', '--ij-surface', 'gyro sur carte'],
    ['--ij-bg', '--ij-primary', 'encre sur primaire gyro'],
    ['--ij-bg', '--ij-accent', 'encre sur accent gyro'],
    ['--ij-text', '--ij-accent-soft', 'texte sur panneau mission'],
    ['--ij-accent', '--ij-accent-soft', 'gyro sur panneau mission'],
    ['--ij-success', '--ij-bg', 'succès sur fond'],
    ['--ij-warning', '--ij-bg', 'alerte sur fond'],
    ['--ij-danger', '--ij-bg', 'danger sur fond'],
    ['--ij-warning-deep', '--ij-warning-soft', 'alerte profonde sur douce'],
    ['--ij-danger-deep', '--ij-danger-soft', 'danger profond sur douce'],
    ['--ij-disabled-text', '--ij-disabled-bg', 'désactivé'],
  ];
  it.each(couples)('%s sur %s (%s) ≥ 4,5', (fg, bg) => {
    expect(ratio(night[fg], night[bg])).toBeGreaterThanOrEqual(4.5);
  });

  it('le fond nuit est le palier N0 du système', () => {
    expect(night['--ij-bg']).toBe('5 8 14');
    expect(night['--ij-accent']).toBe('77 159 255');
  });
});

describe('.fq-paper-scope — contrastes AA', () => {
  const couples: [string, string, string][] = [
    ['--ij-text', '--ij-bg', 'encre papier sur papier'],
    ['--ij-text', '--ij-surface', 'encre papier sur surface'],
    ['--ij-text-muted', '--ij-bg', 'secondaire sur papier'],
    ['--ij-text-subtle', '--ij-bg', 'tertiaire sur papier'],
    ['--ij-accent', '--ij-bg', 'encre bleue sur papier'],
    ['--ij-accent', '--ij-surface', 'encre bleue sur surface'],
    ['--ij-bg', '--ij-primary', 'papier sur primaire encre'],
    ['--ij-success', '--ij-bg', 'succès sur papier'],
    ['--ij-warning-deep', '--ij-warning-soft', 'alerte profonde sur douce'],
    ['--ij-danger-deep', '--ij-danger-soft', 'danger profond sur douce'],
  ];
  it.each(couples)('%s sur %s (%s) ≥ 4,5', (fg, bg) => {
    expect(ratio(paper[fg], paper[bg])).toBeGreaterThanOrEqual(4.5);
  });

  it('le papier est le papier du système, son accent le bleu d’encre', () => {
    expect(paper['--ij-bg']).toBe('247 243 236');
    expect(paper['--ij-text']).toBe('19 25 32');
    expect(paper['--ij-accent']).toBe('27 95 217');
  });
});
