/** @vitest-environment jsdom */

/**
 * Accueil « une question, trois portes » (revue générale 2026-12-23,
 * chantier 2 — diagnostic clarté §1, règles R2/R7/R8).
 * Garde-fous verrouillés ici :
 * - premier écran : ≤ 3 portes, un seul CTA primaire visuel ;
 * - connecté : « Reprendre » en premier, alimentée par l’état réel ;
 * - tarifs complets (3 cartes) et FAQ longue absents de l’accueil —
 *   il ne reste qu’un renvoi d’une ligne vers /pricing ;
 * - liens « Voir la méthodologie · Qui crée ce contenu ? » en un seul
 *   exemplaire ;
 * - sections de valeur conservées en dessous : session type en 12 min,
 *   compteurs réels, méthode en 3 gestes, preuve.
 * La FAQ n’est plus montée sur l’accueil (page.tsx) ; son composant et
 * l’index SEO replié gardent leurs tests propres ci-dessous.
 */

import { afterEach, describe, expect, it } from 'vitest';

import { HomeFaqSection } from '@/components/home/home-faq-section';
import { HomeInfractionsSeoIndex } from '@/components/home/home-infractions-seo-index';
import { HomePageClient, type HomeResume } from '@/components/home/home-page-client';
import { cleanup, render, screen, within } from '@testing-library/react';

afterEach(() => cleanup());

const preview = [
  { id: 'meurtre', infraction: 'Le meurtre', familleLabel: 'Contre les personnes' },
  { id: 'vol', infraction: 'Le vol', familleLabel: 'Contre les biens' },
  { id: 'escroquerie', infraction: "L'escroquerie", familleLabel: 'Contre les biens' },
];

const resumeKevin: HomeResume = {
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
};

function doorsOf(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>('[data-home-door]'));
}

