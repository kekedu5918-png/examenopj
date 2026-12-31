/** @vitest-environment jsdom */

/**
 * Accueil FRÉQUENCE (Lot 3 de la refonte) — garde-fous verrouillés :
 * - anonyme : héros, parcours de la mission standard (progression 0),
 *   carte fiche réelle, relevé en INVITATION (aucune barre, aucune
 *   donnée de démonstration — l'étiquette démo du prototype a disparu
 *   avec la démo) ;
 * - connecté avec activité : parcours aux états réels (fait / en
 *   cours / à venir, progression chiffrée), relevé sur les vraies
 *   valeurs de l'état, une seule action dans le panneau mission et
 *   son libellé déjà fléché (pas de double flèche) ;
 * - connecté sans activité : relevé masqué, invitation à la première
 *   session — jamais de barres à zéro.
 */

import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: () => {}, refresh: () => {} }),
  usePathname: () => '/',
}));

import { FrequenceHome, type FrequenceHomeProps } from '@/components/frequence/FrequenceHome';
import type { FrequenceHomeState } from '@/lib/frequence-home-state';
import type { MissionQuest } from '@/lib/mission';
import { cleanup, render, screen, within } from '@testing-library/react';

afterEach(() => cleanup());

const sceneVol = {
  title: 'Le vol',
  articleLabel: 'art. 311-1 C.P.',
  ficheHref: '/infractions/le-vol',
  autoTestHref: '/infractions/le-vol#auto-test-elements',
  parCoeurHref: '/infractions?vue=mot-pour-mot',
  materiel: ['LA SOUSTRACTION', 'LA CHOSE', 'D’AUTRUI'],
  moral: ['CONSCIENCE DE SOUSTRAIRE UNE CHOSE QUI NE LUI APPARTIENT PAS'],
};

function quest(partial: Partial<MissionQuest>): MissionQuest {
  return {
    id: '2026-12-30:quiz_global',
    kind: 'quiz_global',
    label: 'Quiz global du jour',
    detail: '5 questions, correction immédiate',
    href: '/entrainement/quiz',
    target: 5,
    progress: 0,
    unit: 'questions',
    xpReward: 5,
    status: 'todo',
    ...partial,
  };
}

const anonymousQuests: MissionQuest[] = [
  quest({}),
  quest({
    id: '2026-12-30:definitions',
    kind: 'definitions',
    label: 'Par cœur : nouvelles définitions',
    detail: '0/168 définitions maîtrisées',
    href: '/infractions?vue=mot-pour-mot',
    target: 3,
    unit: 'définitions',
  }),
  quest({
    id: '2026-12-30:reading',
    kind: 'reading',
    label: 'Lire une fiche fondamentaux',
    detail: 'Une fiche de cours, hors quota quiz et flashcards',
    href: '/fondamentaux',
    target: 1,
    unit: 'fiche',
  }),
];

function baseProps(personal: FrequenceHomeState | null): FrequenceHomeProps {
  return {
    catalogTotal: 168,
    fondamentauxTotal: 46,
    quizTotal: 611,
    flashcardsTotal: 425,
    epreuvesTotal: 3,
    missionQuests: anonymousQuests,
    missionDurationLabel: null,
    sceneVol,
    searchInfractions: [],
    searchFondamentaux: [],
    slugById: {},
    personal,
  };
}

const personalActive: FrequenceHomeState = {
  displayName: 'Kevin',
  compassLine: 'Mission du jour · phase Consolider — J-9 avant l’épreuve du 8 janvier',
  missionDurationLabel: '≈ 12 min au total',
  quests: [
    { ...quest({}), progress: 5, status: 'done' },
    {
      ...quest({
        id: '2026-12-30:definitions',
        kind: 'definitions',
        label: 'Par cœur : nouvelles définitions',
        detail: '12/168 définitions maîtrisées',
        href: '/infractions?vue=mot-pour-mot',
        target: 3,
        unit: 'définitions',
      }),
      progress: 1,
    },
    {
      ...quest({
        id: '2026-12-30:reading',
        kind: 'reading',
        label: 'Lire une fiche fondamentaux',
        detail: 'Une fiche de cours, hors quota quiz et flashcards',
        href: '/fondamentaux',
        target: 1,
        unit: 'fiche',
      }),
    },
  ],
  questsDone: 1,
  questsTotal: 3,
  missionComplete: false,
  nextAction: {
    label: 'Par cœur : nouvelles définitions',
    detail: '12/168 définitions maîtrisées · 1/3 définitions',
    href: '/infractions?vue=mot-pour-mot',
    ctaLabel: 'Travailler le Par cœur →',
    kind: 'mission_quest',
  },
  weakestTheme: null,
  week: {
    state: 'active',
    days: [
      { parisDay: '2026-12-24', actions: 2, active: true, isToday: false },
      { parisDay: '2026-12-25', actions: 0, active: false, isToday: false },
      { parisDay: '2026-12-26', actions: 1, active: true, isToday: false },
      { parisDay: '2026-12-27', actions: 0, active: false, isToday: false },
      { parisDay: '2026-12-28', actions: 4, active: true, isToday: false },
      { parisDay: '2026-12-29', actions: 1, active: true, isToday: false },
      { parisDay: '2026-12-30', actions: 3, active: true, isToday: true },
    ],
    activeDays: 5,
    totalActions: 11,
    streakDays: 3,
    anchoredCount: 12,
    anchoredPercent: 3,
  },
};

