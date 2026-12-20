import peinesF01 from '@/data/peines-f01.json';
import peinesF02F04 from '@/data/peines-f02-f04.json';
import peinesF05F07 from '@/data/peines-f05-f07.json';
import { stripMdBold } from '@/utils/infraction-display-derive';
import { normalizeForSearch } from '@/utils/search-normalize';

/**
 * Peines et circonstances aggravantes des 164 fiches infractions,
 * extraites des fascicules officiels F01 à F07 (version 01/12/2025),
 * sections IV Circonstances aggravantes et V Répression de chaque chapitre.
 * Champ absent = le fascicule ne donne pas l'information, rien n'est inventé.
 */
export type Aggravante = { circonstance: string; peine: string };

export type InfractionPeines = {
  fascicule?: string;
  infraction: string;
  legal?: string;
  peineSimple: string | null;
  aggravantes: Aggravante[];
  tentative: boolean | null;
  complicite: string | null;
  immunite: string | null;
  source: string;
};

const ALL = [
  ...(peinesF01 as InfractionPeines[]),
  ...(peinesF02F04 as InfractionPeines[]),
  ...(peinesF05F07 as InfractionPeines[]),
];

function key(name: string): string {
  return normalizeForSearch(stripMdBold(name));
}

const BY_NAME = new Map<string, InfractionPeines>();
for (const p of ALL) {
  const k = key(p.infraction);
  if (!BY_NAME.has(k)) BY_NAME.set(k, p);
}

export function getInfractionPeines(infractionName: string): InfractionPeines | undefined {
  return BY_NAME.get(key(infractionName));
}

export const ALL_INFRACTION_PEINES: InfractionPeines[] = ALL;

/** Texte cherchable (recherche sans accents) : peine, aggravantes, tentative. */
export function peinesSearchText(p: InfractionPeines | undefined): string {
  if (!p) return '';
  return [
    p.peineSimple ?? '',
    ...p.aggravantes.flatMap((a) => [a.circonstance, a.peine]),
    p.tentative === true ? 'tentative punissable' : p.tentative === false ? 'tentative non punissable' : '',
    p.complicite ?? '',
    p.immunite ?? '',
  ].join(' ');
}
