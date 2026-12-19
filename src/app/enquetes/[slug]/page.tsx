import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ContentPremiumOverlay } from '@/components/access/ContentPremiumOverlay';
import { EnqueteDetailClient } from '@/components/enquetes/EnqueteDetailClient';
import { getEnqueteById } from '@/data/enquetes-data';
import { getContentAccess } from '@/features/access/get-content-access';
import { fitSeoDescription } from '@/utils/seo-description';
import { openGraphForPage } from '@/utils/seo-metadata';

/** Accès selon la session : ne pas figer le gate Premium au build. */
export const dynamic = 'force-dynamic';

type Props = { params: { slug: string } };

export function generateMetadata({ params }: Props): Metadata {
  const e = getEnqueteById(params.slug);
  if (!e) return {};
  const title = `${e.code} — ${e.titre}`;
  const description = fitSeoDescription(e.resume);
  return {
    title,
    description,
    alternates: { canonical: `/enquetes/${params.slug}` },
    ...openGraphForPage(`/enquetes/${params.slug}`, title, description),
  };
}

export default async function EnqueteDetailPage({ params }: Props) {
  const enquete = getEnqueteById(params.slug);
  if (!enquete) notFound();

  const access = await getContentAccess();
  const locked = enquete.premium && access.tier === 'freemium';

  const inner = <EnqueteDetailClient enquete={enquete} />;

  if (locked) {
    return (
      <ContentPremiumOverlay
        title={`Enquête ${enquete.code} — réservée au Premium`}
        description="Cette enquête (planches ou fiche complète) est débloquée avec l’offre Premium. L’enquête Alpha reste disponible comme exemple gratuit."
      >
        {inner}
      </ContentPremiumOverlay>
    );
  }

  return inner;
}
