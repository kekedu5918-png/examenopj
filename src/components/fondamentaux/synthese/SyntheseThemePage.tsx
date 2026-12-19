import Link from 'next/link';

import { ReadingProgressTracker } from '@/components/fondamentaux/ReadingProgress';
import { SyntheseAutoTest } from '@/components/fondamentaux/synthese/SyntheseAutoTest';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import type { SyntheseTheme } from '@/data/syntheses-types';

function Tableau({ colonnes, lignes }: { colonnes: string[]; lignes: string[][] }) {
  return (
    <div className='rounded-xl border border-ij-border/50 bg-ij-surface'>
      <div className='space-y-3 p-4 sm:hidden'>
        {lignes.map((ligne, i) => (
          <div key={i} className='rounded-lg border border-ij-border/40 p-3'>
            {colonnes.map((c, j) => (
              <p key={c} className='text-sm leading-relaxed text-ij-text'>
                <span className='font-semibold text-ij-text-muted'>{c} : </span>
                {ligne[j] ?? '—'}
              </p>
            ))}
          </div>
        ))}
      </div>
      <table className='hidden w-full text-left text-sm sm:table'>
        <thead>
          <tr className='border-b border-ij-border/35'>
            {colonnes.map((c) => (
              <th key={c} scope='col' className='px-4 py-3 font-semibold text-ij-text-muted'>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {lignes.map((ligne, i) => (
            <tr key={i} className='border-b border-ij-border/25 last:border-0'>
              {colonnes.map((c, j) => (
                <td key={c} className='px-4 py-3 align-top text-ij-text'>
                  {ligne[j] ?? '—'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Page synthèse thématique générique : essentiel d'abord, modules courts,
 * tableaux en cartes empilées sur mobile, auto-test en fin de page.
 */
export function SyntheseThemePage({
  theme,
  badge,
  children,
}: {
  theme: SyntheseTheme;
  badge: string;
  /** Bloc additionnel éventuel (grille filtrable) après les sections. */
  children?: React.ReactNode;
}) {
  return (
    <InteriorPageShell maxWidth='4xl' glow={SHELL_GLOW.fondamentaux} pad='default'>
      <ReadingProgressTracker slug={theme.slug} title={theme.titre} kind='Synthèse' />
      <nav className='mb-6 text-sm text-ij-text-muted'>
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

      <div className='mt-8 grid grid-cols-2 gap-3 md:grid-cols-4'>
        {theme.stats.map((s) => (
          <div key={s.label} className='rounded-xl border border-ij-border/50 bg-ij-surface p-4'>
            <p className='font-ij-display text-2xl font-semibold text-ij-text'>{s.valeur}</p>
            <p className='mt-1 text-xs leading-snug text-ij-text-muted'>{s.label}</p>
          </div>
        ))}
      </div>

      <nav aria-label='Sommaire de la synthèse' className='mt-6 flex flex-wrap gap-2'>
        {theme.sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className='inline-flex min-h-[44px] items-center rounded-full border border-ij-border bg-ij-surface px-4 text-sm font-semibold text-ij-text'
          >
            {s.titre}
          </a>
        ))}
        <a
          href='#auto-test'
          className='inline-flex min-h-[44px] items-center rounded-full border border-ij-border bg-ij-surface px-4 text-sm font-semibold text-ij-text'
        >
          Auto-test
        </a>
      </nav>

      <div className='mt-12 space-y-14'>
        {theme.sections.map((section, index) => (
          <section key={section.id} id={section.id} className='scroll-mt-24 space-y-4'>
            <h2 className='font-ij-display text-2xl font-semibold tracking-tight text-ij-text'>
              {index + 1}. {section.titre}
            </h2>
            <p className='leading-relaxed text-ij-text'>{section.essentiel}</p>
            <ul className='list-disc space-y-2 pl-5 text-sm leading-relaxed text-ij-text-muted'>
              {section.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            {section.tableau ? <Tableau colonnes={section.tableau.colonnes} lignes={section.tableau.lignes} /> : null}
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
          </section>
        ))}

        {children}

        <section id='auto-test' className='scroll-mt-24 space-y-4'>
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
    </InteriorPageShell>
  );
}
