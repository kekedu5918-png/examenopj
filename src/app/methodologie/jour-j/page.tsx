import type { Metadata } from 'next';
import { CheckCircle2 } from 'lucide-react';

import { MethodoRappel } from '@/components/methodo/MethodoRappel';
import { MethodoPage, OfficielReconstruit } from '@/components/methodologie/MethodoUi';
import { GlassCard } from '@/components/ui/GlassCard';
import { openGraphForPage } from '@/utils/seo-metadata';

const title = 'Jour J OPJ — code vierge, conditions réelles, checklist | ExamenOPJ';
const description =
  'Le jour de l’examen OPJ, seuls les codes sont autorisés — ni surlignés, ni soulignés, ni à onglets. Entraînement au code vierge, simulations en conditions réelles et checklist du jour J.';

export const metadata: Metadata = {
  // Titre absolu (lot cap-9, A-S3) : la marque figure déjà dans `title`,
  // le template du layout ne doit pas l'ajouter une seconde fois.
  title: { absolute: title },
  description,
  alternates: { canonical: '/methodologie/jour-j' },
  ...openGraphForPage('/methodologie/jour-j', title, description),
};

const CHECKLIST: readonly string[] = [
  'Convocation et pièce d’identité',
  'Codes conformes : vérifier la veille l’absence totale d’annotations personnelles, de surlignage et d’onglets',
  'Stylos en double, testés la veille : ils doivent fonctionner',
  'Montre visible pour tenir les découpages — pas de téléphone comme minuteur',
  'Arrive en avance : installe-toi, repère la salle — ne découvre pas la logistique le matin même',
  'Plan de repli connu par cœur : règle de repli épreuve 2 à 3:00, relectures protégées des deux écrits',
] as const;

export default function JourJPage() {
  return (
    <MethodoPage
      current='/methodologie/jour-j'
      badge='Jour J'
      title='Jour J : le code vierge et les conditions réelles'
      subtitle='Attention au piège de l’écran : à l’entraînement, tu as la recherche plein texte sous la main ; le jour J, tu composes sur papier, avec un code vierge.'
    >
      <OfficielReconstruit />

      <MethodoRappel title='La règle officielle — CPP, art. A13 à A22' variant='warn' className='mb-8'>
        <p>
          Le jour J, seuls sont autorisés : <strong>les codes</strong> (annotés par l’éditeur, non commentés) et les impressions du
          Journal officiel non commentées. <strong>Interdits, sous peine d’exclusion</strong> : tout autre document, et les codes
          surlignés, soulignés, annotés ou munis d’onglets — même vierges de tout texte ajouté par toi si le surlignage est là.
        </p>
        <p>
          Donc : entraîne-toi au <strong>code vierge</strong>, et apprends à t’y repérer sans onglets — sommaire et index, c’est tout.
        </p>
      </MethodoRappel>

      <div className='grid gap-4 lg:grid-cols-2'>
        <GlassCard className='p-5 md:p-6' padding='p-0'>
          <h2 className='font-display text-xl font-bold text-ij-text'>S’entraîner au code vierge</h2>
          <ul className='mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ij-text-muted'>
            <li>Repérage chronométré : trouver un article, vérifier une condition, contrôler un délai — objectif moins de 2 minutes par recherche.</li>
            <li>Apprends l’architecture des codes (livres, titres, chapitres) plutôt que des numéros isolés : c’est elle qui te fait gagner du temps.</li>
            <li>Vérifie chaque qualification dans le code pendant tes sujets d’entraînement, comme le jour J — jamais « de mémoire, à peu près ».</li>
            <li>Ne t’entraîne pas uniquement avec la recherche plein texte sur écran : le jour J, tu tournes des pages, pas des résultats de recherche.</li>
          </ul>
        </GlassCard>
        <GlassCard className='p-5 md:p-6' padding='p-0'>
          <h2 className='font-display text-xl font-bold text-ij-text'>Simuler les conditions réelles</h2>
          <ul className='mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ij-text-muted'>
            <li>Travaille sur papier, avec des feuilles type examen, un code vierge et un minuteur visible. Pas de pause écran.</li>
            <li>Téléphone éteint, dans une autre pièce, pour toute la durée du sujet.</li>
            <li>Corrige-toi le lendemain, à froid, avec la grille — jamais juste après avoir fini.</li>
            <li>Sessions 2027 : écrits le 8 janvier 2027, puis une session en juin 2027 (jour non communiqué, sous réserve de la convocation). Le déroulé exact d’une session n’est pas publié : ne construis pas ta logistique sur un horaire supposé.</li>
          </ul>
        </GlassCard>
      </div>

      <GlassCard className='mt-6 p-5 md:p-6' padding='p-0'>
        <h2 className='font-display text-xl font-bold text-ij-text'>Checklist jour J</h2>
        <ul className='mt-4 space-y-3'>
          {CHECKLIST.map((item) => (
            <li key={item} className='flex items-start gap-3 text-sm leading-relaxed text-ij-text'>
              <CheckCircle2 className='mt-0.5 size-5 shrink-0 text-ij-accent' aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </GlassCard>
    </MethodoPage>
  );
}
