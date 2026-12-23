/** @vitest-environment jsdom */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { PublicInfractionSummaryItem } from '@/data/infractions-public';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';

import { InfractionsMotPourMot } from './InfractionsMotPourMot';
import { PAR_COEUR_STORAGE_KEY } from './par-coeur-queue';

const syncMock = vi.fn();
const recordMock = vi.fn();

vi.mock('@/features/infractions/actions/par-coeur-schedule-actions', () => ({
  syncParCoeurScheduleAction: (...args: unknown[]) => syncMock(...args),
  recordParCoeurReviewAction: (...args: unknown[]) => recordMock(...args),
}));

function item(id: string, priorite: PublicInfractionSummaryItem['priorite']): PublicInfractionSummaryItem {
  return {
    id,
    slug: `infraction-${id}`,
    family: 'biens',
    themeOrder: 2,
    groupTitle: 'Thème',
    infraction: `Infraction ${id}`,
    legal: 'Art. 311-1 CP',
    priorite,
    recapParam: 'biens',
    motPourMot: {
      materiel: [`MATÉRIEL ${id} UN`, `MATÉRIEL ${id} DEUX`],
      moral: [`MORAL ${id}`],
    },
  };
}

const rows = [item('secours-a', 'secours'), item('core-a', 'core'), item('freq-a', 'freq')];

function renderParCoeur(mastered = new Set<string>()) {
  const toggleMaitrise = vi.fn((id: string) => {
    if (mastered.has(id)) mastered.delete(id);
    else mastered.add(id);
  });
  const utils = render(
    <InfractionsMotPourMot
      rows={rows}
      coverageRows={rows}
      maitriseReady
      hasMaitrise={(id) => mastered.has(id)}
      toggleMaitrise={toggleMaitrise}
    />,
  );
  return { ...utils, mastered, toggleMaitrise };
}

afterEach(() => cleanup());

beforeEach(() => {
  localStorage.clear();
  syncMock.mockReset().mockResolvedValue({ mode: 'visitor' });
  recordMock.mockReset().mockResolvedValue({ mode: 'visitor', ok: true });
});

