import { GRILLE_CONTROLE_METHODE_ORAL } from '@/data/methodo/grille-controle-methode-oral';
import type { CritereGrille, FamilleErreur } from '@/data/methodo/methodo-types';

import 'server-only';

/**
 * Oral — entraînement structuré (lot Méthodologie 5).
 * Sujets tirés avec minuteur de préparation de 40 minutes, grille
 * d'écoute sur 20, banque de questions types par famille, script
 * binôme de 20 minutes. Enregistrement de soi : composant client
 * `OralRecorder` (MediaRecorder du navigateur, rien n'est envoyé au
 * serveur) ; repli téléphone + grille si l'enregistrement navigateur
 * n'est pas disponible.
 */

export type SujetOral = {
  id: string;
  titre: string;
  enonce: string[];
  /** Points que le canevas de préparation doit couvrir. */
  attendusPreparation: string[];
  /**
   * Grille de contrôle de la méthode (checklist cochable, en plus de la
   * grille d'écoute /20) : les 8 points du chapeau un par un — dont le
   * retentissement et le rappel des faits motivant la saisine — et les
   * items critiques du canevas. Même grille pour tous les sujets.
   */
  grilleControleMethode: readonly string[];
};

export const SUJETS_ORAL: SujetOral[] = [
  {
    id: 'oral-pharmacie-nuit',
    titre: 'Le vol de nuit dans la pharmacie',
    enonce: [
      'À 3 h 40, l’alarme d’une pharmacie se déclenche. Sur place, la vitrine est brisée ; un homme est interpellé à 3 h 55 dans la réserve, un sac de médicaments et 600 € de caisse à ses pieds. Il est placé en garde à vue à 4 h 10 et demande un avocat.',
      'Tu appelles le procureur de permanence à 4 h 30 pour rendre compte et recueillir ses instructions.',
    ],
    attendusPreparation: [
      'Cadre : flagrance (délit en train de se commettre / temps très voisin), à annoncer dès le chapeau.',
      'Qualification : vol avec effraction (art. 311-1 et 311-4 du code pénal), dégradation de la vitrine discutée.',
      'Heures : interpellation 3 h 55, placement 4 h 10 — point de départ de la mesure.',
      'Demandes : poursuite des investigations, perquisition éventuelle, présentation.',
    ],
    grilleControleMethode: GRILLE_CONTROLE_METHODE_ORAL,
  },
  {
    id: 'oral-conducteur-fuite',
    titre: 'L’accident et la fuite',
    enonce: [
      'À 22 h 15, un piéton est percuté par un véhicule qui prend la fuite (ITT prévisible de plus de 3 mois). La plaque, relevée par un témoin, permet d’interpeller le conducteur à son domicile à 23 h 40 ; son alcootest est positif. Il est placé en garde à vue à 23 h 55.',
      'Tu rends compte au procureur le lendemain à 8 h 00, avant la demande de prolongation éventuelle.',
    ],
    attendusPreparation: [
      'Cadre à discuter honnêtement : flagrance ou préliminaire selon l’enchaînement des diligences — le jury attend la discussion, pas un réflexe.',
      'Qualifications : blessures involontaires avec circonstances (alcool), délit de fuite (art. L. 231-1 du code de la route).',
      'Délais : fin des premières 24 heures le lendemain à 23 h 40 — la prolongation se prépare dès ce compte rendu.',
      'Actes : dépistage et prélèvements, droits notifiés, victime et certificat médical.',
    ],
    grilleControleMethode: GRILLE_CONTROLE_METHODE_ORAL,
  },
  {
    id: 'oral-temoin-suspect',
    titre: 'Le témoin qui devient suspect',
    enonce: [
      'Dans une enquête préliminaire pour escroqueries en ligne, un « témoin » entendu librement reconnaît à mi-audition avoir lui-même créé deux des faux sites utilisés. Tu interromps l’audition.',
      'Tu appelles le procureur pour rendre compte de ce changement de situation et proposer la suite.',
    ],
    attendusPreparation: [
      'Le point central : bascule de statut, raisons plausibles de soupçonner, droits à notifier avant toute nouvelle question (art. 61-1 ou garde à vue selon la contrainte envisagée).',
      'Ce qui a été dit avant la bascule : le dire franchement, sans le maquiller.',
      'Demandes : régime d’audition proposé, perquisitions et réquisitions numériques envisagées.',
    ],
    grilleControleMethode: GRILLE_CONTROLE_METHODE_ORAL,
  },
  {
    id: 'oral-entrepot-c',
    titre: 'L’entrepôt de nuit (version orale)',
    enonce: [
      'Même affaire que le sujet écrit de calibration : vol avec effraction dans un entrepôt, un auteur interpellé en flagrance, un salarié complice identifié le lendemain par la vidéoprotection.',
      'Tu rends compte au procureur au moment où l’identification du salarié tombe : état de l’enquête, mesures en cours, suites proposées.',
    ],
    attendusPreparation: [
      'Rendre compte d’une enquête en cours : ce qui est établi, ce qui est en cours, ce qui reste à faire — dans cet ordre.',
      'Statuts : l’interpellé en garde à vue (heures), le salarié suspect à entendre (régime proposé et pourquoi).',
      'Scellés et pièces : les citer sans les détailler inutilement.',
    ],
    grilleControleMethode: GRILLE_CONTROLE_METHODE_ORAL,
  },
  {
    id: 'oral-violences-familiales',
    titre: 'Les violences au domicile',
    enonce: [
      'À 21 h 30, les voisins alertent : cris et coups dans l’appartement du dessus. Sur place, une femme présente des traces de coups (ITT à déterminer), son conjoint, alcoolisé, reconnaît « une dispute » et nie les coups. Deux enfants sont présents.',
      'Tu appelles le procureur à 22 h 15 : mesures prises, protection de la victime et des enfants, sort du conjoint.',
    ],
    attendusPreparation: [
      'Mesures de protection d’abord : victime (examen médical, mise en sécurité), enfants (signalement et mesures prévues par le texte).',
      'Qualifications : violences volontaires par conjoint (art. 222-13 du code pénal, aggravante du lien), ITT à confirmer par certificat.',
      'Sort du conjoint : garde à vue motivée (art. 62-2) ou audition libre — choisir et justifier.',
    ],
    grilleControleMethode: GRILLE_CONTROLE_METHODE_ORAL,
  },
  {
    id: 'oral-stupefiants-vehicule',
    titre: 'Les stupéfiants dans le véhicule',
    enonce: [
      'Lors d’un contrôle routier à 18 h 20, 480 g de résine de cannabis et une balance sont découverts sous le siège d’un véhicule. Le conducteur, 24 ans, dit transporter « pour un ami ». Il est placé en garde à vue à 18 h 45.',
      'Tu rends compte au procureur à 20 h 00 : cadre du contrôle et de la fouille, qualification envisagée, suites proposées.',
    ],
    attendusPreparation: [
      'Régularité du contrôle et de la fouille du véhicule : fondement et conditions, sans réciter hors sujet.',
      'Qualifications : détention et transport de stupéfiants (art. 222-37 du code pénal) ; l’offre ou la cession à discuter selon les éléments, pas à affirmer.',
      'Suites : exploitation du téléphone (cadre et autorisations), perquisition éventuelle, présentation.',
    ],
    grilleControleMethode: GRILLE_CONTROLE_METHODE_ORAL,
  },
];

