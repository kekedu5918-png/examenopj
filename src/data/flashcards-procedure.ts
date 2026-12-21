import type { Flashcard } from '@/data/flashcards-types';
import {
  GAV_AUDITION_LIBRE,
  GAV_AUTOTEST,
  GAV_COMPARATIF_GAV_AL,
  GAV_CONTROLE,
  GAV_DROITS,
  GAV_DUREES,
  GAV_FAITS_DISTINCTS,
  GAV_FOUILLE,
  GAV_MAJEUR_PROTEGE,
  GAV_MINEURS,
  GAV_MINEURS_DETAIL,
  GAV_OBJECTIFS_62_2,
  GAV_PIEGES,
  GAV_PLACEMENT,
  GAV_TIMELINE,
} from '@/data/gav-audition-libre';

/**
 * Cartes procédure et garde à vue, esprit Par cœur : délais, seuils,
 * autorités, sanctions. Sourcées des fiches du site (synthèse garde à vue
 * et audition libre, fondamentaux procédure) — rien d'inventé.
 * Recto : nom (question ou thème) + article. Verso : réponse dans `materiel`.
 * Lot utilité quotidienne, 19 décembre 2026.
 */
function proc(
  id: string,
  theme: number,
  nom: string,
  legal: string,
  reponse: string[],
  groupe = 'Procédure pénale',
): Flashcard {
  return {
    id,
    theme,
    domaine: 'Procédure pénale',
    categorie: groupe,
    categorieSlug: 'procedure-penale',
    groupe,
    nom,
    materiel: reponse,
    moral: '',
    legal,
  };
}

const GAV = 'Garde à vue et audition libre';

const droits: Flashcard[] = GAV_DROITS.map((d, i) =>
  proc(`fc-proc-droit-${i + 1}`, 11, `Garde à vue — ${d.droit} : délai, autorité, sanction ?`, `Art. ${d.article} C.P.P.`, [
    `**Délai :** ${d.delai}`,
    `**Autorité :** ${d.autorite}`,
    `**Sanction :** ${d.sanction}`,
    d.essentiel,
  ], GAV),
);

const durees: Flashcard[] = GAV_DUREES.map((d, i) =>
  proc(`fc-proc-duree-${i + 1}`, 11, `Durée de garde à vue — ${d['Régime']} ?`, 'Garde à vue et audition libre', [
    `**Durée :** ${d['Durée']}`,
    `**Autorité :** ${d['Autorité']}`,
    `**Condition :** ${d['Condition']}`,
  ], GAV),
);

const mineurs: Flashcard[] = GAV_MINEURS.map((m, i) =>
  proc(`fc-proc-mineur-${i + 1}`, 11, `Mineur ${m['Âge']} en garde à vue : mesure, avocat, médecin, seuil ?`, 'Garde à vue et audition libre', [
    `**Mesure :** ${m['Mesure']}`,
    `**Avocat :** ${m['Avocat']}`,
    `**Médecin :** ${m['Médecin']}`,
    `**Seuil :** ${m['Seuil']}`,
  ], GAV),
);

const autotest: Flashcard[] = GAV_AUTOTEST.map((t) =>
  proc(`fc-proc-test-${t.id}`, 11, t.question, 'Garde à vue et audition libre', [t.reponse], GAV),
);

const timeline: Flashcard[] = GAV_TIMELINE.map((t, i) =>
  proc(`fc-proc-temps-${i + 1}`, 11, `Garde à vue, repère ${t.moment} : que se passe-t-il ?`, 'Garde à vue et audition libre', [t.texte], GAV),
);

const comparatif: Flashcard[] = GAV_COMPARATIF_GAV_AL.map((c, i) =>
  proc(`fc-proc-comp-${i + 1}`, 11, `Garde à vue ou audition libre — ${c['Critère']} ?`, 'Art. 61-1 et 62-2 C.P.P.', [
    `**Garde à vue :** ${c['Garde à vue']}`,
    `**Audition libre :** ${c['Audition libre']}`,
  ], GAV),
);

const pieges: Flashcard[] = GAV_PIEGES.map((p, i) =>
  proc(`fc-proc-piege-${i + 1}`, 11, `Piège d'oral n°${i + 1} — garde à vue`, 'Garde à vue et audition libre', [p], GAV),
);