describe('Par cœur : file, segments, maîtrise', () => {
  it('nouvelles ordonnées par priorité, segments masqués, maîtrise verrouillée', async () => {
    renderParCoeur();
    const cards = await screen.findAllByTestId('mot-pour-mot-card');
    // Incontournable, forte chance, à connaître malgré l’ordre d’entrée inverse.
    expect(cards.map((c) => within(c).getByRole('heading').textContent)).toEqual([
      'Infraction core-a',
      'Infraction freq-a',
      'Infraction secours-a',
    ]);
    const first = cards[0]!;
    expect(within(first).queryByText('MATÉRIEL core-a UN')).toBeNull();
    expect(
      within(first).getByRole('button', { name: /Marquer Infraction core-a comme maîtrisée/ }),
    ).toHaveProperty('disabled', true);
    expect(within(first).queryByRole('button', { name: /Je savais/ })).toBeNull();
    expect(screen.getByText(/Ta file est gardée sur cet appareil/)).toBeTruthy();
  });

  it('révélation segment par segment, puis notation programme la révision et la maîtrise', async () => {
    const { mastered, toggleMaitrise } = renderParCoeur();
    const first = (await screen.findAllByTestId('mot-pour-mot-card'))[0]!;

    fireEvent.click(within(first).getByRole('button', { name: /Révéler le segment suivant \(0\/3\)/ }));
    expect(within(first).getByText('MATÉRIEL core-a UN')).toBeTruthy();
    expect(within(first).queryByText('MATÉRIEL core-a DEUX')).toBeNull();
    // Toujours pas notifiable après un seul segment.
    expect(within(first).queryByRole('button', { name: /Je savais/ })).toBeNull();

    fireEvent.click(within(first).getByRole('button', { name: /Révéler le segment suivant \(1\/3\)/ }));
    fireEvent.click(within(first).getByRole('button', { name: /Révéler le segment suivant \(2\/3\)/ }));
    expect(within(first).getByText('MORAL core-a')).toBeTruthy();

    fireEvent.click(within(first).getByRole('button', { name: /Je savais/ }));
    await waitFor(() => expect(recordMock).toHaveBeenCalledWith('core-a', 'know'));
    expect(toggleMaitrise).toHaveBeenCalledWith('core-a');
    expect(mastered.has('core-a')).toBe(true);
    expect(within(first).getByText(/Prévue demain \(intervalle 1 j\)/)).toBeTruthy();

    // Planning local persisté, relisible à la prochaine visite.
    const stored = JSON.parse(localStorage.getItem(PAR_COEUR_STORAGE_KEY)!) as {
      schedule: Record<string, { intervalDays: number; bucket: string }>;
    };
    expect(stored.schedule['core-a']).toMatchObject({ intervalDays: 1, bucket: 'know' });
  });

  it('« Je ne savais pas » retire la maîtrise et remet la fiche en file dès demain', async () => {
    const { mastered } = renderParCoeur(new Set(['core-a']));
    const first = (await screen.findAllByTestId('mot-pour-mot-card'))[0]!;
    fireEvent.click(within(first).getByRole('button', { name: 'Tout révéler' }));
    fireEvent.click(within(first).getByRole('button', { name: /Je ne savais pas/ }));
    await waitFor(() => expect(recordMock).toHaveBeenCalledWith('core-a', 'dontKnow'));
    expect(mastered.has('core-a')).toBe(false);
    expect(within(first).getByText(/À retravailler/)).toBeTruthy();
  });

  it('mode lecture : tout visible mais aucune notation ni maîtrise', async () => {
    renderParCoeur();
    const first = (await screen.findAllByTestId('mot-pour-mot-card'))[0]!;
    fireEvent.click(screen.getByRole('button', { name: /Mode lecture/ }));
    expect(within(first).getByText('MATÉRIEL core-a UN')).toBeTruthy();
    expect(within(first).queryByRole('button', { name: /Je savais/ })).toBeNull();
    expect(
      within(first).getByRole('button', { name: /Marquer Infraction core-a comme maîtrisée/ }),
    ).toHaveProperty('disabled', true);
  });

  it('fiche due en local repasse devant les nouvelles et s’annonce à revoir', async () => {
    localStorage.setItem(
      PAR_COEUR_STORAGE_KEY,
      JSON.stringify({
        v: 1,
        ownerId: null,
        schedule: {
          'secours-a': {
            easeFactor: 2.5,
            intervalDays: 1,
            nextReviewAt: new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString(),
            bucket: 'dontKnow',
          },
        },
      }),
    );
    renderParCoeur();
    const cards = await screen.findAllByTestId('mot-pour-mot-card');
    expect(within(cards[0]!).getByRole('heading').textContent).toBe('Infraction secours-a');
    expect(within(cards[0]!).getByText(/À revoir · en retard/)).toBeTruthy();
    expect(screen.getByText(/1 fiche à revoir maintenant/)).toBeTruthy();
  });
});

describe('Par cœur : mode focus (lot design C)', () => {
  it('masque le chrome, barre sticky affichée, sortie restaure', async () => {
    renderParCoeur();
    await screen.findAllByTestId('mot-pour-mot-card');
    fireEvent.click(screen.getByRole('button', { name: /Mode focus/ }));
    expect(document.body.dataset.sessionFocus).toBe('1');
    const bar = screen.getByTestId('par-coeur-focus-bar');
    expect(bar.className).toContain('sticky');
    fireEvent.click(within(bar).getByRole('button', { name: /Quitter le focus/ }));
    expect(document.body.dataset.sessionFocus).toBeUndefined();
    expect(screen.queryByTestId('par-coeur-focus-bar')).toBeNull();
  });
});
