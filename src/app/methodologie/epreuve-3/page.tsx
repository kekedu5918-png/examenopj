import type { Metadata } from 'next';

import { OralSection } from '@/components/methodo/MethodoSections';
import { BaremeVisuel, DecoupageTemps, FriseMethode, MethodoPage, Triptyque } from '@/components/methodologie/MethodoUi';
import { GlassCard } from '@/components/ui/GlassCard';
import { getContentAccess } from '@/features/access/get-content-access';
import { DECOUPAGE_ORAL_PREP, GRILLES } from '@/features/methodologie/data';
import { openGraphForPage } from '@/utils/seo-metadata';

const title = 'Méthode oral OPJ — préparation 40 min découpée, exposé en 3 temps | ExamenOPJ';
const description =
  'Oral OPJ (compte rendu téléphonique à un magistrat, 40 min de préparation + 20 min, coefficient 1) : découpage de la préparation, exposé en 3 temps (chapeau, déroulé circonstancié, suites judiciaires), questions à anticiper, entraînement enregistré.';

export const metadata: Metadata = {
  // Titre absolu (lot cap-9, A-S3) : la marque figure déjà dans `title`,
  // le template du layout ne doit pas l'ajouter une seconde fois.
  title: { absolute: title },
  description,
  alternates: { canonical: '/methodologie/epreuve-3' },
  ...openGraphForPage('/methodologie/epreuve-3', title, description),
};

const GRILLE_ORAL = GRILLES.find((g) => g.id === 'oral') ?? GRILLES[0];

export default async function MethodoEpreuve3Page() {
  const access = await getContentAccess();
  return (
    <MethodoPage
      current='/methodologie/epreuve-3'
      badge='Épreuve 3 — Oral'
      title='Oral : rendre compte à un magistrat, en 20 minutes'
      subtitle='Simulation de compte rendu téléphonique — 40 min de préparation + 20 min d’épreuve, coefficient 1 (officiel). Coefficient faible, mais une note inférieure ou égale à 5 reste éliminatoire.'
    >
      <FriseMethode
        titre='L’exposé, en 3 temps : la trame officielle'
        etapes={[
          { titre: 'Chapeau introductif', detail: 'Qui je suis, service, affaire — environ 20 secondes.' },
          {
            titre: 'Déroulé circonstancié',
            detail: 'Flèche temporelle : faits chronologiques, qualifications avec articles, actes accomplis et état de l’enquête.',
          },
          {
            titre: 'Suites judiciaires envisageables',
            detail: 'Demandes et suites proposées : tu proposes, le magistrat décide.',
          },
        ]}
      />

      <Triptyque
        regle={
          <>
            <p>
              <strong className='text-ij-text'>La référence, c’est la trame officielle en 3 temps :</strong> chapeau introductif
              → déroulé circonstancié (flèche temporelle) → suites judiciaires envisageables. C’est la trame de la fiche de
              formation « Le compte rendu téléphonique au parquet » et de la « Synthèse de la méthodologie de l’épreuve oral ».
            </p>
            <p>
              Aide-mémoire dérivé de cette trame, dans le même ordre : l’exposé en 5 blocs — chapeau (qui je suis,
              service, affaire — environ 20 secondes) → faits chronologiques → qualifications avec articles → actes accomplis et
              état de l’enquête → demandes et suites proposées. Les blocs 2 à 4 détaillent le déroulé circonstancié, le bloc 5
              ouvre les suites : ce découpage sert à ne rien oublier, il ne remplace pas la trame en 3 temps.
            </p>
            <p>
              Tu proposes, le magistrat décide : demandes précises (prolongation, présentation, actes à accomplir), jamais de décision
              prise à sa place. Puis les questions : répondre court, justifier par le texte, reconnaître un point faible plutôt que
              bluffer — et savoir dire « je vérifie dans le code ».
            </p>
            <p>
              Exposé puis questions : c’est le déroulement habituel (reconstruit). Le texte officiel ne fixe que les 40 + 20 minutes.
            </p>
          </>
        }
        exempleFautif='« Alors voilà, on a été appelés pour un vol dans un appartement, et le gars, on l’a chopé le lendemain, il est en garde à vue, ça se passe bien. »'
        annotation='Aucun chapeau, aucun cadre, aucune qualification, aucun délai : le magistrat ne sait ni qui appelle, ni pourquoi la garde à vue court, ni ce qu’on lui demande. Sur le fond, c’est juste — mais dit comme ça, il ne peut rien en faire.'
        exercice='Tire un sujet d’enquête, prépare 40 minutes au minuteur, puis enregistre ton exposé au téléphone. Réécoute avec la grille oral : c’est ton jury blanc.'
        exerciceHref='/methodologie/grilles'
        exerciceCta='Ouvrir la grille oral /20'
      />

      <DecoupageTemps segments={DECOUPAGE_ORAL_PREP} titre='Les 40 minutes de préparation, découpées' />

      <BaremeVisuel grille={GRILLE_ORAL} titre='La grille oral, en un coup d’œil' />

      <GlassCard className='mt-10 p-5 md:p-6' padding='p-0'>
        <h2 className='font-display text-xl font-bold text-ij-text'>S’entraîner à l’oral quand on est seul</h2>
        <ul className='mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ij-text-muted'>
          <li>
            <strong className='text-ij-text'>Enregistrement audio de soi</strong> (téléphone), réécoute avec la grille oral : chapeau,
            faits, qualifications, cadre, délais, demandes.
          </li>
          <li>
            <strong className='text-ij-text'>Questions types par famille</strong> : pourquoi ce cadre, pourquoi cette mesure, et ce qu’il faut dire sur les droits, les scellés, la victime et les suites — prépare une réponse courte pour chacune, appuyée sur le texte.
          </li>
          <li>
            <strong className='text-ij-text'>Variante binôme</strong> : un collègue joue le magistrat en 20 minutes avec la grille
            d’écoute, même à distance. Une semaine sur deux suffit.
          </li>
          <li>
            <strong className='text-ij-text'>Erreurs à traquer</strong> : exposé qui raconte sans qualifier, cadre non annoncé,
            délais flous, garde à vue « de commodité », bascule témoin → suspect sans notification, lecture du brouillon.
          </li>
        </ul>
        <p className='mt-4 text-sm text-ij-text-muted'>
          Présentation officielle de l’épreuve sur{' '}
          <a href='/epreuves/epreuve-3' className='font-semibold text-ij-accent underline underline-offset-4'>
            la page Épreuve 3
          </a>
          .
        </p>
      </GlassCard>

      <div className='mt-12'>
        <OralSection fullAccess={access.tier === 'full'} />
      </div>
    </MethodoPage>
  );
}
