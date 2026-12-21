/**
 * Verrou P1 perf (2026-12-20) : PostHog ne doit être chargé qu’après
 * consentement. Aucun import statique de posthog-js hors du chargement
 * dynamique de posthog-init.ts ; l’init reste conditionnée au
 * consentement « granted » et à la présence de la clé.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const srcRoot = join(process.cwd(), 'src');

function read(rel: string): string {
  return readFileSync(join(srcRoot, rel), 'utf8');
}

describe('PostHog chargé après consentement seulement', () => {
  it('aucun import statique de posthog-js dans les composants et events', () => {
    for (const rel of [
      'components/analytics/AnalyticsProviders.tsx',
      'components/analytics/PostHogPageView.tsx',
      'lib/analytics/events.ts',
      'lib/analytics/posthog-init.ts',
    ]) {
      const code = read(rel);
      expect(code).not.toMatch(/^\s*import\s+.*from\s+'posthog-js/m);
      expect(code).not.toMatch(/from\s+'posthog-js\/react'/);
    }
  });

  it('posthog-init charge le module en dynamique et seulement si granted + clé', () => {
    const code = read('lib/analytics/posthog-init.ts');
    expect(code).toContain("import('posthog-js')");
    expect(code).toContain("=== 'granted'");
    expect(code).toContain('NEXT_PUBLIC_POSTHOG_KEY');
  });

  it('AnalyticsProviders ne monte plus PostHogProvider', () => {
    const code = read('components/analytics/AnalyticsProviders.tsx');
    expect(code).not.toMatch(/<PostHogProvider/);
    expect(code).toContain('ensurePosthog');
  });
});
