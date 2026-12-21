/**
 * Nature (crime / délit / contravention) par article, extraite des tableaux
 * « QUALIFICATION / CLASSIFICATION » des fascicules du repo
 * (reference/audit/fascicules/F01.txt à F07.txt, ligne SIMPLE de chaque fiche).
 * Aucune nature devinée : un article absent de cette carte et des overrides
 * ci-dessous reste « à vérifier » dans l'interface.
 */
export type InfractionNatureValue = 'crime' | 'delit' | 'contravention';

export const NATURE_BY_ARTICLE: Record<string, InfractionNatureValue> = {
  '221-1': 'crime',
  '221-18': 'delit',
  '221-19': 'delit',
  '221-20': 'delit',
  '221-5': 'crime',
  '221-6': 'delit',
  '222-1': 'crime',
  '222-14-2': 'delit',
  '222-15-1': 'delit',
  '222-16': 'delit',
  '222-17': 'delit',
  '222-18': 'delit',
  '222-19': 'delit',
  '222-20-1': 'delit',
  '222-23': 'crime',
  '222-23-3': 'crime',
  '222-27': 'delit',
  '222-29-1': 'delit',
  '222-30-1': 'delit',
  '222-32': 'delit',
  '222-33': 'delit',
  '222-34': 'crime',
  '222-35': 'crime',
  '222-36': 'delit',
  '222-37': 'delit',
  '222-38': 'delit',
  '222-52': 'delit',
  '222-54': 'delit',
  '223-1': 'delit',
  '223-1-1': 'delit',
  '223-15-2': 'delit',
  '223-3': 'delit',
  '223-6': 'delit',
  '224-1': 'crime',
  '225-10': 'delit',
  '225-12-1': 'delit',
  '225-13': 'delit',
  '225-14': 'delit',
  '225-17': 'delit',
  '225-2': 'delit',
  '225-4-1': 'delit',
  '225-4-10': 'delit',
  '225-5': 'delit',
  '225-6': 'delit',
  '226-1': 'delit',
  '226-10': 'delit',
  '226-13': 'delit',
  '226-15': 'delit',
  '226-2-1': 'delit',
  '226-3-1': 'delit',
  '226-4': 'delit',
  '226-8': 'delit',
  '227-15': 'delit',
  '227-17': 'delit',
  '227-18': 'delit',
  '227-19': 'delit',
  '227-21': 'delit',
  '227-22': 'delit',
  '227-22-1': 'delit',
  '227-23': 'delit',
  '227-24': 'delit',
  '227-25': 'delit',
  '227-27': 'delit',
  '227-3': 'delit',
  '227-4-2': 'delit',
  '227-4-3': 'delit',
  '227-5': 'delit',
  '227-6': 'delit',
  '227-7': 'delit',
  '227-8': 'delit',
  '311-3': 'delit',
  '312-1': 'delit',
  '312-10': 'delit',
  '312-12-1': 'delit',
  '313-1': 'delit',
  '313-5': 'delit',
  '314-1': 'delit',
  '321-1': 'delit',
  '321-6': 'delit',
  '324-1': 'delit',
  '322-1': 'delit',
  '322-11-1': 'delit',
  '322-12': 'delit',
  '322-13': 'delit',
  '322-14': 'delit',
  '322-3-1': 'delit',
  '322-5': 'delit',
  '322-6': 'delit',
  '322-6-1': 'delit',
  '323-1': 'delit',
  '323-2': 'delit',
  '323-3': 'delit',
  '432-10': 'delit',
  '432-11': 'delit',
  '432-7': 'delit',
  '432-8': 'delit',
  '432-9': 'delit',
  '433-10': 'delit',
  '433-3': 'delit',
  '433-5': 'delit',
  '433-7': 'delit',
  '434-1': 'delit',
  '434-10': 'delit',
  '434-13': 'delit',
  '441-2': 'delit',
  '441-4': 'delit',
  '441-5': 'delit',
  '441-6': 'delit',
  '441-7': 'delit',
  '450-1': 'delit',
  'L.221-2': 'delit',
  'L.233-1': 'delit',
  'L.233-2': 'delit',
  'L.234-1': 'delit',
  'L.234-8': 'delit',
  'L.235-1': 'delit',
  'L.235-3': 'delit',
  'L.236-1': 'delit',
  'L.236-2': 'delit',
  'L.317-2': 'delit',
  'L.317-8': 'delit',
  'L.324-2': 'delit',
  'L.3421-1': 'delit',
  'L.3421-4': 'delit',
  'L.413-1': 'delit',
  'R.234-1': 'contravention',
  'R.635-1': 'contravention',
};

