import type { Metadata } from 'next';
import Link from 'next/link';

import { ExamenBlancClient } from '@/components/entrainement/ExamenBlancClient';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { GlassCard } from '@/components/ui/GlassCard';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { OFFRE_ESSAI_LABEL } from '@/constants/offre';
import { EXAMEN_BLANC_SUJETS } from '@/data/examen-blanc';
import { getContentAccess } from '@/features/access/get-content-access';
import { openGraphForPage } from '@/utils/seo-metadata';

const title = 'Examen blanc chronométré — Examen OPJ';
const description =
  'Trois sujets fictifs d’entraînement au format des épreuves OPJ : écrit droit pénal 3 h, écrit procédure 4 h, oral compte rendu au magistrat, avec minuteur, grille et corrigé type.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/entrainement/examen-blanc' },
  ...openGraphForPage('/entrainement/examen-blanc', title, description),
};

/** Accès selon la session : ne pas figer le gate Premium au build. */
export const dynamic = 'force-dynamic';

function ExamenBlancHeader() {
  return (
    <>
      <nav className='mb-6 text-sm text-ij-text-muted'>
        <Link href='/entrainement' className='text-ij-accent hover:opacity-90'>
          Entraînement
        </Link>
        <span className='mx-2'>/</span>
        <span className='text-ij-text'>Examen blanc</span>
      </nav>
      <SectionTitle
        badge='PREMIUM'
        badgeClassName='bg-ij-warning/15 text-ij-warning'
        title='Examen blanc chronométré'
        subtitle='Sujets fictifs d’entraînement, au format des trois épreuves : minuteur, grille de correction sur 20, corrigé type et auto-évaluation. Ce ne sont ni des sujets officiels ni des annales.'
        size='display'
        titleGradient
        titleAs='h1'
        className='mb-8'
      />
    </>
  );
}

/**
 * Teaser serveur quand l’accès Premium n’est pas autorisé : promesse
 * publique uniquement, sans monter ExamenBlancClient ni sérialiser le
 * moindre sujet, grille ou corrigé dans le HTML / payload RSC.
 */
function ExamenBlancPremiumTeaser() {
  return (
    <GlassCard padding='p-6' className='border-ij-warning/35'>
      <p className='text-xs font-semibold uppercase tracking-widest text-ij-warning/90'>Premium</p>
      <h2 className='mt-2 font-display text-xl font-bold text-ij-text'>Examen blanc — réservé au Premium</h2>
      <p className='mt-3 text-sm leading-relaxed text-ij-text-muted'>
        Les trois sujets chronométrés, leurs grilles et corrigés types sont débloqués avec l’offre Premium (abonnement
        ou Pass annuel). Les fondamentaux, les infractions et le mode Par cœur restent en accès libre.
      </p>
      <ul className='mt-4 list-inside list-disc space-y-1.5 text-sm leading-relaxed text-ij-text'>
        <li>Écrit droit pénal, 3 h, coefficient 2 : sujet fictif, minuteur, grille sur 20, corrigé type</li>
        <li>Écrit procédure, 4 h, coefficient 3 : sujet fictif, minuteur, grille sur 20, corrigé type</li>
        <li>Oral compte rendu au magistrat : préparation chronométrée, grille et corrigé type</li>
        <li>Auto-évaluation guidée après chaque épreuve</li>
      </ul>
      <p className='mt-4 text-sm text-ij-text-muted'>{OFFRE_ESSAI_LABEL}.</p>
      <div className='mt-6 flex flex-wrap gap-3'>
        <Link
          href='/pricing'
          className='inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-ij-warning to-ij-warning px-5 py-3 text-sm font-semibold text-ij-bg transition hover:opacity-95'
        >
          Voir les offres et l&apos;essai gratuit
        </Link>
        <Link
          href='/enquetes/alpha'
          className='inline-flex items-center justify-center rounded-xl border border-ij-border px-5 py-3 text-sm font-semibold text-ij-text transition hover:bg-ij-surface-2'
        >
          Ouvrir l’enquête Alpha gratuite
        </Link>
      </div>
    </GlassCard>
  );
}

export default async function ExamenBlancPage() {
  const access = await getContentAccess();
  const locked = access.tier === 'freemium';

  return (
    <InteriorPageShell maxWidth='5xl' glow={SHELL_GLOW.coursHub} pad='default'>
      <ExamenBlancHeader />
      {locked ? (
        <ExamenBlancPremiumTeaser />
      ) : (
        // Accès autorisé (abonnement, Pass ou essai 7 jours) : sujets
        // transmis en props depuis le serveur, jamais importés côté client.
        <ExamenBlancClient sujets={EXAMEN_BLANC_SUJETS} />
      )}
    </InteriorPageShell>
  );
}
