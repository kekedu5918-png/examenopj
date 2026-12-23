import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { FicheV3DesignPreview } from '@/components/fondamentaux/fiche/FicheV3DesignPreview';

export const metadata: Metadata = {
  title: 'Design system — Fiche V3',
  robots: { index: false, follow: false },
};

// Voir src/app/design-system/page.tsx : gate évalué au runtime.
export const dynamic = 'force-dynamic';

export default function DesignSystemFicheV3Page() {
  if (process.env.ENABLE_DESIGN_SYSTEM !== 'true') {
    notFound();
  }

  return <FicheV3DesignPreview />;
}
