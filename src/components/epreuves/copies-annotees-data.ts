import type { CopieAnnotee } from './copies-annotees-types';

import 'server-only';

/**
 * Copies annotées fictives, une par épreuve, intégrées aux méthodologies
 * Premium. Elles montrent concrètement ce qu'un correcteur ou un jury
 * sanctionne ou valorise, avec reformulation attendue, puis des exercices
 * courts de méthodologie corrigés après réponse. Contenu synthétique,
 * rédigé à partir des matières des cours de formation ; aucun code
 * interne visible, aucun quantum de peine affirmé.
 */
export const COPIES_ANNOTEES: CopieAnnotee[] = [
  {
    epreuve: 'epreuve-1',
    titre: 'Copie annotée — Épreuve 1 : qualifier sans confondre escroquerie et abus de confiance',
    contexte:
      'Extrait fictif d’une copie d’entraînement sur un faux artisan ayant obtenu un acompte par tromperie, puis détourné un outil confié par un voisin. Annotations de correcteur, comme en marge de copie.',
    noteIndicative: 'Copie d’entraînement notée 11/20 en l’état : qualifications justes, mais démonstration incomplète.',
    extraits: [
      {
        texte:
          '« Karim a volé les 4 000 euros de Mme L., puisqu’il les a gardés sans faire les travaux. »',
        annotation: {
          type: 'erreur',
          titre: 'Mauvaise qualification dès la première phrase',
          commentaire:
            'Il n’y a pas vol : aucune soustraction, Mme L. a remis le chèque. La remise obtenue par tromperie relève de l’escroquerie (art. 313-1 du code pénal). Une qualification fausse en ouverture coûte cher, même si la suite est juste.',
          reformulation:
            '« Les faits commis au préjudice de Mme L. relèvent de l’escroquerie, article 313-1 du code pénal : tromperie par fausse qualité et manœuvres frauduleuses, remise des fonds déterminée par cette tromperie, préjudice. »',
        },
      },
      {
        texte:
          '« Il s’est présenté comme chef d’équipe certifié, en tenue au logo de l’entreprise, avec une fausse attestation d’assurance et un devis fabriqué, en invoquant une urgence. Mme L., convaincue, lui a remis un chèque de 4 000 euros. »',
        annotation: {
          type: 'point-fort',
          titre: 'Élément matériel enchaîné dans le bon ordre',
          commentaire:
            'Tromperie, puis remise déterminée par la tromperie, puis préjudice : c’est l’ordre attendu. Le candidat montre aussi ce qui dépasse le simple mensonge : fausse qualité corroborée par des éléments extérieurs.',
        },
      },
      {
        texte: '« Pour la perceuse du voisin, c’est aussi une escroquerie, car Karim a menti. »',
        annotation: {
          type: 'erreur',
          titre: 'Frontière escroquerie / abus de confiance manquée',
          commentaire:
            'Le voisin a remis l’outil librement, à charge de le restituer : la remise n’a pas été obtenue par tromperie. Le détournement postérieur relève de l’abus de confiance (art. 314-1 du code pénal). C’est la distinction centrale du sujet.',
          reformulation:
            '« La perceuse a été remise à titre précaire, à charge de restitution ; son détournement constitue un abus de confiance, article 314-1 du code pénal. »',
        },
      },
      {
        texte:
          '« Mme L. a 78 ans, donc la circonstance aggravante de vulnérabilité est automatiquement retenue, et Karim encourt une peine très lourde. »',
        annotation: {
          type: 'methode',
          titre: 'Aggravante affirmée sans démonstration, peine récitée',
          commentaire:
            'L’âge seul ne suffit pas : il faut une particulière vulnérabilité, apparente ou connue de l’auteur, établie au dossier. Et un quantum de peine affirmé sans certitude ne rapporte rien. La discussion motivée vaut mieux que l’affirmation.',
          reformulation:
            '« La circonstance aggravante de l’article 313-2 du code pénal peut être discutée : Mme L. vit seule et Karim a exploité une prétendue urgence ; encore faut-il établir une particulière vulnérabilité connue de l’auteur, ce que le dossier ne démontre pas à lui seul. »',
        },
      },
    ],
    exercices: [
      {
        id: 'e1-ex1',
        question:
          'Une victime remet volontairement de l’argent après avoir été trompée par une fausse qualité et de faux documents. Quelle qualification ?',
        choix: ['Vol (art. 311-1 du code pénal)', 'Escroquerie (art. 313-1 du code pénal)', 'Abus de confiance (art. 314-1 du code pénal)'],
        bonneReponse: 1,
        explication:
          'Remise déterminée par la tromperie : escroquerie. Pas de soustraction, donc pas de vol ; la remise n’est pas régulière, donc pas d’abus de confiance.',
      },
      {
        id: 'e1-ex2',
        question:
          'Un outil est confié à charge de le restituer, puis revendu par le détenteur. Quelle qualification ?',
        choix: ['Abus de confiance (art. 314-1 du code pénal)', 'Escroquerie (art. 313-1 du code pénal)', 'Recel (art. 321-1 du code pénal)'],
        bonneReponse: 0,
        explication:
          'Remise précaire régulière, puis détournement : abus de confiance. Le recel concerne celui qui reçoit la chose en sachant son origine frauduleuse.',
      },
      {
        id: 'e1-ex3',
        question: 'Devant une circonstance aggravante envisageable mais non établie au dossier, que fait une bonne copie ?',
        choix: [
          'Elle l’affirme, le correcteur apprécie la fermeté',
          'Elle la passe sous silence pour ne pas se tromper',
          'Elle la signale, la discute et dit ce qui manque pour l’établir',
        ],
        bonneReponse: 2,
        explication:
          'La discussion motivée rapporte les points : piste signalée, conditions rappelées, élément manquant identifié, conclusion prudente.',
      },
    ],
    aRetravailler: [
      'Démontrer chaque fait dans l’ordre de la copie : élément matériel contextualisé, élément moral, puis la phrase légale PRQC avec l’article exact.',
      'Enchaîner élément matériel puis élément moral, dans l’ordre du texte.',
      'Distinguer les infractions voisines au lieu de les empiler.',
      'Discuter les aggravantes, ne jamais réciter une peine incertaine.',
    ],
  },
  {
    epreuve: 'epreuve-2',
    titre: 'Copie annotée — Épreuve 2 : tenir le cadre préliminaire jusqu’au bout',
    contexte:
      'Extrait fictif d’une articulation de procédure et d’un procès-verbal de perquisition, dans une enquête ouverte trois semaines après les faits. Annotations de correcteur, comme en marge de copie.',
    noteIndicative: 'Copie d’entraînement notée 10/20 en l’état : actes présents, cadre juridique fragile.',
    extraits: [
      {
        texte:
          '« PV 01 — 2 mars, 10 h 00, OPJ : plainte de Mme L. Enquête de flagrant délit ouverte, articles 53 et suivants du code de procédure pénale. »',
        annotation: {
          type: 'erreur',
          titre: 'Flagrance impossible : les faits datent de trois semaines',
          commentaire:
            'L’infraction ne vient pas de se commettre et l’auteur n’est pas désigné par la clameur publique. Le cadre est l’enquête préliminaire (art. 75 du code de procédure pénale). Se tromper de cadre fragilise tous les actes qui suivent.',
          reformulation:
            '« PV 01 — 2 mars, 10 h 00, OPJ : audition et plainte de Mme L. ; enquête préliminaire, article 75 du code de procédure pénale, la flagrance étant exclue, les faits datant du 9 février. »',
        },
      },
      {
        texte:
          '« PV 08 — 12 mars, 9 h 00 : notification des droits en audition libre du suspect, article 61-1 du code de procédure pénale ; PV 09 — 9 h 15 : audition libre. »',
        annotation: {
          type: 'point-fort',
          titre: 'Suspect traité comme suspect, droits avant les questions',
          commentaire:
            'Le candidat ne fait pas semblant d’entendre un témoin : qualification soupçonnée, droit de quitter les lieux, silence, avocat. C’est exactement ce que le correcteur cherche.',
        },
      },
      {
        texte:
          '« PV 14 — 12 mars, 15 h 00 : perquisition au domicile du gardé à vue, en sa présence. Découverte d’une tenue de travail et de faux documents, placés sous scellés. »',
        annotation: {
          type: 'erreur',
          titre: 'Perquisition préliminaire sans assentiment ni autorisation mentionnés',
          commentaire:
            'En enquête préliminaire, la perquisition suppose l’assentiment exprès et écrit de l’occupant ou, à défaut, l’autorisation du juge des libertés et de la détention (art. 76 du code de procédure pénale). Ne pas l’écrire, c’est exposer l’acte à la nullité.',
          reformulation:
            '« PV 14 — 12 mars, 15 h 00 : perquisition au domicile, vu le refus exprès d’assentiment acté au PV 12 et l’ordonnance d’autorisation du juge des libertés et de la détention annexée, article 76 du code de procédure pénale, en présence constante et effective de l’occupant gardé à vue. »',
        },
      },
      {
        texte:
          '« Garde à vue notifiée à 10 h 30 pour 24 heures, soit jusqu’au lendemain 10 h 30. »',
        annotation: {
          type: 'methode',
          titre: 'Point de départ du délai faux',
          commentaire:
            'La garde à vue prolonge immédiatement l’audition libre commencée à 9 h 00 : le délai court depuis 9 h 00. Une heure et demie d’erreur sur le point de départ est un classique piège de nullité.',
          reformulation:
            '« Placement en garde à vue notifié à 10 h 30, prenant effet à compter de 9 h 00, heure du début de l’audition libre immédiatement précédente ; délai initial expirant le lendemain à 9 h 00. »',
        },
      },
    ],
    exercices: [
      {
        id: 'e2-ex1',
        question: 'Plainte déposée trois semaines après les faits, auteur inconnu au départ : quel cadre d’enquête ?',
        choix: [
          'Flagrant délit (art. 53 du code de procédure pénale)',
          'Enquête préliminaire (art. 75 du code de procédure pénale)',
          'Commission rogatoire, d’office',
        ],
        bonneReponse: 1,
        explication:
          'Pas d’infraction qui vient de se commettre ni de clameur publique : enquête préliminaire, sous le contrôle du procureur de la République.',
      },
      {
        id: 'e2-ex2',
        question: 'En enquête préliminaire, le suspect refuse l’assentiment à la perquisition de son domicile. Que faut-il ?',
        choix: [
          'Passer outre, il est en garde à vue',
          'Renoncer définitivement à toute perquisition',
          'L’autorisation du juge des libertés et de la détention, si les conditions légales sont réunies (art. 76)',
        ],
        bonneReponse: 2,
        explication:
          'Assentiment exprès et écrit ou autorisation du juge des libertés et de la détention saisi par le procureur : sans l’un ni l’autre, l’acte est irrégulier.',
      },
      {
        id: 'e2-ex3',
        question:
          'Audition libre de 9 h 00 à 10 h 30, puis garde à vue dans le prolongement immédiat. Le délai de garde à vue court depuis…',
        choix: ['10 h 30, heure de notification', '9 h 00, début de l’audition libre', 'L’arrivée au service'],
        bonneReponse: 1,
        explication:
          'Quand la garde à vue prolonge immédiatement l’audition libre, le décompte commence au début de l’audition libre.',
      },
    ],
    aRetravailler: [
      'Justifier le cadre dès la saisine et ne plus en changer sans le dire.',
      'Une cartouche par acte : date, heure, qualité du rédacteur, objet, apport.',
      'Écrire les formes qui protègent l’acte : assentiment, autorisation, présence, scellés.',
      'Vérifier chaque délai à partir de son vrai point de départ.',
    ],
  },
  {
    epreuve: 'epreuve-3',
    titre: 'Copie annotée — Épreuve 3 : exposé oral et bascule du témoin devenu suspect',
    contexte:
      'Transcription fictive d’un début d’exposé oral devant le jury, sur un témoin qui reconnaît en audition avoir connu la destination frauduleuse de documents. Annotations du jury, comme en débriefing.',
    noteIndicative: 'Prestation d’entraînement évaluée 11/20 en l’état : structurée, mais bascule de statut floue.',
    extraits: [
      {
        texte:
          '« Monsieur le procureur, Monsieur le commissaire, brigadier-chef MARCHAND, officier de police judiciaire à Nantes. Enquête préliminaire pour escroquerie et faux, sur plainte de Mme L. Je suivrai trois temps : faits et qualification, déroulé des actes, suites. »',
        annotation: {
          type: 'point-fort',
          titre: 'Chapeau complet en vingt secondes',
          commentaire:
            'Identité, qualité, service, qualification, cadre, saisine, plan : le jury sait où il va. C’est la trame attendue, elle rassure avant même le fond.',
        },
      },
      {
        texte:
          '« J’ai entendu le frère comme témoin. Quand il a reconnu savoir à quoi servaient les documents, je lui ai posé encore quelques questions pour verrouiller, puis je lui ai notifié ses droits. »',
        annotation: {
          type: 'erreur',
          titre: 'Questions après la bascule, avant les droits',
          commentaire:
            'Dès l’apparition de raisons plausibles de soupçonner le témoin, l’audition comme témoin cesse : aucune question sur les faits avant la notification des droits de suspect (art. 61-1 du code de procédure pénale) ou le placement en garde à vue. « Verrouiller » ainsi fragilise les déclarations.',
          reformulation:
            '« À 9 h 40, dès sa reconnaissance, j’arrête l’audition comme témoin, je lui notifie ses droits de suspect en audition libre, article 61-1, et je n’aborde les faits qu’ensuite. L’heure de la bascule est actée au procès-verbal. »',
        },
      },
      {
        texte: '« Il voulait partir, donc je l’ai placé en garde à vue pour qu’il reste. »',
        annotation: {
          type: 'methode',
          titre: 'Garde à vue de commodité, non motivée',
          commentaire:
            'En audition libre, le suspect peut quitter les lieux ; son refus de répondre ne justifie pas à lui seul une garde à vue. Celle-ci suppose l’unique moyen de parvenir à un objectif de l’article 62-2 du code de procédure pénale, énoncé concrètement.',
          reformulation:
            '« Son refus de répondre ne suffit pas ; je ne le place en garde à vue que si elle est l’unique moyen d’empêcher une concertation avec son frère ou la disparition des fichiers, motifs que j’énonce au procès-verbal. »',
        },
      },
      {
        texte:
          '« Pour la suite, je propose la transmission au parquet avec les qualifications pour chacun des frères, et je me tiens à vos instructions. »',
        annotation: {
          type: 'point-fort',
          titre: 'Suites proposées sans décider à la place du magistrat',
          commentaire:
            'Le candidat propose, hiérarchise et laisse la décision au parquet : posture exactement attendue d’un officier de police judiciaire devant le jury.',
        },
      },
    ],
    exercices: [
      {
        id: 'e3-ex1',
        question: 'En cours d’audition, un témoin reconnaît des faits qui le rendent suspect. Premier réflexe ?',
        choix: [
          'Finir les questions en cours, puis notifier les droits',
          'Arrêter l’audition comme témoin et notifier les droits de suspect avant toute question sur les faits',
          'Le placer automatiquement en garde à vue',
        ],
        bonneReponse: 1,
        explication:
          'La bascule est immédiate : audition libre de suspect (art. 61-1) ou garde à vue motivée (art. 62-2), mais plus aucune question sur les faits sans droits notifiés.',
      },
      {
        id: 'e3-ex2',
        question: 'Un suspect en audition libre veut partir et se taire. Que peut-on faire ?',
        choix: [
          'Le retenir jusqu’à la fin des questions',
          'Le laisser partir, sauf garde à vue motivée par un objectif de l’article 62-2',
          'Le placer en garde à vue pour son silence',
        ],
        bonneReponse: 1,
        explication:
          'Droit de quitter les lieux et droit au silence en audition libre ; la garde à vue ne se motive jamais par le seul silence.',
      },
      {
        id: 'e3-ex3',
        question: 'Quelle structure d’exposé le jury attend-il ?',
        choix: [
          'Récit chronologique détaillé, qualification à la fin si le temps le permet',
          'Chapeau, déroulé circonstancié, suites judiciaires',
          'Qualifications d’abord, faits seulement sur questions du jury',
        ],
        bonneReponse: 1,
        explication:
          'Chapeau (identité, qualification, cadre, saisine), déroulé des actes avec leurs bases légales, suites proposées : la trame en trois temps.',
      },
    ],
    aRetravailler: [
      'Chapeau complet et annoncé : identité, qualification, cadre, plan.',
      'Nommer l’heure et le déclencheur de chaque changement de statut.',
      'Motiver chaque mesure de contrainte par son objectif légal concret.',
      'Proposer les suites, laisser décider le magistrat, reformuler les instructions.',
    ],
  },
];

export function getCopieAnnotee(epreuve: CopieAnnotee['epreuve']): CopieAnnotee {
  const copie = COPIES_ANNOTEES.find((c) => c.epreuve === epreuve);
  if (!copie) throw new Error(`Copie annotée introuvable : ${epreuve}`);
  return copie;
}
