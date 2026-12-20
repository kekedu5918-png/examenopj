import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Lock } from 'lucide-react';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { RedactionPVAtelierClient } from '@/components/redaction-pv/RedactionPVAtelierClient';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { hasPremiumAccess } from '@/features/account/controllers/has-premium-access';
import { cn } from '@/utils/cn';

export const metadata: Metadata = {
  title: 'Rédaction PV — atelier IA',
  description:
    'Entraînement rédaction PV OPJ — mise en situation, chronomètre, correction automatique par IA (note /20 et commentaires structurés).',
  robots: { index: true, follow: true },
  alternates: { canonical: '/entrainement/redaction-pv' },
};

type Props = { searchParams: { sujet?: string; modele?: string } };

export default async function RedactionPVPage({ searchParams }: Props) {
  const ok = await hasPremiumAccess();

  // Aucune donnée Premium dans le rendu serveur : les paramètres bruts sont
  // résolus côté client après le fetch protégé de l'atelier.
  const initialSujetId = searchParams.sujet?.trim() || undefined;
  const initialModeleSlug = searchParams.modele?.trim() || undefined;

  return (
    <InteriorPageShell maxWidth='7xl' glow={SHELL_GLOW.redactionPv} pad='default'>
      <SectionTitle
        badge='Premium'
        title='Atelier — rédaction de procès-verbal'
        subtitle='Mise en situation, rédaction libre, correction IA avec note sur 20 et relevé des éléments obligatoires. Chronomètre au démarrage de la session.'
        size='display'
        titleGradient
        titleAs='h1'
        className='mb-8'
      />

      {!ok ? (
        <div
          className={cn(
            'relative rounded-2xl border border-[#111113]/30 bg-[#111113]/10 p-8 text-center',
          )}
        >
          <Lock className='mx-auto h-10 w-10 text-[#111113]' aria-hidden />
          <p className='mt-4 text-sm font-medium text-[#111113]'>Cet atelier est réservé aux abonnés Premium.</p>
          <Link
            href='/pricing'
            className='mt-6 inline-flex rounded-lg bg-[#1b4d3e] px-5 py-2.5 text-sm font-semibold text-[#f7f7f5] hover:brightness-110'
          >
            Passer Premium
          </Link>
        </div>
      ) : (
        <Suspense
          fallback={<div className='min-h-[60vh] animate-pulse rounded-2xl border border-[#e6e6e1] bg-[#f1f1ee]' />}
        >
          <RedactionPVAtelierClient
            key={`${initialSujetId ?? ''}:${initialModeleSlug ?? ''}`}
            initialSujetId={initialSujetId}
            initialModeleSlug={initialModeleSlug}
          />
        </Suspense>
      )}
    </InteriorPageShell>
  );
}
