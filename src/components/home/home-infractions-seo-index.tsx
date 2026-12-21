import Link from 'next/link';

import type { PublicInfractionItem } from '@/data/infractions-public';
import { buildInfractionSlugMap } from '@/utils/infraction-slug';
import { getSiteUrl } from '@/utils/site-url';

function stripInfractionTitle(raw: string): string {
  return raw.replace(/\*\*/g, '').replace(/\*/g, '').trim();
}

type Props = {
  catalog: PublicInfractionItem[];
};

/**
 * Index textuel replié : les liens restent rendus côté serveur dans le
 * HTML (crawlables et suivables), mais l'accueil allégé ne montre qu'une
 * ligne. <details> natif : aucun JS requis, clavier comme tactile.
 */
export function HomeInfractionsSeoIndex({ catalog }: Props) {
  const base = getSiteUrl();
  const sample = catalog.slice(0, 72);
  const slugMap = buildInfractionSlugMap(catalog);

  return (
    <section className='px-4 pb-2 pt-0.5 sm:px-6' aria-labelledby='home-infractions-index-heading'>
      <div className='mx-auto max-w-6xl'>
        <details className='group rounded-xl border border-ij-border bg-ij-surface'>
          <summary className='flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2.5 [&::-webkit-details-marker]:hidden sm:px-5'>
            <span>
              <span id='home-infractions-index-heading' className='block text-base font-bold tracking-normal [word-spacing:0.05em] text-ij-text'>
                Référentiel infractions — {catalog.length} entrées
              </span>
              <span className='block text-sm text-ij-text-muted'>Afficher l’index des {sample.length} premières infractions.</span>
            </span>
            <span aria-hidden className='shrink-0 text-ij-accent transition-transform group-open:rotate-180'>
              ▾
            </span>
          </summary>
          <div className='border-t border-ij-border px-4 py-3 sm:px-5'>
            <ul className='list-none gap-x-6 text-[13px] leading-snug text-ij-text-muted sm:columns-2 lg:columns-3'>
              {sample.map((row) => (
                <li key={row.id} className='break-inside-avoid'>
                  <Link
                    href={`/infractions/${encodeURIComponent(slugMap.get(row.id) ?? row.id)}`}
                    className='flex min-h-11 items-center py-1 text-ij-text-muted transition hover:text-ij-accent'
                  >
                    {stripInfractionTitle(row.infraction)}
                  </Link>
                </li>
              ))}
            </ul>
            <p className='mt-2 text-sm text-ij-text-muted'>
              … et {catalog.length - sample.length} autres entrées —{' '}
              <Link href='/infractions' className='font-medium text-ij-accent underline underline-offset-2'>
                parcourir tout le référentiel
              </Link>
              .
            </p>
          </div>
        </details>
        {/* Référence absolue pour crawlers (cohérence canonique) */}
        <p className='sr-only'>
          Liste partielle à titre d&apos;index SEO ; catalogue complet sur {base}/infractions .
        </p>
      </div>
    </section>
  );
}
