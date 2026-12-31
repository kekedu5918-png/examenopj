/** @vitest-environment jsdom */

import { afterEach, describe, expect, it, vi } from 'vitest';

import { FQ_HEX } from '@/lib/frequence';
import { cleanup, render, screen } from '@testing-library/react';

import { FrequenceHeader, FrequenceHeaderShell } from './FrequenceHeader';
import { FrequenceMark } from './FrequenceMark';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('FrequenceMark — symbole de marque', () => {
  it('rend un SVG contenant la bande inclinée au filet sérigraphie (direction B)', () => {
    const { container } = render(<FrequenceMark />);
    const svg = container.querySelector('svg');
    expect(svg).toBeTruthy();
    // Décoratif par défaut : le nom est porté par le texte voisin.
    expect(svg?.getAttribute('aria-hidden')).toBe('true');
    // Direction B (Lot 3 bis, décision de Kevin du 2026-12-31) : la
    // bande porte le filet sérigraphie — dégradé gyro → blanc → rouge
    // aux arrêts du filet réel (52 % / 82 %).
    const band = container.querySelector('rect[fill="url(#fq-mark-bbr)"]');
    expect(band).toBeTruthy();
    const stops = [...container.querySelectorAll('#fq-mark-bbr stop')].map(
      (s) => `${s.getAttribute('offset')}:${s.getAttribute('stop-color')}`,
    );
    expect(stops).toEqual([
      `0:${FQ_HEX.gyro}`,
      `0.52:${FQ_HEX.gyro}`,
      `0.52:${FQ_HEX.text}`,
      `0.82:${FQ_HEX.text}`,
      `0.82:${FQ_HEX.rouge}`,
      `1:${FQ_HEX.rouge}`,
    ]);
    // Sous-bande et point « en service » au rouge système.
    expect(container.querySelectorAll(`[fill="${FQ_HEX.rouge}"]`).length).toBeGreaterThanOrEqual(2);
    // Le brassard est sorti de la marque (réservé au Par cœur).
    expect(container.querySelector(`[fill="${FQ_HEX.brassard}"]`)).toBeNull();
    // Tuile N2.
    expect(container.querySelector(`rect[fill="${FQ_HEX.n2}"]`)).toBeTruthy();
  });

  it('avec title : role img et titre accessible', () => {
    const { container } = render(<FrequenceMark title='ExamenOPJ' />);
    const svg = container.querySelector('svg');
    expect(svg?.getAttribute('role')).toBe('img');
    expect(svg?.getAttribute('aria-hidden')).toBeNull();
    expect(container.querySelector('title')?.textContent).toBe('ExamenOPJ');
  });

  it('snapshot de la marque', () => {
    const { container } = render(<FrequenceMark />);
    expect(container.firstChild).toMatchSnapshot();
  });
});

describe('FrequenceHeader — primaire unique', () => {
  it('contient exactement un élément .fq-btn-primary (lien)', () => {
    const { container } = render(
      <FrequenceHeader
        homeHref='/'
        isLoggedIn={false}
        primaryHref='/entrainement/quiz'
        primaryLabel='Prendre le service'
      />,
    );
    expect(container.querySelectorAll('.fq-btn-primary')).toHaveLength(1);
    const primary = screen.getByRole('link', { name: 'Prendre le service' });
    expect(primary.getAttribute('href')).toBe('/entrainement/quiz');
    // Filet sérigraphie en tête et mention radio.
    expect(container.querySelector('.fq-serigraphie')).toBeTruthy();
    expect(container.textContent).toContain('En service · Canal 01');
  });

  it('état désactivé : un bouton disabled, toujours un seul primaire', () => {
    const { container } = render(
      <FrequenceHeader
        homeHref='/compte'
        isLoggedIn
        primaryHref='/compte'
        primaryLabel='Reprendre'
        primaryDisabled
      />,
    );
    expect(container.querySelectorAll('.fq-btn-primary')).toHaveLength(1);
    const button = screen.getByRole('button', { name: 'Reprendre' });
    expect((button as HTMLButtonElement).disabled).toBe(true);
    expect(screen.queryByRole('link', { name: 'Reprendre' })).toBeNull();
  });

  it('snapshot de l’en-tête', () => {
    const { container } = render(
      <FrequenceHeader
        homeHref='/'
        isLoggedIn={false}
        primaryHref='/entrainement/quiz'
        primaryLabel='Prendre le service'
        navItems={[
          { href: '/infractions', label: 'Infractions' },
          { href: '/fondamentaux', label: 'Fondamentaux' },
        ]}
      />,
    );
    expect(container.firstChild).toMatchSnapshot();
  });
});

describe('FrequenceHeaderShell — état neutre sans fetch résolu', () => {
  it('rend le primaire anonyme « Prendre le service » vers le quiz', () => {
    // Fetch jamais résolu : le shell doit rester sur l'état neutre.
    vi.stubGlobal(
      'fetch',
      vi.fn(() => new Promise(() => {})),
    );
    const { container } = render(<FrequenceHeaderShell />);
    expect(container.querySelectorAll('.fq-btn-primary')).toHaveLength(1);
    const primary = screen.getByRole('link', { name: 'Prendre le service' });
    expect(primary.getAttribute('href')).toBe('/entrainement/quiz');
    expect(screen.queryByRole('link', { name: 'Reprendre' })).toBeNull();
  });
});
