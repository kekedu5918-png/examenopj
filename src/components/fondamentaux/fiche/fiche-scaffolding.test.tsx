/** @vitest-environment jsdom */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { PageSommaire } from '@/components/layout/PageSommaire';
import { toFicheClientData } from '@/lib/fondamentaux/fiche-client-data';
import type { FicheFrontmatterV3 } from '@/lib/fondamentaux/fiche-frontmatter-v3';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';

import { FichePremium } from './FichePremium';
import { ongletPourAncre } from './FicheTabs';

vi.mock('next/link', async () => {
  const React = await import('react');
  const LinkMock = React.forwardRef(
    (
      {
        children,
        href,
        ...rest
      }: {
        children: React.ReactNode;
        href: string;
        className?: string;
      },
      ref: React.Ref<HTMLAnchorElement>
    ) => (
      <a ref={ref} href={href} {...rest}>
        {children}
      </a>
    )
  );
  LinkMock.displayName = 'LinkMock';
  return { default: LinkMock };
});

const mockData: FicheFrontmatterV3 = {
  title: 'Test fiche V3',
  chapitre: 1,
  partie: 2,
  description: 'Sous-titre hero de démonstration pour le scaffolding 2H.2.',
  tags: [],
  loi2025: true,
  derniereMiseAJour: '2025-12-01',
  articlesCles: ['Art. 1 — A', 'Art. 2 — B', 'Art. 3 — C', 'Art. 4 — D', 'Art. 5 — E'],
  stats: [
    { num: '1', label: 'A' },
    { num: '2', label: 'B' },
    { num: '3', label: 'C' },
    { num: '4', label: 'D' },
  ],
  schemaMemo: {
    type: 'tableau',
    titre: 'Tableau test',
    rows: [{ Col1: 'a', Col2: 'b' }],
  },
  essentiel: {
    etiquettes: ['Quoi', 'Conditions', 'Pouvoirs', 'Délai', 'Piège'],
    quoi: "Cadre d'exception aux pouvoirs renforcés : infraction en cours, récente, clameur publique ou indices apparents (art. 53).",
    quand:
      "Dès la constatation judiciaire, si l'infraction est punie d'emprisonnement ; contraventions exclues (art. 67).",
    pouvoirs:
      "Perquisition sans assentiment, arrestation, interdiction de s'éloigner jusqu'à la clôture des opérations, réquisitions urgentes, garde à vue.",
    delai:
      "8 jours sans discontinuer, plus 8 jours par le procureur si peine d'au moins 5 ans et actes non différables.",
    piege: "Qualifier sans remplir l'art. 53 expose les actes à la nullité : motiver cas et indices au procès-verbal.",
  },
  blocs: {
    definition: 'Def',
    piege: 'Piege',
    pointCle: 'Cle',
    memo: 'Memo',
  },
  plan: [{ num: '1', titre: 'Plan', duree: '1' }],
};

