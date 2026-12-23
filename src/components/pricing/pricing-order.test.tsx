/** @vitest-environment jsdom */

import { afterEach, describe, expect, it, vi } from 'vitest';

import { cleanup, render, screen } from '@testing-library/react';

import { PricingThreeColumnPage } from './PricingThreeColumnPage';

vi.mock('next/link', () => ({
  default: ({
    children,
    href,
    ...rest
  }: {
    children: React.ReactNode;
    href: string;
    className?: string;
  }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

/**
 * Lot P0 parcours (2026-12-20) — tarifs :
 * - défaut mensuel : le Pass 30 € n’est plus le premier prix lu ;
 * - étiquette unique sur la carte Premium (fini « RECOMMANDÉ / PLAN
 *   PREMIUM / PREMIUM ») ;
 * - confiance (remboursé 14 jours, essai sans carte) au-dessus des cartes ;
 * - checkout fermé par défaut : le CTA propose l’essai gratuit, pas un
 *   paiement immédiat impossible.
 * (Remplace l’ancien verrouillage « lot C » qui encodait l’ordre et les
 * étiquettes relevés comme défauts par l’audit utilisateur du 2026-12-20.)
 */
describe('tarifs — défaut mensuel, étiquette unique, confiance d’abord, CTA honnête', () => {
  afterEach(() => cleanup());

  it('trois cartes affichées d’emblée : Gratuit, Premium mensuel et Pass annuel (plus de segmenté)', () => {
    const { container } = render(
      <PricingThreeColumnPage isLoggedIn={false} createCheckoutAction={vi.fn()} />,
    );
    const texte = container.textContent ?? '';
    // Axe 4 (2026-12-23) : le Pass n'est plus caché derrière un segmenté,
    // les trois offres sont visibles en même temps, comme la prévisualisation validée.
    expect(screen.queryByRole('button', { name: /Mensuel ·/ })).toBeNull();
    expect(texte).toContain('Premium mensuel');
    expect(texte).toContain('Pass annuel');
    expect(texte).toContain('Gratuit');
  });

  it('une seule étiquette Premium, prix 4,99 / Pass 30 présents', () => {
    const { container } = render(
      <PricingThreeColumnPage isLoggedIn={false} createCheckoutAction={vi.fn()} />,
    );
    const texte = container.textContent ?? '';
    expect(screen.queryByText('Recommandé')).toBeNull();
    expect(texte).not.toContain('Plan Premium');
    expect(texte).not.toContain('PREMIUM ·');
    expect(texte).not.toContain('Plan gratuit');
    expect(texte).toContain('4,99');
    expect(texte).toContain('30 €');
    // Pas de micro-texte sous le plancher explicite de 12 px dans la page.
    expect(container.innerHTML).not.toMatch(/text-\[(8|9|10|11)px\]/);
  });

  it('la confiance (remboursé 14 jours) arrive avant les cartes tarifaires', () => {
    const { container } = render(
      <PricingThreeColumnPage isLoggedIn={false} createCheckoutAction={vi.fn()} />,
    );
    const texte = container.textContent ?? '';
    expect(texte.indexOf('Satisfait ou remboursé 14 jours')).toBeGreaterThan(-1);
    expect(texte.indexOf('Satisfait ou remboursé 14 jours')).toBeLessThan(
      texte.indexOf('Tout le contenu gratuit'),
    );
  });

  it('checkout fermé : le CTA propose l’essai gratuit, pas un paiement immédiat', () => {
    const { container } = render(
      <PricingThreeColumnPage isLoggedIn={false} createCheckoutAction={vi.fn()} />,
    );
    const texte = container.textContent ?? '';
    expect(texte).toContain('Commencer l’essai gratuit');
    expect(texte).not.toContain('Créer un compte et prendre le Pass');
    expect(texte).not.toContain('Créer un compte et s’abonner');
    expect(texte).toContain('Le paiement en ligne ouvrira prochainement');
  });
});
