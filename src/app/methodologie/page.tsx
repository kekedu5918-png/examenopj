import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CalendarRange, ClipboardList, Compass, FileWarning, Landmark, PenLine, ScrollText, Timer } from 'lucide-react';

import { FriseMethode, MethodoPage, OfficielReconstruit } from '@/components/methodologie/MethodoUi';
import { GlassCard } from '@/components/ui/GlassCard';
import { PARCOURS_ETAPES } from '@/features/methodologie/data';
import { openGraphForPage } from '@/utils/seo-metadata';


// Contenu public identique pour tous les visiteurs (aucune lecture de
// session ni de droit d'accès côté serveur sur cette page ; le chrome
// personnalisé est isolé derrière Suspense dans le layout) : ISR 1 h.
export const revalidate = 3600;
// Titre absolu (lot cap-9, A-S3) : marque unique, pas de suffixe du layout en plus.
const title = 'Méthodologie OPJ — la méthode enseignée en formation, pas à pas | ExamenOPJ';
const description =
  'La méthode enseignée en formation, expliquée pas à pas : parcours en 5 étapes, découpages des 3 h et des 4 h, erreurs qui coûtent des points, grilles /20, diagnostic d’entrée.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/methodologie' },
  ...openGraphForPage('/methodologie', title, description),
};

const SOUS_RUBRIQUES = [
  {
    href: '/methodologie/epreuve-1',
    icon: Timer,
    titre: 'Épreuve 1 — 3 h, coefficient 2',
    texte: 'Ouvrir par la phrase type, démontrer chaque infraction (matériel, moral, légal), conclure par personne. Avec le découpage des 3 heures.',
  },
  {
    href: '/methodologie/epreuve-2',
    icon: ClipboardList,
    titre: 'Épreuve 2 — 4 h, coefficient 3',
    texte: 'Articulation, PV, rapport : l’ordre de travail à suivre et la règle de repli à 3:00.',
  },
  {
    href: '/methodologie/epreuve-3',
    icon: Compass,
    titre: 'Oral — 40 min + 20 min, coefficient 1',
    texte: 'Les 40 minutes de préparation découpées, l’exposé en 3 temps (aide-mémoire en 5 blocs), l’entraînement seul, enregistré.',
  },
  {
    href: '/methodologie/erreurs',
    icon: FileWarning,
    titre: 'Catalogue d’erreurs',
    texte: '14 familles d’erreurs : pour chacune, un exemple annoté, la correction, l’exercice qui la répare.',
  },
  {
    href: '/methodologie/grilles',
    icon: Landmark,
    titre: 'Grilles d’auto-évaluation /20',
    texte: 'Trois grilles pour te noter seul après chaque sujet. Tu peux les imprimer ; les seuils sont indiqués comme « reconstruction ».',
  },
  {
    href: '/methodologie/jour-j',
    icon: Timer,
    titre: 'Jour J et code vierge',
    texte: 'Le jour J, seuls les codes sont autorisés — ni surlignés, ni à onglets. Entraîne-toi en conditions réelles et garde la checklist du matin.',
  },
  {
    href: '/methodologie/exercices',
    icon: PenLine,
    titre: 'Exercices gradués',
    texte: 'Des micro-exercices à faire pendant tes vacations et des sujets partiels. Les consignes sont libres ; les corrigés et l’auto-notation sont en Premium.',
  },
  {
    href: '/methodologie/copies-annotees',
    icon: ScrollText,
    titre: 'Copies annotées',
    texte: 'Le même sujet traité à trois niveaux de note, annoté critère par critère. La copie complète d’épreuve 2 est en Premium.',
  },
  {
    href: '/methodologie/plan-hebdomadaire',
    icon: CalendarRange,
    titre: 'Plan hebdomadaire',
    texte: 'Un plan calé sur tes vacations, avec une charge plafonnée. Le détail semaine par semaine est en Premium.',
  },
] as const;

