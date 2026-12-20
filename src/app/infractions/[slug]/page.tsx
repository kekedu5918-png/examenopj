import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';

import { FlashcardRichText } from '@/components/flashcards/flashcard-rich-text';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { RecapBulletCell } from '@/components/recapitulatif/RecapBulletCell';
import { GlassCard } from '@/components/ui/GlassCard';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { APP_NAME } from '@/constants/site';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { enrichInfractionCatalog } from '@/utils/enrich-infractions-catalog';
import {
  buildInfractionSlugMap,
  plainInfractionName,
  resolveInfractionSlug,
} from '@/utils/infraction-slug';
import { infractionSeoDescription, infractionSeoTitle } from '@/utils/seo-description';
import { openGraphForPage } from '@/utils/seo-metadata';
import { getSiteUrl } from '@/utils/site-url';

function resolveInfraction(slug: string) {
  const catalog = enrichInfractionCatalog(getInfractionsCatalog());
  return resolveInfractionSlug(catalog, slug);
}

export async function generateStaticParams() {
  const catalog = getInfractionsCatalog();
  const slugMap = buildInfractionSlugMap(catalog);
  return catalog.map((item) => ({ slug: slugMap.get(item.id)! }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const resolved = resolveInfraction(params.slug);
  if (!resolved) return {};
  const title = infractionSeoTitle(resolved.item);
  const description = infractionSeoDescription(resolved.item);
  const path = `/infractions/${resolved.slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    ...openGraphForPage(path, title, description),
  };
}

export default function InfractionSlugPage({ params }: { params: { slug: string } }) {
  const resolved = resolveInfraction(params.slug);
  if (!resolved) notFound();
  // Filet de sécurité : le middleware répond déjà en 301 pour les anciens slugs codés.
  if (resolved.isLegacy) permanentRedirect(`/infractions/${resolved.slug}`);

  const { item, slug } = resolved;
  const plainTitle = plainInfractionName(item.infraction);
  const description = infractionSeoDescription(item);
  const base = getSiteUrl();
  const canonicalUrl = `${base}/infractions/${slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Infractions',
            item: `${base}/infractions`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: plainTitle,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@type': 'Article',
        '@id': `${canonicalUrl}#article`,
        headline: plainTitle,
        description,
        inLanguage: 'fr-FR',
        isPartOf: {
          '@type': 'WebSite',
          name: APP_NAME,
          url: base,
        },
      },
    ],
  };

  return (
    <InteriorPageShell maxWidth='4xl' glow={SHELL_GLOW.infractions} pad='default'>
      <script
        type='application/ld+json'
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className='mb-6 font-ij-sans text-sm text-[#5f5f64]'>
        <Link href='/infractions' className='text-[#1b4d3e] hover:underline'>
          Infractions
        </Link>
        <span aria-hidden className='mx-2'>
          /
        </span>
        <span className='text-[#111113]'>{plainTitle}</span>
      </nav>

      <SectionTitle
        badge='ÉPREUVE 1'
        badgeClassName='text-[#c0392b]'
        title={plainTitle}
        titleAs='h1'
        subtitle={`${item.groupTitle} — élément légal, matériel et moral de l'infraction.`}
        className='mb-8'
      />

      <GlassCard padding='p-6' className='space-y-6 text-sm text-[#5f5f64]'>
        <section>
          <h2 className='[font-family:Georgia,serif] font-mono-label text-[11px] font-bold uppercase tracking-wide text-[#1b4d3e]'>
            Élément légal
          </h2>
          <div className='mt-2 text-base text-[#111113]'>
            <FlashcardRichText text={item.legal} inline />
          </div>
        </section>
        <section>
          <h2 className='[font-family:Georgia,serif] font-mono-label text-[11px] font-bold uppercase tracking-wide text-[#1b4d3e]'>
            Élément matériel
          </h2>
          <div className='mt-2'>
            <RecapBulletCell text={item.materiel} />
          </div>
        </section>
        <section>
          <h2 className='[font-family:Georgia,serif] font-mono-label text-[11px] font-bold uppercase tracking-wide text-[#1b4d3e]'>
            Élément moral
          </h2>
          <div className='mt-2'>
            <RecapBulletCell text={item.moral} />
          </div>
        </section>
        {item.peines && (item.peines.peineSimple || item.peines.aggravantes.length > 0) ? (
          <section>
            <h2 className='[font-family:Georgia,serif] font-mono-label text-[11px] font-bold uppercase tracking-wide text-[#1b4d3e]'>
              Peines et circonstances aggravantes
            </h2>
            {item.peines.peineSimple ? (
              <p className='mt-2 text-[#111113]'>
                <span className='font-semibold'>Peine simple : </span>
                {item.peines.peineSimple}
              </p>
            ) : null}
            {item.peines.aggravantes.length > 0 ? (
              <ul className='mt-2 space-y-1.5'>
                {item.peines.aggravantes.map((a, i) => (
                  <li key={i} className='flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5'>
                    <span className='min-w-0'>{a.circonstance}</span>
                    <span className='shrink-0 font-ij-mono text-xs font-semibold text-[#111113]'>{a.peine}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ) : null}
      </GlassCard>

      <p className='mt-8'>
        <Link
          href={`/infractions?inf=${encodeURIComponent(slug)}`}
          className='inline-flex items-center gap-2 rounded-xl bg-[#e8efe9] px-5 py-3 text-sm font-semibold text-[#1b4d3e] ring-1 ring-[#1b4d3e]/40 transition hover:bg-[#e8efe9]'
        >
          Ouvrir dans le référentiel interactif
        </Link>
      </p>
    </InteriorPageShell>
  );
}
