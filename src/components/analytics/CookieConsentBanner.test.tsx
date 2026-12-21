/** @vitest-environment jsdom */

import { afterEach, describe, expect, it } from 'vitest';

import { cleanup, render, screen } from '@testing-library/react';

import { CookieConsentBanner } from './CookieConsentBanner';

afterEach(() => {
  cleanup();
  localStorage.clear();
  delete document.body.dataset.cookieBannerOpen;
});

describe('CookieConsentBanner compacte (P1-A)', () => {
  it('première visite : barre au-dessus de la nav basse, boutons ≥ 44 px, réserve de page posée', () => {
    render(<CookieConsentBanner />);
    const banner = screen.getByRole('dialog', { name: /Cookies/ });
    // Au-dessus de la navigation basse mobile (~5,75 rem + safe-area), jamais dessus.
    expect(banner.className).toContain('bottom-[calc(5.75rem+env(safe-area-inset-bottom))]');
    expect(banner.className).toContain('lg:bottom-0');
    for (const name of ['Refuser', 'Accepter']) {
      expect(screen.getByRole('button', { name }).className).toContain('min-h-11');
    }
    // La hauteur de la barre est réservée en bas de page (globals.css).
    expect(document.body.dataset.cookieBannerOpen).toBe('1');
  });

  it('consentement déjà donné : aucune barre', () => {
    localStorage.setItem('examenopj_analytics_consent', 'granted');
    render(<CookieConsentBanner />);
    expect(screen.queryByRole('dialog', { name: /Cookies/ })).toBeNull();
  });
});
