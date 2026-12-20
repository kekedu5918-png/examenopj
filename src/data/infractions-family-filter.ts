/**
 * Regroupement « candidat » des infractions du référentiel (blocs thématiques 01 à 07),
 * sans imposer les codes internes en premier.
 */

import type { InfractionFamilyId, PublicInfractionItem } from '@/data/infractions-public';

export type InfractionFamily =
  | 'all'
  | 'personnes'
  | 'biens'
  | 'circulation'
  | 'ordre-public'
  | 'stupefiants'
  | 'mineurs-famille'
  | 'armes';

export const INFRACTION_FAMILY_OPTIONS: { id: InfractionFamily; label: string; hint: string }[] = [
  { id: 'all', label: 'Toutes les familles', hint: 'Vue complète du référentiel' },
  { id: 'personnes', label: 'Contre les personnes', hint: 'Vie, intégrité, libertés, atteintes sexuelles…' },
  { id: 'biens', label: 'Contre les biens', hint: 'Vol, escroquerie, recel, destructions…' },
  { id: 'circulation', label: 'Circulation routière', hint: 'Accidentologie, délit de fuite…' },
  { id: 'ordre-public', label: 'Nation, État, paix publique', hint: 'Atteintes aux institutions, administration…' },
  { id: 'stupefiants', label: 'Stupéfiants', hint: 'Usage, trafic, figures associées' },
  { id: 'mineurs-famille', label: 'Mineurs & famille', hint: 'Protection de l’enfance, autorité parentale…' },
  { id: 'armes', label: 'Armes & munitions', hint: 'Détention, port, infractions associées' },
];


export function matchesInfractionFamily(
  item: Pick<PublicInfractionItem, 'family' | 'alsoFamilies'>,
  family: InfractionFamily,
): boolean {
  if (family === 'all') return true;
  if (item.family === family) return true;
  return (item.alsoFamilies ?? []).some((f: InfractionFamilyId) => f === family);
}
