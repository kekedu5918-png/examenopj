import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { FQ_MOTION } from '@/lib/frequence';

/**
 * Garde-fous du système de mouvement FRÉQUENCE (Lot 2 de la refonte).
 *
 * Source de vérité : `src/styles/frequence.css` (parsing direct),
 * recoupée avec `FQ_MOTION` de `src/lib/frequence.ts`. Le budget du
 * plan est posé comme règles vérifiables :
 * - courbe unique et durées en tokens, identiques des deux côtés ;
 * - keyframes limitées à `transform`/`opacity` (aucune ombre ni aucun
 *   flou animés) ;
 * - une seule boucle autorisée : `fq-rec-blink` (point REC, session) ;
 * - un seul mouvement d'accent : le balayage `fq-sweep` ;
 * - bloc `prefers-reduced-motion` du système présent et complet.
 */

const cssPath = join(process.cwd(), 'src', 'styles', 'frequence.css');
const cssSource = readFileSync(cssPath, 'utf8');

/** Extrait les blocs `@keyframes <nom> { … }` (accolades imbriquées gérées). */
function extractKeyframes(source: string): Map<string, string> {
  const blocks = new Map<string, string>();
  const regex = /@keyframes\s+([a-z0-9-]+)\s*\{/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(source)) !== null) {
    let depth = 1;
    let i = regex.lastIndex;
    while (i < source.length && depth > 0) {
      if (source[i] === '{') depth += 1;
      else if (source[i] === '}') depth -= 1;
      i += 1;
    }
    blocks.set(match[1], source.slice(regex.lastIndex, i - 1));
    regex.lastIndex = i;
  }
  return blocks;
}

/** Propriétés déclarées dans un corps de keyframes (hors sélecteurs from/to/%). */
function declaredProperties(keyframeBody: string): Set<string> {
  const props = new Set<string>();
  const declRegex = /(?:^|[{};])\s*([a-z-]+)\s*:/g;
  let m: RegExpExecArray | null;
  while ((m = declRegex.exec(keyframeBody)) !== null) {
    props.add(m[1]);
  }
  return props;
}

const keyframes = extractKeyframes(cssSource);

describe('FRÉQUENCE mouvement — tokens', () => {
  it('la courbe unique CSS est celle de FQ_MOTION', () => {
    const easeMatch = cssSource.match(/--fq-ease:\s*([^;]+);/);
    expect(easeMatch?.[1].trim()).toBe(FQ_MOTION.ease);
    expect(FQ_MOTION.ease).toBe('cubic-bezier(0.2, 0.8, 0.2, 1)');
  });

  it('chaque durée de FQ_MOTION a son token CSS --fq-dur-* identique', () => {
    const cssName: Record<string, string> = {
      fade: '--fq-dur-fade',
      page: '--fq-dur-page',
      press: '--fq-dur-press',
      stamp: '--fq-dur-stamp',
      rise: '--fq-dur-rise',
      bar: '--fq-dur-bar',
      sweep: '--fq-dur-sweep',
      count: '--fq-dur-count',
    };
    for (const [key, ms] of Object.entries(FQ_MOTION.durations)) {
      const token = cssName[key];
      expect(token, `token manquant pour ${key}`).toBeTruthy();
      const re = new RegExp(`${token}:\\s*(\\d+)ms;`);
      const found = cssSource.match(re);
      expect(found, `${token} absent de frequence.css`).toBeTruthy();
      expect(Number(found![1])).toBe(ms);
    }
  });
});

describe('FRÉQUENCE mouvement — budget des keyframes', () => {
  it('les keyframes attendues existent', () => {
    for (const name of [
      'fq-fade',
      'fq-rise',
      'fq-page-in',
      'fq-stamp-in',
      'fq-bar-grow',
      'fq-rec-blink',
      'fq-sweep',
    ]) {
      expect(keyframes.has(name), `@keyframes ${name} manquant`).toBe(true);
    }
  });

  it('aucune keyframe ne déclare autre chose que transform/opacity', () => {
    const allowed: Set<string> = new Set(FQ_MOTION.keyframeProperties);
    for (const [name, body] of keyframes) {
      const props = declaredProperties(body);
      for (const prop of props) {
        expect(
          allowed.has(prop),
          `@keyframes ${name} déclare « ${prop} » — budget Lot 2 : transform/opacity uniquement`,
        ).toBe(true);
      }
    }
  });

  it('aucune ombre ni aucun flou dans les keyframes', () => {
    for (const [name, body] of keyframes) {
      expect(body, `@keyframes ${name}`).not.toMatch(/box-shadow|filter|backdrop-filter/);
    }
  });

  it('la seule animation en boucle (infinite) est le point REC', () => {
    const infiniteUses = [...cssSource.matchAll(/animation:[^;]*\binfinite\b[^;]*;/g)].map(
      (m) => m[0],
    );
    expect(infiniteUses).toHaveLength(1);
    expect(infiniteUses[0]).toContain(FQ_MOTION.loopKeyframes[0]);
    expect(infiniteUses[0]).toContain('fq-rec-blink');
  });
});

describe('FRÉQUENCE mouvement — reduced-motion', () => {
  const reduceStart = cssSource.indexOf('@media (prefers-reduced-motion: reduce)');
  const reduceBlock = reduceStart >= 0 ? cssSource.slice(reduceStart) : '';

  it('le bloc reduced-motion du système existe', () => {
    expect(reduceStart).toBeGreaterThanOrEqual(0);
  });

  it('les animations du système y deviennent un fondu ≤ 150 ms', () => {
    expect(reduceBlock).toContain('fq-fade');
    expect(reduceBlock).toContain('var(--fq-dur-fade)');
    expect(FQ_MOTION.reducedMotionFadeMs).toBe(150);
    expect(FQ_MOTION.durations.fade).toBe(FQ_MOTION.reducedMotionFadeMs);
  });

  it('la boucle REC et le balayage y sont supprimés', () => {
    expect(reduceBlock).toMatch(/\.fq-rec-dot\s*\{\s*animation:\s*none;/);
    expect(reduceBlock).toMatch(/\.fq-sweep::after\s*\{[^}]*animation:\s*none;/);
  });

  it('les pressions de boutons y perdent leur transform', () => {
    expect(reduceBlock).toMatch(/\.fq-btn-primary:active,\s*\.fq-btn-neutral:active\s*\{\s*transform:\s*none;/);
  });
});