export default function MethodologieHubPage() {
  return (
    <MethodoPage
      current='/methodologie'
      badge='Vue d’ensemble'
      title='Méthodologie : la méthode enseignée en formation, pas à pas'
      subtitle='La méthode ne s’apprend pas en lisant : elle s’apprend en traitant des sujets et en te corrigeant, dans le bon ordre.'
    >
      <GlassCard className='mb-10 border-ij-accent/40 bg-ij-accent-soft p-6 md:p-8' padding='p-0'>
        <p className='font-display text-2xl font-bold leading-snug text-ij-text md:text-3xl'>
          La méthode de la formation, dans l’ordre où on te la transmet : expliquer, faire pratiquer, corriger.
        </p>
        <p className='mt-3 max-w-3xl text-base leading-relaxed text-ij-text-muted'>
          Découper les 3 h et les 4 h, ordre de rédaction, fautes sanctionnées, auto-évaluation : ici, chaque règle est
          suivie d’un exemple annoté et d’un exercice. Pas de règle sans exercice, pas d’exercice sans grille.
        </p>
        <div className='mt-5 flex flex-wrap gap-3'>
          <Link
            href='/methodologie/diagnostic'
            className='inline-flex min-h-12 items-center gap-2 rounded-xl bg-ij-accent px-5 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90'
          >
            Commencer par le diagnostic (30 min) <ArrowRight className='size-4' aria-hidden />
          </Link>
          <Link
            href='/methodologie/parcours'
            className='inline-flex min-h-12 items-center rounded-xl border border-ij-border bg-ij-surface px-5 py-3 text-sm font-semibold text-ij-text transition-colors hover:border-ij-accent/50'
          >
            Voir le parcours en 5 étapes
          </Link>
        </div>
      </GlassCard>

      <GlassCard className='mb-10 border-ij-accent/40 bg-ij-surface p-6 md:p-8' padding='p-0'>
        <h2 className='font-display text-xl font-bold text-ij-text md:text-2xl'>
          Le geste central de l’épreuve 1, dès la première copie
        </h2>
        <p className='mt-3 max-w-3xl text-base leading-relaxed text-ij-text-muted'>
          Relever les infractions du thème, puis démontrer chacune dans l’ordre :{' '}
          <strong className='text-ij-text'>matériel, moral, légal</strong> (phrase légale contrôlée par{' '}
          <strong className='text-ij-text'>PRQC : Prévu – Réprimé – Qualification – Classification</strong>). Ensuite seulement :
          aggravantes, participation de chaque acteur, conclusion par personne. C’est la méthode enseignée en formation —
          toute la rubrique l’entraîne.
        </p>
        <Link
          href='/methodologie/epreuve-1'
          className='mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-ij-accent underline underline-offset-4'
        >
          Voir la méthode épreuve 1 complète <ArrowRight className='size-4' aria-hidden />
        </Link>
      </GlassCard>

      <FriseMethode
        titre='L’enchaînement à ancrer, toutes épreuves confondues'
        etapes={[
          { titre: 'Épreuve 1 — Ouverture', detail: 'La phrase type, puis la liste numérotée des infractions.' },
          { titre: 'Épreuve 1 — Matériel, moral, légal', detail: 'Un développement par infraction ; la phrase légale se contrôle par PRQC.' },
          { titre: 'Épreuve 1 — Conclusion par personne', detail: 'Après aggravantes et degré de participation.' },
          { titre: 'Épreuve 2 — Articulation', detail: 'Tous les PV, numérotés, en chronologie stricte.' },
          { titre: 'Épreuve 2 — PV rédigés, puis rapport', detail: 'Le rapport de synthèse clôt la copie : faits → enquête → conclusion qualifiée.' },
          { titre: 'Oral — 3 temps', detail: 'Chapeau introductif → déroulé circonstancié → suites judiciaires envisageables.' },
        ]}
      />

      <OfficielReconstruit />

      <section aria-label='Le parcours en 5 étapes' className='mb-12'>
        <h2 className='font-display text-2xl font-bold text-ij-text'>Le parcours : 5 étapes, chacune avec son critère de sortie</h2>
        <p className='mt-1 max-w-3xl text-sm leading-relaxed text-ij-text-muted'>
          Une étape est finie quand son critère de sortie est réussi, pas quand elle est lue. Écrits 2027 : 8 janvier, puis juin
          (jour non communiqué).
        </p>
        <ol className='mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3'>
          {PARCOURS_ETAPES.map((e) => (
            <li key={e.numero}>
              <GlassCard className='flex h-full flex-col p-5' padding='p-0'>
                <p className='text-xs font-bold uppercase tracking-wide text-ij-accent'>Étape {e.numero}</p>
                <h3 className='mt-1 font-display text-lg font-bold text-ij-text'>{e.titre}</h3>
                <p className='mt-2 flex-1 text-sm font-medium text-ij-text'>{e.objectif}</p>
                <p className='mt-3 rounded-lg bg-ij-surface-2 px-3 py-2 text-sm text-ij-text'>
                  <strong>Critère de sortie :</strong> {e.critereSortie}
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
      </section>

      <section aria-label='Les sous-rubriques' className='mb-12'>
        <h2 className='font-display text-2xl font-bold text-ij-text'>La méthode, épreuve par épreuve</h2>
        <ul className='mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3'>
          {SOUS_RUBRIQUES.map((s) => {
            const Icon = s.icon;
            return (
              <li key={s.href}>
                <Link href={s.href} className='block h-full'>
                  <GlassCard className='h-full p-5 transition-colors hover:border-ij-accent/50' padding='p-0'>
                    <Icon className='size-6 text-ij-accent' aria-hidden />
                    <h3 className='mt-3 font-display text-lg font-bold text-ij-text'>{s.titre}</h3>
                    <p className='mt-2 text-sm leading-relaxed text-ij-text-muted'>{s.texte}</p>
                  </GlassCard>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <GlassCard className='p-6' padding='p-0'>
        <h2 className='font-display text-xl font-bold text-ij-text'>Gratuit et Premium, sans ambiguïté</h2>
        <p className='mt-2 max-w-3xl text-sm leading-relaxed text-ij-text-muted'>
          Tout se lit gratuitement : parcours, plans types, découpages, erreurs, grilles, diagnostic. Premium (4,99 €/mois ou Pass
          annuel 30 €) ajoute ce qui corrige : exercices corrigés, sujets entiers détaillés, copies annotées, suivi. Tu paies la
          correction, pas la lecture.
        </p>
        <Link
          href='/pricing'
          className='mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-ij-accent underline underline-offset-4'
        >
          Voir l’offre en détail <ArrowRight className='size-4' aria-hidden />
        </Link>
      </GlassCard>
    </MethodoPage>
  );
}
