/** @vitest-environment jsdom */

import { afterEach, describe, expect, it } from 'vitest';

import { GRILLE_ORAL, SUJETS_ORAL } from '@/data/methodo/oral-entrainement';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';

import { OralEntrainementClient, parseAttenduPreparation } from './OralEntrainementClient';

describe('OralEntrainementClient — les 6 sujets en entier, attendus, auto-notation', () => {
  afterEach(() => cleanup());

  it('parseAttenduPreparation : coupe au premier « : » sans perdre de texte', () => {
    const src = SUJETS_ORAL[0]!.attendusPreparation[0]!;
    const parsed = parseAttenduPreparation(src, 0);
    expect(parsed.critere).toBe('Cadre');
    expect(src.startsWith(parsed.critere)).toBe(true);
    expect(src).toContain(parsed.attendu);
    expect(parseAttenduPreparation('Sans séparateur', 2)).toEqual({
      critere: 'Point 3',
      attendu: 'Sans séparateur',
    });
  });

  it('chaque sujet est sélectionnable et son énoncé complet s’affiche', () => {
    render(<OralEntrainementClient sujets={SUJETS_ORAL} grille={GRILLE_ORAL} fullAccess />);
    for (const sujet of SUJETS_ORAL) {
      fireEvent.click(screen.getByRole('button', { name: new RegExp(sujet.titre.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) }));
      for (const paragraphe of sujet.enonce) {
        expect(document.body.textContent).toContain(paragraphe);
      }
    }
  });

  it('attendus de préparation : cachés avant la phase de préparation, puis en tableau Critère | Attendu', () => {
    render(<OralEntrainementClient sujets={SUJETS_ORAL} grille={GRILLE_ORAL} fullAccess />);
    const sujet = SUJETS_ORAL[1]!;
    fireEvent.click(screen.getByRole('button', { name: new RegExp('accident') }));
    expect(document.querySelector('table')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /Préparation terminée/ }));
    const table = document.querySelector('table');
    expect(table).toBeTruthy();
    expect(within(table as HTMLElement).getByText('Critère')).toBeTruthy();
    expect(within(table as HTMLElement).getByText('Attendu pour ce sujet')).toBeTruthy();
    // Aucun attendu du sujet n'est perdu par le découpage Critère | Attendu.
    for (const attendu of sujet.attendusPreparation) {
      const parsed = parseAttenduPreparation(attendu, 0);
      expect(table!.textContent).toContain(parsed.critere);
      expect(table!.textContent).toContain(parsed.attendu);
    }
  });

  it('auto-notation interactive : le total /20 suit les notes saisies', () => {
    render(<OralEntrainementClient sujets={SUJETS_ORAL} grille={GRILLE_ORAL} fullAccess />);
    const first = GRILLE_ORAL[0]!;
    const input = screen.getByLabelText(`Note pour ${first.critere}`) as HTMLInputElement;
    fireEvent.change(input, { target: { value: '2' } });
    expect(document.body.textContent).toContain('Total auto-notation : 2 / 20');
    // Borne au barème du critère.
    fireEvent.change(input, { target: { value: '99' } });
    expect(document.body.textContent).toContain(`Total auto-notation : ${first.points} / 20`);
  });
});
