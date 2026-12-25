/** @vitest-environment jsdom */

import { afterEach, describe, expect, it, vi } from 'vitest';

import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { enrichInfractionCatalog } from '@/utils/enrich-infractions-catalog';
import { cleanup, render } from '@testing-library/react';

import InfractionSlugPage from './page';

vi.mock('@/features/infractions/actions/restitution-actions', () => ({
  answerRestitutionQuizAction: vi.fn(async () => ({ ok: false })),
}));
vi.mock('@/features/infractions/actions/par-coeur-schedule-actions', () => ({
  recordParCoeurReviewAction: vi.fn(async () => ({ mode: 'visitor', ok: true })),
}));
vi.mock('@/features/examenopj/actions/record-flashcard-review', () => ({
  recordFlashcardReview: vi.fn(async () => ({ ok: true })),
}));

// jsdom n'a pas IntersectionObserver (framer-motion du shell en a besoin).
class ObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
(globalThis as Record<string, unknown>).IntersectionObserver = ObserverStub;

const catalog = enrichInfractionCatalog(getInfractionsCatalog());
const vol = catalog.find((i) => i.id === 'f02-vol-r0')!;

describe('page fiche infraction — structure chantier 3', () => {
  afterEach(() => cleanup());

  it('ordre des blocs : essentiel → éléments → auto-test précoce → peines → synthèse', () => {
    const { container } = render(<InfractionSlugPage params={{ slug: 'vol' }} />);
    const html = container.innerHTML;
    const pos = (id: string) => html.indexOf(`id="${id}"`);
    expect(pos('fiche-essentiel')).toBeGreaterThanOrEqual(0);
    expect(pos('element-legal')).toBeGreaterThan(pos('fiche-essentiel'));
    expect(pos('element-materiel')).toBeGreaterThan(pos('element-legal'));
    expect(pos('element-moral')).toBeGreaterThan(pos('element-materiel'));
    // La première production arrive juste après les éléments, AVANT les peines.
    expect(pos('auto-test-elements')).toBeGreaterThan(pos('element-moral'));
    expect(pos('peines')).toBeGreaterThan(pos('auto-test-elements'));
    if (pos('verifie-que-tu-sais') >= 0) {
      expect(pos('verifie-que-tu-sais')).toBeGreaterThan(pos('peines'));
    }
    // Le sommaire mobile reflète la nouvelle position de l'auto-test.
    const sommaire = container.querySelector('nav[aria-label="Sommaire de la fiche"]');
    expect(sommaire?.querySelector('a[href="#auto-test-elements"]')).not.toBeNull();
  });

  it('peine simple affichée une seule fois dans le corps de la fiche (essentiel = canonique)', () => {
    const { container } = render(<InfractionSlugPage params={{ slug: 'vol' }} />);
    // Cœur de la peine (sans la référence d'article, apostrophes
    // normalisées) : l'essentiel l'affiche avec une apostrophe
    // typographique, le bloc peines avec la forme des données.
    const peine = vol.peines!.peineSimple!.replace(/\s*\(art\.[^)]*\)\s*$/, '').replace(/’/g, "'");
    expect(peine.length).toBeGreaterThan(10);
    const texte = (container.textContent ?? '').replace(/’/g, "'");
    const occurrences = texte.split(peine).length - 1;
    expect(occurrences).toBe(1);
    // Le bloc peines ne répète plus la ligne « Peine simple : ».
    const peinesSection = container.querySelector('#peines');
    expect(peinesSection?.textContent ?? '').not.toContain('Peine simple :');
  });

  it('circonstances aggravantes : bloc replié par défaut, étiqueté « pas par cœur »', () => {
    const { container } = render(<InfractionSlugPage params={{ slug: 'vol' }} />);
    const details = container.querySelector('#peines details');
    expect(details).not.toBeNull();
    expect(details!.hasAttribute('open')).toBe(false);
    expect(details!.querySelector('summary')?.textContent).toContain('pas par cœur');
    expect(details!.querySelector('summary')?.textContent).toContain(
      `Circonstances aggravantes (${vol.peines!.aggravantes.length})`,
    );
    // Les aggravantes restent consultables dans le bloc replié.
    expect(details!.textContent).toContain(vol.peines!.aggravantes[0]!.circonstance);
  });

  it('auto-test du vol : les éléments sont proposés en discrimination, pas re-servis en révélation', () => {
    const { container } = render(<InfractionSlugPage params={{ slug: 'vol' }} />);
    const bloc = container.querySelector('#auto-test-elements');
    expect(bloc).not.toBeNull();
    expect(bloc!.textContent).toContain('LA SOUSTRACTION');
    expect(bloc!.textContent).toContain('Élément matériel');
    expect(bloc!.textContent).toContain('Élément moral');
    // Aucun bouton « Révéler » dans la fiche : plus de révélation de
    // contenu déjà lu (piège de l'essentiel, verso flashcard).
    expect(container.textContent).not.toContain('Quel est le piège de cette fiche ?');
    expect(container.querySelectorAll('button')).not.toContainEqual(
      expect.objectContaining({ textContent: 'Révéler' }),
    );
    expect([...container.querySelectorAll('button')].map((b) => b.textContent)).not.toContain(
      'Révéler',
    );
  });
});
