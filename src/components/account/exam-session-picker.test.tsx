/** @vitest-environment jsdom */

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { EXAM_SESSION_STORAGE_KEY } from '@/lib/exam-session';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';

import { ExamSessionPicker } from './ExamSessionPicker';

describe('ExamSessionPicker — choix de session visée', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => cleanup());

  it('variante inline : session par défaut affichée (janvier 2027 en décembre 2026)', () => {
    render(<ExamSessionPicker variant='inline' />);
    expect(screen.getByText(/Session visée : 8 janvier 2027 · Modifier/)).toBeTruthy();
  });

  it('sélection juin : choix écrit en localStorage avec le libellé honnête de l’ancre', () => {
    render(<ExamSessionPicker variant='card' />);
    const juin = screen.getByRole('radio', {
      name: /Juin 2027 \(jour officiel non communiqué/,
    });
    fireEvent.click(juin);
    expect(localStorage.getItem(EXAM_SESSION_STORAGE_KEY)).toBe('juin-2027');
  });

  it('choix local préexistant : juin présélectionné au montage', () => {
    localStorage.setItem(EXAM_SESSION_STORAGE_KEY, 'juin-2027');
    render(<ExamSessionPicker variant='card' />);
    const juin = screen.getByRole('radio', {
      name: /Juin 2027 \(jour officiel non communiqué/,
    }) as HTMLInputElement;
    expect(juin.checked).toBe(true);
  });
});
