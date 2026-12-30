import type { Metadata } from 'next';
import Link from 'next/link';

import { CoursFichesListClient } from '@/components/cours/CoursFichesListClient';
import { ResumeReadingCard } from '@/components/fondamentaux/ReadingProgress';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { themeShortLabel } from '@/data/fascicules-list';
import { GAV_SECTIONS } from '@/data/gav-audition-libre';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { SYNTHESES_THEMES } from '@/data/syntheses-registry';
import { getCourseSummaries, type PublicCourseSummary } from '@/lib/content/courses';
import { openGraphForPage } from '@/utils/seo-metadata';

/** Titre absolu — évite d’hériter du template du layout ou d’un titre de fiche en snippet SEO. */
const title = 'Fondamentaux OPJ — 46 fiches de procédure pénale | ExamenOPJ';
const description =
  "Les bases à maîtriser pour l'examen OPJ : cadres d'enquête, garde à vue, perquisitions, nullités. 46 fiches, avec ce que l'examen attend de toi, les pièges classiques et la méthode.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/fondamentaux' },
  ...openGraphForPage('/fondamentaux', title, description),
};

/**
 * Hub public en ISR (lot cap-9-2) : le HTML est identique pour tous les
 * visiteurs. La recherche initiale `?q=` — qui forçait à elle seule le
 * rendu dynamique — est lue côté client après montage par
 * `CoursFichesListClient` (`queryFromUrl`), comme la personnalisation
 * de l'en-tête depuis le lot cache.
 */
export const revalidate = 3600;

export default async function FondamentauxPage() {
  const initialQuery = '';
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
    <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.coursHub} pad='tight'>
      {/* Premier écran utile (lot A) : titre compact, fiches sans scroll. */}
      <header className='mb-3 sm:mb-4'>
        <p className='h-eyebrow'>Fondamentaux</p>
        <h1 className='mt-1 text-3xl font-bold leading-tight tracking-tight text-ij-text sm:text-4xl'>Fondamentaux</h1>
        <p className='mt-1 max-w-3xl text-[15px] leading-snug text-ij-text-muted'>
          {items.length} fiches et synthèses, rangées par matière, en accès libre et sans compte.
          Avec Premium, tu ajoutes les ateliers PV et rapport, les enquêtes et le quiz en illimité.
        </p>
      </header>

      <ResumeReadingCard />

      {/* Point d'entrée unique vers la vue « L'essentiel par thème » (lot 1) :
          le hub Fondamentaux est la porte « apprendre l'essentiel » du site
          (les synthèses y vivent déjà) ; aucun lien parallèle dans la
          navigation ni sur /infractions, pour ne pas dupliquer l'accès. */}
      <Link
        href='/essentiel'
        className='mb-3 flex min-h-11 items-center justify-between gap-3 rounded-xl border border-ij-accent/40 bg-ij-surface px-4 py-2.5 text-sm font-semibold text-ij-accent transition-colors hover:bg-ij-accent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 sm:mb-4'
      >
        <span>
          L’essentiel par thème — lecture rapide des {getInfractionsCatalog().length} infractions et des{' '}
          {items.length} fondamentaux
        </span>
        <span aria-hidden>→</span>
      </Link>


      {/* Indicateurs en une ligne (lot C) : les 4 cartes KPI dupliquaient
          le compteur de la liste et poussaient les fiches sous le pli. */}
      <p
        className='mb-3 text-[13px] leading-snug text-ij-text-muted sm:mb-4 sm:text-sm'
        data-testid='fondamentaux-kpi'
        role='group' aria-label='Indicateurs du hub fondamentaux'
      >
        <strong className='tabular-nums text-ij-text'>{items.length}</strong> fiches publiées ·{' '}
        <strong className='tabular-nums text-ij-text'>{partiesCouvertes}</strong> parties du programme (I–VI) ·{' '}
        <strong className='tabular-nums text-ij-text'>{countAvecDuree}</strong> avec un temps de lecture indiqué ·{' '}
        <strong className='tabular-nums text-ij-accent'>{countLoi2025}</strong> avec mention d’une loi ou d’une réforme de 2025
      </p>

      {/* Synthèses rendues par le client pour suivre la même recherche que les fiches. */}
      <CoursFichesListClient
        items={items}
        basePath='/fondamentaux'
        initialQuery={initialQuery}
        queryFromUrl
        syntheses={[
          {
            slug: 'garde-a-vue-audition-libre',
            titre: 'Garde à vue et audition libre',
            description: 'Placement, durées, droits, cas des mineurs — et un auto-test pour préparer l’oral.',
            sections: GAV_SECTIONS.map((s) => ({ id: s.id, titre: s.titre })),
          },
          ...SYNTHESES_THEMES.map((t) => ({
            slug: t.slug,
            titre: t.titre,
            description: t.description,
            sections: t.sections.map((s) => ({ id: s.id, titre: s.titre })),
          })),
        ]}
      />
    </InteriorPageShell>
  );
}
