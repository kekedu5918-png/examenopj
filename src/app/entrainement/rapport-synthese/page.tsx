import type { Metadata } from 'next';
import Link from 'next/link';
import { Lock } from 'lucide-react';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { RapportSyntheseAtelierClient } from '@/components/rapport-synthese/RapportSyntheseAtelierClient';
import { RapportSyntheseModesSection } from '@/components/rapport-synthese/RapportSyntheseModesSection';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { hasPremiumAccess } from '@/features/account/controllers/has-premium-access';
import { cn } from '@/utils/cn';

export const metadata: Metadata = {
  title: 'Rapport de synthèse — Atelier',
  description:
    "Atelier rapport de synthèse OPJ : tu travailles sur des dossiers complets, avec une correction IA. De quoi préparer l'épreuve 2 sur des cas proches du réel.",
  robots: { index: true, follow: true },
  alternates: { canonical: '/entrainement/rapport-synthese' },
};

export default async function RapportSynthesePage() {
  const ok = await hasPremiumAccess();

  return (
    <InteriorPageShell maxWidth='7xl' glow={SHELL_GLOW.rapportSynthese} pad='default'>
      <SectionTitle
        badge='Premium'
        badgeClassName='bg-[#111113]/25 text-[#1b4d3e]'
        title='Atelier — rapport de synthèse'
        subtitle='Tu reçois un dossier avec ses pièces, tu rédiges ton rapport comme pour le parquet, puis l’IA te corrige. Le chrono tourne pendant toute la session.'
        size='display'
        titleGradient
        titleAs='h1'
        className='mb-8'
      />

      {/* Méthode + modèle officiel (PDF, formules) : Premium uniquement.
          Pour les non-premium, seule la promesse et le CTA ci-dessous. */}
      {ok ? <RapportSyntheseModesSection /> : null}

      {!ok ? (
        <div
          className={cn(
            'relative rounded-2xl border border-[#111113]/30 bg-[#111113]/10 p-8 text-center',
          )}
        >
          <Lock className='mx-auto h-10 w-10 text-[#111113]' aria-hidden />
          <p className='mt-4 text-sm font-medium text-[#111113]'>Tu as besoin d’un abonnement Premium pour ouvrir cet atelier.</p>
          <Link
            href='/pricing'
            className='mt-6 inline-flex rounded-lg bg-[#1b4d3e] px-5 py-2.5 text-sm font-semibold text-[#f7f7f5] hover:brightness-110'
          >
            Passer à Premium
          </Link>
        </div>
      ) : (
        <RapportSyntheseAtelierClient />
      )}
    </InteriorPageShell>
  );
}
