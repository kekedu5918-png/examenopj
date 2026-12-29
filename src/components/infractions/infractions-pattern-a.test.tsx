/** @vitest-environment jsdom */

import { useRef, useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import type { InfractionFamily } from '@/data/infractions-family-filter';
import type { PublicInfractionSummaryItem } from '@/data/infractions-public';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';

import { InfractionCard } from './InfractionCard';
import { InfractionDetailSheet } from './InfractionDetailSheet';
import { InfractionsFamilyHub } from './InfractionsFamilyHub';

const item: PublicInfractionSummaryItem = {
  id: 'test-vol',
  slug: 'vol',
  family: 'biens',
  themeOrder: 2,
  groupTitle: 'Atteintes aux biens',
  infraction: 'Le vol',
  legal: 'Art. 311-1 CP — le vol est puni de 3 ans d’emprisonnement et de 45 000 € d’amende',
  priorite: 'core',
  noteExamen: 'Piège : la soustraction suppose un déplacement, pas un simple usage.',
  recapParam: 'biens',
  essentiel: {
    etiquette: 'Définition',
    quoi: 'Soustraction frauduleuse de la chose d’autrui.',
  },
  motPourMot: {
    materiel: ['LA SOUSTRACTION', 'LA CHOSE', 'D’AUTRUI'],
    moral: ['CONSCIENCE DE SOUSTRAIRE'],
  },
  peineSimple: '3 ans / 45 000 €',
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

describe('carte infraction (sommaire + segments par cœur, direction A)', () => {
  it('le lien étiré mène à la fiche : nom, nature, article, priorité', () => {
    render(
      <InfractionCard item={item} ficheHref='/infractions/vol' focused={false} reducedMotion={false} mastered={false} />,
    );
    const card = screen.getByTestId('infraction-card');
    // La carte n'est plus elle-même un lien (le lien Par cœur ne peut
    // pas vivre dans un lien) : le lien fiche est étiré sur la carte.
    const ficheLink = within(card).getByRole('link', { name: /Fiche complète/ });
    expect(ficheLink.getAttribute('href')).toBe('/infractions/vol');
    expect(within(card).getByText(/Le vol/)).toBeTruthy();
    expect(within(card).getByText('Délit')).toBeTruthy();
    expect(within(card).getByText(/311-1/)).toBeTruthy();
    expect(within(card).getByText('Incontournable')).toBeTruthy();
    // Direction A : les segments à savoir par cœur sont visibles sans clic,
    // en forme abrégée (ajustement cartes abrégées du 2026-12-29) — le mot
    // pour mot complet reste sur la fiche et dans le mode Par cœur.
    expect(within(card).getByTestId('infraction-card-par-coeur')).toBeTruthy();
    expect(within(card).getByText(/la soustraction/)).toBeTruthy();
    expect(within(card).getByText(/conscience de soustraire/)).toBeTruthy();
    expect(within(card).getByText(/Matériel —/)).toBeTruthy();
    expect(within(card).getByText(/Moral —/)).toBeTruthy();
    // La ligne d'essentiel (définition) a cédé la place aux segments.
    expect(within(card).queryByTestId('infraction-card-essentiel')).toBeNull();
    expect(within(card).queryByText(/Soustraction frauduleuse de la chose d’autrui/)).toBeNull();
  });

  it('accès Par cœur par fiche en 1 tap ; ni piège, ni peine sur la carte', () => {
    render(
      <InfractionCard item={item} ficheHref='/infractions/vol' focused={false} reducedMotion={false} mastered={false} />,
    );
    const card = screen.getByTestId('infraction-card');
    // Lien profond Par cœur ciblé sur cette fiche.
    const parCoeur = within(card).getByTestId('infraction-card-par-coeur-link');
    expect(parCoeur.getAttribute('href')).toBe('/infractions?vue=mot-pour-mot&focus=vol');
    expect(parCoeur.textContent).toContain('Réviser en Par cœur');
    // Piège / repère détaillé absent.
    expect(within(card).queryByText(/la soustraction suppose un déplacement/)).toBeNull();
    expect(within(card).queryByText(/Piège/)).toBeNull();
    // Peine absente (ni la peine simple de la fiche, ni son libellé).
    expect(within(card).queryByText(/3 ans/)).toBeNull();
    expect(within(card).queryByText(/45 000/)).toBeNull();
    // Aucune des 3 anciennes actions, aucun bouton dans la carte.
    expect(within(card).queryByRole('button')).toBeNull();
    expect(within(card).queryByText(/Ouvrir le détail/)).toBeNull();
    expect(within(card).queryByText(/Je maîtrise/)).toBeNull();
    expect(within(card).queryByTestId('infraction-card-open')).toBeNull();
    expect(within(card).queryByTestId('infraction-fiche-link')).toBeNull();
  });

  it('le statut maîtrisée reste un simple repère visuel, pas une action', () => {
    render(
      <InfractionCard item={item} ficheHref='/infractions/vol' focused={false} reducedMotion={false} mastered />,
    );
    const card = screen.getByTestId('infraction-card');
    expect(within(card).getByText(/Maîtrisée/)).toBeTruthy();
    expect(within(card).queryByRole('button')).toBeNull();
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
