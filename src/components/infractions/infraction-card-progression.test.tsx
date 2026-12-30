/** @vitest-environment jsdom */

import { afterEach, describe, expect, it } from 'vitest';

import type { PublicInfractionSummaryItem } from '@/data/infractions-public';
import { cleanup, render, screen } from '@testing-library/react';

import type { FicheProgressionState } from './fiche-progression';
import { InfractionCard } from './InfractionCard';
import { InfractionsProgressionSummary } from './InfractionsProgressionSummary';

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

function renderCard(progression?: FicheProgressionState | null, mastered = false) {
  return render(
    <InfractionCard
      item={item}
      ficheHref='/infractions/vol'
      focused={false}
      reducedMotion={false}
      mastered={mastered}
      progression={progression}
    />,
  );
}

describe('InfractionCard — état de progression (preuves différées)', () => {
  it('sans état (visiteur / aucune donnée) : rien n’est affiché, carte inchangée', () => {
    renderCard(null);
    expect(screen.queryByTestId('infraction-card-progression')).toBeNull();
    renderCard(undefined);
    expect(screen.queryByTestId('infraction-card-progression')).toBeNull();
  });

  it.each([
    ['ancree', 'Ancrée'],
    ['a-retester', 'À re-tester'],
    ['en-cours', 'En cours'],
    ['jamais-ouverte', 'Jamais ouverte'],
  ] as [FicheProgressionState, string][])('état %s → libellé « %s » en toutes lettres', (state, label) => {
    renderCard(state);
    const chip = screen.getByTestId('infraction-card-progression');
    expect(chip.getAttribute('data-state')).toBe(state);
    expect(chip.textContent).toContain(label);
  });

  it('les segments abrégés validés restent affichés à côté de l’état', () => {
    renderCard('ancree');
    expect(screen.getByTestId('infraction-card-par-coeur')).toBeTruthy();
  });

  it('D1 : avec un état affiché, la coche déclarative ne contredit jamais la carte', () => {
    // « Jamais ouverte » (preuve SM-2) et « Maîtrisée » (déclaratif) ne
    // doivent pas coexister sur la même carte : l'état fait foi.
    const { container } = renderCard('jamais-ouverte', true);
    expect(screen.getByTestId('infraction-card-progression')).toBeTruthy();
    expect(container.textContent).not.toContain('Maîtrisée');
  });

  it('D1 : sans état affiché, la coche déclarative reste visible comme avant', () => {
    const { container } = renderCard(null, true);
    expect(screen.queryByTestId('infraction-card-progression')).toBeNull();
    expect(container.textContent).toContain('Maîtrisée');
  });
});

describe('InfractionsProgressionSummary — compteur d’ensemble', () => {
  it('affiche ancrées sur le total, et le détail des autres états', () => {
    render(
      <InfractionsProgressionSummary
        summary={{ total: 168, worked: 51, ancrees: 12, enCours: 34, aRetester: 5, jamaisOuvertes: 117 }}
      />,
    );
    const block = screen.getByTestId('infractions-progression-summary');
    expect(block.textContent).toContain('Progression Par cœur');
    expect(block.textContent).toContain('12');
    expect(block.textContent).toContain('/168 ancrées');
    expect(block.textContent).toContain('34 en cours');
    expect(block.textContent).toContain('5 à re-tester');
    expect(block.textContent).toContain('117 jamais ouvertes');
  });
});
