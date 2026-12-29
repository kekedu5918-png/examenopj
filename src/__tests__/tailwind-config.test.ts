import { describe, expect, it } from 'vitest';

import tailwindConfig from '../../tailwind.config';

/**
 * Sanity checks Phase 1 — vérifie que tailwind.config.ts expose bien :
 *   - les couleurs `colors.ij.*` (triplets RGB + `rgb(var(--ij-*) / <alpha-value>)` Phase 2E)
 *   - les ombres `boxShadow.ij-*`
 *   - les fontes `fontFamily.ij-display / ij-sans / ij-mono`
 *
 * On garde le contrat stable : un `pnpm install` qui purge un de ces tokens
 * casse ce test au lieu de sortir un build silencieusement dégradé.
 */

const REQUIRED_IJ_COLORS = [
  'bg',
  'surface',
  'surface-2',
  'border',
  'border-strong',
  'text',
  'text-muted',
  'text-subtle',
  'primary',
  'accent',
  'accent-soft',
  'success',
  'warning',
  'danger',
] as const;

const REQUIRED_IJ_SHADOWS = ['ij-soft', 'ij-card', 'ij-elevated', 'ij-inset'] as const;

const REQUIRED_IJ_FONTS = ['ij-display', 'ij-sans', 'ij-mono'] as const;

type ColorMap = Record<string, string | Record<string, string>>;

describe('tailwind.config.ts — exposition tokens Institut Judiciaire', () => {
  const extend = tailwindConfig.theme?.extend ?? {};
  const colors = (extend.colors ?? {}) as ColorMap;
  const shadows = (extend.boxShadow ?? {}) as Record<string, string>;
  const fonts = (extend.fontFamily ?? {}) as Record<string, readonly string[]>;

  describe('colors.ij.*', () => {
    it('définit le namespace `ij`', () => {
      expect(colors.ij, 'colors.ij absent de tailwind.config.ts').toBeDefined();
      expect(typeof colors.ij).toBe('object');
    });

    it.each(REQUIRED_IJ_COLORS)('expose colors.ij.%s', (key) => {
      const ij = colors.ij as Record<string, string>;
      expect(ij[key], `colors.ij.${key} manquant`).toBeDefined();
      expect(ij[key]).toMatch(/^rgb\(var\(--ij-[a-z0-9-]+\) \/ <alpha-value>\)$/);
    });
  });

  describe('boxShadow.ij-*', () => {
    it.each(REQUIRED_IJ_SHADOWS)('expose boxShadow.%s', (key) => {
      expect(shadows[key], `boxShadow.${key} manquant`).toBeDefined();
      expect(shadows[key].length).toBeGreaterThan(0);
    });
  });

  describe('fontFamily.ij-*', () => {
    it.each(REQUIRED_IJ_FONTS)('expose fontFamily.%s', (key) => {
      expect(fonts[key], `fontFamily.${key} manquant`).toBeDefined();
      expect(Array.isArray(fonts[key])).toBe(true);
      expect(fonts[key].length).toBeGreaterThan(0);
    });

    it('fontFamily.ij-display référence la serif éditoriale (DA H)', () => {
      expect(fonts['ij-display'].join(' ')).toMatch(/Georgia/);
    });

    it('fontFamily.ij-sans référence Inter Tight', () => {
      expect(fonts['ij-sans'].join(' ')).toMatch(/--font-inter-tight/);
    });

    it('fontFamily.ij-mono référence JetBrains Mono', () => {
      expect(fonts['ij-mono'].join(' ')).toMatch(/--font-jetbrains-mono/);
    });
  });

  describe('cohabitation legacy', () => {
    // Lot « design — système complet » (2026-12-28) : la cohabitation
    // est terminée — plus aucun consommateur des classes ds-*, la map
    // est retirée de la config et le garde-fou l'interdit à nouveau.
    it('colors.ds.* (legacy) retiré de la config', () => {
      expect(colors.ds, 'colors.ds ne doit plus exister : échelle ij unique').toBeUndefined();
    });

    it('garde fontFamily.sans (legacy Inter/DM Sans)', () => {
      expect(fonts.sans).toBeDefined();
      expect(fonts.sans.join(' ')).toMatch(/--font-inter/);
    });
  });
});
