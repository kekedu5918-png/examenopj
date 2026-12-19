import type { Metadata } from 'next';

import { PricingPageServer } from '@/features/pricing/components/pricing-page-server';
import { openGraphForPage } from '@/utils/seo-metadata';

export const dynamic = 'force-dynamic';

const title = 'Tarifs — Examen OPJ';
const description =
  'Gratuit, 9,90 €/mois ou 49 € le pass session 2027, accès jusqu’à l’examen : enquêtes, PV, articulation, fondamentaux et quiz.';

export const metadata: Metadata = {
  title,
  description,
  robots: { index: true, follow: true },
  alternates: { canonical: '/pricing' },
  ...openGraphForPage('/pricing', title, description),
};

export default async function PricingPage() {
  return <PricingPageServer />;
}
