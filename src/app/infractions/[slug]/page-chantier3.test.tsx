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

describe('page fiche infraction — direction A « Par cœur d’abord » (2026-12-29)', () => {
  afterEach(() => cleanup());

  it('ordre des blocs : par cœur → essentiel → éléments → auto-test → peines → synthèse', () => {
    const { container } = render(<InfractionSlugPage params={{ slug: 'vol' }} />);
    const html = container.innerHTML;
    const pos = (id: string) => html.indexOf(`id="${id}"`);
    // Le bloc par cœur ouvre la fiche, avant l'essentiel.
    expect(pos('a-savoir-par-coeur')).toBeGreaterThanOrEqual(0);
    expect(pos('fiche-essentiel')).toBeGreaterThan(pos('a-savoir-par-coeur'));
    expect(pos('element-legal')).toBeGreaterThan(pos('fiche-essentiel'));
    expect(pos('element-materiel')).toBeGreaterThan(pos('element-legal'));
    expect(pos('element-moral')).toBeGreaterThan(pos('element-materiel'));
    // La première production arrive juste après les éléments, AVANT les peines.
    expect(pos('auto-test-elements')).toBeGreaterThan(pos('element-moral'));
    expect(pos('peines')).toBeGreaterThan(pos('auto-test-elements'));
    if (pos('verifie-que-tu-sais') >= 0) {
      expect(pos('verifie-que-tu-sais')).toBeGreaterThan(pos('peines'));
    }
    // Le sommaire mobile reflète la nouvelle hiérarchie.
    const sommaire = container.querySelector('nav[aria-label="Sommaire de la fiche"]');
    expect(sommaire?.querySelector('a[href="#a-savoir-par-coeur"]')).not.toBeNull();
    expect(sommaire?.querySelector('a[href="#auto-test-elements"]')).not.toBeNull();
  });

  it('bloc par cœur : les deux éléments étiquetés, en segments, avec les deux actions', () => {
    const { container } = render(<InfractionSlugPage params={{ slug: 'vol' }} />);
    const hero = container.querySelector('[data-testid="fiche-par-coeur-hero"]');
    expect(hero).not.toBeNull();
    expect(hero!.textContent).toContain('À savoir par cœur');
    expect(hero!.textContent).toContain('Élément matériel');
    expect(hero!.textContent).toContain('Élément moral');
    // Segments mot pour mot du Vol, restituables tels quels — forme
    // PUBLIQUE (source unique B1) : celle des cartes et du mode Par
    // cœur, pas celle de la fiche enrichie (« INTENTION FRAUDULEUSE »,
    // que le lot initial affichait à tort dans le héros).
    expect(hero!.textContent).toContain('LA SOUSTRACTION');
    expect(hero!.textContent).toContain('LA CHOSE');
    expect(hero!.textContent).toContain("D'AUTRUI");
    expect(hero!.textContent).toContain(
      'CONSCIENCE DE SOUSTRAIRE UNE CHOSE QUI NE LUI APPARTIENT PAS',
    );
    expect(hero!.textContent).toContain(
      'VOLONTÉ DE SE COMPORTER, MÊME MOMENTANÉMENT, EN MAÎTRE DE LA CHOSE',
    );
    expect(hero!.textContent).not.toContain('INTENTION FRAUDULEUSE');
    // Actions directes dans le bloc : auto-test de la fiche, Par cœur ciblé.
    expect(hero!.querySelector('a[href="#auto-test-elements"]')?.textContent).toContain(
      'Tester : matériel ou moral ?',
    );
    const parCoeurLink = [...hero!.querySelectorAll('a')].find((a) =>
      (a.getAttribute('href') ?? '').includes('vue=mot-pour-mot'),
    );
    expect(parCoeurLink?.getAttribute('href')).toBe('/infractions?vue=mot-pour-mot&focus=vol');
    expect(parCoeurLink?.textContent).toContain('Réviser en Par cœur');
    // La peine ne pollue pas le bloc par cœur (règle de Kevin).
    const peine = vol.peines!.peineSimple!.replace(/\s*\(art\.[^)]*\)\s*$/, '').replace(/’/g, "'");
    expect((hero!.textContent ?? '').replace(/’/g, "'")).not.toContain(peine);
  });

  it('essentiel réduit : Définition, Tentative, Repère — ni Éléments en prose, ni Peine', () => {
    const { container } = render(<InfractionSlugPage params={{ slug: 'vol' }} />);
    const essentiel = container.querySelector('#fiche-essentiel');
    expect(essentiel).not.toBeNull();
    expect(essentiel!.textContent).toContain('Définition');
    expect(essentiel!.textContent).not.toContain('Peine');
    const peine = vol.peines!.peineSimple!.replace(/\s*\(art\.[^)]*\)\s*$/, '').replace(/’/g, "'");
    expect((essentiel!.textContent ?? '').replace(/’/g, "'")).not.toContain(peine);
  });

  it('peine simple affichée une seule fois : dans le bloc de référence replié', () => {
    const { container } = render(<InfractionSlugPage params={{ slug: 'vol' }} />);
    const peine = vol.peines!.peineSimple!.replace(/\s*\(art\.[^)]*\)\s*$/, '').replace(/’/g, "'");
    expect(peine.length).toBeGreaterThan(10);
    const texte = (container.textContent ?? '').replace(/’/g, "'");
    const occurrences = texte.split(peine).length - 1;
    expect(occurrences).toBe(1);
    const peinesSection = container.querySelector('#peines');
    expect(peinesSection?.textContent ?? '').toContain('Peine simple :');
  });

  it('peines et circonstances aggravantes : un seul bloc replié, étiqueté « pas par cœur »', () => {
    const { container } = render(<InfractionSlugPage params={{ slug: 'vol' }} />);
    const details = container.querySelector('#peines details');
    expect(details).not.toBeNull();
    expect(details!.hasAttribute('open')).toBe(false);
    expect(details!.querySelector('summary')?.textContent).toContain('pas par cœur');
    expect(details!.querySelector('summary')?.textContent).toContain(
      `Peine et circonstances aggravantes (${vol.peines!.aggravantes.length})`,
    );
    // Peine simple et aggravantes restent consultables dans le bloc replié.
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
