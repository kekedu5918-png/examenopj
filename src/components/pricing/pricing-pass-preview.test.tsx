/** @vitest-environment jsdom */

import { afterEach, describe, expect, it, vi } from 'vitest';

import { cleanup, render, screen } from '@testing-library/react';

import type { CorrectionPreviewData } from './PremiumCorrectionPreview';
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

/** Fixture calquée sur la vraie copie annotée épreuve 1 du site
 *  (`copies-annotees-data.ts`) : escroquerie / abus de confiance. */
const PREVIEW: CorrectionPreviewData = {
  titre: 'Copie annotée — Épreuve 1 : qualifier sans confondre escroquerie et abus de confiance',
  contexte:
    'Extrait fictif d’une copie d’entraînement sur un faux artisan ayant obtenu un acompte par tromperie, puis détourné un outil confié par un voisin. Annotations de correcteur, comme en marge de copie.',
  noteIndicative: 'Copie d’entraînement notée 11/20 en l’état : qualifications justes, mais démonstration incomplète.',
  extraitsVisibles: [
    {
      texte: '« Karim a volé les 4 000 euros de Mme L., puisqu’il les a gardés sans faire les travaux. »',
      annotation: {
        type: 'erreur',
        titre: 'Mauvaise qualification dès la première phrase',
        commentaire:
          'Il n’y a pas vol : aucune soustraction, Mme L. a remis le chèque. La remise obtenue par tromperie relève de l’escroquerie (art. 313-1 du code pénal).',
        reformulation:
          '« Les faits commis au préjudice de Mme L. relèvent de l’escroquerie, article 313-1 du code pénal. »',
      },
    },
    {
      texte: '« Il s’est présenté comme chef d’équipe certifié, en tenue au logo de l’entreprise. »',
      annotation: {
        type: 'point-fort',
        titre: 'Élément matériel enchaîné dans le bon ordre',
        commentaire: 'Tromperie, puis remise déterminée par la tromperie, puis préjudice : c’est l’ordre attendu.',
      },
    },
  ],
  suiteMasquee: '« Pour la perceuse du voisin, c’est aussi une escroquerie, car Karim a menti. »',
};

describe('tarifs — Axe 4 : carte Pass mise en avant et extrait annoté gratuit', () => {
  afterEach(() => cleanup());

  it('carte Pass annuel : prix 30 €, badge sessions 2027, paiement unique', () => {
    const { container } = render(
      <PricingThreeColumnPage isLoggedIn={false} createCheckoutAction={vi.fn()} />,
    );
    const texte = container.textContent ?? '';
    expect(texte).toContain('Couvre les deux sessions 2027');
    expect(texte).toContain('30 €');
    expect(texte).toContain('/ 12 mois');
    expect(texte).toContain('Un seul paiement — soit 2,50 €/mois');
    expect(texte).toContain('Pas de renouvellement surprise : un paiement unique');
    expect(texte).toContain('Écrits de janvier ET de juin 2027 couverts');
    // Garantie formulée au futur, cohérente avec le checkout fermé.
    expect(texte).toContain('Satisfait ou remboursé 14 jours, dès l’ouverture des souscriptions');
    expect(texte).toContain('Souscription en ligne bientôt ouverte');
  });

  it('section extrait annoté : annotations visibles, suite masquée, chips du barème E1', () => {
    const { container } = render(
      <PricingThreeColumnPage
        isLoggedIn={false}
        createCheckoutAction={vi.fn()}
        correctionPreview={PREVIEW}
      />,
    );
    const texte = container.textContent ?? '';
    expect(texte).toContain('Ce que Premium corrige, en vrai');
    // Annotations des extraits visibles, reformulation comprise.
    expect(texte).toContain('Mauvaise qualification dès la première phrase');
    expect(texte).toContain('Reformulation attendue');
    expect(texte).toContain('Élément matériel enchaîné dans le bon ordre');
    // Chips du barème de formation E1.
    expect(texte).toContain('Démonstration : 15 pts');
    expect(texte).toContain('Introduction : 1 pt');
    expect(texte).toContain('Présentation : 2 pts');
    expect(texte).toContain('Conclusion : 2 pts');
    // Suite masquée : présente dans le DOM mais floutée et non sélectionnable.
    const blur = Array.from(container.querySelectorAll('p')).find((el) =>
      el.className.includes('blur-'),
    );
    expect(blur).toBeDefined();
    expect(blur?.className).toContain('select-none');
    expect(blur?.getAttribute('aria-hidden')).toBe('true');
    expect(blur?.textContent).toContain('perceuse du voisin');
    // L'annotation de l'extrait masqué ne doit pas fuiter en clair.
    expect(texte).not.toContain('Frontière escroquerie / abus de confiance manquée');
  });

  it('checkout fermé : aucun lien d’achat actif pour les offres payantes', () => {
    const { container } = render(
      <PricingThreeColumnPage
        isLoggedIn={false}
        createCheckoutAction={vi.fn()}
        correctionPreview={PREVIEW}
      />,
    );
    const hrefs = Array.from(container.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(hrefs.some((h) => h?.includes('checkout'))).toBe(false);
    expect(hrefs.some((h) => h?.includes('stripe'))).toBe(false);
    const texte = container.textContent ?? '';
    expect(texte).not.toContain('Prendre le Pass');
    expect(texte).not.toContain('S’abonner');
    // Les deux CTA payants restent sur l'essai gratuit, comme l'existant fermé.
    expect(screen.getAllByRole('button', { name: /Commencer l’essai gratuit/ })).toHaveLength(2);
  });
});
