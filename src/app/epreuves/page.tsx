import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ClipboardCheck, Mic, Scale } from 'lucide-react';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { MethodoRappel } from '@/components/methodo/MethodoRappel';
import { GlassCard } from '@/components/ui/GlassCard';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { openGraphForPage } from '@/utils/seo-metadata';


// Contenu public identique pour tous les visiteurs (aucune lecture de
// session ni de droit d'accès côté serveur sur cette page ; le chrome
// personnalisé est isolé derrière Suspense dans le layout) : ISR 1 h.
export const revalidate = 3600;
const epTitle = 'Les 3 épreuves — Vue d’ensemble | Examen OPJ';
const epDescription =
  'Les trois épreuves de l’examen OPJ, une par une : durées, ce qui est noté, ce qui fait perdre des points. Qualification, procédure rédigée, oral.';

export const metadata: Metadata = {
  title: epTitle,
  description: epDescription,
  alternates: { canonical: '/epreuves' },
  ...openGraphForPage('/epreuves', epTitle, epDescription),
};

const epreuves = [
  {
    href: '/epreuves/epreuve-1',
    num: '1',
    titre: 'Qualification juridique',
    duree: '3 h',
    focus: 'DPG / DPS — démontrer chaque infraction à partir des faits',
    icon: Scale,
    attendus: [
      'Toutes les infractions du thème, articles exacts, éléments démontrés — pas récités.',
      'Ouverture par la phrase type et la liste numérotée, puis un développement par infraction : matériel, moral, légal (phrase PRQC).',
      'Que du droit substantif : la procédure reste pour l’épreuve 2.',
    ],
    accent: 'from-ij-danger/20 to-transparent border-ij-danger/20',
  },
  {
    href: '/epreuves/epreuve-2',
    num: '2',
    titre: 'Procédure (articulation, PV, rapport)',
    duree: '4 h',
    focus: 'Enchaîner les actes, rédiger les PV, synthétiser pour le parquet',
    icon: ClipboardCheck,
    attendus: [
      'Articulation : une cartouche = date, heure, qualité OPJ/APJ, titre, faits en télégraphique.',
      'La consigne d’abord : elle dit quels PV rédiger en entier, et dans quelle forme.',
      'Un cadre (flagrance, préliminaire, commission rogatoire), tenu du premier au dernier acte.',
    ],
    accent: 'from-ij-accent-soft to-transparent border-ij-accent/20',
  },
  {
    href: '/epreuves/epreuve-3',
    num: '3',
    titre: 'Oral — mise en situation',
    duree: '40 min de préparation + 20 min',
    focus: 'Compte rendu téléphonique à un magistrat',
    icon: Mic,
    attendus: [
      '40 minutes pour préparer : faits, cadre, actes accomplis, demandes.',
      'Un exposé en 3 temps (chapeau, déroulé circonstancié, suites judiciaires), préparé avec l’aide-mémoire en 5 blocs qui en dérive — le magistrat décide, tu proposes.',
      'Puis ses questions : réponses courtes, justifiées par le texte.',
    ],
    accent: 'from-ij-accent-soft to-transparent border-ij-accent/20',
  },
] as const;

