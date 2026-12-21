import type { Metadata } from 'next';
import { CheckCircle2 } from 'lucide-react';

import { MethodoRappel } from '@/components/methodo/MethodoRappel';
import { MethodoPage, OfficielReconstruit } from '@/components/methodologie/MethodoUi';
import { GlassCard } from '@/components/ui/GlassCard';
import { openGraphForPage } from '@/utils/seo-metadata';

const title = 'Jour J OPJ — code vierge, conditions réelles, checklist | Examen OPJ';
const description =
  'Le jour de l’examen OPJ, seuls les codes sont autorisés — ni surlignés, ni soulignés, ni à onglets. Entraînement au code vierge, simulations en conditions réelles et checklist du jour J.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/methodologie/jour-j' },
  ...openGraphForPage('/methodologie/jour-j', title, description),
};

const CHECKLIST: readonly string[] = [
  'Convocation et pièce d’identité',
  'Codes conformes : vérifier la veille l’absence totale d’annotations personnelles, de surlignage et d’onglets',
  'Matériel d’écriture en double (stylos qui fonctionnent, testés)',
  'Montre visible pour tenir les découpages — pas de téléphone comme minuteur',
  'Arrivée en avance : installation, repérage de la salle, pas de découverte logistique le matin même',
  'Plan de repli connu par cœur : règle de repli épreuve 2 à 3:00, relectures protégées des deux écrits',
] as const;

export default function JourJPage() {
  return (
    <MethodoPage
      current='/methodologie/jour-j'
      badge='Jour J'
      title='Jour J : le code vierge et les conditions réelles'
      subtitle='Le piège de l’écran : réviser avec la recherche plein texte à portée de main — puis composer sur papier, avec un code inconnu.'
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
            <li>Mémoriser l’architecture des codes (livres, titres, chapitres) plutôt que des numéros isolés : c’est elle qui fait gagner du temps.</li>
            <li>Vérifier chaque qualification dans le texte pendant les sujets d’entraînement, comme le jour J — jamais « de mémoire, à peu près ».</li>
            <li>Ne jamais s’entraîner uniquement avec la recherche plein texte d’un écran : le geste du jour J est papier.</li>
          </ul>
        </GlassCard>
        <GlassCard className='p-5 md:p-6' padding='p-0'>
          <h2 className='font-display text-xl font-bold text-ij-text'>Simuler les conditions réelles</h2>
          <ul className='mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ij-text-muted'>
            <li>Papier et feuilles type examen, code vierge, minuteur visible, aucune pause écran.</li>
            <li>Téléphone éteint, dans une autre pièce, pour toute la durée du sujet.</li>
            <li>Correction le lendemain, à froid, avec la grille — jamais à chaud.</li>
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
