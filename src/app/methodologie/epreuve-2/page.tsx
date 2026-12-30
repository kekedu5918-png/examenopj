import type { Metadata } from 'next';

import { ArticulationDefinitionForme } from '@/components/epreuves/epreuve-2/articulation-definition-forme';
import { ArticulationTableExample } from '@/components/epreuves/epreuve-2/articulation-table-example';
import { QualificationFaitsBlock } from '@/components/epreuves/epreuve-2/qualification-faits-block';
import { MethodoRappel } from '@/components/methodo/MethodoRappel';
import { BaremeVisuel, DecoupageTemps, FriseMethode, MethodoPage, Triptyque } from '@/components/methodologie/MethodoUi';
import { GlassCard } from '@/components/ui/GlassCard';
import { DECOUPAGE_E2, GRILLES, REPLI_E2 } from '@/features/methodologie/data';
import { openGraphForPage } from '@/utils/seo-metadata';

const title = 'Méthode épreuve 2 OPJ — articulation, PV, rapport, découpage des 4 h | ExamenOPJ';
const description =
  'Épreuve 2 OPJ (procédure pénale, 4 h, coefficient 3) : ordre de travail, découpage minute par minute, règle de repli à 3:00, plans types de l’articulation, des PV et du rapport de synthèse.';

export const metadata: Metadata = {
  // Titre absolu (lot cap-9, A-S3) : la marque figure déjà dans `title`,
  // le template du layout ne doit pas l'ajouter une seconde fois.
  title: { absolute: title },
  description,
  alternates: { canonical: '/methodologie/epreuve-2' },
  ...openGraphForPage('/methodologie/epreuve-2', title, description),
};

const GRILLE_E2 = GRILLES.find((g) => g.id === 'e2') ?? GRILLES[0];

export default function MethodoEpreuve2Page() {
  return (
    <MethodoPage
      current='/methodologie/epreuve-2'
      badge='Épreuve 2'
      title='Épreuve 2 : l’épreuve qui fait la réussite'
      subtitle='Procédure pénale — 4 h, coefficient 3 (officiel) : la moitié des points de l’examen. Sécurise l’articulation d’abord ; ne la sacrifie jamais pour un PV.'
    >
      <FriseMethode
        titre='Trois rédactions, un ordre — et où sont les points'
        etapes={[
          {
            titre: 'Articulation',
            badge: '12 pts',
            detail: 'Tous les PV, numérotés : une cartouche = numéro, date, heure, qualité (OPJ/APJ), titre en capitales, tirets télégraphiques. Chronologie stricte.',
          },
          {
            titre: 'PV rédigés',
            badge: '4 pts',
            detail: 'Les PV rédigés demandés par la consigne — jamais au prix de l’articulation.',
          },
          {
            titre: 'Rapport de synthèse',
            badge: '4 pts',
            detail: 'Forme fixe à mémoriser, puis faits → enquête → conclusion qualifiée. Il synthétise ; il ne récite pas l’articulation.',
          },
        ]}
      />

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
              en capitales, tirets télégraphiques. Qualifications Q1, Q2… posées en toutes lettres dès la première cartouche et
              réutilisées partout ; toute évolution reçoit un nouveau numéro (règle complète ci-dessous). Chronologie stricte,
              chaque avis horodaté, chaque personne avec son statut.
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
        exercice='Refais la mini-articulation du diagnostic (5 cartouches, 15 min), puis l’exercice d’articulation complet. Note-toi avec la grille épreuve 2 : l’articulation y pèse 12 points sur 20 (convention du site, la même partout : articulation 12, PV rédigés 4, rapport 4).'
        exerciceHref='/methodologie/diagnostic'
        exerciceCta='Faire la mini-articulation du diagnostic'
      />

      <section className='mt-10'>
        <h2 className='font-display text-xl font-bold text-ij-text'>L’articulation de procédure — définition et forme</h2>
        <p className='mt-2 max-w-3xl text-sm leading-relaxed text-ij-text-muted'>
          Tu trouves ici, gratuitement, la forme exacte exigée le jour J : c’est la méthode de base. Pour aller plus loin — le catalogue complet des cartouches modèles, les exemples et les corrigés complets — c’est le Premium, sur la page Épreuve 2.
        </p>
        <div className='mt-4'>
          <ArticulationDefinitionForme exemple={<ArticulationTableExample />} />
        </div>
      </section>

      <section className='mt-10'>
        <h2 className='font-display text-xl font-bold text-ij-text'>La qualification des faits — la règle des numéros Q</h2>
        <div className='mt-4'>
          <QualificationFaitsBlock />
        </div>
      </section>

      <GlassCard className='mt-10 p-5 md:p-6' padding='p-0'>
        <h2 className='font-display text-xl font-bold text-ij-text'>Deux règles de forme à ne pas rater</h2>
        <ul className='mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ij-text-muted'>
          <li>
            <strong className='text-ij-text'>Diligences de fin de garde à vue (art. D. 15-5-3 du code de procédure pénale) :</strong>{' '}
            pour un majeur non protégé, les diligences de mise en œuvre des droits (avis à un tiers, à l’employeur, aux
            autorités consulaires, au médecin et à l’avocat — art. 63-2 à 63-3-1) peuvent toutes figurer dans le
            procès-verbal récapitulatif de fin de garde à vue, avec la date et l’heure de chacune. Pour un{' '}
            <strong className='text-ij-text'>mineur</strong>, au contraire, avis et diligences continuent de faire l’objet de
            procès-verbaux distincts.
          </li>
          <li>
            <strong className='text-ij-text'>Avis avocat pour la victime :</strong> lors de la plainte ou de l’audition de la
            victime, si une confrontation ou une séance d’identification est envisagée à ce stade, mentionne l’avis de son
            droit à assistance avocat pour confrontation / séance d’identification (dans le procès-verbal, ou par
            procès-verbal séparé).
          </li>
        </ul>
      </GlassCard>

      <DecoupageTemps segments={DECOUPAGE_E2} titre='Découpage des 4 heures, minute par minute' />

      <BaremeVisuel grille={GRILLE_E2} titre='Le barème, en un coup d’œil : 12 / 4 / 4' />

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
