import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { MarkdownArticle } from '@/components/content/MarkdownArticle';
import { FicheAutotest } from '@/components/fondamentaux/autotest/FicheAutotest';
import { FicheComparatifCadres } from '@/components/fondamentaux/fiche/FicheComparatifCadres';
import { FicheComparatifPerquisition } from '@/components/fondamentaux/fiche/FicheComparatifPerquisition';
import { FichePremium } from '@/components/fondamentaux/fiche/FichePremium';
import { ReadingProgressTracker } from '@/components/fondamentaux/ReadingProgress';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { PageSommaire } from '@/components/layout/PageSommaire';
import { FondamentauxFicheJsonLd } from '@/components/seo/fondamentaux-fiche-json-ld';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { resolveCourseBasename } from '@/lib/content/courses';
import { listMarkdownBasenames, readMarkdownFile, slugFromBasename } from '@/lib/content/markdown';
import { isComparatifCadresSlug } from '@/lib/fondamentaux/comparatif-cadres';
import { toFicheClientData } from '@/lib/fondamentaux/fiche-client-data';
import { loadCourseFicheV3 } from '@/lib/fondamentaux/load-course-fiche-v3';
import { deriveSynthese } from '@/lib/fondamentaux/synthese-noeuds';
import { fitSeoDescription } from '@/utils/seo-description';
import { openGraphForPage } from '@/utils/seo-metadata';


