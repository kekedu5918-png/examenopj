import { CIRCONSTANCES_AGGRAVANTES } from './synthese-circonstances-aggravantes';
import { CLASSIFICATIONS } from './synthese-classifications';
import { JURIDICTIONS_EXECUTION } from './synthese-juridictions-execution';
import { LIBERTES_PUBLIQUES } from './synthese-libertes-publiques';
import { POLICE_JUDICIAIRE_ACTES } from './synthese-police-judiciaire';
import type { SyntheseTheme } from './syntheses-types';

/** Fiches synthèse thématiques hors catalogue des 46 fiches. */
export const SYNTHESES_THEMES: SyntheseTheme[] = [
  LIBERTES_PUBLIQUES,
  JURIDICTIONS_EXECUTION,
  CIRCONSTANCES_AGGRAVANTES,
  POLICE_JUDICIAIRE_ACTES,
  CLASSIFICATIONS,
];
