/** @vitest-environment jsdom */

import { afterEach, describe, expect, it, vi } from 'vitest';

import type { InfractionFamily } from '@/data/infractions-family-filter';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';

import { InfractionsControlBar } from './InfractionsControlBar';

const familyCounts = new Map<InfractionFamily, number>([
  ['all', 168],
  ['personnes', 69],
  ['biens', 28],
  ['circulation', 18],
  ['ordre-public', 25],
  ['stupefiants', 9],
  ['mineurs-famille', 20],
  ['armes', 3],
]);

function renderBar() {
  const props = {
    query: '',
    onQueryChange: vi.fn(),
    familyFilter: 'all' as InfractionFamily,
    onSelectFamily: vi.fn(),
    familyCounts,
    total: 168,
    prioriteTier: 'all' as const,
    onPrioriteChange: vi.fn(),
    prioriteCounts: { core: 15, freq: 69, secours: 84 },
    natureFilter: 'all' as const,
    onNatureChange: vi.fn(),
    natureCounts: { crime: 11, delit: 149, contravention: 2, 'a-verifier': 6 },
    visibleCount: 30,
    filteredCount: 168,
    hasActiveFilters: false,
    onReset: vi.fn(),
  };
  render(<InfractionsControlBar {...props} />);
  return props;
}

afterEach(() => cleanup());

describe('zone de contrôles unique /infractions', () => {
  it('un seul système de filtre de priorité dans le DOM', () => {
    renderBar();
    const bar = screen.getByTestId('infractions-control-bar');
    // Un seul groupe de filtres de priorité…
    const groups = within(bar).getAllByRole('group', { name: /priorité/ });
    expect(groups).toHaveLength(1);
    // …et chaque niveau n’y apparaît qu’une fois (libellé + effectif).
    expect(within(bar).getAllByText(/Incontournable/)).toHaveLength(1);
    expect(within(bar).getAllByText(/Forte chance/)).toHaveLength(1);
    expect(within(bar).getAllByText(/À connaître/)).toHaveLength(1);
    expect(within(groups[0]).getByText(/15/)).toBeTruthy();
    expect(within(groups[0]).getByText(/69/)).toBeTruthy();
    expect(within(groups[0]).getByText(/84/)).toBeTruthy();
    // L’ancien second système (boutons « ●●● 15 incontournables » /
    // « ●●○ 69 forte chance » et panneau « Chances et nature ») a disparu.
    expect(within(bar).queryByRole('button', { name: /15 infractions incontournables/i })).toBeNull();
    expect(within(bar).queryByText(/Chances et nature/)).toBeNull();
    expect(within(bar).queryByText(/Comment lire les chances/)).toBeNull();
  });

  it('recherche, familles et compteur unique vivent dans la même zone', () => {
    renderBar();
    const bar = screen.getByTestId('infractions-control-bar');
    expect(within(bar).getByTestId('infractions-search')).toBeTruthy();
    expect(within(bar).getAllByTestId('infraction-family-chip')).toHaveLength(8);
    // Un seul compteur : « 30/168 affichées », pas de compteur de référentiel en plus.
    expect(within(bar).getAllByText(/affichées/)).toHaveLength(1);
    expect(within(bar).getByText(/30\/168 affichées/)).toBeTruthy();
    expect(within(bar).queryByText(/au référentiel/)).toBeNull();
    expect(within(bar).queryByText(/dans la liste ci-dessous/)).toBeNull();
  });

  it('D1 : les groupes priorité et nature sont en shrink-0 (aucun recouvrement possible)', () => {
    renderBar();
    const bar = screen.getByTestId('infractions-control-bar');
    // Sans shrink-0, les groupes se comprimaient et leurs puces recouvraient
    // le groupe suivant (recouvrements mesurés de 7 à 125 px par l'audit).
    const prio = within(bar).getByRole('group', { name: /priorité/ });
    const nature = within(bar).getByRole('group', { name: /nature/ });
    expect(prio.className).toContain('shrink-0');
    expect(nature.className).toContain('shrink-0');
    // La rangée qui les contient défile horizontalement au lieu de compresser.
    expect(prio.parentElement?.className).toContain('overflow-x-auto');
    // Chaque puce est elle-même incompressible.
    for (const btn of within(bar).getAllByRole('button')) {
      if (btn.textContent?.match(/Incontournable|Forte chance|À connaître|Toute nature|Crime|Délit/)) {
        expect(btn.className).toContain('shrink-0');
      }
    }
  });

  it('D2 : la rangée des familles défile et toutes les puces restent dans le DOM', () => {
    renderBar();
    const bar = screen.getByTestId('infractions-control-bar');
    const famGroup = within(bar).getByRole('group', { name: /famille/ });
    expect(famGroup.className).toContain('overflow-x-auto');
    expect(within(famGroup).getAllByTestId('infraction-family-chip')).toHaveLength(8);
  });

  it('finitions : sur mobile, les filtres vivent dans un panneau replié, dépliable au tap', () => {
    renderBar();
    const toggle = screen.getByTestId('infractions-filters-toggle');
    const panel = screen.getByTestId('infractions-filters-panel');
    // Replié par défaut sur mobile (hidden), toujours déplié dès sm.
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(toggle.getAttribute('aria-controls')).toBe('infractions-filtres-panel');
    expect(panel.className).toContain('hidden');
    expect(panel.className).toContain('sm:block');
    // Les filtres restent dans le DOM (aucun n'est perdu) et le panneau
    // se déplie au tap.
    expect(within(panel).getAllByTestId('infraction-family-chip')).toHaveLength(8);
    fireEvent.click(toggle);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByTestId('infractions-filters-panel').className).not.toContain('hidden');
  });

  it('les puces priorité et famille remontent leur sélection', () => {
    const props = renderBar();
    fireEvent.click(screen.getByRole('button', { name: /Incontournable/ }));
    expect(props.onPrioriteChange).toHaveBeenCalledWith('core');
    fireEvent.click(screen.getByRole('button', { name: /Forte chance/ }));
    expect(props.onPrioriteChange).toHaveBeenCalledWith('freq');
    fireEvent.click(screen.getAllByTestId('infraction-family-chip')[2]);
    expect(props.onSelectFamily).toHaveBeenCalledWith('biens');
  });
});