const gavDivers: Flashcard[] = [
  proc('fc-proc-placement', 11, 'Conditions du placement en garde à vue ?', 'Art. 62-2 C.P.P.', [
    GAV_PLACEMENT.essentiel,
    ...GAV_PLACEMENT.conditions,
  ], GAV),
  proc('fc-proc-objectifs', 11, 'Les 6 objectifs de l’art. 62-2 C.P.P. ?', 'Art. 62-2 C.P.P.', [
    ...GAV_OBJECTIFS_62_2,
    '**Un seul suffit**, ils ne sont pas cumulatifs.',
  ], GAV),
  proc('fc-proc-avis-magistrat', 11, 'Avis au magistrat lors du placement en garde à vue ?', 'Art. 63 C.P.P.', [
    GAV_PLACEMENT.avisMagistrat,
  ], GAV),
  proc('fc-proc-point-depart', 11, 'Point de départ du délai de garde à vue et imputations ?', 'Art. 63/III C.P.P.', [
    GAV_PLACEMENT.pointDepart,
  ], GAV),
  ...GAV_PLACEMENT.casLimites.map((c, i) =>
    proc(`fc-proc-limite-${i + 1}`, 11, `Cas limite de garde à vue n°${i + 1} ?`, 'Garde à vue et audition libre', [c], GAV),
  ),
  proc('fc-proc-al-essentiel', 11, 'Audition libre : définition et contrainte ?', 'Art. 61-1 C.P.P.', [
    GAV_AUDITION_LIBRE.essentiel,
  ], GAV),
  proc('fc-proc-al-droits', 11, 'Droits notifiés en audition libre ?', 'Art. 61-1 C.P.P.', [
    ...GAV_AUDITION_LIBRE.droits,
  ], GAV),
  proc('fc-proc-al-avocat', 11, 'Avocat en audition libre : carence, absence, entretien ?', 'Art. 61-1 C.P.P.', [
    GAV_AUDITION_LIBRE.avocat,
  ], GAV),
  proc('fc-proc-al-bascule', 11, 'Bascule audition libre → garde à vue : imputation du délai ?', 'Art. 61-1 et 63 C.P.P.', [
    GAV_AUDITION_LIBRE.bascule,
  ], GAV),
  proc('fc-proc-faits-distincts', 11, 'Audition en garde à vue sur des faits distincts ?', 'Art. 65 C.P.P.', [
    GAV_FAITS_DISTINCTS,
  ], GAV),
  proc('fc-proc-majeur-protege', 11, 'Majeur protégé en garde à vue : avis et sanction ?', 'Art. 706-112-1 C.P.P.', [
    GAV_MAJEUR_PROTEGE,
  ], GAV),
  ...GAV_CONTROLE.map((c, i) =>
    proc(`fc-proc-controle-${i + 1}`, 11, `Contrôle de la garde à vue n°${i + 1} ?`, 'Art. 41, 62-3, 64, 154 C.P.P.', [c], GAV),
  ),
  ...GAV_FOUILLE.map((c, i) =>
    proc(`fc-proc-fouille-${i + 1}`, 11, `Fouille et cellule en garde à vue n°${i + 1} ?`, 'Art. 63-7 C.P.P.', [c], GAV),
  ),
  ...GAV_MINEURS_DETAIL.map((c, i) =>
    proc(`fc-proc-mineur-detail-${i + 1}`, 11, `Mineur en garde à vue, règle n°${i + 1} ?`, 'Garde à vue et audition libre', [c], GAV),
  ),
];

