import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

import { MethodoRappel } from '@/components/methodo/MethodoRappel';
import { DerniersJoursClient } from '@/components/methodologie/DerniersJoursClient';
import { MethodoPage } from '@/components/methodologie/MethodoUi';
import { GlassCard } from '@/components/ui/GlassCard';
import { openGraphForPage } from '@/utils/seo-metadata';

const title = 'Derniers jours OPJ — écran de sortie J-7 à jour J | ExamenOPJ';
const description =
  'La dernière semaine avant l’examen OPJ : déroulé jour par jour de J-7 au jour J, allègement progressif, préparation matérielle de la veille et faits officiels des épreuves (CPP, art. A13 à A22).';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/methodologie/derniers-jours' },
  ...openGraphForPage('/methodologie/derniers-jours', title, description),
};

const VEILLE_CHECKLIST: readonly string[] = [
  'Convocation et pièce d’identité, dans le sac dès la veille',
  'Codes conformes vierges : ni surlignés, ni soulignés, ni annotés, ni onglets — vérifie chaque code la veille',
  'Stylos en double, testés : ils doivent fonctionner sur le papier que tu utiliseras',
  'Montre pour tenir tes découpages de temps — pas de téléphone comme minuteur',
  'Trajet et horaire d’arrivée repérés : ne découvre pas la logistique le matin même',
] as const;

export default function DerniersJoursPage() {
  return (
    <MethodoPage
      current='/methodologie/derniers-jours'
      badge='Derniers jours'
      title='Derniers jours : ton écran de sortie'
      subtitle='De J-7 au jour J, un seul écran : le déroulé de la dernière semaine, ce qu’il faut alléger, ce qu’il faut préparer — et les faits officiels des épreuves, sans rien d’inventé.'
    >
      <DerniersJoursClient />

      <MethodoRappel title='Jour J — les faits officiels (CPP, art. A13 à A22)' variant='warn' className='mt-8 mb-8'>
        <p>
          <strong>Écrit 1 — droit pénal spécial :</strong> 3 h, coefficient 2, noté sur 20.{' '}
          <strong>Écrit 2 — procédure pénale :</strong> 4 h, coefficient 3, noté sur 20.{' '}
          <strong>Oral :</strong> 40 minutes de préparation puis 20 minutes d’épreuve, coefficient 1,
          noté sur 20. <strong>Réussite à 60/120</strong> au total des trois épreuves.
        </p>
        <p>
          Le jour J, seuls sont autorisés : <strong>les codes</strong> (annotés par l’éditeur, non
          commentés) et les impressions du Journal officiel non commentées. Le déroulé exact d’une
          session — horaires et ordre de passage des épreuves dans la journée — n’est pas publié :
          cette page présente les épreuves sans affirmer leur ordonnancement horaire. Ta
          convocation fait foi.
        </p>
      </MethodoRappel>

      <GlassCard className='p-5 md:p-6' padding='p-0'>
        <h2 className='font-display text-xl font-bold text-ij-text'>
          Conseils de préparation — la veille, le matériel
        </h2>
        <p className='mt-2 text-sm leading-relaxed text-ij-text-muted'>
          Ce sont des conseils de préparation, pas des règles officielles : les règles du jour J
          sont dans l’encadré ci-dessus et sur la page Jour J.
        </p>
        <ul className='mt-4 space-y-3'>
          {VEILLE_CHECKLIST.map((item) => (
            <li key={item} className='flex items-start gap-3 text-sm leading-relaxed text-ij-text'>
              <CheckCircle2 className='mt-0.5 size-5 shrink-0 text-ij-accent' aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className='mt-4'>
          <Link
            href='/methodologie/jour-j'
            className='inline-flex min-h-11 items-center gap-1.5 rounded-lg px-1 py-2 text-sm font-semibold text-ij-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
          >
            Le détail du jour J : code vierge et conditions réelles
            <ArrowRight className='size-4' aria-hidden />
          </Link>
        </p>
      </GlassCard>
    </MethodoPage>
  );
}