/** Le H1 est coupé par un <br/> : son nom accessible contient un saut de ligne. */
function h1Named(fragment: string) {
  return screen.getByRole('heading', {
    level: 1,
    name: (name) => name.replace(/\s+/g, ' ').includes(fragment),
  });
}

describe('FrequenceHome — anonyme', () => {
  it('héros, parcours standard à progression 0, aucun relevé chiffré', () => {
    const { container } = render(<FrequenceHome {...baseProps(null)} />);
    expect(h1Named('La révision prend le service.')).toBeTruthy();
    expect(container.textContent).toContain('Mission standard');
    expect(container.textContent).toContain('0/3');
    // Relevé : invitation, pas de barres ni de statistiques.
    expect(container.querySelector('[data-fq-week]')).toBeNull();
    const invitation = container.querySelector('[data-fq-week-empty]');
    expect(invitation).not.toBeNull();
    expect(invitation?.textContent).toContain('première session');
    // La démo du prototype a disparu, étiquette comprise.
    expect(container.textContent).not.toMatch(/démonstration/i);
    expect(container.textContent).not.toContain('47 min');
  });

  it('fiche réelle et compteurs réels', () => {
    const { container } = render(<FrequenceHome {...baseProps(null)} />);
    expect(container.textContent).toContain('À savoir par cœur');
    expect(container.textContent).toContain('LA SOUSTRACTION');
    const parCoeur = screen.getByRole('link', { name: /Réviser en Par cœur/ });
    expect(parCoeur.getAttribute('href')).toBe('/infractions?vue=mot-pour-mot');
    const chiffres = screen.getByLabelText('Le site en chiffres');
    expect(chiffres.textContent).toContain('168');
    expect(chiffres.textContent).toContain('611');
    expect(chiffres.textContent).toContain('425');
  });

  it('un seul primaire gyro plein dans le corps de page (aucun bouton fq-btn-primary)', () => {
    const { container } = render(<FrequenceHome {...baseProps(null)} />);
    expect(container.querySelectorAll('.fq-btn-primary')).toHaveLength(0);
  });
});

describe('FrequenceHome — connecté', () => {
  it('parcours aux états réels : fait, en cours avec progression, à venir', () => {
    const { container } = render(<FrequenceHome {...baseProps(personalActive)} />);
    expect(h1Named('La révision reprend le service.')).toBeTruthy();
    const parcours = container.querySelector('[data-fq-parcours]');
    expect(parcours).not.toBeNull();
    const withinParcours = within(parcours as HTMLElement);
    expect(withinParcours.getByText('Fait')).toBeTruthy();
    expect(withinParcours.getByText('En cours')).toBeTruthy();
    expect(withinParcours.getByText('À venir')).toBeTruthy();
    expect(parcours?.textContent).toContain('1/3 définitions');
    expect(parcours?.textContent).toContain('1/3 · Mission du jour');
    // CTA du panneau : le libellé de la mission, déjà fléché — une
    // seule flèche, jamais « → → » (déduplication validée).
    const cta = withinParcours.getByRole('link', { name: 'Travailler le Par cœur →' });
    expect(cta.getAttribute('href')).toBe('/infractions?vue=mot-pour-mot');
  });

  it('relevé de semaine : barres et statistiques sont les valeurs de l’état', () => {
    const { container } = render(<FrequenceHome {...baseProps(personalActive)} />);
    const week = container.querySelector('[data-fq-week]');
    expect(week).not.toBeNull();
    expect(container.querySelector('[data-fq-week-empty]')).toBeNull();
    const bars = week?.querySelectorAll('ol > li');
    expect(bars).toHaveLength(7);
    expect(week?.textContent).toContain('jours de relève');
    expect(week?.textContent).toContain('5/7');
    expect(week?.textContent).toContain('3 %');
    expect(week?.textContent).toContain('11');
  });

  it('sans activité : relevé masqué, invitation à la première session', () => {
    const never: FrequenceHomeState = {
      ...personalActive,
      week: { ...personalActive.week, state: 'never', activeDays: 0, totalActions: 0, streakDays: 0 },
    };
    const { container } = render(<FrequenceHome {...baseProps(never)} />);
    expect(container.querySelector('[data-fq-week]')).toBeNull();
    const invitation = container.querySelector('[data-fq-week-empty]');
    expect(invitation?.textContent).toContain('première session');
  });
});
