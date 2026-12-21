import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Lot P0 parcours (2026-12-20) — verrouillage de l’onboarding :
 * même ton que l’accueil (adulte, aucun émoji dans l’UI), référentiel
 * à 168 infractions, et CTA final qui lance la première action du plan
 * (dashboard / mission du jour) au lieu de renvoyer vers /account.
 * Test sur source, dans le style des verrouillages existants du repo.
 */

const SOURCE = readFileSync(
  path.join(process.cwd(), 'src/components/onboarding/OnboardingFlow.tsx'),
  'utf8',
);

// Plages émoji / pictogrammes (le ✓ typographique U+2713, utilisé sur
// tout le site, n’est pas un émoji et reste autorisé).
const EMOJI_RE =
  /[\u{1F000}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{2712}\u{2715}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/u;

describe('onboarding — ton adulte, 168 infractions, CTA première action', () => {
  it('aucun émoji dans les titres, étapes ou CTA', () => {
    expect(EMOJI_RE.test(SOURCE)).toBe(false);
  });

  it('le référentiel compte 168 infractions, jamais 55', () => {
    expect(SOURCE).toContain('Infractions (les 168)');
    expect(SOURCE).not.toContain('les 55');
  });

  it('« Commencer mon plan » ouvre le dashboard (mission du jour), pas /account', () => {
    const ctaIndex = SOURCE.indexOf('Commencer mon plan');
    expect(ctaIndex).toBeGreaterThan(-1);
    const around = SOURCE.slice(Math.max(0, ctaIndex - 400), ctaIndex);
    expect(around).toContain("router.push('/dashboard')");
    expect(around).not.toContain("router.push('/account')");
  });
});
