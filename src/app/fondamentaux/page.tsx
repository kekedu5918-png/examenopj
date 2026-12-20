import type { Metadata } from 'next';
import Link from 'next/link';

import { CoursFichesListClient } from '@/components/cours/CoursFichesListClient';
import { ResumeReadingCard } from '@/components/fondamentaux/ReadingProgress';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { SYNTHESES_THEMES } from '@/data/syntheses-registry';
import { getCourseSummaries } from '@/lib/content/courses';
import { openGraphForPage } from '@/utils/seo-metadata';

/** Titre absolu — évite d’hériter du template du layout ou d’un titre de fiche en snippet SEO. */
const title = 'Fondamentaux OPJ — 46 fiches de procédure pénale | ExamenOPJ';
const description =
  "Le socle complet de l'examen OPJ : cadres d'enquête, GAV, perquisitions, nullités — 46 fiches avec repères d'examen, pièges et méthode.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/fondamentaux' },
  ...openGraphForPage('/fondamentaux', title, description),
};

export default async function FondamentauxPage({ searchParams }: { searchParams: { q?: string } }) {
  const initialQuery = typeof searchParams.q === 'string' ? searchParams.q : '';
  const items = await getCourseSummaries();
  const countLoi2025 = items.filter((i) => i.loi2025).length;
  const countAvecDuree = items.filter((i) => i.dureeLectureMinutes != null).length;
  const partiesCouvertes = new Set(items.map((i) => i.partieIndex).filter((n): n is number => n != null)).size;

  return (
    <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.coursHub} pad='default'>
      <header className='mb-8'>
        <p className='h-eyebrow'>Fondamentaux</p>
        <h1 className='mt-2 text-4xl font-bold tracking-tight text-ij-text sm:text-5xl'>Fondamentaux</h1>
        <p className='mt-3 max-w-2xl leading-relaxed text-ij-text-muted sm:text-lg'>
          {items.length} fiches et les synthèses, rangées par matière. Reprenez exactement où vous vous étiez
          arrêté — en accès libre, sans compte.
        </p>
        <p className='mt-2 text-sm text-ij-text-muted'>
          Premium ajoute les ateliers PV et rapport, les enquêtes complètes et le quiz illimité.
        </p>
      </header>

      <ResumeReadingCard />


      <div
        className='mb-8 hidden gap-3 sm:grid sm:grid-cols-2 lg:grid-cols-4'
        data-testid='fondamentaux-kpi'
        role='group' aria-label='Indicateurs du hub fondamentaux'
      >
        <div className='h-card px-4 py-3'>
          <p className='font-ij-serif text-2xl font-bold tabular-nums text-ij-text'>{items.length}</p>
          <p className='font-ij-sans text-xs text-ij-text-muted'>Fiches publiées</p>
        </div>
        <div className='h-card px-4 py-3'>
          <p className='font-ij-serif text-2xl font-bold tabular-nums text-ij-text'>{partiesCouvertes}</p>
          <p className='font-ij-sans text-xs text-ij-text-muted'>Parties du programme (I–VI) couvertes</p>
        </div>
        <div className='h-card px-4 py-3'>
          <p className='font-ij-serif text-2xl font-bold tabular-nums text-ij-text'>{countAvecDuree}</p>
          <p className='font-ij-sans text-xs text-ij-text-muted'>Avec repère durée (plan)</p>
        </div>
        <div className='h-card px-4 py-3'>
          <p className='font-ij-serif text-2xl font-bold tabular-nums text-ij-accent'>{countLoi2025}</p>
          <p className='font-ij-sans text-xs text-ij-text-muted'>Mention loi / réforme 2025</p>
        </div>
      </div>

      <section aria-label='Fiches synthèse' className='mb-10'>
        <h2 className='text-2xl font-bold tracking-tight text-ij-text'>Synthèses par thème</h2>
        <p className='mt-1 text-sm text-ij-text-muted'>
          L’essentiel en modules courts, tableaux et auto-test : garde à vue, libertés publiques, juridictions,
          circonstances aggravantes, police judiciaire, classifications.
        </p>
        <div className='mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
          <Link
            href='/fondamentaux/garde-a-vue-audition-libre'
            className='h-card flex min-h-[44px] flex-col justify-center px-5 py-4 transition-transform duration-200 motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
          >
            <span className='h-eyebrow'>Synthèse</span><span className='mt-1.5 font-ij-serif text-lg font-bold leading-snug text-ij-text'>Garde à vue et audition libre</span>
            <span className='mt-1 text-xs leading-snug text-ij-text-muted'>
              Placement, durées, droits, mineurs et auto-test pour l’oral.
            </span>
          </Link>
          {SYNTHESES_THEMES.map((t) => (
            <Link
              key={t.slug}
              href={`/fondamentaux/${t.slug}`}
              className='h-card flex min-h-[44px] flex-col justify-center px-5 py-4 transition-transform duration-200 motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
            >
              <span className='h-eyebrow'>Synthèse</span><span className='mt-1.5 font-ij-serif text-lg font-bold leading-snug text-ij-text'>{t.titre}</span>
              <span className='mt-1 line-clamp-2 text-xs leading-snug text-ij-text-muted'>{t.description}</span>
            </Link>
          ))}
        </div>
      </section>

      <CoursFichesListClient items={items} basePath='/fondamentaux' initialQuery={initialQuery} />
    </InteriorPageShell>
  );
}
