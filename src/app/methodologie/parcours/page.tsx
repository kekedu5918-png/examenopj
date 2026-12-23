import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

import { MethodoPage, OfficielReconstruit } from '@/components/methodologie/MethodoUi';
import { GlassCard } from '@/components/ui/GlassCard';
import { PARCOURS_ETAPES } from '@/features/methodologie/data';
import { openGraphForPage } from '@/utils/seo-metadata';

const title = 'Le parcours méthodologie en 5 étapes (+ diagnostic) | ExamenOPJ';
const description =
  'Diagnostic, formes par cœur, gestes un par un, partiels chronométrés, sujets entiers en conditions réelles, affûtage : chaque étape a un critère de sortie. Pas de critère, pas d’étape suivante.';

export const metadata: Metadata = {
  // Titre absolu (lot cap-9, A-S3) : la marque figure déjà dans `title`,
  // le template du layout ne doit pas l'ajouter une seconde fois.
  title: { absolute: title },
  description,
  alternates: { canonical: '/methodologie/parcours' },
  ...openGraphForPage('/methodologie/parcours', title, description),
};

const PERIODISATION: readonly { horizon: string; cap: string }[] = [
  { horizon: 'Plus de 4 mois avant l’examen', cap: 'Étapes 1 et 2 : formes et gestes. Un exercice partiel par semaine.' },
  { horizon: '2 à 4 mois', cap: 'Étape 3 : partiels chronométrés. Un sujet entier toutes les 2 semaines.' },
  { horizon: '1 à 2 mois', cap: 'Étape 4 : un sujet entier par semaine (épreuve 1 / épreuve 2 en alternance), un oral par semaine, grille à chaque fois.' },
  {
    horizon: 'Moins de 3 semaines',
    cap: 'Étape 5 : rien de nouveau. Formes par cœur, sommeil, logistique du jour J.',
  },
] as const;

export default function ParcoursPage() {
  return (
    <MethodoPage
      current='/methodologie/parcours'
      badge='Parcours'
      title='Le parcours, étape par étape'
      subtitle='C’est l’ordre de travail de la formation, du diagnostic au jour J. Ne saute pas d’étape.'
    >
      <OfficielReconstruit />
      <ol className='space-y-4'>
        {PARCOURS_ETAPES.map((e) => (
          <li key={e.numero}>
            <GlassCard className='p-5 md:p-6' padding='p-0'>
              <div className='flex flex-wrap items-baseline gap-x-3 gap-y-1'>
                <span className='rounded-lg bg-ij-accent px-2.5 py-1 text-sm font-bold text-white'>Étape {e.numero}</span>
                <h2 className='font-display text-xl font-bold text-ij-text'>{e.titre}</h2>
              </div>
              <p className='mt-3 text-sm font-medium text-ij-text'>{e.objectif}</p>
              <p className='mt-2 max-w-3xl text-sm leading-relaxed text-ij-text-muted'>{e.contenu}</p>
              <p className='mt-3 flex max-w-3xl items-start gap-2 rounded-lg bg-ij-surface-2 px-3 py-2 text-sm text-ij-text'>
                <CheckCircle2 className='mt-0.5 size-4 shrink-0 text-ij-accent' aria-hidden />
                <span>
                  <strong>Critère de sortie :</strong> {e.critereSortie}
                </span>
              </p>
              <Link
                href={e.href}
                className='mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-ij-accent underline underline-offset-4'
              >
                {e.cta} <ArrowRight className='size-4' aria-hidden />
              </Link>
            </GlassCard>
          </li>
        ))}
      </ol>

      <section aria-label='Périodisation' className='mt-12'>
        <h2 className='font-display text-2xl font-bold text-ij-text'>Où en être selon l’échéance</h2>
        <p className='mt-1 max-w-3xl text-sm leading-relaxed text-ij-text-muted'>
          Sessions 2027 : 8 janvier, puis juin (jour non communiqué). Pour juin, pars de « début juin » — c’est une hypothèse de travail — et recale ton plan dès que tu reçois ta convocation.
        </p>
        <ul className='mt-5 grid gap-4 md:grid-cols-2'>
          {PERIODISATION.map((p) => (
            <li key={p.horizon}>
              <GlassCard className='h-full p-5' padding='p-0'>
                <h3 className='font-display text-base font-bold text-ij-text'>{p.horizon}</h3>
                <p className='mt-2 text-sm leading-relaxed text-ij-text-muted'>{p.cap}</p>
              </GlassCard>
            </li>
          ))}
        </ul>
        <p className='mt-6 max-w-3xl text-sm leading-relaxed text-ij-text-muted'>
          Le planning suit tes vacations, pas l’inverse : en service, fais des micro-exercices de 10 à 15 minutes ; en repos, attaque les partiels et les sujets entiers.
        </p>
      </section>
    </MethodoPage>
  );
}
