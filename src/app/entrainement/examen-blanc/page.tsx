import type { Metadata } from 'next';
import Link from 'next/link';

import { ExamenBlancClient } from '@/components/entrainement/ExamenBlancClient';
import { ExamenBlancWaitlistCard } from '@/components/entrainement/ExamenBlancWaitlistCard';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { GlassCard } from '@/components/ui/GlassCard';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { OFFRE_ESSAI_LABEL } from '@/constants/offre';
import { EXAMEN_BLANC_JEUX, EXAMEN_BLANC_SUJETS, toPublicSujet } from '@/data/examen-blanc';
import { getContentAccess } from '@/features/access/get-content-access';
import { openGraphForPage } from '@/utils/seo-metadata';

const title = 'Examen blanc chronométré — Examen OPJ';
const description =
  'Deux jeux complets de sujets fictifs, au format des épreuves OPJ : écrit de droit pénal en 3 h, écrit de procédure en 4 h, oral simulé devant un jury. Tu rédiges au minuteur, ta copie est sauvegardée, et tu ne vois le corrigé qu’après l’avoir rendue.';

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
      <nav className='mb-3 text-sm text-ij-text-subtle'>
        <Link href='/entrainement' className='text-ij-accent hover:opacity-90'>
          Entraînement
        </Link>
        <span className='mx-2'>/</span>
        <span className='text-ij-text'>Examen blanc</span>
      </nav>
      <SectionTitle
        badge='PREMIUM'
        badgeClassName='bg-ij-accent-soft text-ij-accent'
        title='Examen blanc chronométré'
        subtitle='Deux jeux complets de sujets fictifs, au format des trois épreuves. Tu composes au minuteur, ta rédaction est sauvegardée, et la grille sur 20 comme le corrigé type ne s’affichent qu’une fois ta copie rendue. Attention : ce ne sont ni des sujets officiels, ni des annales.'
        size='default'
        titleGradient
        titleAs='h1'
        className='mb-4 space-y-2 [&>p]:text-[15px] [&>p]:leading-snug'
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
  const formats = [
    { label: 'Écrit droit pénal', detail: '3 h · coefficient 2' },
    { label: 'Écrit procédure', detail: '4 h · coefficient 3' },
    { label: 'Oral jury simulé', detail: 'Questions et relances · coefficient 1' },
  ];
  return (
    <GlassCard padding='p-5 sm:p-6' className='border-ij-border'>
      <p className='text-xs font-semibold uppercase tracking-widest text-ij-accent'>Premium</p>
      <h2 className='[font-family:Georgia,serif] mt-2 text-xl font-bold text-ij-text'>
        Aperçu : deux jeux complets, comme le jour J
      </h2>
      <p className='mt-2 text-sm leading-relaxed text-ij-text-subtle'>
        Pour ouvrir les sujets, les grilles et les corrigés types, il te faut Premium (abonnement ou
        Pass annuel). Les fondamentaux, les infractions et le mode Par cœur restent gratuits.
      </p>
      <ul className='mt-4 grid gap-2.5 sm:grid-cols-3' aria-label='Format des épreuves de l’examen blanc'>
        {formats.map((f) => (
          <li key={f.label} className='rounded-2xl border border-ij-border bg-ij-bg px-4 py-3'>
            <p className='font-ij-serif text-base font-bold leading-snug text-ij-text'>{f.label}</p>
            <p className='mt-1 text-sm tabular-nums text-ij-text-subtle'>{f.detail}</p>
          </li>
        ))}
      </ul>
      <div className='mt-4 grid gap-4 sm:grid-cols-2'>
        <div>
          <h3 className='text-sm font-bold text-ij-text'>Pendant l’épreuve</h3>
          <ul className='mt-2 list-inside list-disc space-y-1.5 text-sm leading-relaxed text-ij-text'>
            <li>Minuteur par épreuve, rédaction sauvegardée sur ton compte et ton appareil</li>
            <li>Pour l’oral, tu passes devant un jury simulé : le magistrat et le commissaire te posent leurs questions et te relancent</li>
          </ul>
        </div>
        <div>
          <h3 className='text-sm font-bold text-ij-text'>Après soumission de ta copie</h3>
          <ul className='mt-2 list-inside list-disc space-y-1.5 text-sm leading-relaxed text-ij-text'>
            <li>Grille de notation sur 20, critère par critère</li>
            <li>Corrigé type et auto-évaluation pour situer ta copie</li>
          </ul>
        </div>
      </div>
      <p className='mt-4 text-sm text-ij-text-subtle'>{OFFRE_ESSAI_LABEL}.</p>
      <div className='mt-5 flex flex-wrap gap-3'>
        <Link
          href='/pricing'
          className='inline-flex min-h-11 items-center justify-center rounded-xl bg-ij-text px-5 py-3 text-sm font-semibold text-ij-bg transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
        >
          Voir les offres et l&apos;essai gratuit
        </Link>
        <Link
          href='/enquetes/alpha'
          className='inline-flex min-h-11 items-center justify-center rounded-xl border border-ij-border px-5 py-3 text-sm font-semibold text-ij-text transition hover:bg-ij-surface-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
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
    <InteriorPageShell maxWidth='5xl' glow={SHELL_GLOW.coursHub} pad='tight'>
      <ExamenBlancHeader />
      {locked ? (
        <div className='space-y-4'>
          <ExamenBlancPremiumTeaser />
          {/* Capture e-mail cohortes janvier et juin 2027 : formulaire branché sur
              POST /api/waitlist (table Supabase `waitlist`, source
              « examen-blanc »). Visible seulement sans accès Premium :
              les abonnés ont déjà l'examen blanc ouvert. */}
          <ExamenBlancWaitlistCard />
        </div>
      ) : (
        // Accès autorisé (abonnement, Pass ou essai 7 jours) : sujets
        // transmis en props depuis le serveur, jamais importés côté client,
        // et sans grille ni corrigé : ceux-ci ne sont livrés par l'API
        // Premium qu'après soumission de la copie.
        <ExamenBlancClient jeux={[...EXAMEN_BLANC_JEUX]} sujets={EXAMEN_BLANC_SUJETS.map(toPublicSujet)} />
      )}
    </InteriorPageShell>
  );
}
