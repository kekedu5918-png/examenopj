import {
  modeleMe2SuiteAuditionLibreContravention,
  modeleMe2SuiteAvisAvocatAuditionLibre,
  modeleMe2SuiteAvisTuteurCurateur,
  modeleMe2SuiteConvocationAuditionLibre,
  modeleMe2SuiteExamenMedicalHyperProlongation,
  modeleMe2SuiteNotifDroitsAuditionLibreContravention,
} from '@/data/modeles-pv/me2-suite-avis-audition-libre';
import {
  modeleMe2SuiteFinDerogatoire,
  modeleMe2SuitePlacementDerogatoire,
  modeleMe2SuiteProlongationDerogatoire,
  modeleMe2SuiteProlongationExceptionnelle,
  modeleMe2SuiteProlongationSupp1Derogatoire,
  modeleMe2SuiteProlongationSupp2Derogatoire,
  modeleMe2SuiteProlongationSuppUniqueDerogatoire,
} from '@/data/modeles-pv/me2-suite-derogatoire';
import {
  modeleMe2SuitePlacementNotificationDifferee,
  modeleMe2SuiteRepriseGavMajeur,
} from '@/data/modeles-pv/me2-suite-droit-commun';
import type { ModelePV } from '@/types/pv';

/**
 * Suite des modèles garde à vue / audition libre : 15 modèles couvrant les
 * 30 situations restantes de l’aide procédurale (les variantes
 * dérogatoires criminalité organisée / stupéfiants / terrorisme sont
 * paramétrées par phase, mentions conditionnelles « Si … : »).
 * Non encore raccordée au catalogue principal (index.ts) : intégration à
 * décider séparément.
 */
export const MODELES_ME2_SUITE: ModelePV[] = [
  modeleMe2SuiteRepriseGavMajeur,
  modeleMe2SuitePlacementNotificationDifferee,
  modeleMe2SuitePlacementDerogatoire,
  modeleMe2SuiteProlongationDerogatoire,
  modeleMe2SuiteProlongationSupp1Derogatoire,
  modeleMe2SuiteProlongationSupp2Derogatoire,
  modeleMe2SuiteProlongationSuppUniqueDerogatoire,
  modeleMe2SuiteProlongationExceptionnelle,
  modeleMe2SuiteFinDerogatoire,
  modeleMe2SuiteAvisTuteurCurateur,
  modeleMe2SuiteExamenMedicalHyperProlongation,
  modeleMe2SuiteNotifDroitsAuditionLibreContravention,
  modeleMe2SuiteAuditionLibreContravention,
  modeleMe2SuiteAvisAvocatAuditionLibre,
  modeleMe2SuiteConvocationAuditionLibre,
];

export {
  modeleMe2SuiteAuditionLibreContravention,
  modeleMe2SuiteAvisAvocatAuditionLibre,
  modeleMe2SuiteAvisTuteurCurateur,
  modeleMe2SuiteConvocationAuditionLibre,
  modeleMe2SuiteExamenMedicalHyperProlongation,
  modeleMe2SuiteFinDerogatoire,
  modeleMe2SuiteNotifDroitsAuditionLibreContravention,
  modeleMe2SuitePlacementDerogatoire,
  modeleMe2SuitePlacementNotificationDifferee,
  modeleMe2SuiteProlongationDerogatoire,
  modeleMe2SuiteProlongationExceptionnelle,
  modeleMe2SuiteProlongationSupp1Derogatoire,
  modeleMe2SuiteProlongationSupp2Derogatoire,
  modeleMe2SuiteProlongationSuppUniqueDerogatoire,
  modeleMe2SuiteRepriseGavMajeur,
};
