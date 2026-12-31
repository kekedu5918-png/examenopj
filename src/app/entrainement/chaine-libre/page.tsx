import type { Metadata } from 'next';
import Link from 'next/link';

import { ChaineClient } from '@/components/chaine/ChaineClient';
import { CHAINES_SUJETS, getChaineSujet, toChaineSujetLibre } from '@/data/chaine/chaine-sujets';
import { openGraphForPage } from '@/utils/seo-metadata';

export const metadata: Metadata = {
  title: 'Qualification en chaîne — production libre — Examen OPJ',
  description:
    'Même chaîne, sans QCM : tu écris chaque qualification, puis tu te corriges élément par élément contre le corrigé.',
  alternates: { canonical: '/entrainement/chaine-libre' },
  ...openGraphForPage(
    '/entrainement/chaine-libre',
    'Qualification en chaîne — production libre — Examen OPJ',
    'Produis chaque qualification de tête, puis auto-coche matériel, moral et légal-PRQC contre le corrigé.',
  ),
};

/**
 * Direction B — production libre par jalons. Le sujet transmis au client
 * est passé par `toChaineSujetLibre` : ni options, ni corrigé, ni
 * grille — le corrigé d'un maillon n'est servi par
 * `/api/chaine/corrige` qu'après la production écrite de ce maillon.
 */
export default function ChaineLibrePage({
  searchParams,
}: {
  searchParams: { sujet?: string };
}) {
  const sujet = (searchParams.sujet && getChaineSujet(searchParams.sujet)) || CHAINES_SUJETS[0];
  return (
    <main className='mx-auto w-full max-w-[430px] px-4 py-[18px]'>
      <nav className='mb-3 flex flex-wrap gap-2' aria-label='Sujets de chaîne'>
        {CHAINES_SUJETS.map((s, i) => (
          <Link
            key={s.id}
            href={`/entrainement/chaine-libre?sujet=${s.id}`}
            className='inline-flex min-h-11 items-center rounded-full border bg-ij-surface px-[14px] text-[11.5px]'
            style={
              s.id === sujet.id
                ? { borderColor: 'rgb(var(--ij-accent))', color: 'rgb(var(--ij-accent))', fontWeight: 700 }
                : { borderColor: 'rgb(var(--ij-border))' }
            }
          >
            Sujet {i + 1}
          </Link>
        ))}
        <Link
          href={`/entrainement/chaine?sujet=${sujet.id}`}
          className='inline-flex min-h-11 items-center rounded-full border bg-ij-surface px-[14px] text-[11.5px] font-bold'
          style={{ borderColor: 'rgb(var(--ij-accent))', color: 'rgb(var(--ij-accent))' }}
        >
          Repasser en guidée →
        </Link>
      </nav>
      <p className='mb-3 text-[12.5px] leading-[1.5] text-ij-text-muted'>{sujet.intro}</p>
      <ChaineClient key={sujet.id} sujet={toChaineSujetLibre(sujet)} mode='libre' />
    </main>
  );
}