describe('FichePremium (scaffolding 2H.2)', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '/');
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
    window.scrollTo = vi.fn();
    Element.prototype.scrollIntoView = vi.fn();
  });
  afterEach(() => cleanup());

  it('rend le shell avec data-testid et titre', () => {
    const { container } = render(
      <FichePremium
        data={toFicheClientData(mockData)}
        slug='enquete-flagrance'
        breadcrumbItems={[
          { href: '/fondamentaux', label: 'Fondamentaux' },
          { href: '/fondamentaux/enquete-flagrance', label: mockData.title },
        ]}
        footerCtas={[
          { href: '/quiz', label: 'Quiz' },
          { href: '/fondamentaux', label: 'Hub' },
        ]}
      />
    );

    expect(screen.getByTestId('fiche-premium')).toBeTruthy();
    expect(screen.getByTestId('fiche-hero')).toBeTruthy();
    expect(screen.getByRole('heading', { level: 1, name: mockData.title })).toBeTruthy();
    // Doublons supprimés : ni cartes stats, ni description hero (ligne Quoi).
    expect(screen.queryByTestId('fiche-stats')).toBeNull();
    expect(container.textContent).not.toContain(mockData.description);
  });

  it('rend l’essentiel en cinq lignes, sans doublon mémo', () => {
    const { container } = render(
      <FichePremium
        data={toFicheClientData(mockData)}
        slug='enquete-flagrance'
        breadcrumbItems={[{ href: '/fondamentaux', label: 'Fondamentaux' }]}
        accordionItems={[{ id: 's1', title: 'Section 1', content: 'Corps' }]}
        autoTest={<section>Auto-test contenu</section>}
      />
    );
    const essentiel = screen.getByTestId('fiche-essentiel');
    for (const label of ['Quoi', 'Conditions', 'Pouvoirs', 'Délai', 'Piège']) {
      expect(essentiel.textContent).toContain(label);
    }
    // Chiffres et articles en gras, ancre Pièges sur la ligne Piège.
    const gras = [...essentiel.querySelectorAll('strong')].map((s) => s.textContent);
    expect(gras).toContain('art. 53');
    expect(gras).toContain('art. 67');
    expect(gras).toContain('8 jours');
    expect(essentiel.querySelector('#fiche-pieges')?.textContent).toContain('Piège');
    // Doublons supprimés : ni encart 30 s, ni carte Mémo, ni blocs
    // Définition/Piège ; seul le Point clé subsiste. Schéma mémo replié.
    expect(screen.queryByTestId('fiche-callout-30s')).toBeNull();
    expect(container.textContent).not.toContain('Memo');
    expect(container.textContent).not.toContain('Def');
    expect(screen.getByTestId('fiche-point-cle').textContent).toContain('Cle');
    // Schéma ouvert d'emblée dans le panneau Comparer (masqué par défaut,
    // mais présent dans le DOM serveur pour le SEO).
    const schema = screen.getByTestId('fiche-schema-memo').querySelector('details');
    expect(schema?.hasAttribute('open')).toBe(true);
    expect(document.getElementById('fiche-comparer')?.hasAttribute('hidden')).toBe(true);
    expect(document.getElementById('fiche-essentiel')?.hasAttribute('hidden')).toBe(false);
  });

  it('trois bulles maximum, vrais liens d’ancre, ARIA tabs, cibles 44px', () => {
    const { container } = render(
      <FichePremium
        data={toFicheClientData(mockData)}
        slug='enquete-flagrance'
        breadcrumbItems={[{ href: '/fondamentaux', label: 'Fondamentaux' }]}
        accordionItems={[{ id: 's1', title: 'Section 1', content: 'Corps' }]}
        autoTest={<section>Auto-test contenu</section>}
      />
    );
    const tabs = screen.getAllByRole('tab');
    expect(tabs.map((t) => t.textContent)).toEqual(['Essentiel', 'Comparer', 'Auto-test']);
    expect(tabs.map((t) => t.getAttribute('href'))).toEqual([
      '/fondamentaux/enquete-flagrance#fiche-essentiel',
      '/fondamentaux/enquete-flagrance#fiche-comparer',
      '/fondamentaux/enquete-flagrance#auto-test',
    ]);
    for (const tab of tabs) {
      expect(tab.className).toContain('min-h-11');
      expect(tab.className).toContain('rounded-full');
      const panelId = tab.getAttribute('aria-controls') as string;
      const panel = document.getElementById(panelId);
      expect(panel, panelId).toBeTruthy();
      expect(panel?.getAttribute('role')).toBe('tabpanel');
      expect(panel?.getAttribute('aria-labelledby')).toBe(tab.id);
    }
    // Essentiel sélectionné et visible sans clic ; les autres panneaux
    // sont dans le DOM (SEO serveur) mais masqués.
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
    expect(tabs[0].getAttribute('aria-expanded')).toBe('true');
    expect(tabs[0].getAttribute('tabindex')).toBe('0');
    expect(tabs[1].getAttribute('aria-selected')).toBe('false');
    expect(tabs[1].getAttribute('aria-expanded')).toBe('false');
    expect(tabs[1].getAttribute('tabindex')).toBe('-1');
    expect(document.getElementById('fiche-essentiel')?.hasAttribute('hidden')).toBe(false);
    expect(document.getElementById('fiche-comparer')?.hasAttribute('hidden')).toBe(true);
    expect(document.getElementById('auto-test')?.hasAttribute('hidden')).toBe(true);
    expect(container.textContent).toContain('Auto-test contenu');
    // Repli sans JS : tous les panneaux réaffichés.
    expect(container.querySelector('noscript')?.innerHTML).toContain('[data-fiche-panel][hidden]');
  });

  it('bascule à la même place : panneau, hash, focus et état préservés', () => {
    let compteur = 0;
    render(
      <FichePremium
        data={toFicheClientData(mockData)}
        slug='enquete-flagrance'
        breadcrumbItems={[{ href: '/fondamentaux', label: 'Fondamentaux' }]}
        autoTest={
          <button
            type='button'
            onClick={() => {
              compteur += 1;
            }}
          >
            Répondre
          </button>
        }
      />
    );
    const comparer = screen.getByRole('tab', { name: 'Comparer' });
    fireEvent.click(comparer);
    expect(document.getElementById('fiche-comparer')?.hasAttribute('hidden')).toBe(false);
    expect(document.getElementById('fiche-essentiel')?.hasAttribute('hidden')).toBe(true);
    expect(window.location.hash).toBe('#fiche-comparer');
    expect(comparer.getAttribute('aria-expanded')).toBe('true');

    fireEvent.click(screen.getByRole('tab', { name: 'Auto-test' }));
    fireEvent.click(screen.getByRole('button', { name: 'Répondre' }));
    expect(compteur).toBe(1);
    expect(window.location.hash).toBe('#auto-test');

    // Retour Essentiel puis Auto-test : le panneau n'a pas été remonté.
    fireEvent.click(screen.getByRole('tab', { name: 'Essentiel' }));
    expect(document.getElementById('fiche-essentiel')?.hasAttribute('hidden')).toBe(false);
    fireEvent.click(screen.getByRole('tab', { name: 'Auto-test' }));
    expect(screen.getByRole('button', { name: 'Répondre' })).toBeTruthy();
  });

  it('clavier : flèches, Home, End, focus suit l’onglet activé', () => {
    render(
      <FichePremium
        data={toFicheClientData(mockData)}
        slug='enquete-flagrance'
        breadcrumbItems={[{ href: '/fondamentaux', label: 'Fondamentaux' }]}
        autoTest={<section>Auto-test contenu</section>}
      />
    );
    const essentiel = screen.getByRole('tab', { name: 'Essentiel' });
    essentiel.focus();
    fireEvent.keyDown(essentiel, { key: 'ArrowRight' });
    const comparer = screen.getByRole('tab', { name: 'Comparer' });
    expect(document.activeElement).toBe(comparer);
    expect(comparer.getAttribute('aria-selected')).toBe('true');
    fireEvent.keyDown(comparer, { key: 'End' });
    const autoTest = screen.getByRole('tab', { name: 'Auto-test' });
    expect(document.activeElement).toBe(autoTest);
    fireEvent.keyDown(autoTest, { key: 'ArrowRight' });
    expect(document.activeElement).toBe(essentiel);
    fireEvent.keyDown(essentiel, { key: 'ArrowLeft' });
    expect(document.activeElement).toBe(autoTest);
    fireEvent.keyDown(autoTest, { key: 'Home' });
    expect(document.activeElement).toBe(essentiel);
    expect(essentiel.getAttribute('aria-selected')).toBe('true');
  });

  it('défilement mémorisé par onglet : retour exact, aucune perte', () => {
    const scrollTo = vi.mocked(window.scrollTo);
    render(
      <FichePremium
        data={toFicheClientData(mockData)}
        slug='enquete-flagrance'
        breadcrumbItems={[{ href: '/fondamentaux', label: 'Fondamentaux' }]}
        autoTest={<section>Auto-test contenu</section>}
      />
    );
    // Lecture profonde dans le cours (panneau Essentiel).
    Object.defineProperty(window, 'scrollY', { value: 1200, configurable: true });
    fireEvent.click(screen.getByRole('tab', { name: 'Comparer' }));
    // Première visite Comparer depuis le bas : aligné sous les bulles,
    // jamais laissé dans le pied de page.
    expect(scrollTo).toHaveBeenCalled();
    Object.defineProperty(window, 'scrollY', { value: 400, configurable: true });
    scrollTo.mockClear();
    fireEvent.click(screen.getByRole('tab', { name: 'Essentiel' }));
    expect(scrollTo).toHaveBeenCalledWith({ top: 1200, behavior: 'instant' });
  });

  it('ancres entrantes : anciennes ancres ouvrent le bon panneau', () => {
    window.history.replaceState(null, '', '#comparatif-cadres');
    const { unmount } = render(
      <FichePremium
        data={toFicheClientData(mockData)}
        slug='enquete-flagrance'
        breadcrumbItems={[{ href: '/fondamentaux', label: 'Fondamentaux' }]}
        autoTest={<section>Auto-test contenu</section>}
      />
    );
    expect(screen.getByRole('tab', { name: 'Comparer' }).getAttribute('aria-selected')).toBe('true');
    expect(document.getElementById('fiche-comparer')?.hasAttribute('hidden')).toBe(false);
    unmount();

    window.history.replaceState(null, '', '#auto-test');
    render(
      <FichePremium
        data={toFicheClientData(mockData)}
        slug='enquete-flagrance'
        breadcrumbItems={[{ href: '/fondamentaux', label: 'Fondamentaux' }]}
        autoTest={<section>Auto-test contenu</section>}
      />
    );
    expect(screen.getByRole('tab', { name: 'Auto-test' }).getAttribute('aria-selected')).toBe('true');
  });

  it('sommaire desktop : un clic ouvre l’accordéon ciblé du plan détaillé', () => {
    render(
      <>
        <FichePremium
          data={mockData}
          slug='enquete-flagrance'
          breadcrumbItems={[{ href: '/fondamentaux', label: 'Fondamentaux' }]}
          accordionItems={[{ id: 's1', title: 'Section 1', content: 'Corps de section' }]}
          autoTest={<section>Auto-test contenu</section>}
        />
        <PageSommaire
          items={[
            { id: 'fiche-essentiel', label: 'Essentiel' },
            { id: 'fiche-section-s1', label: 'Section 1', indent: true },
          ]}
        />
      </>
    );
    const trigger = screen.getByRole('button', { name: /Section 1/ });
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    const sommaireLink = screen
      .getAllByRole('link', { name: 'Section 1' })
      .find((a) => a.getAttribute('href') === '#fiche-section-s1');
    expect(sommaireLink).toBeTruthy();
    expect(sommaireLink?.className).toContain('min-h-11');
    fireEvent.click(sommaireLink as HTMLElement);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByText('Corps de section')).toBeTruthy();
  });
});

describe('ongletPourAncre', () => {
  it('mappe les ancres historiques vers les trois panneaux', () => {
    expect(ongletPourAncre('#fiche-essentiel')).toBe('essentiel');
    expect(ongletPourAncre('#fiche-pieges')).toBe('essentiel');
    expect(ongletPourAncre('#fiche-cours')).toBe('essentiel');
    expect(ongletPourAncre('#fiche-section-s1')).toBe('essentiel');
    expect(ongletPourAncre('#fiche-comparer')).toBe('comparer');
    expect(ongletPourAncre('#fiche-schema')).toBe('comparer');
    expect(ongletPourAncre('#comparatif-cadres')).toBe('comparer');
    expect(ongletPourAncre('#comparatif-perquisition')).toBe('comparer');
    expect(ongletPourAncre('#auto-test')).toBe('auto-test');
    expect(ongletPourAncre('#inconnu')).toBeNull();
    expect(ongletPourAncre('')).toBeNull();
  });
});
