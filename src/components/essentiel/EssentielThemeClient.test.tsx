/** @vitest-environment jsdom */

import { afterEach, describe, expect, it } from 'vitest';

import { INFRACTIONS_ESSENTIEL } from '@/data/infractions-essentiel';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import type { EssentielThemeSection } from '@/lib/essentiel-theme';
import { buildInfractionsThemeSections } from '@/lib/essentiel-theme';
import { buildInfractionSlugMap } from '@/utils/infraction-slug';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';

afterEach(cleanup);

import { EssentielThemeClient } from './EssentielThemeClient';

function sectionsFromRealData() {
  const catalog = getInfractionsCatalog().slice(0, 3);
  return buildInfractionsThemeSections(catalog, INFRACTIONS_ESSENTIEL, buildInfractionSlugMap(getInfractionsCatalog()));
}

describe('EssentielThemeClient (R1 : résumé d’abord, détail au tap)', () => {
  it('carte fermée : titre + première ligne seulement, pas les 5 lignes', () => {
    const sections = sectionsFromRealData();
    const first = sections[0]!.entries[0]!;
    render(<EssentielThemeClient sections={sections} />);
    expect(screen.getByText(first.titre)).toBeTruthy();
    expect(document.body.textContent).toContain(first.essentiel.quoi);
    expect(document.body.textContent).not.toContain(first.essentiel.piege);
  });

  it('au tap : les 5 lignes s’ouvrent sur place et le renvoi vers la fiche apparaît', () => {
    const sections = sectionsFromRealData();
    const first = sections[0]!.entries[0]!;
    render(<EssentielThemeClient sections={sections} />);
    const bouton = [...document.querySelectorAll('button')].find((b) => b.textContent?.includes(first.titre));
    expect(bouton).toBeTruthy();
    fireEvent.click(bouton!);
    expect(document.body.textContent).toContain(first.essentiel.piege);
    expect(document.body.textContent).toContain(first.essentiel.delai);
    const lien = screen.getByRole('link', { name: /Voir la fiche complète/ });
    expect(lien.getAttribute('href')).toBe(first.href);
  });
});

function makeSections(): EssentielThemeSection[] {
  const base = Object.values(INFRACTIONS_ESSENTIEL)[0]!;
  const makeEntries = (start: number, count: number) =>
    Array.from({ length: count }, (_, offset) => {
      const index = start + offset;
      return {
        kind: 'infraction' as const,
        key: `fiche-${index}`,
        titre: `Fiche ${index}`,
        href: `/infractions/fiche-${index}`,
        essentiel: {
          ...base,
          quoi: `Sujet unique numero ${index} presente des l arrivee dans la carte.`,
        },
      };
    });
  return [
    {
      id: 'theme-un',
      bloc: 'infractions',
      titre: 'Thème un',
      titreCourt: 'Thème un',
      entries: makeEntries(1, 40),
    },
    {
      id: 'theme-deux',
      bloc: 'infractions',
      titre: 'Thème deux',
      titreCourt: 'Thème deux',
      entries: makeEntries(41, 35),
    },
  ];
}

describe('EssentielThemeClient — direction A renforcée', () => {
  it('rend 30 cartes au premier rendu, avec compteur, puis 30 de plus au tap', () => {
    render(<EssentielThemeClient sections={makeSections()} />);
    expect(screen.getAllByTestId('essentiel-carte')).toHaveLength(30);
    expect(screen.getByText(/30 sur 75 cartes affichées/)).toBeTruthy();
    fireEvent.click(screen.getByTestId('essentiel-afficher-plus'));
    expect(screen.getAllByTestId('essentiel-carte')).toHaveLength(60);
    expect(screen.getByText(/60 sur 75 cartes affichées/)).toBeTruthy();
  });

  it('le sommaire sticky charge le thème choisi sans masquer les cartes précédentes', () => {
    render(<EssentielThemeClient sections={makeSections()} />);
    expect(screen.getByTestId('essentiel-controls').className).toContain('sticky');
    fireEvent.click(screen.getByRole('button', { name: /Thème deux/ }));
    expect(screen.getAllByTestId('essentiel-carte')).toHaveLength(75);
    expect(screen.getByText('Fiche 1')).toBeTruthy();
    expect(screen.getByText('Fiche 75')).toBeTruthy();
  });

  it('saut de thème pendant une recherche active : la fenêtre élargie n’est pas écrasée', () => {
    // Bug tracé par l'évaluation indépendante : un effet sur `query`
    // remettait la fenêtre à 30 après l'élargissement de goToTheme,
    // rendant tout thème au-delà de la 30e carte inatteignable.
    render(<EssentielThemeClient sections={makeSections()} />);
    fireEvent.change(screen.getByTestId('essentiel-search'), { target: { value: 'numero 74' } });
    expect(screen.getAllByTestId('essentiel-carte')).toHaveLength(1);
    fireEvent.click(screen.getByRole('button', { name: /Thème deux/ }));
    expect(screen.getAllByTestId('essentiel-carte')).toHaveLength(75);
    expect(screen.getByText('Fiche 1')).toBeTruthy();
    expect(screen.getByText('Fiche 75')).toBeTruthy();
  });

  it('la recherche reste visible, filtre les cartes et repart sur une fenêtre de 30', () => {
    render(<EssentielThemeClient sections={makeSections()} />);
    fireEvent.change(screen.getByTestId('essentiel-search'), { target: { value: 'numero 74' } });
    expect(screen.getAllByTestId('essentiel-carte')).toHaveLength(1);
    expect(screen.getByText('Fiche 74')).toBeTruthy();
    expect(screen.getByText(/1 sur 1 carte affichée/)).toBeTruthy();
  });
});
