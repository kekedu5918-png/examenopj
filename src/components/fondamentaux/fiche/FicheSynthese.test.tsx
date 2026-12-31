/** @vitest-environment jsdom */

import { afterEach, describe, expect, it, vi } from 'vitest';

import { toFicheClientData } from '@/lib/fondamentaux/fiche-client-data';
import { FICHE_V3_DEMO_DATA } from '@/lib/fondamentaux/fiche-v3-demo-fixture';
import { deriveSynthese, type SyntheseFiche } from '@/lib/fondamentaux/synthese-noeuds';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';

import { FichePremium } from './FichePremium';
import { FicheSynthese } from './FicheSynthese';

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

afterEach(() => cleanup());

const SECTIONS_TEST = [
  {
    id: 'h2-0-conditions',
    title: 'Conditions de déclenchement',
    bodyMd:
      'La flagrance suppose une infraction punie d’emprisonnement, constatée dans les conditions de l’article 53 du code de procédure pénale, avec des indices apparents suffisants.',
  },
  {
    id: 'h2-1-durees',
    title: 'Durées et prolongation',
    bodyMd:
      'La durée initiale est de huit jours sans discontinuer ; une prolongation de huit jours peut être autorisée par le procureur de la République si la peine encourue est d’au moins cinq ans.',
  },
];

