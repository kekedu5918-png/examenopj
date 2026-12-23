import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { MethodoPage } from '@/components/methodologie/MethodoUi';
import { GlassCard } from '@/components/ui/GlassCard';
import { ERREUR_FAMILLES } from '@/features/methodologie/data';
import { openGraphForPage } from '@/utils/seo-metadata';

const title = 'Catalogue d’erreurs OPJ — 14 familles, exemples annotés, remédiation | ExamenOPJ';
const description =
  'Les erreurs qui coûtent des points à l’examen OPJ, classées en 14 familles : cadre, statut des personnes, délais, droits, fouilles, qualifications voisines, scellés, temps, posture orale… Chacune avec un exemple annoté et l’exercice pour la corriger.';

export const metadata: Metadata = {
  // Titre absolu (lot cap-9, A-S3) : la marque figure déjà dans `title`,
  // le template du layout ne doit pas l'ajouter une seconde fois.
  title: { absolute: title },
  description,
  alternates: { canonical: '/methodologie/erreurs' },
  ...openGraphForPage('/methodologie/erreurs', title, description),
};

export default function ErreursPage() {
  return (
    <MethodoPage
      current='/methodologie/erreurs'
      badge='Erreurs fréquentes'
      title='Le catalogue d’erreurs : 14 familles qui coûtent des points'
      subtitle='Ces pièges reviennent tout le temps — donc tu peux t’entraîner à les éviter. Pour chaque famille : un exemple annoté, ce qu’il fallait écrire, la fiche de droit et l’exercice pour te corriger.'
    >
      <nav aria-label='Sommaire des familles' className='mb-10 flex flex-wrap gap-2'>
        {ERREUR_FAMILLES.map((f) => (
          <a
            key={f.id}
            href={`#famille-${f.id}`}
            className='inline-flex min-h-11 items-center rounded-full border border-ij-border bg-ij-surface px-4 py-2 text-sm font-medium text-ij-text-muted transition-colors hover:border-ij-accent/50 hover:text-ij-text'
          >
            {f.titre}
          </a>
        ))}
      </nav>

      <div className='space-y-4'>
        {ERREUR_FAMILLES.map((f) => (
          <div key={f.id} id={`famille-${f.id}`} className='scroll-mt-24'>
          <GlassCard className='p-5 md:p-6' padding='p-0'>
            <h2 className='font-display text-xl font-bold text-ij-text'>{f.titre}</h2>
            <blockquote className='mt-3 border-l-2 border-ij-warning/60 pl-3 text-sm italic leading-relaxed text-ij-text'>
              {f.exempleFautif}
            </blockquote>
            <p className='mt-3 text-sm leading-relaxed text-ij-text-muted'>
              <strong className='text-ij-text'>Pourquoi ça coûte :</strong> {f.annotation}
            </p>
            <p className='mt-2 text-sm leading-relaxed text-ij-text-muted'>
              <strong className='text-ij-text'>Ce qu’il fallait écrire :</strong> {f.correction}
            </p>
            <div className='mt-4 flex flex-wrap gap-x-6 gap-y-2'>
              <Link
                href={f.fiche.href}
                className='inline-flex min-h-11 items-center gap-2 font-semibold text-ij-accent underline underline-offset-4'
              >
                {f.fiche.label} <ArrowRight className='size-4' aria-hidden />
              </Link>
              <Link
                href={f.exercice.href}
                className='inline-flex min-h-11 items-center gap-2 font-semibold text-ij-accent underline underline-offset-4'
              >
                {f.exercice.label} <ArrowRight className='size-4' aria-hidden />
              </Link>
            </div>
          </GlassCard>
          </div>
        ))}
      </div>

      <p className='mt-10 max-w-3xl text-sm leading-relaxed text-ij-text-muted'>
        Une famille revient deux fois dans tes copies ? Elle devient ta priorité de la semaine. Pas tout le programme : elle.
      </p>
    </MethodoPage>
  );
}
