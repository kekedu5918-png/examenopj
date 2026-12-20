import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { MarkdownArticle } from '@/components/content/MarkdownArticle';
import { FichePremium } from '@/components/fondamentaux/fiche/FichePremium';
import { ReadingProgressTracker } from '@/components/fondamentaux/ReadingProgress';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { FondamentauxFicheJsonLd } from '@/components/seo/fondamentaux-fiche-json-ld';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { resolveCourseBasename } from '@/lib/content/courses';
import { listMarkdownBasenames, readMarkdownFile, slugFromBasename } from '@/lib/content/markdown';
import { loadCourseFicheV3 } from '@/lib/fondamentaux/load-course-fiche-v3';
import { fitSeoDescription } from '@/utils/seo-description';
import { openGraphForPage } from '@/utils/seo-metadata';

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
      title: `${title} | Fondamentaux | Examen OPJ`,
      description,
      alternates: { canonical: `/fondamentaux/${params.slug}` },
      ...openGraphForPage(`/fondamentaux/${params.slug}`, title, description),
    };
  }
  const { data } = await readMarkdownFile(`cours/${base}.md`);
  const title = typeof data.title === 'string' ? data.title : params.slug;
  const description = fitSeoDescription(
    typeof data.description === 'string' ? data.description : `Fiche fondamentaux — ${title}`,
  );
  return {
    title: `${title} | Fondamentaux | Examen OPJ`,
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
        <InteriorPageShell maxWidth='4xl' glow={SHELL_GLOW.coursHub} pad='default'>
          <ReadingProgressTracker slug={params.slug} title={title} kind='Fiche' />
          <FichePremium
            data={ficheV3.data}
            slug={slug}
            callout30s={ficheV3.data.blocs.memo}
            breadcrumbItems={[
              { href: '/fondamentaux', label: 'Fondamentaux' },
              { href: `/fondamentaux/${params.slug}`, label: ficheV3.data.title },
            ]}
            quizHref='/entrainement/quiz'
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
          >
            {ficheV3.accordionSections.length === 0 ? <MarkdownArticle markdown={ficheV3.courseMarkdown} /> : null}
          </FichePremium>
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
      </InteriorPageShell>
    </>
  );
}
