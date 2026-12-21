/** @vitest-environment jsdom */

import { useRef, useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import type { InfractionFamily } from '@/data/infractions-family-filter';
import type { PublicInfractionItem } from '@/data/infractions-public';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';

import { InfractionCard } from './InfractionCard';
import { InfractionDetailSheet } from './InfractionDetailSheet';
import { InfractionsFamilyHub } from './InfractionsFamilyHub';

const item: PublicInfractionItem = {
  id: 'test-vol',
  family: 'biens',
  themeOrder: 2,
  groupTitle: 'Atteintes aux biens',
  infraction: 'Le vol',
  legal: 'Art. 311-1 CP',
  materiel: '**LA SOUSTRACTION** / **LA CHOSE** / **D’AUTRUI**',
  moral: '**CONSCIENCE DE SOUSTRAIRE** la chose d’autrui',
  priorite: 'core',
  noteExamen: 'Piège : la soustraction suppose un déplacement, pas un simple usage.',
  recapParam: 'biens',
  motPourMot: {
    materiel: ['LA SOUSTRACTION', 'LA CHOSE', 'D’AUTRUI'],
    moral: ['CONSCIENCE DE SOUSTRAIRE'],
  },
  peines: {
    peineSimple: '3 ans / 45 000 €',
    aggravantes: [],
    tentative: true,
    complicite: null,
    immunite: null,
  },
};

afterEach(() => cleanup());

describe('hub familles (entrée)', () => {
  it('ne montre que les 7 familles, avec effectifs et état pressé', () => {
    const counts = new Map<InfractionFamily, number>([
      ['all', 168],
      ['personnes', 60],
      ['biens', 30],
      ['circulation', 20],
      ['ordre-public', 25],
      ['stupefiants', 10],
      ['mineurs-famille', 13],
      ['armes', 10],
    ]);
    const onSelect = vi.fn();
    render(
      <InfractionsFamilyHub counts={counts} activeFamily='biens' total={168} onSelect={onSelect} />,
    );
    const bubbles = screen.getAllByTestId('infraction-family-bubble');
    expect(bubbles).toHaveLength(7);
    expect(screen.queryByRole('button', { name: /Toutes les familles/ })).toBeNull();
    const biens = screen.getByRole('button', { name: /Contre les biens/ });
    expect(biens.getAttribute('aria-pressed')).toBe('true');
    fireEvent.click(screen.getByRole('button', { name: /Contre les personnes/ }));
    expect(onSelect).toHaveBeenCalledWith('personnes');
  });
});

describe('carte infraction', () => {
  it('essentiel visible sans clic, lien fiche réel, aria-expanded/haspopup', () => {
    const onOpen = vi.fn();
    render(
      <InfractionCard
        item={item}
        ficheHref='/infractions/vol'
        expanded={false}
        focused={false}
        reducedMotion={false}
        mastered={false}
        maitriseReady
        onOpen={onOpen}
        onToggleMaitrise={vi.fn()}
      />,
    );
    const card = screen.getByTestId('infraction-card');
    expect(within(card).getByText(/LA SOUSTRACTION/)).toBeTruthy();
    expect(within(card).getByText(/CONSCIENCE DE SOUSTRAIRE/)).toBeTruthy();
    expect(within(card).getByText(/la soustraction suppose un déplacement/)).toBeTruthy();
    const fiche = within(card).getByTestId('infraction-fiche-link');
    expect(fiche.getAttribute('href')).toBe('/infractions/vol');
    const open = within(card).getByTestId('infraction-card-open');
    expect(open.getAttribute('aria-haspopup')).toBe('dialog');
    expect(open.getAttribute('aria-expanded')).toBe('false');
    expect(open.getAttribute('aria-controls')).toBe('infraction-detail-panel');
    fireEvent.click(open);
    expect(onOpen).toHaveBeenCalledWith(item, open);
  });
});

function SheetHarness({ reducedMotion = true }: { reducedMotion?: boolean }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLElement | null>(null);
  return (
    <>
      <button
        type='button'
        onClick={(e) => {
          triggerRef.current = e.currentTarget;
          setOpen(true);
        }}
      >
        Ouvrir le vol
      </button>
      <InfractionDetailSheet
        item={item}
        open={open}
        onOpenChange={setOpen}
        ficheHref='/infractions/vol'
        returnFocusRef={triggerRef}
        reducedMotion={reducedMotion}
      />
    </>
  );
}

describe('panneau de détail', () => {
  it('dialog aria, mot pour mot matériel/moral, piège, fiche complète, Échap + retour focus exact', () => {
    render(<SheetHarness />);
    const trigger = screen.getByRole('button', { name: 'Ouvrir le vol' });
    trigger.focus();
    fireEvent.click(trigger);

    const panel = screen.getByTestId('infraction-detail-panel');
    expect(panel.getAttribute('role')).toBe('dialog');
    expect(panel.getAttribute('aria-modal')).toBe('true');
    expect(within(panel).getByText('Élément matériel · mot pour mot')).toBeTruthy();
    expect(within(panel).getByText('Élément moral · mot pour mot')).toBeTruthy();
    // Pas de doublon : les blocs SectionShell matériel/moral ne sont pas
    // rendus une deuxième fois dans le panneau.
    expect(within(panel).queryByText('Élément matériel')).toBeNull();
    expect(within(panel).queryByText('Élément moral')).toBeNull();
    expect(within(panel).getAllByText('LA SOUSTRACTION').length).toBeGreaterThan(0);
    expect(within(panel).getByText(/la soustraction suppose un déplacement/)).toBeTruthy();
    expect(within(panel).getByTestId('infraction-sheet-fiche-link').getAttribute('href')).toBe(
      '/infractions/vol',
    );

    const handle = within(panel).getByTestId('infraction-sheet-handle');
    expect(handle.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(handle);
    expect(panel.getAttribute('data-detent')).toBe('large');
    expect(handle.getAttribute('aria-expanded')).toBe('true');

    fireEvent.keyDown(panel, { key: 'Escape' });
    expect(screen.queryByTestId('infraction-detail-panel')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('fermeture par le bouton fermer, retour focus exact', () => {
    render(<SheetHarness />);
    const trigger = screen.getByRole('button', { name: 'Ouvrir le vol' });
    trigger.focus();
    fireEvent.click(trigger);
    fireEvent.click(screen.getByTestId('infraction-sheet-close'));
    expect(screen.queryByTestId('infraction-detail-panel')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });
});
