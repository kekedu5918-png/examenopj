import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Lock } from 'lucide-react';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { RedactionPVAtelierClient } from '@/components/redaction-pv/RedactionPVAtelierClient';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { OFFRE_ESSAI_LABEL } from '@/constants/offre';
import { hasPremiumAccess } from '@/features/account/controllers/has-premium-access';
import { cn } from '@/utils/cn';

export const metadata: Metadata = {
  title: 'Rédaction PV — atelier IA',
  description:
    'Entraîne-toi à rédiger un PV : on te donne une mise en situation, tu écris au chronomètre, puis l’IA te corrige avec une note sur 20 et des commentaires point par point.',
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
    <InteriorPageShell maxWidth='7xl' glow={SHELL_GLOW.redactionPv} pad='tight'>
      <SectionTitle
        badge='Premium'
        title='Atelier — rédaction de procès-verbal'
        subtitle='On te donne une situation, tu rédiges ton PV librement, puis l’IA te corrige : note sur 20 et contrôle des éléments obligatoires. Le chronomètre démarre dès que tu commences.'
        size='default'
        titleGradient
        titleAs='h1'
        className='mb-4 space-y-2 [&>p]:text-[15px] [&>p]:leading-snug'
      />

      {!ok ? (
        <div
          className={cn(
            'rounded-2xl border border-ij-border bg-ij-surface p-5 shadow-ij-card sm:p-6',
          )}
        >
          <div className='flex items-start gap-3'>
            <span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ij-accent-soft text-ij-accent'>
              <Lock className='h-5 w-5' aria-hidden />
            </span>
            <div className='min-w-0'>
              <h2 className='[font-family:Georgia,serif] text-xl font-bold leading-snug text-ij-text'>
                Aperçu de l’atelier — réservé au Premium
              </h2>
              <p className='mt-1 text-sm leading-relaxed text-ij-text-subtle'>
                Tu rédiges un procès-verbal complet à partir d’une mise en situation, puis la
                correction relève chaque élément obligatoire. Aucun sujet n’est affiché ici :
                l’aperçu ci-dessous ne montre que la structure de travail.
              </p>
            </div>
          </div>

          <ol className='mt-5 grid gap-2.5 sm:grid-cols-3' aria-label='Déroulé de l’atelier PV'>
            {[
              { titre: '1. Mise en situation', detail: 'Faits, cadre d’enquête et acte à rédiger, chronomètre au démarrage.' },
              { titre: '2. Rédaction libre', detail: 'Un espace d’écriture sans distraction, avec un aide-mémoire masqué que tu peux ouvrir si tu bloques.' },
              { titre: '3. Correction IA', detail: 'Une note sur 20, chaque élément vérifié un par un, et des commentaires pour comprendre tes erreurs.' },
            ].map((step) => (
              <li key={step.titre} className='rounded-2xl border border-ij-border bg-ij-bg px-4 py-3'>
                <p className='font-ij-serif text-base font-bold leading-snug text-ij-text'>{step.titre}</p>
                <p className='mt-1 text-sm leading-relaxed text-ij-text-subtle'>{step.detail}</p>
              </li>
            ))}
          </ol>

          <div className='mt-4 grid gap-4 sm:grid-cols-2'>
            <div className='rounded-2xl border border-dashed border-ij-border-medium px-4 py-3'>
              <h3 className='text-sm font-bold text-ij-text'>Structure travaillée dans l’atelier</h3>
              <ul className='mt-2 list-inside list-disc space-y-1.5 text-sm leading-relaxed text-ij-text'>
                <li>Cartouche et formule d’ouverture officielle</li>
                <li>Mentions obligatoires selon l’acte et le cadre</li>
                <li>Corps du procès-verbal, puis clôture et signatures</li>
              </ul>
            </div>
            <div className='rounded-2xl border border-dashed border-ij-border-medium px-4 py-3'>
              <h3 className='text-sm font-bold text-ij-text'>Ce que la correction te renvoie</h3>
              <ul className='mt-2 list-inside list-disc space-y-1.5 text-sm leading-relaxed text-ij-text'>
                <li>Note globale sur 20</li>
                <li>Éléments présents, manquants ou à corriger, un par un</li>
                <li>L’historique de tes rédactions, pour voir tes progrès</li>
              </ul>
            </div>
          </div>

          <p className='mt-4 text-sm text-ij-text-subtle'>{OFFRE_ESSAI_LABEL}.</p>
          <div className='mt-5 flex flex-wrap gap-3'>
            <Link
              href='/pricing'
              className='inline-flex min-h-11 items-center justify-center rounded-xl bg-ij-accent px-5 py-3 text-sm font-semibold text-ij-bg transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
            >
              Voir les offres et l’essai gratuit
            </Link>
            <Link
              href='/entrainement/articulation'
              className='inline-flex min-h-11 items-center justify-center rounded-xl border border-ij-border px-5 py-3 text-sm font-semibold text-ij-text transition hover:bg-ij-surface-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
            >
              S’entraîner gratuitement : articulation
            </Link>
          </div>
        </div>
      ) : (
        <Suspense
          fallback={<div className='min-h-[60vh] animate-pulse rounded-2xl border border-ij-border bg-ij-surface-3' />}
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
