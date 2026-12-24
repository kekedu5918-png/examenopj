import type { Metadata } from 'next';

import { EssentielThemeClient } from '@/components/essentiel/EssentielThemeClient';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { APP_NAME } from '@/constants/site';
import { INFRACTIONS_ESSENTIEL } from '@/data/infractions-essentiel';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { getCourseSummaries } from '@/lib/content/courses';
import {
  buildFondamentauxThemeSections,
  buildInfractionsThemeSections,
  countEntries,
} from '@/lib/essentiel-theme';
import { buildInfractionSlugMap } from '@/utils/infraction-slug';
import { openGraphForPage } from '@/utils/seo-metadata';

export async function generateMetadata(): Promise<Metadata> {
  const catalog = getInfractionsCatalog();
  const summaries = await getCourseSummaries();
  const title = `L'essentiel par thème — ${catalog.length} infractions, ${summaries.length} fondamentaux`;
  const description = `${APP_NAME} : l'essentiel en 5 lignes de chaque fiche, regroupé par thème. Lecture rapide, résumé d'abord, détail au tap, renvoi vers chaque fiche.`;
  return {
    title,
    description,
    alternates: { canonical: '/essentiel' },
    ...openGraphForPage('/essentiel', title, description),
  };
}

/** Page publique identique pour tous les visiteurs : ISR 1 h, comme /infractions et /fondamentaux. */
export const revalidate = 3600;

export default async function EssentielParThemePage() {
  const catalog = getInfractionsCatalog();
  const slugById = buildInfractionSlugMap(catalog);
  const summaries = await getCourseSummaries();

  const infractionsSections = buildInfractionsThemeSections(catalog, INFRACTIONS_ESSENTIEL, slugById);
  const fondamentauxSections = buildFondamentauxThemeSections(summaries);
  const sections = [...infractionsSections, ...fondamentauxSections];
  const totalInfractions = countEntries(infractionsSections);
  const totalFondamentaux = countEntries(fondamentauxSections);

  return (
    <InteriorPageShell maxWidth='4xl' pad='tight'>
      <header className='mb-3 sm:mb-4'>
        <p className='h-eyebrow'>Lecture rapide</p>
        <h1 className='mt-1 font-ij-serif text-3xl font-bold leading-tight tracking-tight text-ij-text sm:text-4xl'>
          L’essentiel par thème
        </h1>
        <p className='mt-1 max-w-3xl text-[15px] leading-snug text-ij-text-muted'>
          <strong className='tabular-nums text-ij-text'>{totalInfractions}</strong> infractions et{' '}
          <strong className='tabular-nums text-ij-text'>{totalFondamentaux}</strong> fondamentaux, en 5 lignes
          chacun, rangés par thème. Touche une fiche : son essentiel complet s’ouvre, avec le lien vers la fiche.
        </p>
      </header>
      <EssentielThemeClient sections={sections} />
    </InteriorPageShell>
  );
}