export type QuestionJury = {
  id: string;
  famille: FamilleErreur;
  question: string;
  /** Ce qu'une bonne réponse contient — Premium, après l'essai de réponse. */
  attendu: string;
};

export const BANQUE_QUESTIONS: QuestionJury[] = [
  { id: 'q-cadre-1', famille: 'cadre', question: 'Pourquoi êtes-vous en flagrance, et pas en préliminaire ?', attendu: 'Le critère précis de l’article 53 qui s’applique aux faits (temps très voisin, clameur, traces fraîches), appliqué aux heures du sujet — pas la liste complète des critères.' },
  { id: 'q-cadre-2', famille: 'cadre', question: 'À quel moment votre cadre aurait-il pu basculer, et qu’est-ce que cela aurait changé ?', attendu: 'Un moment identifié, et au moins deux conséquences concrètes (perquisition, assentiment, délais).' },
  { id: 'q-droits-1', famille: 'droits', question: 'Quels droits avez-vous notifiés, et à quel moment exactement ?', attendu: 'Les droits de l’article 63-1 (ou 61-1 selon le régime), avec l’heure de notification et les demandes exprimées.' },
  { id: 'q-droits-2', famille: 'droits', question: 'L’avocat a été demandé à 8 h 25 et arrive à 9 h 10. Que faites-vous entre-temps ?', attendu: 'Pas d’audition sur les faits avant l’entretien ; les autres diligences (avis, constatations) peuvent avancer ; tout est tracé au PV.' },
  { id: 'q-delais-1', famille: 'delais', question: 'À quelle heure se termine la première période de garde à vue ?', attendu: 'Une heure calculée depuis l’interpellation, donnée sans hésitation. C’est la question où l’approximation coûte le plus cher.' },
  { id: 'q-delais-2', famille: 'delais', question: 'Vous voulez une prolongation : à qui, sous quelle forme, et pour quoi faire ?', attendu: 'Procureur, autorisation écrite et motivée, et des diligences précises à accomplir pendant la prolongation — pas « pour continuer l’enquête ».' },
  { id: 'q-qualif-1', famille: 'qualifications-voisines', question: 'Pourquoi un vol aggravé et pas une extorsion ?', attendu: 'Le critère de distinction (soustraction vs remise sous contrainte) appliqué aux faits en deux phrases.' },
  { id: 'q-qualif-2', famille: 'qualifications-voisines', question: 'Votre complice présumé : qu’est-ce qui prouve qu’il connaissait le projet ?', attendu: 'Des éléments de fait (messages, rémunération, présence organisée), pas une intuition.' },
  { id: 'q-suites-1', famille: 'avis', question: 'Concrètement, qu’est-ce que vous me demandez ?', attendu: 'Une ou deux demandes précises (prolongation, présentation, acte à autoriser) — le candidat propose, le magistrat décide.' },
  { id: 'q-suites-2', famille: 'scelles', question: 'Où sont les objets saisis, et sous quelle forme ?', attendu: 'Scellés numérotés, inventaire au PV, lieu de conservation : la chaîne de traçabilité en une phrase.' },
  { id: 'q-statuts-1', famille: 'statuts', question: 'Pourquoi cette personne est-elle entendue librement plutôt qu’en garde à vue ?', attendu: 'Le choix est justifié (pas de contrainte nécessaire, personne déférant à la convocation) — la garde à vue n’est pas un automatisme.' },
  { id: 'q-oral-1', famille: 'oral', question: 'Reformulez-moi votre demande en une phrase.', attendu: 'Une phrase. Si la réponse repart pour deux minutes, la posture orale est le chantier — pas les connaissances.' },
];

