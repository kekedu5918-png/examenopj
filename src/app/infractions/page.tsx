import type { Metadata } from 'next';

import { InfractionsPageClient } from '@/components/infractions/InfractionsPageClient';
import { APP_NAME } from '@/constants/site';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { enrichInfractionCatalog } from '@/utils/enrich-infractions-catalog';
import { toPublicInfractionSummaryCatalog } from '@/utils/public-infractions-catalog';
import { openGraphForPage } from '@/utils/seo-metadata';

export async function generateMetadata(): Promise<Metadata> {
  const n = getInfractionsCatalog().length;
  const title = `Infractions — ${n} fiches (référentiel OPJ)`;
  const description = `${APP_NAME} : les ${n} infractions du programme, en tableau et en fiches. Pour chacune : l’élément légal, l’élément matériel, l’élément moral formulé pour que tu puisses le réciter mot pour mot, et les peines. De quoi préparer ton examen OPJ.`;
  return {
    title,
    description,
    alternates: { canonical: '/infractions' },
    ...openGraphForPage('/infractions', title, description),
  };
}

// Page publique au contenu identique pour tous les visiteurs (le chrome
// personnalisé est isolé derrière Suspense dans le layout) : ISR 1 h.
// Lot cap-9 SEO/SSR (A-S1) : plus AUCUN Suspense ni `useSearchParams`
// dans l'arbre de cette page — ils provoquaient un bailout CSR et le
// HTML servi ne contenait que « Chargement… » (0 fiche, 0 lien, 0 Hn).
// Le sommaire complet (h1 + noms et liens des fiches) est rendu côté
// serveur ; les paramètres ?q=/?vue=/?focus=… sont lus côté client
// après montage (voir InfractionsPageClient), ce qui préserve l'ISR :
// le serveur ne lit pas searchParams.
export const revalidate = 3600;

export default function InfractionsPage() {
  const raw = getInfractionsCatalog();
  const catalog = toPublicInfractionSummaryCatalog(enrichInfractionCatalog(raw), raw);

  return <InfractionsPageClient catalog={catalog} />;
}
