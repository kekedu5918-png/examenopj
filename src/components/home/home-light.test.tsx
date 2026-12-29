/** @vitest-environment jsdom */

/**
 * Accueil « vivant » (lot 2026-12-29, direction A — audit design &
 * fluidité du même jour).
 * Garde-fous verrouillés ici :
 * - anonyme : la promesse en H1, puis la scène produit animée (fiche du
 *   Vol, segments Par cœur réels, lien « Par cœur » vers le vrai mode
 *   /infractions?vue=mot-pour-mot — jamais /infractions seul) ;
 * - les 3 portes conservées sous la scène, un seul primaire visuel ;
 * - chapitres fonctionnalités : chaîne et /essentiel liés depuis
 *   l'accueil (absents avant ce lot) ;
 * - les quatre triades redondantes ont disparu (« Par où commencer »,
 *   session type, méthode en 3 gestes, preuve en cartes pour l'anonyme) ;
 * - tarifs complets et FAQ longue absents : un renvoi d'une ligne ;
 * - compteurs réels, flashcards comprises ;
 * - connecté : « Reprendre » en premier, aucune scène ni chapitre.
 * La FAQ n'est pas montée sur l'accueil (page.tsx) ; son composant et
 * l'index SEO replié gardent leurs tests propres ci-dessous.
 */

import { afterEach, describe, expect, it } from 'vitest';

import { HomeFaqSection } from '@/components/home/home-faq-section';
import { HomeInfractionsSeoIndex } from '@/components/home/home-infractions-seo-index';
import { HomePageClient, type HomeResume } from '@/components/home/home-page-client';
import type { HomeSceneVol } from '@/components/home/home-product-scene';
import { cleanup, render, screen, within } from '@testing-library/react';

afterEach(() => cleanup());

const preview = [
  { id: 'meurtre', infraction: 'Le meurtre', familleLabel: 'Contre les personnes' },
  { id: 'vol', infraction: 'Le vol', familleLabel: 'Contre les biens' },
  { id: 'escroquerie', infraction: "L'escroquerie", familleLabel: 'Contre les biens' },
];

const sceneVol: HomeSceneVol = {
  title: 'Le vol',
  articleLabel: 'art. 311-1 C.P.',
  ficheHref: '/infractions/le-vol',
  autoTestHref: '/infractions/le-vol#auto-test-elements',
  parCoeurHref: '/infractions?vue=mot-pour-mot',
  materiel: ['LA SOUSTRACTION', 'LA CHOSE', 'D’AUTRUI'],
  moral: [
    'CONSCIENCE DE SOUSTRAIRE UNE CHOSE QUI NE LUI APPARTIENT PAS',
    'VOLONTÉ DE SE COMPORTER, MÊME MOMENTANÉMENT, EN MAÎTRE DE LA CHOSE',
  ],
};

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

function renderAnonymous() {
  return render(
    <HomePageClient
      catalogTotal={168}
      quizTotal={252}
      flashcardsTotal={425}
      infractionPreview={preview}
      sceneVol={sceneVol}
      sceneQuiz={{
        question: 'Combien de types de mandats de justice existe-t-il ?',
        options: ['Trois', 'Cinq', 'Sept', 'Neuf'],
        domaine: 'Procédure pénale',
      }}
    />,
  );
}