// Contenu public identique pour tous les visiteurs (aucune lecture de
// session ni de droit d'accès côté serveur sur cette page ; le chrome
// personnalisé est isolé derrière Suspense dans le layout) : ISR 1 h.
export const revalidate = 3600;
export async function generateStaticParams() {
  const basenames = await listMarkdownBasenames('cours');
  return basenames.map((b) => ({ slug: slugFromBasename(b) }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const base = await resolveCourseBasename(params.slug);
  if (!base) return {};
  const ficheV3 = await loadCourseFicheV3(base);
  if (ficheV3) {
    const { title } = ficheV3.data;
    const description = fitSeoDescription(ficheV3.data.description);
    return {
      title: { absolute: `${title} | Fondamentaux | ExamenOPJ` },
      description,
      alternates: { canonical: `/fondamentaux/${params.slug}` },
      ...openGraphForPage(`/fondamentaux/${params.slug}`, title, description),
    };
  }
  const { data } = await readMarkdownFile(`cours/${base}.md`);
  const title = typeof data.title === 'string' ? data.title : params.slug;
  const description = fitSeoDescription(
    typeof data.description === 'string' ? data.description : `Fiche fondamentaux — ${title}`
  );
  return {
    title: { absolute: `${title} | Fondamentaux | ExamenOPJ` },
    description,
    alternates: { canonical: `/fondamentaux/${params.slug}` },
    ...openGraphForPage(`/fondamentaux/${params.slug}`, title, description),
  };
}

export default async function FondamentauxFichePage({ params }: { params: { slug: string } }) {
  const base = await resolveCourseBasename(params.slug);
  if (!base) notFound();
  const ficheV3 = await loadCourseFicheV3(base);

  if (ficheV3) {
    const slug = slugFromBasename(base);
    const { title, description } = ficheV3.data;
    return (
      <>
        <FondamentauxFicheJsonLd description={description} slug={params.slug} title={title} />
        <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.coursHub} pad='default'>
          <ReadingProgressTracker slug={params.slug} title={title} kind='Fiche' />
          <div className='lg:grid lg:grid-cols-[minmax(0,42rem)_13rem] lg:justify-center lg:gap-8 xl:gap-10'>
            {/* Couche document (Lot 3 bis) : même règle que les fiches
                infractions — la fiche se lit sur papier dans le chrome
                nuit, sommaire latéral en chrome nuit. */}
            <div data-fq-paper className='fq-paper-scope min-w-0 rounded-2xl px-4 pb-5 pt-2 sm:px-6 sm:py-6'>
          <FichePremium
            data={toFicheClientData(ficheV3.data)}
            synthese={deriveSynthese(ficheV3.data, ficheV3.accordionSections)}
            slug={slug}
            breadcrumbItems={[
              { href: '/fondamentaux', label: 'Fondamentaux' },
              { href: `/fondamentaux/${params.slug}`, label: ficheV3.data.title },
            ]}
            footerCtas={
              slug === 'garde-a-vue' || slug === 'auditions' || slug === 'mineurs-cjpm'
                ? [
                    {
                      href: '/fondamentaux/garde-a-vue-audition-libre',
                      label: 'Synthèse garde à vue / audition libre',
                    },
                    {
                      href: '/entrainement/redaction-pv?sujet=pv-gav-placement',
                      label: 'Atelier PV — notification de garde à vue',
                    },
                    { href: '/fondamentaux', label: 'Retour au hub' },
                  ]
                : [
                    { href: '/fondamentaux', label: 'Retour au hub' },
                    { href: '/entrainement/articulation', label: 'Articulation' },
                  ]
            }
            accordionMarkdownSections={ficheV3.accordionSections}
            comparatifCadres={
              isComparatifCadresSlug(slug) ? <FicheComparatifCadres slug={slug} /> : undefined
            }
            autoTest={<FicheAutotest slug={slug} />}
            comparatifPerquisition={
              slug === 'perquisition' ? <FicheComparatifPerquisition /> : undefined
            }
          >
            {ficheV3.accordionSections.length === 0 ? <MarkdownArticle markdown={ficheV3.courseMarkdown} /> : null}
          </FichePremium>
            </div>
            <PageSommaire
              items={[
                { id: 'fiche-essentiel', label: 'Essentiel' },
                { id: 'fiche-comparer', label: 'Comparer' },
                ...(isComparatifCadresSlug(slug)
                  ? [{ id: 'comparatif-cadres', label: 'Comparer les trois cadres' }]
                  : []),
                ...(slug === 'perquisition'
                  ? [{ id: 'comparatif-perquisition', label: 'Horaires et nuit par cadre' }]
                  : []),
                { id: 'fiche-articles', label: 'Articles clés' },
                { id: 'fiche-synthese', label: 'Synthèse' },
                ...(ficheV3.accordionSections.length
                  ? [
                      { id: 'fiche-plan', label: 'Plan détaillé' },
                      ...ficheV3.accordionSections.map((sec) => ({
                        id: `fiche-section-${sec.id}`,
                        label: sec.title,
                        indent: true,
                      })),
                    ]
                  : [{ id: 'fiche-cours', label: 'Cours' }]),
                { id: 'auto-test', label: 'Auto-test' },
              ]}
            />
          </div>
        </InteriorPageShell>
      </>
    );
  }

  const { content, data } = await readMarkdownFile(`cours/${base}.md`);
  const legacyTitle = typeof data.title === 'string' ? data.title : params.slug;
  const legacyDescription =
    typeof data.description === 'string' ? data.description : `Fiche fondamentaux — ${legacyTitle}`;

  return (
    <>
      <FondamentauxFicheJsonLd description={legacyDescription} slug={params.slug} title={legacyTitle} />
      <InteriorPageShell maxWidth='4xl' glow={SHELL_GLOW.coursHub} pad='default'>
        <ReadingProgressTracker slug={params.slug} title={legacyTitle} kind='Fiche' />
        {/* Couche document (Lot 3 bis) : fiche legacy lue sur papier. */}
        <div data-fq-paper className='fq-paper-scope rounded-2xl px-4 pb-5 pt-2 sm:px-6 sm:py-6'>
          <nav className='mb-8 font-ij-sans text-sm text-ij-text-muted'>
            <Link href='/fondamentaux' className='text-ij-accent hover:text-ij-accent/80'>
              Fondamentaux
            </Link>
            <span className='mx-2' aria-hidden>
              /
            </span>
            <span className='text-ij-text-subtle'>Fiche</span>
          </nav>
          <MarkdownArticle markdown={content} />
        </div>
      </InteriorPageShell>
    </>
  );
}
