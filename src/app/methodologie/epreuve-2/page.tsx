import type { Metadata } from 'next';

import { MethodoRappel } from '@/components/methodo/MethodoRappel';
import { DecoupageTemps, MethodoPage, Triptyque } from '@/components/methodologie/MethodoUi';
import { GlassCard } from '@/components/ui/GlassCard';
import { DECOUPAGE_E2, REPLI_E2 } from '@/features/methodologie/data';
import { openGraphForPage } from '@/utils/seo-metadata';

const title = 'Méthode épreuve 2 OPJ — articulation, PV, rapport, découpage des 4 h | Examen OPJ';
const description =
  'Épreuve 2 OPJ (procédure pénale, 4 h, coefficient 3) : ordre de travail, découpage minute par minute, règle de repli à 3:00, plans types de l’articulation, des PV et du rapport de synthèse.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/methodologie/epreuve-2' },
  ...openGraphForPage('/methodologie/epreuve-2', title, description),
};

export default function MethodoEpreuve2Page() {
  return (
    <MethodoPage
      current='/methodologie/epreuve-2'
      badge='Épreuve 2'
      title='Épreuve 2 : l’épreuve qui fait la réussite'
      subtitle='Procédure pénale — 4 h, coefficient 3 (officiel) : la moitié des points de l’examen. Sécurise l’articulation d’abord ; ne la sacrifie jamais pour un PV.'
    >
      <Triptyque
        regle={
          <>
            <p>
              <strong className='text-ij-text'>Trois rédactions, un ordre :</strong> articulation (tous les PV, numérotés), PV
              rédigés demandés par la consigne, rapport de synthèse. Cette forme vient des exercices de formation — reconstruction,
              pas texte officiel : le jour J, lis la consigne avant tout modèle, le sujet peut demander d’autres PV.
            </p>
            <p>
              <strong className='text-ij-text'>Articulation :</strong> une cartouche = numéro, date, heure, qualité (OPJ/APJ), titre
              en capitales, tirets télégraphiques. Qualifications Q1, Q2… posées dès la première cartouche et réutilisées partout.
              Chronologie stricte, chaque avis horodaté, chaque personne avec son statut.
            </p>
            <p>
              <strong className='text-ij-text'>Rapport de synthèse :</strong> forme fixe à mémoriser (en-tête, objet, affaire,
              références, pièces jointes), puis faits → enquête → conclusion qualifiée. Il synthétise ; il ne récite pas
              l’articulation, et il ne décide pas à la place du magistrat.
            </p>
          </>
        }
        exempleFautif='Cartouche 7 — « Dans l’après-midi, nous avons continué l’enquête et l’homme a été mis en garde à vue, le parquet a été prévenu et ses droits lui ont été donnés. »'
        annotation='Ni date, ni heure, ni qualité du rédacteur ; du récit au lieu de télégraphique ; avis au parquet et droits affirmés sans horodatage. Deux actes majeurs, et presque rien de noté.'
        exercice='Refais la mini-articulation du diagnostic (5 cartouches, 15 min), puis l’exercice d’articulation complet. Note-toi avec la grille épreuve 2 : l’articulation y pèse 6 points sur 20.'
        exerciceHref='/methodologie/diagnostic'
        exerciceCta='Faire la mini-articulation du diagnostic'
      />

      <DecoupageTemps segments={DECOUPAGE_E2} titre='Découpage des 4 heures, minute par minute' />

      <MethodoRappel title='Règle de repli — à connaître par cœur' variant='warn' className='mt-8'>
        <p>{REPLI_E2}</p>
        <p>
          Variante selon la consigne : si un seul PV intégral est demandé, avance le rapport à 2:50 ; si trois PV sont demandés,
          l’articulation doit être bouclée à 2:00. Dans tous les cas, le rapport existe et la relecture a lieu.
        </p>
      </MethodoRappel>

      <GlassCard className='mt-10 p-5 md:p-6' padding='p-0'>
        <h2 className='font-display text-xl font-bold text-ij-text'>Les erreurs qui reviennent, épreuve 2</h2>
        <ul className='mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ij-text-muted'>
          <li>Mauvais cadre (flagrance hors délai), ou cadre qui change en cours de copie sans justification.</li>
          <li>Suspect entendu comme témoin : les droits arrivent après les questions.</li>
          <li>Point de départ de garde à vue faux (placement formel au lieu de l’interpellation).</li>
          <li>Perquisition ou fouille sans assentiment ni autorisation selon le cadre, hors heures légales sans mention.</li>
          <li>Avis parquet / avocat / médecin absents ou non horodatés ; scellés oubliés ; compétence territoriale ignorée.</li>
          <li>PV rédigé qui contredit l’articulation ; rapport qui récite au lieu de synthétiser.</li>
        </ul>
        <p className='mt-4 text-sm text-ij-text-muted'>
          Détail famille par famille dans le{' '}
          <a href='/methodologie/erreurs' className='font-semibold text-ij-accent underline underline-offset-4'>
            catalogue d’erreurs
          </a>{' '}
          ; présentation officielle de l’épreuve sur{' '}
          <a href='/epreuves/epreuve-2' className='font-semibold text-ij-accent underline underline-offset-4'>
            la page Épreuve 2
          </a>
          .
        </p>
      </GlassCard>
    </MethodoPage>
  );
}
