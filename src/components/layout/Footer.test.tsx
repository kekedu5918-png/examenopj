/** @vitest-environment jsdom */

import { afterEach, describe, expect, it, vi } from 'vitest';

import { OPEN_COOKIE_CONSENT_EVENT } from '@/lib/analytics/consent';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';

import { Footer } from './Footer';

vi.mock('next/navigation', () => ({
  usePathname: () => '/pricing',
}));

afterEach(() => {
  cleanup();
});

describe('Footer — lien « Gérer les cookies »', () => {
  it('présent au même niveau que Mentions légales et CGV (groupe Informations)', () => {
    render(<Footer />);
    const button = screen.getByRole('button', { name: 'Gérer les cookies' });
    expect(button).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Mentions légales' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'CGV' })).toBeTruthy();
  });

  it('au clic : émet la demande de réouverture du panneau de consentement', () => {
    const onOpen = vi.fn();
    window.addEventListener(OPEN_COOKIE_CONSENT_EVENT, onOpen);
    try {
      render(<Footer />);
      fireEvent.click(screen.getByRole('button', { name: 'Gérer les cookies' }));
      expect(onOpen).toHaveBeenCalledTimes(1);
    } finally {
      window.removeEventListener(OPEN_COOKIE_CONSENT_EVENT, onOpen);
    }
  });
});
