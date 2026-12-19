import { modeleAuditionSuspectGav } from '@/data/modeles-pv/audition-suspect-gav';
import { modeleInterpellationFlagrance } from '@/data/modeles-pv/interpellation-flagrance';
import {
  modeleMe2AuditionLibre,
  modeleMe2Confrontation,
  modeleMe2NotifDroitsAuditionLibreMajeur,
  modeleMe2NotifDroitsAuditionLibreMineur,
  modeleMe2NotifDroitsFaitsDistincts,
} from '@/data/modeles-pv/me2-auditions';
import {
  modeleMe2ArriveeAvocat,
  modeleMe2AvisAvocat,
  modeleMe2AvisMagistrat,
  modeleMe2AvisRepresentantLegal,
  modeleMe2AvisTiers,
  modeleMe2ExamenMedical,
} from '@/data/modeles-pv/me2-avis-diligences';
import {
  modeleMe2FinGavMajeur,
  modeleMe2PlacementGavMajeur,
  modeleMe2ProlongationGavMajeur,
} from '@/data/modeles-pv/me2-gav-majeur';
import {
  modeleMe2GavMineur13a16,
  modeleMe2GavMineur16a18,
  modeleMe2RetenueMineur10a13,
} from '@/data/modeles-pv/me2-gav-mineurs';
import { MODELES_ME2_SUITE } from '@/data/modeles-pv/me2-suite-index';
import { modelePerquisitionFlagrance } from '@/data/modeles-pv/perquisition-flagrance';
import { modelePlainteContreX } from '@/data/modeles-pv/plainte-contre-x';
import { modelePlainteHorsLocaux } from '@/data/modeles-pv/plainte-hors-locaux';
import { modelePlaintePoursuiteEnquete } from '@/data/modeles-pv/plainte-poursuite-enquete';
import { modeleRapportSynthese } from '@/data/modeles-pv/rapport-synthese';
import { modeleVoisinage } from '@/data/modeles-pv/voisinage';
import type { ModelePV } from '@/types/pv';

export const MODELES_PV: ModelePV[] = [
  modelePlainteContreX,
  modelePlainteHorsLocaux,
  modelePlaintePoursuiteEnquete,
  modeleVoisinage,
  modeleInterpellationFlagrance,
  // ME2 — garde à vue et audition libre (18 modèles prioritaires ; le n° 39
  // est l'audition GAV ci-dessous, enrichie de l'interprète).
  modeleMe2PlacementGavMajeur,
  modeleMe2RetenueMineur10a13,
  modeleMe2GavMineur13a16,
  modeleMe2GavMineur16a18,
  modeleMe2AvisMagistrat,
  modeleMe2AvisTiers,
  modeleMe2AvisRepresentantLegal,
  modeleMe2AvisAvocat,
  modeleMe2ArriveeAvocat,
  modeleMe2ExamenMedical,
  modeleAuditionSuspectGav,
  modeleMe2Confrontation,
  modeleMe2ProlongationGavMajeur,
  modeleMe2FinGavMajeur,
  modeleMe2NotifDroitsAuditionLibreMineur,
  modeleMe2NotifDroitsAuditionLibreMajeur,
  modeleMe2AuditionLibre,
  modeleMe2NotifDroitsFaitsDistincts,
  // Suite aide procédurale : 15 modèles paramétrés couvrant les 30 situations restantes (48/48).
  ...MODELES_ME2_SUITE,
  modelePerquisitionFlagrance,
  modeleRapportSynthese,
];

export function getModelePVBySlug(slug: string): ModelePV | undefined {
  return MODELES_PV.find((m) => m.id === slug);
}

export function getModelesPVSlugs(): string[] {
  return MODELES_PV.map((m) => m.id);
}

/**
 * `fascicule` attendu du type `F01`…`F15`, ou `ME2` pour les modèles
 * garde à vue / audition libre (le n° 39 ME2 reste rattaché à `F11`,
 * sa source mentionne les deux références).
 */
export function getModelesByFasciculeCode(code: string): ModelePV[] {
  const u = code.trim().toUpperCase();
  return MODELES_PV.filter((m) => m.fascicule === u);
}

export {
  modeleAuditionSuspectGav,
  modeleInterpellationFlagrance,
  modeleMe2ArriveeAvocat,
  modeleMe2AuditionLibre,
  modeleMe2AvisAvocat,
  modeleMe2AvisMagistrat,
  modeleMe2AvisRepresentantLegal,
  modeleMe2AvisTiers,
  modeleMe2Confrontation,
  modeleMe2ExamenMedical,
  modeleMe2FinGavMajeur,
  modeleMe2GavMineur13a16,
  modeleMe2GavMineur16a18,
  modeleMe2NotifDroitsAuditionLibreMajeur,
  modeleMe2NotifDroitsAuditionLibreMineur,
  modeleMe2NotifDroitsFaitsDistincts,
  modeleMe2PlacementGavMajeur,
  modeleMe2ProlongationGavMajeur,
  modeleMe2RetenueMineur10a13,
  modelePerquisitionFlagrance,
  modelePlainteContreX,
  modelePlainteHorsLocaux,
  modelePlaintePoursuiteEnquete,
  modeleRapportSynthese,
  modeleVoisinage,
};