describe('Greffe C — FicheSynthese', () => {
  it('accordéon exclusif : un seul nœud ouvert à la fois, dépliage sur place', () => {
    const synthese = deriveSynthese(FICHE_V3_DEMO_DATA, SECTIONS_TEST)!;
    render(<FicheSynthese synthese={synthese} />);
    const noeuds = screen.getAllByTestId('fiche-synthese-noeud');
    expect(noeuds).toHaveLength(6);

    const bouton = (i: number) => within(noeuds[i]!).getByRole('button');
    fireEvent.click(bouton(0));
    expect(bouton(0).getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByText(/cadre procédural d’exception/i)).toBeTruthy();

    fireEvent.click(bouton(3));
    expect(bouton(0).getAttribute('aria-expanded')).toBe('false');
    expect(bouton(3).getAttribute('aria-expanded')).toBe('true');
    expect(screen.queryByText(/cadre procédural d’exception/i)).toBeNull();
  });

  it('pastilles Par cœur et Référence toutes deux présentes (non uniformes)', () => {
    const synthese = deriveSynthese(FICHE_V3_DEMO_DATA, SECTIONS_TEST)!;
    render(<FicheSynthese synthese={synthese} />);
    const genres = screen.getAllByTestId('fiche-synthese-noeud').map((n) => n.dataset.genre);
    expect(new Set(genres)).toEqual(new Set(['par-coeur', 'reference']));
  });

  it('porte visible vers l’auto-test « Vérifie que tu sais » (#auto-test)', () => {
    const synthese = deriveSynthese(FICHE_V3_DEMO_DATA, SECTIONS_TEST)!;
    render(<FicheSynthese synthese={synthese} />);
    const liens = screen.getAllByRole('link', { name: /Vérifie que tu sais/ });
    expect(liens.length).toBeGreaterThanOrEqual(1);
    for (const lien of liens) expect(lien.getAttribute('href')).toBe('#auto-test');
  });

  it('frise : positions en % strictement proportionnelles aux heures (échelle linéaire vraie)', () => {
    const synthese: SyntheseFiche = {
      noeuds: deriveSynthese(FICHE_V3_DEMO_DATA, SECTIONS_TEST)!.noeuds,
      frise: {
        maxHeures: 144,
        reperes: [
          { heures: 0, label: '0 h', legende: 'Début', genre: 'par-coeur' },
          { heures: 24, label: '24 h', legende: 'Droit commun', genre: 'par-coeur' },
          { heures: 96, label: '96 h', legende: 'Criminalité organisée', genre: 'reference' },
          { heures: 144, label: '144 h', legende: 'Terrorisme', genre: 'reference' },
        ],
      },
    };
    render(<FicheSynthese synthese={synthese} />);
    const frise = screen.getByTestId('fiche-synthese-frise');
    const reperes = frise.querySelectorAll('[data-repere-heures]');
    const pctParHeures = new Map(
      [...reperes].map((el) => [
        Number(el.getAttribute('data-repere-heures')),
        Number(el.getAttribute('data-repere-pourcent')),
      ]),
    );
    expect(pctParHeures.get(0)).toBe(0);
    expect(pctParHeures.get(24)).toBeCloseTo((24 / 144) * 100, 6);
    expect(pctParHeures.get(96)).toBeCloseTo((96 / 144) * 100, 6);
    expect(pctParHeures.get(144)).toBe(100);
    // Linéarité : le ratio pct/heures est constant (aucun intervalle égal artificiel).
    expect(pctParHeures.get(96)! / 96).toBeCloseTo(pctParHeures.get(24)! / 24, 6);
  });

  it('frise : les libellés qui se chevaucheraient descendent en rangée basse (audit point 5)', () => {
    const synthese: SyntheseFiche = {
      noeuds: deriveSynthese(FICHE_V3_DEMO_DATA, SECTIONS_TEST)!.noeuds,
      frise: {
        maxHeures: 144,
        reperes: [
          { heures: 0, label: '0 h', legende: 'Début', genre: 'par-coeur' },
          { heures: 24, label: '24 h', legende: 'Droit commun', genre: 'par-coeur' },
          { heures: 96, label: '96 h', legende: 'Criminalité organisée', genre: 'reference' },
          { heures: 144, label: '144 h', legende: 'Terrorisme', genre: 'reference' },
        ],
      },
    };
    render(<FicheSynthese synthese={synthese} />);
    const frise = screen.getByTestId('fiche-synthese-frise');
    const rangParHeures = new Map(
      [...frise.querySelectorAll('[data-repere-heures]')].map((el) => [
        Number(el.getAttribute('data-repere-heures')),
        Number(el.getAttribute('data-repere-rang')),
      ]),
    );
    // 0 h et 24 h sont à 17 % l'un de l'autre : rangées différentes.
    expect(rangParHeures.get(0)).toBe(0);
    expect(rangParHeures.get(24)).toBe(1);
    // 96 h est loin de 0 h : rangée haute libre.
    expect(rangParHeures.get(96)).toBe(0);
    // Aucune paire de libellés de la même rangée ne se chevauche.
    const blocs = [...frise.querySelectorAll('[data-repere-heures]')].map((el) => {
      const pct = Number(el.getAttribute('data-repere-pourcent'));
      const rang = Number(el.getAttribute('data-repere-rang'));
      const debut = pct === 0 ? 0 : pct === 100 ? 83 : pct - 17;
      const fin = debut + (pct === 0 || pct === 100 ? 17 : 34);
      return { rang, debut, fin };
    });
    for (let i = 0; i < blocs.length; i++) {
      for (let j = i + 1; j < blocs.length; j++) {
        if (blocs[i]!.rang !== blocs[j]!.rang) continue;
        const chevauche = blocs[i]!.debut < blocs[j]!.fin && blocs[j]!.debut < blocs[i]!.fin;
        expect(chevauche).toBe(false);
      }
    }
  });
});

describe('Greffe C — intégration FichePremium (remplacement, pas empilement)', () => {
  const propsBase = {
    data: toFicheClientData(FICHE_V3_DEMO_DATA),
    slug: 'enquete-flagrance',
    breadcrumbItems: [{ href: '/fondamentaux', label: 'Fondamentaux' }],
  };

  it('avec synthèse : le composant Synthèse est rendu et l’ancien essentiel a disparu', () => {
    const synthese = deriveSynthese(FICHE_V3_DEMO_DATA, SECTIONS_TEST)!;
    render(<FichePremium {...propsBase} synthese={synthese} />);
    expect(screen.getByTestId('fiche-synthese')).toBeTruthy();
    expect(screen.queryByTestId('fiche-essentiel')).toBeNull();
  });

  it('sans synthèse (repli) : l’ancien essentiel reste affiché, pas de synthèse', () => {
    render(<FichePremium {...propsBase} synthese={null} />);
    expect(screen.getByTestId('fiche-essentiel')).toBeTruthy();
    expect(screen.queryByTestId('fiche-synthese')).toBeNull();
  });
});
