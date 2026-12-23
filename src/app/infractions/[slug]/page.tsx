import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';

import { FlashcardRichText } from '@/components/flashcards/flashcard-rich-text';
import { FicheEssentiel } from '@/components/fondamentaux/fiche/FicheEssentiel';
import { FicheRestitution } from '@/components/infractions/FicheRestitution';
import { FicheSommaireMobile } from '@/components/infractions/FicheSommaireMobile';
import { PeinesAggravantesList } from '@/components/infractions/PeinesAggravantesList';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { PageSommaire } from '@/components/layout/PageSommaire';
import { RecapBulletCell } from '@/components/recapitulatif/RecapBulletCell';
import { GlassCard } from '@/components/ui/GlassCard';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { APP_NAME } from '@/constants/site';
import { getInfractionEssentiel } from '@/data/infractions-essentiel';
import { droitVerifieMention } from '@/data/infractions-peines';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { buildRestitutionFiche } from '@/data/restitution-fiche';
import { enrichInfractionCatalog } from '@/utils/enrich-infractions-catalog';
import {
  buildInfractionSlugMap,
  plainInfractionName,
  resolveInfractionSlug,
} from '@/utils/infraction-slug';
import { infractionSeoDescription, infractionSeoTitle } from '@/utils/seo-description';
import { openGraphForPage } from '@/utils/seo-metadata';
import { getSiteUrl } from '@/utils/site-url';

// Contenu public identique pour tous les visiteurs (aucune lecture de
// session ni de droit d'accès côté serveur sur cette page ; le chrome
// personnalisé est isolé derrière Suspense dans le layout) : ISR 1 h.
export const revalidate = 3600;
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
  const ficheId = item.id;
  const essentiel = getInfractionEssentiel(ficheId);
  const restitution = buildRestitutionFiche(item);
  // Sommaire unique de la fiche, partagé par la barre mobile sticky
  // (premier écran, chantier 6) et le sommaire latéral desktop.
  const sommaireItems = [
    ...(essentiel ? [{ id: 'fiche-essentiel', label: 'Essentiel' }] : []),
    { id: 'element-legal', label: 'Élément légal' },
    { id: 'element-materiel', label: 'Élément matériel' },
    { id: 'element-moral', label: 'Élément moral' },
    ...(item.peines && (item.peines.peineSimple || item.peines.aggravantes.length > 0)
      ? [{ id: 'peines', label: 'Peines et circonstances aggravantes' }]
      : []),
    ...(restitution.length > 0
      ? [{ id: 'verifie-que-tu-sais', label: 'Vérifie que tu sais' }]
      : []),
  ];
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
    <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.infractions} pad='tight'>
      <script
        type='application/ld+json'
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className='lg:grid lg:grid-cols-[minmax(0,42rem)_13rem] lg:justify-center lg:gap-8 xl:gap-10'>
        <div className='min-w-0'>
      <nav className='mb-3 font-ij-sans text-sm text-[#5f5f64]'>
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
        className='mb-5 [&>span]:hidden [&>h1]:text-3xl sm:[&>h1]:text-4xl'
      />

      <FicheSommaireMobile
        items={sommaireItems}
        highlightId={restitution.length > 0 ? 'verifie-que-tu-sais' : undefined}
      />

      {essentiel ? (
        <div id='fiche-essentiel' className='scroll-mt-[7.75rem] lg:scroll-mt-24 [&>section]:mt-0'>
          <FicheEssentiel essentiel={essentiel} />
        </div>
      ) : null}

      <GlassCard padding='p-6' className={`${essentiel ? 'mt-5 ' : ''}space-y-6 text-sm text-[#5f5f64]`}>
        <section id='element-legal' className='scroll-mt-[7.75rem] lg:scroll-mt-24'>
          <h2 className='[font-family:Georgia,serif] font-mono-label text-[11px] font-bold uppercase tracking-wide text-[#1b4d3e]'>
            Élément légal
          </h2>
          <div className='mt-2 text-base text-[#111113]'>
            <FlashcardRichText text={item.legal} inline />
          </div>
        </section>
        <section id='element-materiel' className='scroll-mt-[7.75rem] lg:scroll-mt-24'>
          <h2 className='[font-family:Georgia,serif] font-mono-label text-[11px] font-bold uppercase tracking-wide text-[#1b4d3e]'>
            Élément matériel
          </h2>
          <div className='mt-2'>
            <RecapBulletCell text={item.materiel} />
          </div>
        </section>
        <section id='element-moral' className='scroll-mt-[7.75rem] lg:scroll-mt-24'>
          <h2 className='[font-family:Georgia,serif] font-mono-label text-[11px] font-bold uppercase tracking-wide text-[#1b4d3e]'>
            Élément moral
          </h2>
          <div className='mt-2'>
            <RecapBulletCell text={item.moral} />
          </div>
        </section>
        {item.peines && (item.peines.peineSimple || item.peines.aggravantes.length > 0) ? (
          <section id='peines' className='scroll-mt-[7.75rem] lg:scroll-mt-24'>
            <h2 className='[font-family:Georgia,serif] font-mono-label text-[11px] font-bold uppercase tracking-wide text-[#1b4d3e]'>
              Peines et circonstances aggravantes
            </h2>
            {item.peines.peineSimple ? (
              <p className='mt-2 break-words text-[#111113]'>
                <span className='font-semibold'>Peine simple : </span>
                {item.peines.peineSimple}
              </p>
            ) : null}
            {item.peines.aggravantes.length > 0 ? (
              <PeinesAggravantesList aggravantes={item.peines.aggravantes} />
            ) : null}
          </section>
        ) : null}
        <p className='border-t border-[#e6e6e1] pt-4 text-xs leading-relaxed text-[#5f5f64]'>
          {droitVerifieMention(item.peines)}
        </p>
      </GlassCard>

      <FicheRestitution infractionId={ficheId} items={restitution} />

      <p className='mt-8'>
        <Link
          href={`/infractions?inf=${encodeURIComponent(slug)}`}
          className='inline-flex items-center gap-2 rounded-xl bg-[#e8efe9] px-5 py-3 text-sm font-semibold text-[#1b4d3e] ring-1 ring-[#1b4d3e]/40 transition hover:bg-[#e8efe9]'
        >
          Ouvrir dans le référentiel interactif
        </Link>
      </p>
        </div>
        <PageSommaire items={sommaireItems} />
      </div>
    </InteriorPageShell>
  );
}
