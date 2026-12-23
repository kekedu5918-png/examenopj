/** @vitest-environment jsdom */

import { afterEach, describe, expect, it } from 'vitest';

import { cleanup, fireEvent, render, screen } from '@testing-library/react';

import { ElementsObligatoiresChecklist, statutPourElement } from './ElementsObligatoiresChecklist';

const ELEMENTS = [
  'Identité complète du mis en cause',
  'Qualification juridique (article 311-1 CP)',
  'Formule de clôture et signature OPJ',
];

describe('statutPourElement — appariement élément obligatoire ↔ correction IA', () => {
  it('appariement exact après normalisation (accents, casse, ponctuation)', () => {
    expect(
      statutPourElement('Identité complète du mis en cause', [
        { intitule: 'identite complete du mis en cause', statut: 'present' },
      ]),
    ).toBe('present');
    expect(
      statutPourElement('Qualification juridique (article 311-1 CP)', [
        { intitule: 'Qualification juridique (article 311-1 CP)', statut: 'incomplet' },
      ]),
    ).toBe('incomplet');
  });

  it('aucun appariement fiable → null, pas de statut inventé', () => {
    expect(
      statutPourElement('Formule de clôture et signature OPJ', [
        { intitule: 'Description précise des faits', statut: 'present' },
      ]),
    ).toBeNull();
  });
});

describe('ElementsObligatoiresChecklist — rendu après soumission', () => {
  afterEach(() => cleanup());

  it('tableau Élément | Présent dans ma copie, pré-rempli depuis la correction', () => {
    render(
      <ElementsObligatoiresChecklist
        elementsObligatoires={ELEMENTS}
        elementsCorrection={[
          { intitule: 'Identité complète du mis en cause', statut: 'present' },
          { intitule: 'Qualification juridique (article 311-1 CP)', statut: 'absent' },
        ]}
      />,
    );
    expect(screen.getByText('Élément')).toBeTruthy();
    expect(screen.getByText('Présent dans ma copie')).toBeTruthy();
    const identite = screen.getByLabelText(/Présent dans ma copie : Identité/) as HTMLInputElement;
    const qualif = screen.getByLabelText(/Présent dans ma copie : Qualification/) as HTMLInputElement;
    const cloture = screen.getByLabelText(/Présent dans ma copie : Formule/) as HTMLInputElement;
    expect(identite.checked).toBe(true);
    expect(qualif.checked).toBe(false);
    // Sans correspondance dans la correction : décoché, modifiable à la main.
    expect(cloture.checked).toBe(false);
    fireEvent.click(cloture);
    expect(cloture.checked).toBe(true);
  });

  it('sans correction disponible : checklist simple, tout décoché', () => {
    render(<ElementsObligatoiresChecklist elementsObligatoires={ELEMENTS} />);
    for (const el of ELEMENTS) {
      const box = screen.getByLabelText(`Présent dans ma copie : ${el}`) as HTMLInputElement;
      expect(box.checked).toBe(false);
    }
  });
});
