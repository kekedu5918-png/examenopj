/** @vitest-environment jsdom */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { CHAINES_SUJETS } from '@/data/chaine/chaine-sujets';
import type { ChaineCorrigeMaillon } from '@/data/chaine/chaine-types';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';

import { ChaineClient } from './ChaineClient';

const CORRIGE: ChaineCorrigeMaillon = {
  qualification: 'Violation de domicile',
  article: 'art. 226-4 du code pénal',
  classification: 'délit',
  materiel: 'introduction dans le domicile d’autrui, par effraction',
  moral: 'conscience d’entrer chez autrui',
  prqc: 'Prévu et Réprimé par l’art. 226-4 du code pénal · Qualification : violation de domicile · Classification : délit.',
  distracteurPrincipal: 'la dégradation',
  refutation: 'La porte forcée est absorbée par l’effraction.',
  bonneOption: 0,
  fiche: null,
  pointKey: 'chaine:test-q1',
  pointLabel: 'Violation de domicile',
};

function mockMatchMedia(reduced: boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: reduced && query.includes('prefers-reduced-motion'),
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

async function jouerPremierMaillon() {
  const sujet = CHAINES_SUJETS[0];
  render(<ChaineClient sujet={sujet} mode='guidee' />);
  fireEvent.click(screen.getByRole('button', { name: sujet.maillons[0].options[0] }));
  fireEvent.click(screen.getByRole('button', { name: /Valider ce maillon/ }));
  await waitFor(() => expect(screen.getByTestId('chaine-feedback')).toBeTruthy());
}

describe('ChaineClient — fluidité (animé)', () => {
  beforeEach(() => {
    mockMatchMedia(false);
    global.fetch = vi.fn(async () => ({
      ok: true,
      json: async () => ({ correct: true, corrige: CORRIGE }),
    })) as unknown as typeof fetch;
  });
  afterEach(() => cleanup());

  it('validation : coche SVG dessinée, segment rempli, nœud suivant actif', async () => {
    await jouerPremierMaillon();
    const nodes = screen.getAllByTestId('chaine-node');
    expect(nodes[0].getAttribute('data-etat')).toBe('resolu');
    const path = nodes[0].querySelector('svg path');
    expect(path).toBeTruthy();
    expect(path!.getAttribute('class')).toContain('chaine-check-path');
    expect(path!.getAttribute('d')).toBe('M4 12.5 L9.5 18 L20 6.5');
    expect(nodes[1].getAttribute('data-etat')).toBe('en-cours');
    const segments = screen.getAllByTestId('chaine-segment');
    expect(segments[0].getAttribute('data-filled')).toBe('true');
    expect(segments[0].className).toContain('chaine-segment-fill');
    if (segments[1]) expect(segments[1].getAttribute('data-filled')).toBe('false');
    expect(screen.getByTestId('chaine-client').getAttribute('data-reduced-motion')).toBe('false');
  });

  it('feedback en cascade : feedback 0, piège 1, PRQC 2, éléments 3, aperçu 4 — fondu croisé d’écran', async () => {
    await jouerPremierMaillon();
    const screenEl = screen.getByTestId('chaine-screen');
    expect(screenEl.getAttribute('data-phase')).toBe('feedback');
    expect(screenEl.className).toContain('chaine-screen-enter');
    const cases: Array<[string, string]> = [
      ['chaine-feedback', '0'],
      ['chaine-piege', '1'],
      ['chaine-prqc', '2'],
      ['chaine-elements', '3'],
    ];
    for (const [testid, i] of cases) {
      const el = screen.getByTestId(testid);
      expect(el.className, testid).toContain('chaine-rise');
      expect((el as HTMLElement).style.getPropertyValue('--chaine-i'), testid).toBe(i);
    }
    // L'ordre du DOM suit l'ordre de lecture : feedback < piège < PRQC < éléments.
    const fb = screen.getByTestId('chaine-feedback');
    expect(fb.contains(screen.getByTestId('chaine-piege'))).toBe(true);
    expect(fb.contains(screen.getByTestId('chaine-prqc'))).toBe(true);
  });

  it('écran suivant : bandeau-récap du maillon résolu posé en haut, en cascade', async () => {
    await jouerPremierMaillon();
    fireEvent.click(screen.getByRole('button', { name: /Passer à Q2/ }));
    const recap = await screen.findByTestId('chaine-recap');
    expect(recap.className).toContain('chaine-rise');
    expect((recap as HTMLElement).style.getPropertyValue('--chaine-i')).toBe('0');
    // Le récap ne nomme que le maillon RÉSOLU, avec les données du corrigé reçu.
    expect(recap.textContent).toContain('Q1 — Violation de domicile');
    expect(recap.textContent).toContain('art. 226-4 du code pénal');
    expect(screen.getByTestId('chaine-screen').getAttribute('data-phase')).toBe('question');
    expect(screen.getByTestId('chaine-screen').className).toContain('chaine-screen-enter');
  });
});

describe('ChaineClient — fluidité (prefers-reduced-motion)', () => {
  beforeEach(() => {
    mockMatchMedia(true);
    global.fetch = vi.fn(async () => ({
      ok: true,
      json: async () => ({ correct: true, corrige: CORRIGE }),
    })) as unknown as typeof fetch;
  });
  afterEach(() => cleanup());

  it('aucune classe d’animation, états finaux immédiats et complets', async () => {
    await jouerPremierMaillon();
    expect(screen.getByTestId('chaine-client').getAttribute('data-reduced-motion')).toBe('true');
    expect(screen.getByTestId('chaine-fil').getAttribute('data-reduced-motion')).toBe('true');
    expect(screen.getByTestId('chaine-screen').className).not.toContain('chaine-screen-enter');
    for (const testid of ['chaine-feedback', 'chaine-piege', 'chaine-prqc', 'chaine-elements']) {
      const el = screen.getByTestId(testid);
      expect(el.className, testid).not.toContain('chaine-rise');
      expect((el as HTMLElement).style.getPropertyValue('--chaine-i'), testid).toBe('');
    }
    // États finaux présents : coche rendue (sans tracé animé), segment rempli, contenu du feedback lisible.
    const nodes = screen.getAllByTestId('chaine-node');
    expect(nodes[0].getAttribute('data-etat')).toBe('resolu');
    const path = nodes[0].querySelector('svg path');
    expect(path).toBeTruthy();
    expect(path!.getAttribute('class') ?? '').not.toContain('chaine-check-path');
    expect(screen.getAllByTestId('chaine-segment')[0].getAttribute('data-filled')).toBe('true');
    expect(screen.getByTestId('chaine-feedback').textContent).toContain('Violation de domicile');
  });

  it('récap en reduced-motion : présent, sans animation', async () => {
    await jouerPremierMaillon();
    fireEvent.click(screen.getByRole('button', { name: /Passer à Q2/ }));
    const recap = await screen.findByTestId('chaine-recap');
    expect(recap.className).not.toContain('chaine-rise');
    expect(recap.textContent).toContain('Q1 — Violation de domicile');
  });
});