describe('accueil : premier écran, une question et trois portes maximum', () => {
  it('anonyme : la question, 3 portes dans l’ordre, un seul primaire visuel', () => {
    const { container } = render(
      <HomePageClient catalogTotal={168} quizTotal={253} infractionPreview={preview} />,
    );

    expect(screen.getByRole('heading', { level: 1, name: /Tu fais quoi, là, maintenant/ })).toBeTruthy();
    expect(screen.getByText(/méthode enseignée en/i)).toBeTruthy();

    const doors = doorsOf(container);
    expect(doors.length).toBe(3);
    expect(doors[0].textContent).toContain('Réviser un thème');
    expect(doors[0].getAttribute('href')).toBe('/infractions');
    expect(doors[1].textContent).toContain('M’entraîner');
    expect(doors[1].getAttribute('href')).toBe('/entrainement');
    expect(doors[2].textContent).toContain('Reprendre où j’en étais');
    expect(doors[2].getAttribute('href')).toBe('/inscription');

    // Un seul CTA primaire visuel : la première porte, bordure accent doublée.
    const primaires = doors.filter((d) => d.className.includes('border-2'));
    expect(primaires.length).toBe(1);
    expect(primaires[0]).toBe(doors[0]);

    // Les anciennes portes concurrentes du hero ont disparu.
    expect(screen.queryByRole('link', { name: 'Commencer gratuitement' })).toBeNull();
    expect(screen.queryByRole('link', { name: 'Voir une fiche' })).toBeNull();
    expect(screen.queryByLabelText(/Rechercher une infraction/)).toBeNull();
  });

  it('anonyme : parcours « Par où commencer » en 3 étapes, sous les portes', () => {
    render(<HomePageClient catalogTotal={168} quizTotal={253} infractionPreview={preview} />);
    expect(screen.getByRole('heading', { name: 'Par où commencer' })).toBeTruthy();
    expect(screen.getByText(/Lis la méthode, une fois/)).toBeTruthy();
    expect(screen.getByText(/Apprends les fiches qui tombent souvent/)).toBeTruthy();
    expect(screen.getByText(/Teste-toi tout de suite/)).toBeTruthy();
  });

  it('tarifs complets et FAQ longue absents : un seul renvoi d’une ligne vers /pricing', () => {
    const { container } = render(
      <HomePageClient catalogTotal={168} quizTotal={253} infractionPreview={preview} />,
    );
    const texte = container.textContent ?? '';
    // Pas de cartes tarifaires détaillées (puces d’offres, badge, détail repliable).
    expect(screen.queryByText('Recommandé')).toBeNull();
    expect(screen.queryByText(/Tout le détail de l’offre/)).toBeNull();
    expect(screen.queryByRole('heading', { name: /Gratuit d’abord, Premium ensuite/ })).toBeNull();
    expect(texte).not.toContain('Ateliers PV et rapport, enquêtes, examen blanc');
    // Un unique lien tarifs, dans une ligne discrète.
    const liensTarifs = screen.getAllByRole('link', { name: /Voir les tarifs/ });
    expect(liensTarifs.length).toBe(1);
    expect(liensTarifs[0].getAttribute('href')).toBe('/pricing');
    expect(screen.getByText(/Premium 4,99 €\/mois ou Pass annuel 30 €/)).toBeTruthy();
    // Pas de FAQ dans l’accueil.
    expect(screen.queryByText(/Questions fréquentes/)).toBeNull();
    // La confiance reste, en texte court, sans bouton.
    expect(screen.getByText(/Plateforme indépendante/)).toBeTruthy();
  });

  it('liens méthodologie / à-propos : une seule occurrence chacun', () => {
    render(<HomePageClient catalogTotal={168} quizTotal={253} infractionPreview={preview} />);
    expect(screen.getAllByRole('link', { name: /Voir la méthodologie/ }).length).toBe(1);
    expect(screen.getAllByRole('link', { name: /Qui crée ce contenu/ }).length).toBe(1);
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

  it('sections de valeur conservées : preuve, compteurs, méthode en 3 gestes numérotés', () => {
    const { container } = render(
      <HomePageClient catalogTotal={168} quizTotal={253} infractionPreview={preview} />,
    );
    expect(screen.getByRole('heading', { name: /L’essentiel d’abord/ })).toBeTruthy();
    expect(screen.getByText(/Essentiel en 5 lignes/)).toBeTruthy();
    expect(screen.getByText(/Comparatifs directs/)).toBeTruthy();
    expect(screen.getByText('01')).toBeTruthy();
    expect(screen.getByText('02')).toBeTruthy();
    expect(screen.getByText('03')).toBeTruthy();
    expect(screen.getByText('Comprendre')).toBeTruthy();
    expect(screen.getByText('Retenir')).toBeTruthy();
    expect(screen.getByText('Rendre')).toBeTruthy();
    expect(screen.getByRole('heading', { name: /La méthode de la formation, où que tu la suives/ })).toBeTruthy();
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
    expect(screen.getByRole('heading', { level: 1, name: /Tu fais quoi, là, maintenant/ })).toBeTruthy();
  });
});

describe('accueil connecté : « Reprendre » en premier, alimentée par l’état réel', () => {
  it('3 portes, Reprendre première et primaire, données de reprise réelles affichées', () => {
    const { container } = render(
      <HomePageClient catalogTotal={168} quizTotal={253} infractionPreview={preview} resume={resumeKevin} />,
    );

    expect(screen.getByRole('heading', { level: 1, name: /Content de te revoir/ })).toBeTruthy();
    expect(screen.getByText(/Bon retour, Kevin/)).toBeTruthy();

    const doors = doorsOf(container);
    expect(doors.length).toBe(3);
    // Porte 1 : Reprendre — prochaine action réelle de la mission du jour.
    expect(doors[0].textContent).toContain('Reprendre');
    expect(doors[0].textContent).toContain('Quiz du jour');
    expect(doors[0].textContent).toContain('5 questions sur le vol');
    expect(doors[0].textContent).toContain('Mission du jour : 1/3');
    expect(doors[0].textContent).toContain('4 révisions dues aujourd’hui');
    expect(doors[0].textContent).toContain('point faible : Perquisition (40 %)');
    expect(doors[0].textContent).toContain('Lancer le quiz');
    expect(doors[0].getAttribute('href')).toBe('/entrainement/quiz');
    expect(doors[0].className).toContain('border-2');
    // Portes 2 et 3 : les deux autres portes, dans l’ordre.
    expect(doors[1].textContent).toContain('Réviser un thème');
    expect(doors[2].textContent).toContain('M’entraîner');
    const primaires = doors.filter((d) => d.className.includes('border-2'));
    expect(primaires.length).toBe(1);
    expect(primaires[0]).toBe(doors[0]);

    // Pas de parcours nouveau ni d’aperçu anonyme pour un connecté.
    expect(screen.queryByRole('heading', { name: 'Par où commencer' })).toBeNull();
    expect(screen.queryByText(/Voici une session type/)).toBeNull();
    expect(screen.queryByText(/La méthode de la formation, où que tu la suives/)).toBeNull();
    // Programme présent mais replié derrière un <details> fermé.
    const sommaire = screen.getByText(/Découvrir le programme/);
    const details = sommaire.closest('details');
    expect(details?.hasAttribute('open')).toBe(false);
    expect(container.textContent).toContain('L’essentiel d’abord, le détail ensuite');
    // Tarifs : toujours qu’un renvoi d’une ligne, pas de cartes.
    expect(screen.getAllByRole('link', { name: /Voir les tarifs/ }).length).toBe(1);
    expect(screen.queryByText('Recommandé')).toBeNull();
  });

  it('connecté sans nom connu : titre de retour générique, Reprendre toujours première', () => {
    const { container } = render(
      <HomePageClient
        catalogTotal={168}
        quizTotal={253}
        infractionPreview={preview}
        resume={{ ...resumeKevin, displayName: null }}
      />,
    );
    expect(screen.getByRole('heading', { level: 1, name: /Content de te revoir/ })).toBeTruthy();
    const doors = doorsOf(container);
    expect(doors.length).toBe(3);
    expect(doors[0].textContent).toContain('Reprendre');
  });
});

describe('blocs repliés conservés hors premier plan', () => {
  it('FAQ repliée mais réponses présentes dans le DOM (composant conservé, non monté sur l’accueil)', () => {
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
