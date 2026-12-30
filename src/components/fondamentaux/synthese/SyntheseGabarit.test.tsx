/** @vitest-environment jsdom */

import { afterEach, describe, expect, it, vi } from 'vitest';

import type { SyntheseTheme } from '@/data/syntheses-types';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';

import { SyntheseThemePage } from './SyntheseThemePage';

vi.mock('next/link', async () => {
  const React = await import('react');
  const LinkMock = React.forwardRef(
    (
      {
        children,
        href,
        ...rest
      }: {
        children: React.ReactNode;
        href: string;
        className?: string;
      },
      ref: React.Ref<HTMLAnchorElement>,
    ) => (
      <a ref={ref} href={href} {...rest}>
        {children}
      </a>
    ),
  );
  LinkMock.displayName = 'LinkMock';
  return { default: LinkMock };
});

// jsdom n’a pas IntersectionObserver (requis par framer-motion et les
// sommaires) : stub inerte, le suivi de section n’est pas l’objet du test.
class IntersectionObserverStub {
  root = null;
  rootMargin = '';
  thresholds: number[] = [];
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
vi.stubGlobal('IntersectionObserver', IntersectionObserverStub);

afterEach(() => cleanup());

const THEME: SyntheseTheme = {
  slug: 'synthese-test',
  titre: 'Synthèse de test',
  description: 'Description de la synthèse de test.',
  source: 'Support officiel de test',
  stats: [{ valeur: '8 jours', label: 'Délai de test' }],
  sections: [
    {
      id: 'section-alpha',
      titre: 'Section alpha (art. 1 CPP)',
      essentiel: 'Phrase d’essentiel alpha, visible directement.',
      points: ['Point alpha un.', 'Point alpha deux.'],
      tableau: { colonnes: ['Question', 'Réponse'], lignes: [['Qui ?', 'L’OPJ']] },
      pieges: ['Piège alpha.'],
    },
    {
      id: 'section-beta',
      titre: 'Section bêta',
      essentiel: 'Phrase d’essentiel bêta.',
      points: ['Point bêta un.'],
    },
  ],
  autotest: [
    { id: 't-01', question: 'Question de test ?', reponse: 'Réponse de test.', source: 'Art. 1 CPP' },
  ],
};

describe('SyntheseThemePage — gabarit chapitres', () => {
  it('essentiel en tête : une carte par section, phrase verbatim, lien profond vers la section', () => {
    render(<SyntheseThemePage theme={THEME} badge='Test' />);
    const cartes = screen.getAllByTestId('synthese-essentiel-carte');
    expect(cartes).toHaveLength(2);
    expect(cartes[0]?.getAttribute('href')).toBe('#section-alpha');
    expect(cartes[0]?.textContent).toContain('Section alpha (art. 1 CPP)');
    expect(cartes[0]?.textContent).toContain('Phrase d’essentiel alpha, visible directement.');
    expect(cartes[1]?.textContent).toContain('Phrase d’essentiel bêta.');
  });

  it('la phrase d’essentiel n’apparaît qu’une fois (carte), le détail est dans l’accordéon', () => {
    const { container } = render(<SyntheseThemePage theme={THEME} badge='Test' />);
    const occurrences = container.textContent?.split('Phrase d’essentiel alpha').length ?? 0;
    expect(occurrences - 1).toBe(1);
    // Accordéon fermé par défaut : le point de détail n'est pas encore rendu visible.
    expect(screen.queryByText('Point alpha un.')).toBeNull();
  });

  it('ouvrir l’accordéon affiche points, tableau et pièges verbatim', () => {
    render(<SyntheseThemePage theme={THEME} badge='Test' />);
    const item = screen.getByTestId('synthese-accordion-item-section-alpha');
    const trigger = item.querySelector('button');
    expect(trigger?.textContent).toContain('1. Section alpha (art. 1 CPP)');
    fireEvent.click(trigger!);
    expect(screen.getByText('Point alpha un.')).toBeTruthy();
    expect(screen.getByText('Point alpha deux.')).toBeTruthy();
    expect(screen.getByText('Piège alpha.')).toBeTruthy();
    // ComparatifTable rend cartes mobile + tableau desktop : les cellules existent en double dans le DOM.
    expect(screen.getAllByText('Qui ?').length).toBeGreaterThan(0);
    expect(screen.getAllByText('L’OPJ').length).toBeGreaterThan(0);
  });

  it('les ancres historiques des sections sont conservées comme ids d’accordéon', () => {
    render(<SyntheseThemePage theme={THEME} badge='Test' />);
    expect(document.getElementById('section-alpha')).not.toBeNull();
    expect(document.getElementById('section-beta')).not.toBeNull();
    expect(document.getElementById('auto-test')).not.toBeNull();
  });

  it('un hash profond ouvre l’accordéon ciblé au chargement', () => {
    window.history.replaceState(null, '', '#section-beta');
    render(<SyntheseThemePage theme={THEME} badge='Test' />);
    expect(screen.getByText('Point bêta un.')).toBeTruthy();
    window.history.replaceState(null, '', ' ');
  });
});
