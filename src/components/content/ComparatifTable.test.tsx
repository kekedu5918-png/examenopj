/** @vitest-environment jsdom */

import { afterEach, describe, expect, it } from 'vitest';

import { cleanup, render } from '@testing-library/react';

import { comparatifFromRows, ComparatifTable } from './ComparatifTable';

describe('ComparatifTable — pattern cartes mobile', () => {
  afterEach(() => cleanup());

  it('cartes mobile + tableau desktop, colonne courante libellée', () => {
    const { container } = render(
      <ComparatifTable
        titre='Comparer'
        colonnes={['Critère', 'Flagrance', 'Préliminaire']}
        lignes={[['Durée', '16 jours', '2 ans']]}
        highlightColumn={2}
      />,
    );
    // Mobile : cartes (sm:hidden), desktop : tableau (hidden sm:block).
    expect(container.querySelector('.sm\\:hidden')).toBeTruthy();
    expect(container.querySelector('table')).toBeTruthy();
    expect(container.querySelector('[data-highlighted="true"]')?.textContent).toContain(
      'cette fiche',
    );
    expect(container.querySelector('th[aria-current="true"]')?.textContent).toContain(
      'Préliminaire',
    );
    expect(container.textContent).toContain('16 jours');
  });

  it('cellules vides affichées « — », texte repliable', () => {
    const { container } = render(
      <ComparatifTable colonnes={['Critère', 'Valeur']} lignes={[['X', '']]} />,
    );
    expect(container.textContent).toContain('—');
    for (const el of container.querySelectorAll('dd, td')) {
      expect(el.className).toContain('break-words');
    }
  });

  it('comparatifFromRows : union des clés, aucune cellule perdue', () => {
    const { colonnes, lignes } = comparatifFromRows([
      { Bloc: 'Vol', Qualification: 'Vol simple', Peine: '3 ans' },
      { Bloc: 'Autres', Infraction: 'Escroquerie', Peine: '5 ans' },
    ]);
    expect(colonnes).toEqual(['Bloc', 'Qualification', 'Peine', 'Infraction']);
    expect(lignes[1]).toEqual(['Autres', '—', '5 ans', 'Escroquerie']);
  });
});
