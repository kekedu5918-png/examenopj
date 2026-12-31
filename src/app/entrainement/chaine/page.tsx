import type { Metadata } from 'next';
import Link from 'next/link';

import { ChaineClient } from '@/components/chaine/ChaineClient';
import { CHAINES_SUJETS, getChaineSujet } from '@/data/chaine/chaine-sujets';
import { SEMANTIC_COLORS } from '@/lib/design-tokens';
import { openGraphForPage } from '@/utils/seo-metadata';

export const metadata: Metadata = {
  title: 'Qualification en chaîne — Examen OPJ',
  description:
    'Un micro-sujet, des faits qui s’enchaînent : relève et qualifie maillon par maillon, avec un feedback sourcé après chaque qualification.',
  alternates: { canonical: '/entrainement/chaine' },
  ...openGraphForPage(
    '/entrainement/chaine',
    'Qualification en chaîne — Examen OPJ',
    'Qualifie une chaîne de faits maillon par maillon, comme dans une copie d’Écrit 1.',
  ),
};

/**
 * Direction A — guidée, maillon par maillon. Le sujet public (faits +
 * options) est rendu côté serveur ; les corrigés ne quittent jamais le
 * serveur avant réponse (route `/api/chaine/corrige`).
 */
export default function ChaineGuideePage({
  searchParams,
}: {
  searchParams: { sujet?: string };
}) {
  const sujet = (searchParams.sujet && getChaineSujet(searchParams.sujet)) || CHAINES_SUJETS[0];
  return (
    <main className='mx-auto w-full max-w-[430px] px-4 py-[18px]' style={{ background: '#f7f7f5' }}>
      <nav className='mb-3 flex flex-wrap gap-2' aria-label='Sujets de chaîne'>
        {CHAINES_SUJETS.map((s, i) => (
          <Link
            key={s.id}
            href={`/entrainement/chaine?sujet=${s.id}`}
            className='inline-flex min-h-11 items-center rounded-full border bg-ij-surface px-[14px] text-[11.5px]'
            style={
              s.id === sujet.id
                ? { borderColor: SEMANTIC_COLORS.accent, color: SEMANTIC_COLORS.accent, fontWeight: 700 }
                : { borderColor: '#e5e5e0' }
            }
          >
            Sujet {i + 1}
          </Link>
        ))}
        <Link
          href={`/entrainement/chaine-libre?sujet=${sujet.id}`}
          className='inline-flex min-h-11 items-center rounded-full border bg-ij-surface px-[14px] text-[11.5px] font-bold'
          style={{ borderColor: SEMANTIC_COLORS.accent, color: SEMANTIC_COLORS.accent }}
        >
          Passer en production libre →
        </Link>
      </nav>
      <p className='mb-3 text-[12.5px] leading-[1.5] text-ij-text-muted'>{sujet.intro}</p>
      <ChaineClient key={sujet.id} sujet={sujet} mode='guidee' />
    </main>
  );
}
