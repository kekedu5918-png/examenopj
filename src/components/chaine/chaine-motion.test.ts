import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { CHAINE_EASE, CHAINE_MOTION, chaineRiseClassName, chaineRiseStyle, chaineScreenClassName } from './chaine-motion';

describe('chaine-motion — constantes alignées sur la prévisualisation validée', () => {
  it('easing unique de la preview', () => {
    expect(CHAINE_EASE).toBe('cubic-bezier(0.22, 1, 0.36, 1)');
  });

  it('durées de la preview : coche ~380, segment ~450, rise ~420, écran ~400, cascade ~110', () => {
    expect(CHAINE_MOTION.checkMs).toBe(380);
    expect(CHAINE_MOTION.segmentMs).toBe(450);
    expect(CHAINE_MOTION.riseMs).toBe(420);
    expect(CHAINE_MOTION.screenMs).toBe(400);
    expect(CHAINE_MOTION.cascadeStepMs).toBe(110);
    for (const ms of Object.values(CHAINE_MOTION)) {
      expect(ms).toBeGreaterThanOrEqual(100);
      expect(ms).toBeLessThanOrEqual(500);
    }
  });

  it('animé : classes posées et rang de cascade exposé ; reduced : rien', () => {
    expect(chaineRiseClassName(false)).toBe('chaine-rise');
    expect(chaineScreenClassName(false)).toBe('chaine-screen-enter');
    expect(chaineRiseStyle(2, false)).toEqual({ '--chaine-i': 2 });
    expect(chaineRiseClassName(true)).toBe('');
    expect(chaineScreenClassName(true)).toBe('');
    expect(chaineRiseStyle(2, true)).toBeUndefined();
  });
});

describe('chaine-motion — CSS (globals.css)', () => {
  const css = readFileSync(join(process.cwd(), 'src/styles/globals.css'), 'utf8');
  const section = css.slice(css.indexOf('Chaîne de qualifications — fluidité'));

  it('keyframes présents avec les durées et l’easing de la preview', () => {
    expect(section).toContain('@keyframes chaine-rise-in');
    expect(section).toContain('@keyframes chaine-screen-in');
    expect(section).toContain('@keyframes chaine-check-draw');
    expect(section).toContain('chaine-rise-in 420ms cubic-bezier(0.22, 1, 0.36, 1)');
    expect(section).toContain('chaine-screen-in 400ms cubic-bezier(0.22, 1, 0.36, 1)');
    expect(section).toContain('chaine-check-draw 380ms cubic-bezier(0.22, 1, 0.36, 1)');
    expect(section).toContain('transform 450ms cubic-bezier(0.22, 1, 0.36, 1)');
    expect(section).toContain('calc(var(--chaine-i, 0) * 110ms)');
    expect(section).toContain('translateY(12px)');
    expect(section).toContain('translateY(10px)');
    expect(section).toContain('scaleX(0)');
    expect(section).toContain('scaleX(1)');
    expect(section).toContain('transform-origin: left center');
  });

  it('les keyframes chaine n’animent que transform et opacity (stroke-dashoffset pour la coche)', () => {
    const keyframes = section.match(/@keyframes chaine-[^{]+\{[^}]*\}/g) ?? [];
    expect(keyframes.length).toBeGreaterThanOrEqual(3);
    for (const block of keyframes) {
      const props = [...block.matchAll(/(?:from|to)\s*\{([^}]*)\}/g)].flatMap((m) =>
        m[1].split(';').map((d) => d.split(':')[0].trim()).filter(Boolean),
      );
      for (const prop of props) {
        expect(['opacity', 'transform', 'stroke-dashoffset']).toContain(prop);
      }
    }
    // Aucune propriété de layout dans la section chaine.
    expect(section).not.toMatch(/\b(width|height|margin|padding|top|left)\s*:/);
  });

  it('prefers-reduced-motion : animations chaine coupées, états instantanés', () => {
    const rm = section.slice(section.indexOf('@media (prefers-reduced-motion: reduce)'));
    expect(rm).toContain('.chaine-rise');
    expect(rm).toContain('animation: none');
    expect(rm).toContain("[data-reduced-motion='true'] .chaine-rise");
  });
});
