/** @vitest-environment jsdom */

import { afterEach, describe, expect, it } from 'vitest';

import { requestCookieConsentOpen } from '@/lib/analytics/consent';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';

import { CookieConsentBanner, CookieConsentBarreHaut } from './CookieConsentBanner';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

describe('CookieConsentBanner — bande compacte dans le flux, en début de parcours (cycle 2)', () => {
  it('première visite : le panneau est présent dès le chargement, sans aucune interaction', () => {
    render(<CookieConsentBanner />);
    expect(screen.getByRole('dialog', { name: /Cookies/ })).toBeTruthy();
  });

  it('le panneau est dans le flux : aucun positionnement fixe, il ne peut rien recouvrir', () => {
    render(<CookieConsentBanner />);
    const banner = screen.getByRole('dialog', { name: /Cookies/ });
    expect(banner.className).not.toContain('fixed');
    expect(banner.className).not.toContain('absolute');
    expect(banner.className).not.toContain('sticky');
    // Plus de réserve de hauteur posée sur le body : le flux suffit.
    expect(document.body.dataset.cookieBannerOpen).toBeUndefined();
  });

  it('Refuser est aussi accessible qu’Accepter : même taille, boutons ≥ 44 px', () => {
    render(<CookieConsentBanner />);
    const refuser = screen.getByRole('button', { name: 'Refuser' });
    const accepter = screen.getByRole('button', { name: 'Accepter' });
    for (const btn of [refuser, accepter]) {
      expect(btn.className).toContain('min-h-11');
      expect(btn.className).toContain('px-4');
    }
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

  it('refus : choix mémorisé et panneau masqué', () => {
    render(<CookieConsentBanner />);
    fireEvent.click(screen.getByRole('button', { name: 'Refuser' }));
    expect(localStorage.getItem('examenopj_analytics_consent')).toBe('denied');
    expect(screen.queryByRole('dialog', { name: /Cookies/ })).toBeNull();
  });

  it('acceptation : choix mémorisé et panneau masqué', () => {
    render(<CookieConsentBanner />);
    fireEvent.click(screen.getByRole('button', { name: 'Accepter' }));
    expect(localStorage.getItem('examenopj_analytics_consent')).toBe('granted');
    expect(screen.queryByRole('dialog', { name: /Cookies/ })).toBeNull();
  });

  it('consentement déjà donné : aucun panneau', () => {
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

  it('variante « hero » (accueil) : une carte dans le flux, mêmes choix', () => {
    render(<CookieConsentBanner variante='hero' />);
    const banner = screen.getByRole('dialog', { name: /Cookies/ });
    expect(banner.className).toContain('rounded-2xl');
    expect(banner.className).not.toContain('fixed');
    expect(screen.getByRole('button', { name: 'Refuser' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Accepter' })).toBeTruthy();
  });

  it('variante « frequence » (Lot 3) : panneau nuit dans le flux, Accepter en contour gyro — jamais un second primaire plein', () => {
    render(<CookieConsentBanner variante='frequence' />);
    const banner = screen.getByRole('dialog', { name: /Cookies/ });
    expect(banner.className).toContain('fq-panel-2');
    expect(banner.className).not.toContain('fixed');
    const accepter = screen.getByRole('button', { name: 'Accepter' });
    // Contour gyro (bordure + texte), pas de fond gyro plein : le seul
    // primaire plein d'une surface FRÉQUENCE reste celui de l'en-tête.
    expect(accepter.className).toContain('border-fq-gyro');
    expect(accepter.className).toContain('text-fq-gyro');
    expect(accepter.className).not.toContain('bg-fq-gyro');
    expect(screen.getByRole('button', { name: 'Refuser' })).toBeTruthy();
  });

  it('montage layout : la barre est rendue dans son emplacement dédié (retrait sur l’accueil en CSS)', () => {
    // Le retrait sur l'accueil est une règle CSS de globals.css
    // (body:has([data-home-light])) : ici on vérifie le contrat DOM —
    // l'emplacement marqué que la règle cible, et la bande dedans.
    const { container } = render(<CookieConsentBarreHaut />);
    const slot = container.querySelector('[data-cookie-barre-slot]');
    expect(slot).not.toBeNull();
    const banner = screen.getByRole('dialog', { name: /Cookies/ });
    expect(banner.className).toContain('border-b');
    expect(slot?.contains(banner)).toBe(true);
  });
});