describe('accueil anonyme : promesse, scène produit, portes', () => {
  it('H1-promesse et paragraphe d’accroche', () => {
    renderAnonymous();
    expect(screen.getByRole('heading', { level: 1, name: /L’examen OPJ, révisé dans l’ordre/ })).toBeTruthy();
    expect(screen.getByText(/méthode de la formation/i)).toBeTruthy();
    // Lot « accueil maximum » : la promesse tient en deux lignes —
    // les sessions de 12 minutes vivent dans la scène (état mission)
    // et la vignette progression, pas dans le paragraphe d'accroche.
    expect(screen.queryByText(/en sessions de 12 minutes/)).toBeNull();
    expect(screen.queryByText(/Regarde comment ça marche/)).toBeNull();
  });

  it('scène produit : fiche du Vol, segments Par cœur réels, liens vrais', () => {
    const { container } = renderAnonymous();
    const scene = container.querySelector('[data-home-scene]');
    expect(scene).not.toBeNull();
    const sceneText = scene?.textContent ?? '';
    expect(sceneText).toContain('À savoir par cœur');
    expect(sceneText).toContain('LA SOUSTRACTION');
    expect(sceneText).toContain('CONSCIENCE DE SOUSTRAIRE UNE CHOSE QUI NE LUI APPARTIENT PAS');
    // État chaîne : schéma anti-fuite, maillons Qn et états seulement.
    expect(sceneText).toContain('aucune réponse ne fuit');
    // État mission : les trois étapes génériques de la session type.
    expect(sceneText).toContain('Trois étapes, et ta session est faite');

    // Le lien « Par cœur » mène au vrai mode Par cœur, pas à /infractions.
    const parCoeur = screen.getByRole('link', { name: /Réviser en Par cœur/ });
    expect(parCoeur.getAttribute('href')).toBe('/infractions?vue=mot-pour-mot');
    const autoTest = screen.getByRole('link', { name: /Tester : matériel ou moral/ });
    expect(autoTest.getAttribute('href')).toBe('/infractions/le-vol#auto-test-elements');

    // CTA du hero : voir la fiche montrée, ou découvrir — libellés
    // courts pour tenir sur une seule rangée mobile (lot « maximum »).
    expect(screen.getByRole('link', { name: /Voir une fiche/ }).getAttribute('href')).toBe(
      '/infractions/le-vol',
    );
    expect(screen.getByRole('link', { name: /Découvrir/ }).getAttribute('href')).toBe('#decouvrir');
  });

  it('3 portes sous la scène, dans l’ordre, un seul primaire visuel', () => {
    const { container } = renderAnonymous();
    expect(screen.getByRole('heading', { name: /Tu sais déjà où tu vas/ })).toBeTruthy();
    const doors = doorsOf(container);
    expect(doors.length).toBe(3);
    expect(doors[0].textContent).toContain('Réviser un thème');
    expect(doors[0].getAttribute('href')).toBe('/infractions');
    expect(doors[1].textContent).toContain('M’entraîner');
    expect(doors[1].getAttribute('href')).toBe('/entrainement');
    expect(doors[2].textContent).toContain('Ouvrir mon compte gratuit');
    expect(doors[2].textContent).toContain('Tu reprends où tu t’étais arrêté');
    expect(doors[2].getAttribute('href')).toBe('/inscription');
    const primaires = doors.filter((d) => d.className.includes('border-2'));
    expect(primaires.length).toBe(1);
    expect(primaires[0]).toBe(doors[0]);
    expect(screen.queryByLabelText(/Rechercher une infraction/)).toBeNull();
  });

  it('chapitres fonctionnalités : chaîne et /essentiel enfin liés depuis l’accueil', () => {
    const { container } = renderAnonymous();
    expect(screen.getByRole('heading', { name: /L’essentiel d’abord, le par cœur en tête/ })).toBeTruthy();
    expect(screen.getByRole('heading', { name: /Qualifier un sujet, comme à l’épreuve 1/ })).toBeTruthy();
    expect(screen.getByRole('heading', { name: /Te tester sans deviner/ })).toBeTruthy();
    expect(screen.getByRole('heading', { name: /Savoir où tu en es, sans y penser/ })).toBeTruthy();

    expect(screen.getByRole('link', { name: /Voir la fiche du vol/ }).getAttribute('href')).toBe('/infractions/le-vol');
    expect(screen.getByRole('link', { name: /l’essentiel par thème/ }).getAttribute('href')).toBe('/essentiel');
    const chaineLinks = screen.getAllByRole('link', { name: /Essayer une chaîne/ });
    expect(chaineLinks.length).toBe(1);
    expect(chaineLinks[0].getAttribute('href')).toBe('/entrainement/chaine');
    // La scène porte le même lien dans son état « chaîne » (masqué aux
    // lecteurs tant que l’état n’est pas actif, présent dans le DOM).
    expect(container.querySelector('[data-home-scene] a[href="/entrainement/chaine"]')).not.toBeNull();
    expect(screen.getByRole('link', { name: /Lancer un quiz/ }).getAttribute('href')).toBe('/entrainement/quiz');
    expect(screen.getByRole('link', { name: /Créer mon compte gratuit/ }).getAttribute('href')).toBe('/inscription');
  });

  it('les triades redondantes ont disparu', () => {
    renderAnonymous();
    expect(screen.queryByRole('heading', { name: 'Par où commencer' })).toBeNull();
    expect(screen.queryByText(/Voici une session type/)).toBeNull();
    expect(screen.queryByRole('heading', { name: /La méthode de la formation, où que tu la suives/ })).toBeNull();
    expect(screen.queryByText('Comprendre')).toBeNull();
    expect(screen.queryByText('Retenir')).toBeNull();
    // La preuve en cartes ne subsiste que pour le visiteur connecté.
    expect(screen.queryByText(/Comparatifs directs/)).toBeNull();
  });

  it('compteurs réels, flashcards comprises, bande finale unique', () => {
    const { container } = renderAnonymous();
    const chiffres = container.querySelector('[aria-label="Le programme en chiffres"]');
    expect(chiffres?.textContent).toContain('168');
    expect(chiffres?.textContent).toContain('46');
    expect(chiffres?.textContent).toContain('252');
    expect(chiffres?.textContent).toContain('425');
    const commencer = screen.getAllByRole('link', { name: 'Commencer gratuitement' });
    expect(commencer.length).toBe(1);
    expect(commencer[0].getAttribute('href')).toBe('/inscription');
    // Première visite de session : pas de classe statique, l’animation CSS joue.
    expect(container.querySelector('section[aria-labelledby="home-hero-title"]')?.className).not.toContain(
      'home-hero-static',
    );
  });

  it('tarifs complets et FAQ longue absents : un seul renvoi d’une ligne vers /pricing', () => {
    const { container } = renderAnonymous();
    const texte = container.textContent ?? '';
    expect(screen.queryByText('Recommandé')).toBeNull();
    expect(screen.queryByText(/Tout le détail de l’offre/)).toBeNull();
    expect(screen.queryByRole('heading', { name: /Gratuit d’abord, Premium ensuite/ })).toBeNull();
    expect(texte).not.toContain('Ateliers PV et rapport, enquêtes, examen blanc');
    const liensTarifs = screen.getAllByRole('link', { name: /Voir les tarifs/ });
    expect(liensTarifs.length).toBe(1);
    expect(liensTarifs[0].getAttribute('href')).toBe('/pricing');
    expect(screen.getByText(/Premium 4,99 €\/mois ou Pass annuel 30 €/)).toBeTruthy();
    expect(screen.queryByText(/Questions fréquentes/)).toBeNull();
    expect(screen.getByText(/Plateforme indépendante/)).toBeTruthy();
  });

  it('liens méthodologie / à-propos : une seule occurrence chacun', () => {
    renderAnonymous();
    expect(screen.getAllByRole('link', { name: /Voir la méthodologie/ }).length).toBe(1);
    expect(screen.getAllByRole('link', { name: /Qui crée ce contenu/ }).length).toBe(1);
  });

  it('visiteur anonyme : aucun faux état personnel', () => {
    const { container } = renderAnonymous();
    const texte = container.textContent ?? '';
    expect(texte).not.toContain('Mission du jour :');
    expect(texte).not.toContain('Cartes dues');
    expect(texte).not.toContain('Indice décomposé');
    expect(texte).not.toContain('série repos protégé');
    expect(texte).not.toContain('Maîtrisées 0/168');
  });

  it('hero statique si l’animation a déjà joué dans la session', () => {
    const { container } = render(
      <HomePageClient
        catalogTotal={168}
        quizTotal={252}
        flashcardsTotal={425}
        infractionPreview={preview}
        sceneVol={sceneVol}
        heroIntroPlayed
      />,
    );
    expect(container.querySelector('section[aria-labelledby="home-hero-title"]')?.className).toContain(
      'home-hero-static',
    );
    expect(screen.getByRole('heading', { level: 1, name: /L’examen OPJ, révisé dans l’ordre/ })).toBeTruthy();
  });
});

describe('accueil connecté : « Reprendre » en premier, alimentée par l’état réel', () => {
  it('3 portes, Reprendre première et primaire, données de reprise réelles affichées', () => {
    const { container } = render(
      <HomePageClient
        catalogTotal={168}
        quizTotal={252}
        flashcardsTotal={425}
        infractionPreview={preview}
        sceneVol={sceneVol}
        resume={resumeKevin}
      />,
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

    // Pas de vitrine nouveau pour un connecté : ni scène, ni chapitres.
    expect(container.querySelector('[data-home-scene]')).toBeNull();
    expect(screen.queryByRole('heading', { name: /Tu sais déjà où tu vas/ })).toBeNull();
    expect(screen.queryByText(/Voici une session type/)).toBeNull();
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
        quizTotal={252}
        flashcardsTotal={425}
        infractionPreview={preview}
        sceneVol={sceneVol}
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