export default function EpreuvesHubPage() {
  return (
    <InteriorPageShell maxWidth='7xl' glow={SHELL_GLOW.epreuvesHub} pad='default' innerClassName='md:pt-16'>
        <nav className='mb-8 text-sm text-ij-text-muted'>
          <Link href='/' className='font-medium text-ij-accent underline underline-offset-4 hover:text-ij-accent'>
            Accueil
          </Link>
          <span className='mx-2' aria-hidden>
            /
          </span>
          <span className='text-ij-text'>Épreuves</span>
        </nav>

        <SectionTitle
          badge='EXAMEN OPJ'
          badgeClassName='bg-ij-accent/20 text-ij-accent'
          title='Les trois épreuves'
          subtitle='Durées, coefficients, et ce qui te rapporte des points — épreuve par épreuve.'
          size='display'
          titleGradient
          titleAs='h1'
          className='mb-10 max-w-3xl'
        />

        <div className='mb-10 grid gap-6 lg:grid-cols-[1fr_340px] lg:items-start'>
          <MethodoRappel title='Le geste qui revient partout' variant='accent'>
            <p>
              Qualifier à partir des faits : élément matériel, élément moral, puis la phrase légale —{' '}
              <strong>PRQC : Prévu, Réprimé, Qualification, Classification</strong>. En épreuve 1 sur la copie, en épreuve 2 dans
              les qualifications de l’articulation, à l’oral dans l’exposé.
            </p>
          </MethodoRappel>
          <MethodoRappel title='Piège fréquent' variant='warn'>
            <p>
              Mélanger les registres : de longs développements de procédure sur la copie d’épreuve 1, ou du droit pénal récité dans
              l’articulation au lieu d’enchaîner les actes. <strong>Une épreuve, un registre.</strong>
            </p>
          </MethodoRappel>
        </div>

        <GlassCard className='mb-10 border-ij-accent/30 p-5 md:p-6' padding='p-0'>
          <h2 className='font-display text-lg font-bold text-ij-text'>La méthode, pas seulement les fiches</h2>
          <p className='mt-2 max-w-3xl text-sm leading-relaxed text-ij-text-muted'>
            La rubrique Méthodologie te fait travailler ces trois épreuves : diagnostic d’entrée, découpages des 3 h et des 4 h,
            erreurs qui coûtent des points, grilles /20, jour J au code vierge. Tout se lit gratuitement.
          </p>
          <Link
            href='/methodologie'
            className='mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-ij-accent underline underline-offset-4'
          >
            Ouvrir la rubrique Méthodologie <ArrowRight className='size-4' aria-hidden />
          </Link>
        </GlassCard>

        <ul className='grid gap-8 lg:grid-cols-3'>
          {epreuves.map((e) => {
            const Icon = e.icon;
            return (
              <li key={e.href}>
                <GlassCard
                  padding='p-0'
                  className={`flex h-full flex-col overflow-hidden border bg-gradient-to-br ${e.accent}`}
                >
                  <div className='border-b border-ij-border p-6'>
                    <div className='flex items-start justify-between gap-3'>
                      <span className='inline-flex h-12 w-12 items-center justify-center rounded-xl bg-ij-surface text-ij-text'>
                        <Icon className='size-6' aria-hidden />
                      </span>
                      <span className='rounded-full bg-ij-text/30 px-2.5 py-1 text-xs font-bold text-ij-text'>
                        Épreuve {e.num}
                      </span>
                    </div>
                    <h2 className='mt-4 font-display text-xl font-bold text-ij-text'>{e.titre}</h2>
                    <p className='mt-1 text-sm text-ij-text'>
                      Durée officielle : <strong className='text-ij-text'>{e.duree}</strong>
                    </p>
                    <p className='mt-2 text-sm text-ij-text'>{e.focus}</p>
                  </div>
                  <div className='flex flex-1 flex-col gap-3 p-6 pt-4'>
                    <p className='text-xs font-bold uppercase tracking-wide text-ij-text-muted'>Attendus correcteurs</p>
                    <ul className='flex-1 space-y-2 text-sm text-ij-text'>
                      {e.attendus.map((a) => (
                        <li key={a} className='flex gap-2'>
                          <span className='mt-1.5 size-1.5 shrink-0 rounded-full bg-ij-success/80' aria-hidden />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={e.href}
                      className='mt-4 inline-flex items-center gap-2 rounded-lg bg-ij-surface px-4 py-2.5 text-sm font-semibold text-ij-text transition hover:bg-ij-surface-2'
                    >
                      Voir l’épreuve en détail
                      <ArrowRight className='size-4' aria-hidden />
                    </Link>
                  </div>
                </GlassCard>
              </li>
            );
          })}
        </ul>

        <div className='mt-12 flex flex-wrap gap-4 text-sm'>
          <Link href='/entrainement' className='font-medium text-ij-accent underline underline-offset-4 hover:text-ij-accent'>
            Guide de révision OPJ
          </Link>
          <span className='text-ij-text-muted'>·</span>
          <Link href='/enquetes' className='font-medium text-ij-accent underline underline-offset-4 hover:text-ij-accent'>
            Enquêtes planches
          </Link>
          <span className='text-ij-text-muted'>·</span>
          <Link href='/entrainement/articulation' className='font-medium text-ij-accent underline underline-offset-4 hover:text-ij-accent'>
            Articulation interactive
          </Link>
          <span className='text-ij-text-muted'>·</span>
          <Link href='/entrainement/recapitulatif' className='font-medium text-ij-accent underline underline-offset-4 hover:text-ij-accent'>
            Récap infractions
          </Link>
        </div>
    </InteriorPageShell>
  );
}
