import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Lock } from 'lucide-react';

import { EnqueteDetailClient } from '@/components/enquetes/EnqueteDetailClient';
import { EnquetePremiumUnlock } from '@/components/enquetes/EnquetePremiumUnlock';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { GlassCard } from '@/components/ui/GlassCard';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { OFFRE_ESSAI_LABEL } from '@/constants/offre';
import { getEnqueteDocRender } from '@/data/enquete-content';
import { ENQUETES, getEnqueteById } from '@/data/enquetes-data';
import { getEnqueteComplete } from '@/data/enquetes-premium';
import type { EnqueteDocRender, EnqueteMeta } from '@/data/enquetes-types';
import { fitSeoDescription } from '@/utils/seo-description';
import { openGraphForPage } from '@/utils/seo-metadata';

/**
 * ISR (lot cap-9-2) : `force-dynamic` retiré. Le HTML public est le
 * même pour tous — enquête gratuite complète, ou teaser pour une
 * enquête Premium. Le gate Premium n'est donc plus figé au build ni
 * lu dans le rendu : les visiteurs autorisés débloquent le contenu
 * côté client via `/api/premium/enquetes/[slug]` (accès revérifié
 * côté serveur, réponse `private, no-store`), voir
 * `EnquetePremiumUnlock`. Aucun contenu Premium dans le HTML cacheable.
 */
export const revalidate = 3600;

export function generateStaticParams() {
  return ENQUETES.map((e) => ({ slug: e.id }));
}

type Props = { params: { slug: string } };

export function generateMetadata({ params }: Props): Metadata {
  const e = getEnqueteById(params.slug);
  if (!e) return {};
  const title = `${e.code} — ${e.titre}`;
  const description = fitSeoDescription(e.resume);
  return {
    title,
    description,
    alternates: { canonical: `/enquetes/${params.slug}` },
    ...openGraphForPage(`/enquetes/${params.slug}`, title, description),
  };
}

/**
 * Teaser serveur d’une enquête Premium verrouillée : titre, résumé public et
 * promesse uniquement. Aucun contenu Premium (scénario, actes, corrigé,
 * planches) n’est rendu, sérialisé en RSC ni transmis à un composant client.
 */
function EnquetePremiumTeaser({ enquete }: { enquete: EnqueteMeta }) {
  const promesses =
    enquete.documents.length > 0
      ? enquete.documents.map((d) => d.label)
      : [
          'Le scénario complet de l’enquête',
          'Les faits clés à ne pas manquer',
          'L’enchaînement des actes attendus, acte par acte',
          'Les documents attendus, les pièges et nullités à éviter',
          'Le corrigé type complet',
        ];

  return (
    <InteriorPageShell maxWidth='5xl' glow={SHELL_GLOW.coursHub} pad='default'>
      <nav className='mb-8 text-sm text-ij-text-subtle'>
        <Link href='/fondamentaux' className='text-ij-accent hover:text-ij-accent'>
          Cours
        </Link>
        <span className='mx-2'>/</span>
        <Link href='/enquetes' className='text-ij-accent hover:text-ij-accent'>
          Enquêtes
        </Link>
        <span className='mx-2'>/</span>
        <span className='text-ij-text-subtle'>{enquete.code}</span>
      </nav>

      <header className='mb-8 border-b border-ij-border pb-8'>
        {enquete.themeCourt ? (
          <p className='text-xs font-bold uppercase tracking-[0.2em] text-ij-accent'>
            Parcours enquête — {enquete.themeCourt}
          </p>
        ) : null}
        <h1 className='[font-family:Georgia,serif] mt-2 text-3xl font-bold text-ij-text md:text-4xl'>{enquete.titre}</h1>
        <p className='mt-2 text-lg text-ij-text'>{enquete.cadre}</p>
        <div className='mt-4 flex flex-wrap items-center gap-2'>
          <span className='inline-flex items-center gap-1 rounded-full border border-ij-border bg-ij-surface px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ij-text-subtle'>
            <Lock className='size-3' aria-hidden />
            Premium
          </span>
          <span className='inline-flex rounded-full border border-ij-accent/35 bg-ij-accent-soft px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ij-accent'>
            Enquête complète corrigée
          </span>
        </div>
        <p className='mt-6 max-w-3xl text-sm leading-relaxed text-ij-text'>{enquete.resume}</p>
      </header>

      <GlassCard padding='p-6' className='border-ij-border'>
        <p className='text-xs font-semibold uppercase tracking-widest text-ij-accent'>Premium</p>
        <h2 className='[font-family:Georgia,serif] mt-2 text-xl font-bold text-ij-text'>
          Enquête {enquete.code} — réservée au Premium
        </h2>
        <p className='mt-3 text-sm leading-relaxed text-ij-text-subtle'>
          Cette enquête complète et corrigée est débloquée avec l’offre Premium (abonnement ou Pass annuel). L’enquête
          Alpha reste disponible comme exemple gratuit.
        </p>
        <ul className='mt-4 list-inside list-disc space-y-1.5 text-sm leading-relaxed text-ij-text'>
          {promesses.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <p className='mt-4 text-sm text-ij-text-subtle'>{OFFRE_ESSAI_LABEL}.</p>
        <div className='mt-6 flex flex-wrap gap-3'>
          <Link
            href='/pricing'
            className='inline-flex items-center justify-center rounded-xl bg-ij-text px-5 py-3 text-sm font-semibold text-ij-bg transition hover:opacity-95'
          >
            Voir les offres et l&apos;essai gratuit
          </Link>
          <Link
            href='/enquetes/alpha'
            className='inline-flex items-center justify-center rounded-xl border border-ij-border px-5 py-3 text-sm font-semibold text-ij-text transition hover:bg-ij-surface-3'
          >
            Ouvrir l’enquête Alpha gratuite
          </Link>
        </div>
      </GlassCard>
    </InteriorPageShell>
  );
}

export default async function EnqueteDetailPage({ params }: Props) {
  const enquete = getEnqueteById(params.slug);
  if (!enquete) notFound();

  if (enquete.premium) {
    // HTML public = teaser uniquement. Le contenu complet n'existe que
    // derrière `/api/premium/enquetes/[slug]`, débloqué côté client
    // pour les visiteurs autorisés (abonnement, Pass ou essai 7 jours).
    return (
      <EnquetePremiumUnlock enquete={enquete}>
        <EnquetePremiumTeaser enquete={enquete} />
      </EnquetePremiumUnlock>
    );
  }

  // Enquête gratuite (Alpha) : contenu public, calculé ici côté
  // serveur et passé en props — rendu ISR complet.
  const docRenders: Record<string, EnqueteDocRender | null> = {};
  for (const doc of enquete.documents) {
    docRenders[doc.id] = getEnqueteDocRender(enquete.id, doc.id);
  }
  const complete = getEnqueteComplete(enquete.id) ?? null;

  return <EnqueteDetailClient enquete={enquete} docRenders={docRenders} complete={complete} />;
}
