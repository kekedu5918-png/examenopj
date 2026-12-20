import type { Metadata } from 'next';

import { CoursFichesListClient } from '@/components/cours/CoursFichesListClient';
import { ResumeReadingCard } from '@/components/fondamentaux/ReadingProgress';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { themeShortLabel } from '@/data/fascicules-list';
import { SYNTHESES_THEMES } from '@/data/syntheses-registry';
import { getCourseSummaries, type PublicCourseSummary } from '@/lib/content/courses';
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
  const summaries = await getCourseSummaries();
  const items: PublicCourseSummary[] = summaries.map(({ fasciculeTag, tags, ...rest }) => ({
    ...rest,
    tags: tags.filter((t) => !/^F\d{2}$/.test(t)),
    themeLabel: fasciculeTag ? themeShortLabel(Number(fasciculeTag.slice(1))) : undefined,
  }));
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
          Premium ajoute les ateliers PV et rapport, les enquêtes d’entraînement et le quiz illimité.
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
          <p className='font-ij-sans text-xs text-ij-text-muted'>Avec repère de lecture</p>
        </div>
        <div className='h-card px-4 py-3'>
          <p className='font-ij-serif text-2xl font-bold tabular-nums text-ij-accent'>{countLoi2025}</p>
          <p className='font-ij-sans text-xs text-ij-text-muted'>Mention loi / réforme 2025</p>
        </div>
      </div>

      {/* Synthèses rendues par le client pour suivre la même recherche que les fiches. */}
      <CoursFichesListClient
        items={items}
        basePath='/fondamentaux'
        initialQuery={initialQuery}
        syntheses={[
          {
            slug: 'garde-a-vue-audition-libre',
            titre: 'Garde à vue et audition libre',
            description: 'Placement, durées, droits, mineurs et auto-test pour l’oral.',
          },
          ...SYNTHESES_THEMES.map((t) => ({ slug: t.slug, titre: t.titre, description: t.description })),
        ]}
      />
    </InteriorPageShell>
  );
}
