import type { Metadata } from 'next';

import { PricingPageServer } from '@/features/pricing/components/pricing-page-server';
import { openGraphForPage } from '@/utils/seo-metadata';

export const dynamic = 'force-dynamic';

const title = 'Tarifs — Examen OPJ';
const description =
  'Commence gratuitement, puis choisis : Premium à 4,99 €/mois, ou le Pass annuel à 30 € pour 12 mois d’accès. Enquêtes, PV, articulation, fondamentaux et quiz.';

export const metadata: Metadata = {
  title,
  description,
  robots: { index: true, follow: true },
  alternates: { canonical: '/pricing' },
  ...openGraphForPage('/pricing', title, description),
};

export default async function PricingPage({
  searchParams = {},
}: {
  searchParams?: { offer?: string; checkout?: string };
}) {
  return <PricingPageServer searchParams={searchParams} />;
}
