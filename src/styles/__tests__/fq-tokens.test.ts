import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { FQ_BRASSARD_USAGES, FQ_CONTRAST_PAIRS, FQ_FORBIDDEN_PAIR, FQ_HEX, FQ_QUOTAS } from '@/lib/frequence';

/**
 * Garde-fous du design-système FRÉQUENCE (Lot 1 de la refonte).
 *
 * Source de vérité : `src/styles/frequence.css` (parsing direct des
 * triplets `--fq-*`), recoupée avec les constantes hex de
 * `src/lib/frequence.ts` — les deux formes doivent rester identiques.
 *
 * Les ratios attendus sont ceux de la planche de la direction
 * (mesurés, pas recalculés à la main) : le test recalcule chaque ratio
 * par la formule WCAG 2.1 et exige la valeur de la planche (± 0,12).
 * Dériver un token casse donc le test avant de casser un écran.
 */

const cssPath = join(process.cwd(), 'src', 'styles', 'frequence.css');
const cssSource = readFileSync(cssPath, 'utf8');

function parseFqTokens(source: string): Record<string, string> {
  const tokens: Record<string, string> = {};
  const tokenRegex = /(--fq-[a-z0-9-]+)\s*:\s*([^;]+);/g;
  let match: RegExpExecArray | null;
  while ((match = tokenRegex.exec(source)) !== null) {
    tokens[match[1]] = match[2].trim();
  }
  return tokens;
}

const tokens = parseFqTokens(cssSource);

/** Noms CSS des couleurs de `FQ_HEX` (camelCase → kebab-case). */
const CSS_NAME: Record<keyof typeof FQ_HEX, string> = {
  n0: '--fq-n0',
  n1: '--fq-n1',
  n2: '--fq-n2',
  n3: '--fq-n3',
  mission: '--fq-mission',
  paper: '--fq-paper',
  paperInk: '--fq-paper-ink',
  encre: '--fq-encre',
  gyro: '--fq-gyro',
  brassard: '--fq-brassard',
  brassardInk: '--fq-brassard-ink',
  rouge: '--fq-rouge',
  ink: '--fq-ink',
  text: '--fq-text',
  text2: '--fq-text-2',
  text3: '--fq-text-3',
};

function tripletToRgb(t: string): [number, number, number] {
  const parts = t
    .trim()
    .split(/\s+/)
    .map((x) => Number.parseInt(x, 10));
  if (parts.length !== 3 || parts.some((p) => !Number.isFinite(p) || p < 0 || p > 255)) {
    throw new Error(`Triplet RGB invalide : "${t}"`);
  }
  return [parts[0], parts[1], parts[2]];
}

function hexToRgb(hex: string): [number, number, number] {
  const cleaned = hex.replace('#', '').trim();
  if (cleaned.length !== 6) throw new Error(`Hex invalide : "${hex}"`);
  return [
    parseInt(cleaned.slice(0, 2), 16),
    parseInt(cleaned.slice(2, 4), 16),
    parseInt(cleaned.slice(4, 6), 16),
  ];
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const toLinear = (c: number) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(fg: [number, number, number], bg: [number, number, number]): number {
  const lA = relativeLuminance(fg);
  const lB = relativeLuminance(bg);
  const [light, dark] = lA > lB ? [lA, lB] : [lB, lA];
  return (light + 0.05) / (dark + 0.05);
}

function tokenRgb(name: keyof typeof FQ_HEX): [number, number, number] {
  const raw = tokens[CSS_NAME[name]];
  if (!raw) throw new Error(`Token "${CSS_NAME[name]}" absent de frequence.css`);
  return tripletToRgb(raw);
}

describe('Design system FRÉQUENCE — tokens --fq-*', () => {
  describe('présence et cohérence CSS ↔ constantes TS', () => {
    it.each(Object.keys(FQ_HEX) as Array<keyof typeof FQ_HEX>)(
      '%s : triplet CSS identique au hex de lib/frequence.ts',
      (name) => {
        expect(tokenRgb(name)).toEqual(hexToRgb(FQ_HEX[name]));
      },
    );

    it('déclare les voix typographiques sur les fontes du projet', () => {
      expect(tokens['--fq-font-display']).toBe('var(--font-inter-tight)');
      expect(tokens['--fq-font-mono']).toBe('var(--font-jetbrains-mono)');
    });

    it("déclare la hauteur d'en-tête (56 px) et la courbe unique", () => {
      expect(tokens['--fq-header-height']).toBe('3.5rem');
      expect(tokens['--fq-ease']).toBe('cubic-bezier(0.2, 0.8, 0.2, 1)');
    });
  });

  describe('règle « jamais de noir pur »', () => {
    it('aucun fond nuit ne vaut (0,0,0)', () => {
      for (const name of ['n0', 'n1', 'n2', 'n3', 'mission', 'ink'] as const) {
        expect(tokenRgb(name), `${name} = noir pur interdit`).not.toEqual([0, 0, 0]);
      }
    });
  });

  describe('contrastes officiels de la planche', () => {
    it.each(FQ_CONTRAST_PAIRS)('$label : ratio ≈ $expected', ({ fg, bg, expected, label }) => {
      const ratio = contrastRatio(tokenRgb(fg), tokenRgb(bg));
      expect(ratio, `${label} : ${ratio.toFixed(2)} vs planche ${expected}`).toBeGreaterThanOrEqual(
        expected - 0.12,
      );
      expect(ratio, `${label} : ${ratio.toFixed(2)} vs planche ${expected}`).toBeLessThanOrEqual(
        expected + 0.12,
      );
      /* Tous les couples officiels restent au-dessus du plancher AA texte. */
      expect(ratio, `${label} : sous le plancher AA 4.5`).toBeGreaterThanOrEqual(4.5);
    });

    it('couple interdit : le blanc sur gyro reste illisible (< 3:1) — le primaire porte de l’encre', () => {
      const ratio = contrastRatio(hexToRgb(FQ_FORBIDDEN_PAIR.fgHex), tokenRgb('gyro'));
      expect(ratio).toBeCloseTo(FQ_FORBIDDEN_PAIR.expected, 1);
      expect(ratio).toBeLessThan(3);
      /* Et le couple autorisé, lui, passe AA large. */
      expect(contrastRatio(tokenRgb('ink'), tokenRgb('gyro'))).toBeGreaterThanOrEqual(4.5);
    });
  });

  describe('quotas posés comme règles vérifiables', () => {
    it('brassard : ≤ 3 %, exactement trois emplois verrouillés', () => {
      expect(FQ_QUOTAS.brassardMaxPercent).toBe(3);
      expect(FQ_BRASSARD_USAGES).toHaveLength(3);
      expect(FQ_QUOTAS.brassardUsages).toBe(FQ_BRASSARD_USAGES);
    });

    it('gyro : ≤ 8 % ; un seul primaire et un seul panneau mission par écran ; filet 5 px', () => {
      expect(FQ_QUOTAS.gyroMaxPercent).toBe(8);
      expect(FQ_QUOTAS.primairesParEcran).toBe(1);
      expect(FQ_QUOTAS.panneauxMissionParEcran).toBe(1);
      expect(FQ_QUOTAS.filetSerigraphiePx).toBe(5);
    });

    it('le filet sérigraphie CSS mesure bien 5 px', () => {
      const match = cssSource.match(/\.fq-serigraphie\s*\{[^}]*height:\s*(\d+)px/);
      expect(match, 'classe .fq-serigraphie introuvable').not.toBeNull();
      expect(Number(match![1])).toBe(FQ_QUOTAS.filetSerigraphiePx);
    });
  });
});