/**
 * Grille d'écoute de l'oral, sur 20 — grille d'écoute alignée sur la fiche
 * de formation (compte rendu téléphonique au parquet) ; seul le barème
 * chiffré est reconstruit, le jury ne publiant pas le sien.
 */
export const GRILLE_ORAL: CritereGrille[] = [
  { critere: 'Chapeau (identité, service, affaire, objet de l’appel)', points: 3, attendu: 'Complet en 20 à 30 secondes.' },
  { critere: 'Faits chronologiques, sans digression', points: 3, attendu: 'L’histoire tient en 3 minutes, heures à l’appui.' },
  { critere: 'Qualifications avec articles', points: 4, attendu: 'Chaque qualification est nommée et sourcée.' },
  { critere: 'Cadre et régularité des actes', points: 4, attendu: 'Cadre justifié, droits et avis tracés.' },
  { critere: 'Délais maîtrisés', points: 3, attendu: 'Point de départ et échéances donnés sans hésitation.' },
  { critere: 'Demandes au magistrat et réponses aux questions', points: 3, attendu: 'Demandes précises ; réponses courtes, sans bluff.' },
];

export const SCRIPT_BINOME = {
  titre: 'Script binôme — jouer le magistrat en 20 minutes',
  dureeMinutes: 20,
  etapes: [
    'Minute 0-2 : le binôme tire un sujet au sort et le lit en silence. Le candidat ne le découvre qu’au lancement du minuteur de préparation (40 min, ou 10 min en version courte d’entraînement hebdomadaire).',
    'Pendant la préparation, le binôme prépare 4 questions : 2 dans la banque de questions (familles différentes), 2 libres sur le sujet.',
    'Minute 0-5 de l’épreuve : exposé du candidat, sans interruption. Le binôme note, grille d’écoute en main, chaque heure ou article manquant.',
    'Minute 5-15 : questions. Le binôme reste dans son rôle : courtois, précis, sans aider. Une relance maximum par question.',
    'Minute 15-20 : débrief grille en main — d’abord les points tenus, puis les deux fautes les plus coûteuses, puis l’exercice de remédiation choisi ensemble.',
    'Règle d’or : le binôme ne corrige jamais pendant l’exposé. Comme le vrai jury, il écoute, puis il demande.',
  ],
};

export const PROTOCOLE_ENREGISTREMENT = [
  'Option 1 — enregistreur du site : le module d’oral propose un enregistrement audio dans le navigateur (MediaRecorder). L’enregistrement reste sur l’appareil, rien n’est envoyé ni conservé côté serveur : réécoute-le avec la grille d’écoute, puis supprime-le.',
  'Option 2 — téléphone : si le navigateur ne permet pas l’enregistrement, utilise le dictaphone du téléphone, posé à un mètre, et réécoute avec la même grille.',
  'Dans les deux cas : un seul critère par réécoute. Première écoute pour les faits et les heures, deuxième pour les qualifications, troisième pour la posture (débit, phrases terminées, demandes nettes).',
];
