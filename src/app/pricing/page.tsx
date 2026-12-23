import type { Metadata } from 'next';

import { PricingPageServer } from '@/features/pricing/components/pricing-page-server';
import { openGraphForPage } from '@/utils/seo-metadata';

/**
 * Tarifs en ISR (lot cap-9-2) : `force-dynamic` retiré. Le HTML est la
 * vitrine tarifaire publique, identique pour tous ; la personnalisation
 * (session, Pass, `?offer=`/`?checkout=`) arrive côté client via
 * `/api/pricing-state` — voir `PricingPageClient`.
 */
export const revalidate = 3600;

// Titre absolu (lot cap-9, A-S3) : sans `absolute`, le template du layout
// ajoutait « | ExamenOPJ — Préparation OPJ 2027 » et la marque était doublée.
const title = 'Tarifs | ExamenOPJ 2027';
const description =
  'Commence gratuitement, puis choisis : Premium à 4,99 €/mois, ou le Pass annuel à 30 € pour 12 mois d’accès. Enquêtes, PV, articulation, fondamentaux et quiz.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
  alternates: { canonical: '/pricing' },
  ...openGraphForPage('/pricing', title, description),
};

export default function PricingPage() {
  return <PricingPageServer />;
}
