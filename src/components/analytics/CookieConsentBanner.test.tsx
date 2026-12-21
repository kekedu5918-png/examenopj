/** @vitest-environment jsdom */

import { afterEach, describe, expect, it } from 'vitest';

import { requestCookieConsentOpen } from '@/lib/analytics/consent';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';

import { CookieConsentBanner } from './CookieConsentBanner';

afterEach(() => {
  cleanup();
  localStorage.clear();
  delete document.body.dataset.cookieBannerOpen;
});

describe('CookieConsentBanner mini-barre (correctif 2026-12-21)', () => {
  it('première visite : mini-barre au-dessus de la nav basse, pastille desktop, boutons ≥ 44 px, réserve posée', () => {
    render(<CookieConsentBanner />);
    const banner = screen.getByRole('dialog', { name: /Cookies/ });
    // Au-dessus de la navigation basse mobile (~5,75 rem + safe-area), jamais dessus.
    expect(banner.className).toContain('bottom-[calc(5.75rem+env(safe-area-inset-bottom))]');
    // Desktop : pastille à largeur limitée en bas à droite, plus de bandeau pleine largeur.
    expect(banner.className).toContain('lg:w-[24rem]');
    expect(banner.className).not.toContain('lg:inset-x-0');
    expect(banner.className).not.toContain('lg:bottom-0');
    for (const name of ['Refuser', 'Accepter']) {
      expect(screen.getByRole('button', { name }).className).toContain('min-h-11');
    }
    // La hauteur de la barre est réservée en bas de page (globals.css).
    expect(document.body.dataset.cookieBannerOpen).toBe('1');
  });

  it('texte court, tutoiement, lien « En savoir plus », aucun vouvoiement', () => {
    render(<CookieConsentBanner />);
    const banner = screen.getByRole('dialog', { name: /Cookies/ });
    expect(banner.textContent).toContain('seulement avec ton accord');
    expect(banner.textContent).not.toMatch(/votre|vous/i);
    const link = screen.getByRole('link', { name: 'En savoir plus' });
    expect(link.getAttribute('href')).toBe('/mentions-legales');
    // Pas de « Personnaliser » : aucune gestion granulaire n'existe sur le site.
    expect(screen.queryByRole('button', { name: /Personnaliser/ })).toBeNull();
  });

  it('refus : choix mémorisé, barre masquée, réserve retirée', () => {
    render(<CookieConsentBanner />);
    fireEvent.click(screen.getByRole('button', { name: 'Refuser' }));
    expect(localStorage.getItem('examenopj_analytics_consent')).toBe('denied');
    expect(screen.queryByRole('dialog', { name: /Cookies/ })).toBeNull();
    expect(document.body.dataset.cookieBannerOpen).toBeUndefined();
  });

  it('acceptation : choix mémorisé et barre masquée', () => {
    render(<CookieConsentBanner />);
    fireEvent.click(screen.getByRole('button', { name: 'Accepter' }));
    expect(localStorage.getItem('examenopj_analytics_consent')).toBe('granted');
    expect(screen.queryByRole('dialog', { name: /Cookies/ })).toBeNull();
  });

  it('consentement déjà donné : aucune barre', () => {
    localStorage.setItem('examenopj_analytics_consent', 'granted');
    render(<CookieConsentBanner />);
    expect(screen.queryByRole('dialog', { name: /Cookies/ })).toBeNull();
  });

  it('« Gérer les cookies » (pied de page) : le panneau se rouvre malgré un choix déjà mémorisé', () => {
    localStorage.setItem('examenopj_analytics_consent', 'granted');
    render(<CookieConsentBanner />);
    expect(screen.queryByRole('dialog', { name: /Cookies/ })).toBeNull();
    act(() => {
      requestCookieConsentOpen();
    });
    expect(screen.getByRole('dialog', { name: /Cookies/ })).toBeTruthy();
  });

  it('réouverture puis retrait : le nouveau choix écrase l’ancien (denied)', () => {
    localStorage.setItem('examenopj_analytics_consent', 'granted');
    render(<CookieConsentBanner />);
    act(() => {
      requestCookieConsentOpen();
    });
    fireEvent.click(screen.getByRole('button', { name: 'Refuser' }));
    expect(localStorage.getItem('examenopj_analytics_consent')).toBe('denied');
    expect(screen.queryByRole('dialog', { name: /Cookies/ })).toBeNull();
  });

  it('réouverture puis accord redonné : le choix redevient granted', () => {
    localStorage.setItem('examenopj_analytics_consent', 'denied');
    render(<CookieConsentBanner />);
    act(() => {
      requestCookieConsentOpen();
    });
    fireEvent.click(screen.getByRole('button', { name: 'Accepter' }));
    expect(localStorage.getItem('examenopj_analytics_consent')).toBe('granted');
    expect(screen.queryByRole('dialog', { name: /Cookies/ })).toBeNull();
  });
});
