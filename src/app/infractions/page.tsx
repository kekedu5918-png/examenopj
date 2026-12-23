import { Suspense } from 'react';
import type { Metadata } from 'next';

import { InfractionsPageClient } from '@/components/infractions/InfractionsPageClient';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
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
// La recherche initiale ?q= est lue côté client.
export const revalidate = 3600;

export default function InfractionsPage() {
  const raw = getInfractionsCatalog();
  const catalog = toPublicInfractionSummaryCatalog(enrichInfractionCatalog(raw), raw);

  return (
    <Suspense
      fallback={
        <InteriorPageShell
          maxWidth='6xl'
          glow={SHELL_GLOW.infractions}
          pad='default'
          innerClassName='flex min-h-[50vh] items-center justify-center text-[#6b6b70]'
        >
          <p role='status' aria-busy='true' aria-label='Chargement du référentiel infractions'>
            Chargement…
          </p>
        </InteriorPageShell>
      }
    >
      <InfractionsPageClient catalog={catalog} />
    </Suspense>
  );
}