/**
 * Fiches dont l'article principal n'a pas de ligne SIMPLE dans les tableaux
 * des fascicules, classées depuis leur section répression du fascicule ou
 * des sources du repo (peine d'emprisonnement = délit, réclusion = crime,
 * amende de classe = contravention). Clé : id catalogue.
 */
export const NATURE_BY_ID: Record<string, InfractionNatureValue> = {
  // Réclusion à perpétuité (aggravation 221-3, tableau empoisonnement F01).
  'f01-p1-r1': 'crime',
  // 15 ans de réclusion (tableau violences F01).
  'f01-p1-r4': 'crime',
  // Viol : répression 222-23-3, crime (tableau F01).
  'f01-p1-r33': 'crime',
  'f01-p1-r34': 'crime',
  // Emprisonnement dans les tableaux répression F01.
  'f01-p1-r5': 'delit', // 222-9 : 10 ans d'emprisonnement
  'f01-p1-r6': 'delit', // 222-11 : 3 ans
  'f01-p1-r21': 'delit', // 222-20 : 1 an
  'f01-p1-r23': 'delit', // 222-14 : délits selon ITT (crime seulement en mutilation/mort aggravées)
  'f01-p1-r8': 'delit', // 222-14 al. 6 : délit selon ITT (crime seulement en mutilation/mort)
  'f01-p1-r24': 'delit', // 222-14-1 : délit ITT ≤ 8 j, 10 ans (crime au-delà selon le résultat)
  'f01-p1-r26': 'delit', // 222-14-5 : 5 ans
  'f01-p1-r32': 'delit', // 222-19-1 : 3 ans (aggravée conducteur)
  'f01-p1-r35': 'delit', // 222-29 : 7 ans
  'f01-p1-r36': 'delit', // 222-29-2 : 10 ans
  'f01-p1-r37': 'delit', // 222-29-3 : 10 ans
  'f01-p1-r40': 'delit', // 222-33-3 al. 2 : 5 ans
  'f01-p2-d-r4': 'delit', // 226-4-1 : 1 an
  'f02-stad-r4': 'delit', // 323-4 : peines des infractions STAD, emprisonnement
  'f02-contrefacon-r0': 'delit', // L.163-3 C.M.F. : 5 ans
  'f03-circulation-r6': 'delit', // refus de vérifications : « c'est le délit de refus… » (infractions à la circulation routière)
  'f04-etat-r7': 'delit', // 432-12 : 5 ans (synthèse du repo)
  'f04-etat-r8': 'delit', // 432-15 : 10 ans (synthèse du repo)
  'f04-etat-r14': 'delit', // 433-17 : 1 an (synthèse du repo)
  'f04-etat-r17': 'delit', // 441-1 : 3 ans
  'f05-stupefiants-r7': 'delit', // 222-39 : 5 ans
  'f06-mineurs-r10': 'delit', // 227-18-1 : 7 ans
  'f06-mineurs-r17': 'delit', // 227-28-3 : 3 ans (7 ans si crime visé)
  // Contravention de 5e classe (intitulé de la fiche, art. R.625-2).
  'f01-p1-r20': 'contravention',
};

/**
 * Fiches volontairement sans nature unique, affichées « Nature variable » :
 * - f01-p1-r7 : sans ITT = contravention R.624-1, ITT ≤ 8 j = contravention R.625-1, aggravée = délit 222-13.
 * - f01-p1-r9 : administration de substances, peine selon le résultat (renvoi violences).
 * - f01-p1-r39 : enregistrement d'images de violences, « CRIME ou DÉLIT » selon
 *   l'infraction principale (tableau F01).
 * - f04-etat-r6 (trafic d'influence actif, art. 433-1 depuis la correction
 *   d'exactitude du 21/12/2026) et f04-etat-r10 (433-3-1) : nature non
 *   déduite automatiquement, affichée « Nature variable ».
 */
export const NATURE_MIXTE_IDS: ReadonlySet<string> = new Set([
  'f01-p1-r7',
  'f01-p1-r9',
  'f01-p1-r39',
  'f04-etat-r6',
  'f04-etat-r10',
]);
