/** @vitest-environment jsdom */

/**
 * Libellé quota — un libellé par état (audit design 2026-12-29, point 8).
 * Le compteur décrit l'état gratuit actuel ; l'illimité doit être attribué
 * nommément à l'accès complet, jamais juxtaposé comme un même état
 * (« 0 / 5 utilisées » + « illimité » se contredisaient en apparence).
 */

import { afterEach, describe, expect, it } from 'vitest';

import { cleanup, render, screen } from '@testing-library/react';

import { FreemiumDailyQuotaProgress } from './freemium-daily-quota';

describe('FreemiumDailyQuotaProgress — libellés par état', () => {
  afterEach(() => cleanup());

  it('quiz : compteur gratuit + illimité attribué à l’accès complet', () => {
    render(<FreemiumDailyQuotaProgress used={0} max={5} unit="quiz" />);
    expect(screen.getByText("0 / 5 questions utilisées aujourd'hui")).toBeTruthy();
    const card = screen.getByText(/Avec l/).closest('div');
    expect(card?.textContent).toMatch(/accès complet/);
    expect(card?.textContent).toMatch(/questions illimitées, sans compteur/);
    expect(card?.textContent).not.toMatch(/:\s*illimité\./);
  });

  it('flashcards : même règle de libellé', () => {
    render(<FreemiumDailyQuotaProgress used={2} max={5} unit="flashcards" />);
    expect(screen.getByText("2 / 5 flashcards vues aujourd'hui")).toBeTruthy();
    expect(screen.getByText(/flashcards illimitées, sans compteur/)).toBeTruthy();
  });
});
