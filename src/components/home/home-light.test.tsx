/** @vitest-environment jsdom */

/**
 * Accueil allégé radicalement (2026-12-20) : promesse + une action,
 * preuve, prix + confiance. Les anciennes sections empilées (outils,
 * épreuves, référentiel, appel final dupliqué) ne reviennent pas ;
 * FAQ et index SEO restent dans le DOM, repliés.
 */

import { afterEach, describe, expect, it } from 'vitest';

import { HomeFaqSection } from '@/components/home/home-faq-section';
import { HomeInfractionsSeoIndex } from '@/components/home/home-infractions-seo-index';
import { HomePageClient } from '@/components/home/home-page-client';
import { cleanup, render, screen, within } from '@testing-library/react';

afterEach(() => cleanup());

const preview = [
  { id: 'meurtre', infraction: 'Le meurtre', familleLabel: 'Contre les personnes' },
  { id: 'vol', infraction: 'Le vol', familleLabel: 'Contre les biens' },
  { id: 'escroquerie', infraction: "L'escroquerie", familleLabel: 'Contre les biens' },
];

describe('accueil allégé : trois blocs, pas d’empilement', () => {
  it('promesse, une action principale, preuve, prix et confiance', () => {
    render(<HomePageClient catalogTotal={168} quizTotal={253} infractionPreview={preview} />);

    expect(screen.getByRole('heading', { level: 1, name: /L’examen OPJ/ })).toBeTruthy();
    expect(screen.getAllByRole('link', { name: /Commencer gratuitement/ }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('heading', { name: /L’essentiel d’abord/ })).toBeTruthy();
    expect(screen.getByText(/Essentiel en 5 lignes/)).toBeTruthy();
    expect(screen.getByText(/Comparatifs directs/)).toBeTruthy();
    expect(screen.getByRole('heading', { name: /Gratuit d’abord/ })).toBeTruthy();
    expect(screen.getByText('4,99 €')).toBeTruthy();
    expect(screen.getByText('30 €')).toBeTruthy();
    expect(screen.getByText(/Plateforme indépendante/)).toBeTruthy();
    expect(screen.getByLabelText(/Rechercher une infraction/)).toBeTruthy();
  });

  it('visiteur anonyme : session présentée comme un aperçu, aucun faux état personnel', () => {
    const { container } = render(
      <HomePageClient catalogTotal={168} quizTotal={253} infractionPreview={preview} />,
    );
    const texte = container.textContent ?? '';
    expect(screen.getByText(/Voici une session type/)).toBeTruthy();
    expect(texte).not.toContain('Mission du jour');
    expect(texte).not.toContain('Cartes dues');
    expect(texte).not.toContain('à réviser aujourd’hui');
    expect(texte).not.toContain('Indice décomposé');
    expect(texte).not.toContain('série repos protégé');
    expect(texte).not.toContain('Maîtrisées 0/168');
  });

  it('les anciennes sections empilées ont disparu', () => {
    const { container } = render(
      <HomePageClient catalogTotal={168} quizTotal={253} infractionPreview={preview} />,
    );
    expect(container.querySelector('[data-home-light]')).not.toBeNull();
    expect(screen.queryByText(/Tout le programme, outil par outil/)).toBeNull();
    expect(screen.queryByText(/Trois épreuves, trois gestes/)).toBeNull();
    expect(screen.queryByText(/Le temps de préparation commence/)).toBeNull();
    expect(screen.queryByText(/Où vous en êtes, sans flou/)).toBeNull();
    // Détails d'offre repliés, pas déployés en hauteur.
    const details = container.querySelectorAll('details');
    expect(details.length).toBe(3);
    details.forEach((d) => expect(d.hasAttribute('open')).toBe(false));
  });

  it('nouveau : présentation de la méthode intégrée au premier parcours, méthode en 3 gestes', () => {
    render(<HomePageClient catalogTotal={168} quizTotal={253} infractionPreview={preview} />);
    expect(screen.getByText(/La méthode enseignée en/)).toBeTruthy();
    expect(screen.getByRole('heading', { name: /La méthode de la formation, pour tous les candidats/ })).toBeTruthy();
    expect(screen.getAllByRole('link', { name: /Qui crée ce contenu/ }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByRole('link', { name: /Voir la méthodologie|Découvrir la méthodologie/ }).length).toBeGreaterThanOrEqual(1);
  });

  it('refonte Terminal : étapes numérotées 01/02/03 et compteurs à valeur finale dans le HTML', () => {
    const { container } = render(
      <HomePageClient catalogTotal={168} quizTotal={253} infractionPreview={preview} />,
    );
    // Étapes numérotées façon prévisualisation validée : numéral serif
    // décoratif + titre + détail, dans l’ordre Comprendre/Retenir/Rendre.
    expect(screen.getByText('01')).toBeTruthy();
    expect(screen.getByText('02')).toBeTruthy();
    expect(screen.getByText('03')).toBeTruthy();
    expect(screen.getByText('Comprendre')).toBeTruthy();
    expect(screen.getByText('Retenir')).toBeTruthy();
    expect(screen.getByText('Rendre')).toBeTruthy();
    expect(screen.getByText(/Essentiel 5 lignes, tête de fiche/)).toBeTruthy();
    // Compteurs : la valeur finale est rendue d’emblée (aucun masquage
    // avant hydratation), l’animation n’est qu’une amélioration.
    const chiffres = container.querySelector('[aria-label="Le programme en chiffres"]');
    expect(chiffres?.textContent).toContain('168');
    expect(chiffres?.textContent).toContain('46');
    expect(chiffres?.textContent).toContain('253');
    // Première visite de session : pas de classe statique, l’animation CSS joue.
    expect(container.querySelector('section[aria-labelledby="home-hero-title"]')?.className).not.toContain(
      'home-hero-static',
    );
  });

  it('refonte Terminal : hero statique si l’animation a déjà joué dans la session', () => {
    const { container } = render(
      <HomePageClient catalogTotal={168} quizTotal={253} infractionPreview={preview} heroIntroPlayed />,
    );
    expect(container.querySelector('section[aria-labelledby="home-hero-title"]')?.className).toContain(
      'home-hero-static',
    );
    // Le titre reste intégralement présent dans le DOM dans les deux cas.
    expect(screen.getByRole('heading', { level: 1, name: /L’examen OPJ, révisé dans l’ordre/ })).toBeTruthy();
  });

  it('connecté : reprendre en première section, présentation repliée, un tap vers la session', () => {
    const { container } = render(
      <HomePageClient
        catalogTotal={168}
        quizTotal={253}
        infractionPreview={preview}
        resume={{
          displayName: 'Kevin',
          nextAction: {
            label: 'Quiz du jour',
            detail: '5 questions sur le vol',
            href: '/entrainement/quiz',
            ctaLabel: 'Lancer le quiz',
          },
          questsDone: 1,
          questsTotal: 3,
          dueToday: 4,
          weakestTheme: { titre: 'Perquisition', bestPercent: 40, href: '/fondamentaux/perquisition' },
        }}
      />,
    );
    expect(screen.getByRole('heading', { name: /Bon retour, Kevin/ })).toBeTruthy();
    expect(screen.getByText(/Mission du jour : 1\/3/)).toBeTruthy();
    expect(screen.getByText(/4 révisions dues aujourd’hui/)).toBeTruthy();
    expect(screen.getByText(/point faible : Perquisition \(40 %\)/)).toBeTruthy();
    expect(screen.getByRole('link', { name: /Lancer le quiz/ }).getAttribute('href')).toBe('/entrainement/quiz');
    // Pas d’aperçu anonyme pour un connecté.
    expect(screen.queryByText(/Voici une session type/)).toBeNull();
    expect(screen.queryByText(/La méthode de la formation, pour tous les candidats/)).toBeNull();
    // Programme et tarifs présents mais repliés derrière un <details> fermé.
    const sommaire = screen.getByText(/Découvrir le programme et les tarifs/);
    const details = sommaire.closest('details');
    expect(details?.hasAttribute('open')).toBe(false);
    expect(container.textContent).toContain('Gratuit d’abord, Premium ensuite');
  });

  it('FAQ repliée mais réponses présentes dans le DOM', () => {
    const { container } = render(<HomeFaqSection />);
    expect(screen.getByText(/Questions fréquentes/)).toBeTruthy();
    expect(screen.getByText(/Qui peut passer l’examen OPJ/)).toBeTruthy();
    const outer = container.querySelector('details');
    expect(outer?.hasAttribute('open')).toBe(false);
  });

  it('index SEO replié, 72 liens crawlables conservés', () => {
    const catalog = Array.from({ length: 168 }, (_, i) => ({
      id: `inf-${i}`,
      infraction: `Infraction ${i}`,
    })) as Parameters<typeof HomeInfractionsSeoIndex>[0]['catalog'];
    const { container } = render(<HomeInfractionsSeoIndex catalog={catalog} />);
    const details = container.querySelector('details');
    expect(details?.hasAttribute('open')).toBe(false);
    const links = within(details as HTMLElement).getAllByRole('link', { hidden: true });
    expect(links.length).toBeGreaterThanOrEqual(73);
    expect(screen.getByText(/Afficher l’index/)).toBeTruthy();
  });
});
