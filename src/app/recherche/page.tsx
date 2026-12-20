import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Search } from 'lucide-react';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { getCourseSummaries } from '@/lib/content/courses';
import { type RechercheResultat, searchPublicContent } from '@/lib/recherche-publique';

export const metadata: Metadata = {
  title: 'Recherche — infractions et fondamentaux | ExamenOPJ',
  description:
    'Recherchez dans les 164 infractions et les 46 fiches fondamentaux de préparation à l’examen OPJ.',
  robots: { index: false, follow: true },
};

type Props = { searchParams: { q?: string } };

function ResultList({ title, items }: { title: string; items: RechercheResultat[] }) {
  if (items.length === 0) return null;
  return (
    <section aria-label={title} className='mt-8'>
      <h2 className='text-lg font-bold tracking-tight text-ij-text'>
        {title} <span className='text-sm font-semibold text-ij-text-muted'>({items.length})</span>
      </h2>
      <ul className='mt-3 divide-y divide-ij-border overflow-hidden rounded-2xl border border-ij-border bg-ij-surface'>
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className='flex min-h-11 items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-ij-surface-2/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ij-accent/50'
            >
              <span className='min-w-0'>
                <span className='block text-[15px] font-semibold leading-snug text-ij-text'>
                  {item.title}
                </span>
                <span className='mt-0.5 line-clamp-2 block text-sm leading-snug text-ij-text-muted'>
                  {item.detail}
                </span>
              </span>
              <ArrowUpRight className='size-4 shrink-0 text-ij-text-muted' aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * Recherche publique (hero + menu mobile) : infractions ET fondamentaux.
 * « garde à vue » trouve la fiche fondamentaux et la synthèse, pas 0 résultat.
 */
export default async function RecherchePage({ searchParams }: Props) {
  const query = typeof searchParams.q === 'string' ? searchParams.q.trim() : '';
  const [fondamentaux] = await Promise.all([getCourseSummaries()]);
  const results = searchPublicContent(query, getInfractionsCatalog(), fondamentaux);

  return (
    <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.coursHub} pad='tight'>
      <SectionTitle
        badge='RECHERCHE'
        badgeClassName='bg-ij-accent/15 text-ij-accent'
        title='Rechercher'
        titleAs='h1'
        titleGradient
        subtitle='Dans les 164 infractions et les 46 fiches fondamentaux, sans accents si vous voulez.'
        className='mb-5'
      />

      <form action='/recherche' method='get' role='search'>
        <label htmlFor='recherche-q' className='sr-only'>
          Rechercher une infraction ou une fiche fondamentaux
        </label>
        <div className='flex items-center gap-2 rounded-xl border border-ij-border bg-ij-surface p-1.5 shadow-ij-soft focus-within:border-ij-accent'>
          <Search className='ml-2 size-5 shrink-0 text-ij-text-subtle' aria-hidden />
          <input
            id='recherche-q'
            name='q'
            type='search'
            defaultValue={query}
            autoFocus={!query}
            placeholder='Ex. : garde à vue, escroquerie, 223-1…'
            className='min-h-11 min-w-0 flex-1 bg-transparent text-base text-ij-text outline-none placeholder:text-ij-text-subtle'
          />
          <button
            type='submit'
            className='inline-flex min-h-11 shrink-0 items-center rounded-lg bg-ij-accent px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent focus-visible:ring-offset-2'
          >
            Rechercher
          </button>
        </div>
      </form>

      {query ? (
        <p className='mt-4 text-sm font-semibold text-ij-text' aria-live='polite'>
          {results.total === 0
            ? `Aucun résultat pour « ${query} »`
            : `${results.total} résultat${results.total > 1 ? 's' : ''} pour « ${query} »`}
          {results.fondamentaux.length > 0 && results.infractions.length > 0
            ? ` — ${results.fondamentaux.length} fiche${results.fondamentaux.length > 1 ? 's' : ''} fondamentaux, ${results.infractions.length} infraction${results.infractions.length > 1 ? 's' : ''}`
            : ''}
        </p>
      ) : (
        <p className='mt-4 text-sm text-ij-text-muted'>
          Exemples :{' '}
          <Link href='/recherche?q=garde%20%C3%A0%20vue' className='font-medium text-ij-accent underline underline-offset-2'>
            garde à vue
          </Link>
          ,{' '}
          <Link href='/recherche?q=escroquerie' className='font-medium text-ij-accent underline underline-offset-2'>
            escroquerie
          </Link>
          ,{' '}
          <Link href='/recherche?q=perquisition' className='font-medium text-ij-accent underline underline-offset-2'>
            perquisition
          </Link>
          .
        </p>
      )}

      <ResultList title='Fondamentaux' items={results.fondamentaux} />
      <ResultList title='Infractions' items={results.infractions} />

      {query && results.total === 0 ? (
        <div className='mt-8 rounded-2xl border border-dashed border-ij-border bg-ij-surface px-6 py-10 text-center'>
          <p className='font-bold text-ij-text'>Rien ne correspond à « {query} »</p>
          <p className='mx-auto mt-2 max-w-md text-sm leading-relaxed text-ij-text-muted'>
            Essayez un mot plus court, sans accents, ou parcourez directement les{' '}
            <Link href='/fondamentaux' className='font-medium text-ij-accent underline underline-offset-2'>
              fondamentaux
            </Link>{' '}
            et le{' '}
            <Link href='/infractions' className='font-medium text-ij-accent underline underline-offset-2'>
              référentiel des infractions
            </Link>
            .
          </p>
        </div>
      ) : null}
    </InteriorPageShell>
  );
}
