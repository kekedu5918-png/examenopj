import type { FicheEssentiel } from '@/lib/fondamentaux/fiche-frontmatter-v3';

import { INFRACTIONS_ESSENTIEL_PART1 } from './infractions-essentiel-part1';
import { INFRACTIONS_ESSENTIEL_PART2 } from './infractions-essentiel-part2';
import { INFRACTIONS_ESSENTIEL_PART3 } from './infractions-essentiel-part3';
import { INFRACTIONS_ESSENTIEL_PART4 } from './infractions-essentiel-part4';
import { INFRACTIONS_ESSENTIEL_PART5 } from './infractions-essentiel-part5';
import { INFRACTIONS_ESSENTIEL_PART6 } from './infractions-essentiel-part6';

/**
 * Essentiel 5 lignes des fiches infractions (lot audit-réel 2026-12-21) :
 * même format que les fondamentaux (Définition / Éléments / Peine /
 * Tentative ou variante / Piège ou Repère), rédigé fiche par fiche depuis
 * le contenu vérifié de chaque fiche. La ligne « Piège » n'existe que si
 * la fiche porte un piège documenté (note d'examen « Piège : … ») ;
 * sinon la 5e ligne est un « Repère » repris de la fiche.
 */
export const INFRACTIONS_ESSENTIEL: Record<string, FicheEssentiel> = {
  ...INFRACTIONS_ESSENTIEL_PART1,
  ...INFRACTIONS_ESSENTIEL_PART2,
  ...INFRACTIONS_ESSENTIEL_PART3,
  ...INFRACTIONS_ESSENTIEL_PART4,
  ...INFRACTIONS_ESSENTIEL_PART5,
  ...INFRACTIONS_ESSENTIEL_PART6,
};

export function getInfractionEssentiel(id: string): FicheEssentiel | null {
  return INFRACTIONS_ESSENTIEL[id] ?? null;
}