/** Cadres d'enquête, action publique, instruction, nullités — fiches fondamentaux du site. */
const procedureGenerale: Flashcard[] = [
  proc('fc-proc-flagrance', 11, 'Enquête de flagrance : fondement et durée ?', 'Art. 53 et 67 C.P.P.', [
    'Crime ou délit flagrant, ou réputé flagrant : poursuite de la clameur publique, traces ou indices, ou réquisition du chef de maison.',
    'Durée : **8 jours**, prolongeable de 8 jours par le procureur si les investigations ne peuvent être différées et si l’infraction est punie d’au moins 5 ans d’emprisonnement.',
  ], 'Cadres et actes de police judiciaire'),
  proc('fc-proc-preliminaire', 11, 'Enquête préliminaire : durée maximale ?', 'Art. 75-3 C.P.P.', [
    '**2 ans** à compter du premier acte d’audition libre, de garde à vue ou de perquisition contre la personne, + **1 an** par décision écrite et motivée du procureur, puis + 1 an renouvelable une fois à titre exceptionnel : **5 ans maximum**.',
    'Criminalité organisée : 3 ans + 2 ans.',
  ], 'Cadres et actes de police judiciaire'),
  proc('fc-proc-perquisition-heures', 11, 'Perquisition au domicile : heures légales ?', 'Art. 59 C.P.P.', [
    'Entre **6 h et 21 h**, sauf réclamation de l’intérieur, exceptions prévues par la loi ou autorisation du JLD dans les cas dérogatoires.',
    'En enquête préliminaire : assentiment exprès et manuscrit de la personne, ou autorisation du JLD si peine ≥ 3 ans.',
  ], 'Cadres et actes de police judiciaire'),
  proc('fc-proc-controle-identite', 11, 'Contrôle d’identité : les 3 grandes familles de cas ?', 'Art. 78-2 C.P.P.', [
    '**Police judiciaire** (al. 2 à 6) : raisons plausibles de soupçonner une infraction, préparation d’un crime/délit, recherches judiciaires, violation d’obligations.',
    '**Sur réquisitions écrites du procureur** (al. 7) et **préventif** (al. 8) : atteinte à l’ordre public.',
    '**Zone frontière** (al. 9 à 17) : bande de 20 km, gares, ports et aéroports internationaux.',
  ], 'Cadres et actes de police judiciaire'),
  proc('fc-proc-verification-identite', 11, 'Vérification d’identité : durée et garanties ?', 'Art. 78-3 C.P.P.', [
    'Rétention sur place ou au local de police le temps strictement nécessaire, **4 h maximum**.',
    'Information du procureur, droit de faire prévenir une personne de son choix, procès-verbal.',
  ], 'Cadres et actes de police judiciaire'),
  proc('fc-proc-commission-rogatoire', 11, 'Commission rogatoire : qui la délivre, à qui, pour quoi ?', 'Art. 151 C.P.P.', [
    'Le **juge d’instruction** délègue des actes d’instruction à un OPJ (jamais un interrogatoire de la personne mise en examen, ni une confrontation avec elle).',
    'L’OPJ agit dans les limites de la commission, sous le contrôle du juge d’instruction.',
  ], 'Cadres et actes de police judiciaire'),
  proc('fc-proc-opportunite', 14, 'Opportunité des poursuites : qui décide, quelles issues ?', 'Art. 40-1 C.P.P.', [
    'Le **procureur de la République** apprécie les suites : poursuites, alternative aux poursuites, ou classement sans suite.',
    'La victime peut contester un classement par recours devant le procureur général, puis plainte avec constitution de partie civile.',
  ], 'Action publique et civile'),
  proc('fc-proc-prescription', 14, 'Prescription de l’action publique : délais de base ?', 'Art. 7 à 9 C.P.P.', [
    '**Crimes : 20 ans. Délits : 6 ans. Contraventions : 1 an**, sauf délais spéciaux plus longs.',
    'Le délai court en principe du jour de l’infraction ; il est interrompu par les actes de poursuite ou d’instruction.',
  ], 'Action publique et civile'),
  proc('fc-proc-crpc', 14, 'CRPC : nature et peine plafond ?', 'Art. 495-7 et s. C.P.P.', [
    'Comparution sur reconnaissance préalable de culpabilité : **forme de poursuite**, pas une alternative.',
    'Délits quelle que soit la peine encourue, sauf exceptions (atteintes à l’intégrité et agressions sexuelles punies de plus de 5 ans, mineurs, presse, homicide involontaire…).',
    'La personne reconnaît les faits, assistée d’un avocat ; le procureur propose une peine, le juge **homologue**.',
  ], 'Action publique et civile'),
  proc('fc-proc-composition-penale', 14, 'Composition pénale : champ et validation ?', 'Art. 41-2 C.P.P.', [
    '**Alternative aux poursuites** proposée par le procureur pour des délits punis d’amende ou d’emprisonnement ≤ 5 ans et des contraventions.',
    'Mesures acceptées par l’auteur, **validées par le président du tribunal** ; exécution = extinction de l’action publique.',
  ], 'Action publique et civile'),
  proc('fc-proc-mandats', 12, 'Les mandats de justice : lesquels, délivrés par qui ?', 'Art. 122 C.P.P.', [
    '**Comparution, amener, arrêt, recherche** : juge d’instruction. **Dépôt** : juge des libertés et de la détention.',
    'Le mandat d’arrêt et le mandat de recherche supposent un crime ou un délit puni d’emprisonnement.',
  ], 'Instruction et mandats'),
  proc('fc-proc-detention-provisoire', 12, 'Détention provisoire : qui décide, à quel stade ?', 'Art. 137 et s. C.P.P.', [
    'Mesure exceptionnelle décidée par le **JLD**, saisi par le juge d’instruction ou le procureur, après débat contradictoire.',
    'Subsidiaire au contrôle judiciaire et à l’assignation à résidence sous surveillance électronique.',
  ], 'Instruction et mandats'),
  proc('fc-proc-controle-judiciaire', 12, 'Échelle des mesures avant jugement ?', 'Art. 137 C.P.P.', [
    'Liberté de principe, puis **contrôle judiciaire**, puis **assignation à résidence sous surveillance électronique**, puis **détention provisoire** en dernier recours.',
  ], 'Instruction et mandats'),
  proc('fc-proc-nullite-171-802', 15, 'Nullités : articles 171 et 802, quel rôle pour chacun ?', 'Art. 171 et 802 C.P.P.', [
    '**Art. 171** : nullité en cas de violation d’une formalité substantielle prévue à peine de nullité ou d’une disposition substantielle d’ordre public.',
    '**Art. 802** : pas de nullité sans **grief** porté aux intérêts de la partie qui l’invoque, même pour une nullité textuelle — **sauf nullités d’ordre public**, exclues de cette exigence.',
  ], 'Nullités'),
  proc('fc-proc-mission-pj', 14, 'Mission de la police judiciaire ?', 'Art. 14 C.P.P.', [
    'Constater les infractions à la loi pénale, en rassembler les preuves et en rechercher les auteurs, tant qu’une information n’est pas ouverte.',
    'Information ouverte : exécuter les délégations du juge d’instruction et déférer à ses réquisitions.',
  ], 'Action publique et civile'),
];

export const flashcardsProcedure: Flashcard[] = [
  ...droits,
  ...durees,
  ...mineurs,
  ...autotest,
  ...timeline,
  ...comparatif,
  ...pieges,
  ...gavDivers,
  ...procedureGenerale,
];
