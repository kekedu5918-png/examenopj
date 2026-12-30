import Link from 'next/link';
import type { ReactNode } from 'react';

import { ComparatifTable } from '@/components/content/ComparatifTable';
import { ReadingProgressTracker } from '@/components/fondamentaux/ReadingProgress';
import { SyntheseAccordion } from '@/components/fondamentaux/synthese/SyntheseAccordion';
import { SyntheseAutoTest } from '@/components/fondamentaux/synthese/SyntheseAutoTest';
import { SyntheseEssentiel } from '@/components/fondamentaux/synthese/SyntheseEssentiel';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { PageSommaire } from '@/components/layout/PageSommaire';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import type { SyntheseSection, SyntheseTheme } from '@/data/syntheses-types';

function Tableau({ colonnes, lignes }: { colonnes: string[]; lignes: string[][] }) {
  return <ComparatifTable colonnes={colonnes} lignes={lignes} />;
}

/**
 * Détail d'une section, rendu dans l'accordéon du plan détaillé :
 * points, tableau et pièges — verbatim, dans le même ordre et les
 * mêmes habillages que l'ancien déroulé. La phrase d'essentiel de la
 * section vit dans le bloc Synthèse en tête de page (une seule fois).
 */
function SectionDetail({ section }: { section: SyntheseSection }) {
  return (
    <div className='space-y-4 pt-2'>
      <ul className='list-disc space-y-2 pl-5 text-sm leading-relaxed text-ij-text-muted'>
        {section.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      {section.tableau ? (
        <Tableau colonnes={section.tableau.colonnes} lignes={section.tableau.lignes} />
      ) : null}
      {section.pieges?.length ? (
        <ul className='space-y-2'>
          {section.pieges.map((p) => (
            <li
              key={p}
              className='rounded-xl border border-ij-warning/40 bg-ij-surface p-4 text-sm leading-relaxed text-ij-text'
            >
              {p}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/**
 * Page synthèse thématique générique, au gabarit des fiches chapitres :
 * essentiel en tête (une carte par section, phrases des données),
 * sections en accordéons fermés dans un plan détaillé, tableaux en
 * cartes empilées sur mobile, auto-test en fin de page. Aucun texte
 * de contenu ne change : seul le contenant est converti.
 */
export function SyntheseThemePage({
  theme,
  badge,
  children,
}: {
  theme: SyntheseTheme;
  badge: string;
  /** Bloc additionnel éventuel (grille filtrable) après les sections. */
  children?: ReactNode;
}) {
  return (
    <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.fondamentaux} pad='tight'>
      <ReadingProgressTracker slug={theme.slug} title={theme.titre} kind='Synthèse' />
      <div className='lg:grid lg:grid-cols-[minmax(0,42rem)_13rem] lg:justify-center lg:gap-8 xl:gap-10'>
      <div className='min-w-0'>
      <nav className='mb-3 text-sm text-ij-text-muted'>
        <Link href='/fondamentaux' className='text-ij-accent'>
          Fondamentaux
        </Link>
        <span className='mx-2' aria-hidden>
          /
        </span>
        <span>Synthèse</span>
      </nav>

      <SectionTitle badge={badge} title={theme.titre} subtitle={theme.description} titleAs='h1' />
      <p className='mt-3 text-xs text-ij-text-subtle'>Source : {theme.source}.</p>

      <div className='mt-5 grid grid-cols-2 gap-2.5 md:grid-cols-4'>
        {theme.stats.map((s) => (
          <div key={s.label} className='rounded-xl border border-ij-border/50 bg-ij-surface p-4'>
            <p className='font-ij-display text-2xl font-semibold text-ij-text'>{s.valeur}</p>
            <p className='mt-1 text-xs leading-snug text-ij-text-muted'>{s.label}</p>
          </div>
        ))}
      </div>

      <nav aria-label='Sommaire de la synthèse' className='mt-5 flex gap-2 overflow-x-auto pb-1 [-webkit-overflow-scrolling:touch] lg:hidden'>
        {theme.sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className='inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full border border-ij-border bg-ij-surface px-4 text-sm font-semibold text-ij-text'
          >
            {s.titre}
          </a>
        ))}
        <a
          href='#auto-test'
          className='inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full border border-ij-border bg-ij-surface px-4 text-sm font-semibold text-ij-text'
        >
          Auto-test
        </a>
      </nav>

      <SyntheseEssentiel
        items={theme.sections.map((s) => ({ id: s.id, titre: s.titre, essentiel: s.essentiel }))}
      />

      <section aria-labelledby='synthese-plan-title' className='mt-10'>
        <h2
          id='synthese-plan-title'
          className='font-ij-display text-2xl font-semibold tracking-tight text-ij-text'
        >
          Plan détaillé
        </h2>
        <SyntheseAccordion
          className='mt-4'
          items={theme.sections.map((section, index) => ({
            id: section.id,
            title: `${index + 1}. ${section.titre}`,
            content: <SectionDetail section={section} />,
          }))}
        />
      </section>

      <div className='mt-10 space-y-10'>
        {children}

        <section id='auto-test' className='scroll-mt-32 space-y-4'>
          <h2 className='font-ij-display text-2xl font-semibold tracking-tight text-ij-text'>
            Auto-test : délais et seuils par cœur
          </h2>
          <SyntheseAutoTest items={theme.autotest} />
        </section>

        <section className='space-y-4'>
          <h2 className='font-ij-display text-2xl font-semibold tracking-tight text-ij-text'>Continuer</h2>
          <div className='grid gap-3 sm:grid-cols-2'>
            <Link
              href='/fondamentaux'
              className='flex min-h-[44px] items-center rounded-xl border border-ij-border/50 bg-ij-surface px-4 py-3 font-semibold text-ij-text'
            >
              Toutes les fiches fondamentaux
            </Link>
            <Link
              href='/infractions?vue=mot-pour-mot'
              className='flex min-h-[44px] items-center rounded-xl border border-ij-border/50 bg-ij-surface px-4 py-3 font-semibold text-ij-text'
            >
              Infractions en mode Par cœur
            </Link>
          </div>
          {theme.limites?.length ? (
            <details className='rounded-xl border border-ij-border/50 bg-ij-surface p-4'>
              <summary className='min-h-[44px] cursor-pointer text-sm font-semibold text-ij-text-muted'>
                Ce que cette synthèse ne couvre pas
              </summary>
              <ul className='mt-2 list-disc space-y-1 pl-5 text-sm text-ij-text-muted'>
                {theme.limites.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </details>
          ) : null}
        </section>
      </div>
      </div>
      <PageSommaire
        items={[
          { id: 'synthese-essentiel', label: 'Synthèse' },
          ...theme.sections.map((sec) => ({ id: sec.id, label: sec.titre })),
          { id: 'auto-test', label: 'Auto-test' },
        ]}
      />
      </div>
    </InteriorPageShell>
  );
}
