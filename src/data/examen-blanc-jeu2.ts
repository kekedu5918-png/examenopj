import type { ExamenBlancSujet } from '@/data/examen-blanc-types';
import { GRILLE_CONTROLE_METHODE_ORAL } from '@/data/methodo/grille-controle-methode-oral';

import 'server-only';

/**
 * Deuxième jeu d'examen blanc — sujets fictifs d'entraînement, rédigés à
 * partir des matières des cours de formation (atteintes aux biens :
 * escroquerie, abus de confiance, recel, faux ; cadres d'enquête :
 * enquête préliminaire, audition libre, garde à vue, perquisition).
 * Aucun quantum de peine n'est exigé ni affirmé dans les corrigés :
 * la qualification motivée prime, les peines restent une référence
 * secondaire. Ce module est serveur uniquement : il ne doit jamais être
 * importé par un composant client (voir premium-server-lock.test.ts).
 */
export const EXAMEN_BLANC_JEU2_SUJETS: ExamenBlancSujet[] = [
  {
    id: 'jeu2-ecrit-1',
    jeu: 'jeu-2',
    epreuve: 'Écrit 1 — Droit pénal général et spécial (3 h, coefficient 2)',
    titre: 'Cas pratique fictif d’entraînement — Le faux artisan : escroquerie, dépôt détourné, faux et recel',
    dureeMinutes: 180,
    coefficient: 2,
    consignes: [
      'Sujet d’entraînement fictif, créé pour la préparation : ce n’est ni un sujet officiel ni une annale.',
      'Durée : 3 heures. Coefficient 2. Environ 20 minutes de lecture et de plan, le reste en rédaction.',
      'Pour chaque fait, qualifiez pénalement dans l’ordre de la démonstration : élément matériel, élément moral, élément légal (phrase PRQC : prévu, réprimé, qualification, classification), puis discussion (circonstances aggravantes, tentative, complicité, concours). Ouvrez la copie par « Dans le thème proposé, il est possible de relever les faits suivants : » et la liste numérotée des infractions.',
      'Distinguez soigneusement les infractions voisines : ce qui sépare l’escroquerie de l’abus de confiance et du vol est au cœur du sujet.',
      'Aucun quantum de peine sans certitude : une qualification juste et motivée vaut mieux qu’une peine récitée de travers.',
    ],
    sujet: [
      {
        titre: 'Les faits (sujet fictif d’entraînement)',
        paragraphes: [
          'Karim T., 38 ans, ancien ouvrier du bâtiment radié du registre des artisans, se présente au domicile de Mme L., 78 ans, qui vit seule. Il porte une tenue de travail au logo d’une entreprise de rénovation connue, se dit « chef d’équipe certifié » de cette entreprise et lui présente une attestation d’assurance décennale ainsi qu’un devis à en-tête de l’entreprise, documents qu’il a fait fabriquer par son frère Yassine, imprimeur, en sachant qu’ils étaient destinés à tromper des clients. Il explique à Mme L. que sa toiture menace de s’effondrer et qu’il faut signer et verser un acompte immédiatement pour « bloquer le chantier ». Convaincue, Mme L. lui remet un chèque de 4 000 euros. Karim encaisse le chèque et ne reviendra jamais.',
          'Le voisin de Mme L., M. D., qui connaît Karim de longue date et sait qu’il est artisan, lui confie la semaine suivante sa perceuse professionnelle, d’une valeur de 900 euros, ainsi que 1 500 euros en espèces, à charge pour Karim d’acheter les matériaux d’une terrasse et de lui restituer la perceuse et le reliquat. Karim vend la perceuse à un brocanteur et dépense l’argent. Yassine, qui savait d’où provenait la perceuse et dans quelles conditions elle avait été confiée à son frère, accepte d’en recevoir le prix de vente, 400 euros, qu’il conserve.',
          'Quelques jours plus tard, Karim se présente chez un autre particulier, M. P., avec la même tenue et les mêmes documents, et lui demande un acompte de 3 000 euros pour des travaux urgents. M. P., méfiant, refuse de payer et appelle la police ; Karim prend la fuite sans avoir rien obtenu.',
          'Interpellé, Karim reconnaît les faits. Il soutient que Mme L. et M. D. lui ont « remis volontairement » l’argent et la perceuse, donc qu’il n’y a ni vol ni infraction. Yassine affirme qu’il n’a « fait qu’imprimer des papiers » et reçu « un remboursement » de son frère.',
        ],
      },
      {
        titre: 'Questions à traiter',
        paragraphes: [
          '1. Qualifiez pénalement les faits commis au préjudice de Mme L., puis ceux commis au préjudice de M. D. Expliquez pourquoi les deux qualifications diffèrent alors que, dans les deux cas, la victime a remis volontairement le bien.',
          '2. Qualifiez le rôle de Yassine : fabrication des documents, puis réception des 400 euros.',
          '3. Qualifiez la démarche auprès de M. P., qui n’a abouti à aucune remise.',
          '4. Discutez les circonstances aggravantes envisageables et concluez sur le concours d’infractions et les responsabilités respectives.',
        ],
      },
    ],
    grilleTitre:
      'Barème de formation — Épreuve 1 : démonstration 15 points, introduction 1 point, présentation 2 points, conclusion 2 points (total 20 ; −5 points par mauvaise infraction identifiée).',
    grille: [
      { critere: 'Introduction', points: 1, attendu: 'Ouverture par la phrase type de la formation (« Dans le thème proposé, il est possible de relever les faits suivants : ») suivie de la liste numérotée des infractions simples contextualisées.' },
      { critere: 'Présentation et plan', points: 2, attendu: 'Faits découpés par victime et par auteur, une partie par fait ; chaque démonstration suit l’ordre : élément matériel, élément moral, élément légal (phrase PRQC), conclusion par personne.' },
      { critere: 'Démonstration — Fait 1 — Escroquerie au préjudice de Mme L.', points: 6, attendu: 'Escroquerie (art. 313-1 du code pénal) : tromperie par usage d’une fausse qualité et manœuvres frauduleuses (tenue, faux documents, urgence mise en scène) déterminant la remise des fonds, au préjudice de la victime ; élément moral : conscience d’utiliser des moyens frauduleux pour obtenir la remise. Le simple mensonge ne suffit pas : montrer ce qui, ici, dépasse le mensonge.' },
      { critere: 'Démonstration — Fait 2 — Abus de confiance au préjudice de M. D.', points: 4, attendu: 'Abus de confiance (art. 314-1) : remise préalable précaire de la perceuse et des fonds à charge de les affecter à un usage déterminé et de restituer, détournement au préjudice d’autrui, conscience de la précarité de la détention. Distinction avec le vol (pas de soustraction) et avec l’escroquerie (remise non obtenue par tromperie).' },
      { critere: 'Démonstration — Rôle de Yassine — Faux, complicité, recel', points: 3, attendu: 'Faux (art. 441-1) pour la fabrication des documents altérant la vérité dans un écrit, de nature à causer un préjudice ; complicité d’escroquerie par fourniture de moyens en connaissance de cause (art. 121-7) ; recel (art. 321-1) pour la réception en connaissance de cause du produit de l’abus de confiance. Distinguer les trois rôles sans les confondre.' },
      { critere: 'Démonstration — Démarche auprès de M. P. — Tentative', points: 2, attendu: 'Tentative d’escroquerie punissable (art. 313-3) : commencement d’exécution caractérisé par la présentation des faux documents et la demande d’acompte, échec indépendant de la volonté de l’auteur (refus de la victime).' },
      { critere: 'Conclusion — Aggravantes et concours', points: 2, attendu: 'Discussion prudente de la circonstance aggravante liée à la particulière vulnérabilité de la victime (art. 313-2) sans l’affirmer sur le seul âge ; concours réel d’infractions (art. 132-2) pour Karim, responsabilités distinguées, peines seulement si connues avec certitude.' },
    ],
    corrige: [
      {
        titre: 'Corrigé type — Méthode et fil conducteur',
        paragraphes: [
          'Corrigé d’entraînement fictif : il propose une qualification motivée, pas une réponse officielle. La copie s’ouvre par la phrase de la formation : « Dans le thème proposé, il est possible de relever les faits suivants : » suivie de la liste numérotée des infractions simples contextualisées : 1) l’escroquerie commise au préjudice de Mme L. ; 2) l’abus de confiance commis au préjudice de M. D. ; 3) le faux et l’usage de faux ; 4) le recel du produit de l’abus de confiance ; 5) la tentative d’escroquerie commise au préjudice de M. P. Chaque infraction se démontre ensuite dans l’ordre : élément matériel contextualisé, élément moral contextualisé, puis la phrase légale PRQC (prévu, réprimé, qualification, classification). Le fil du sujet est la remise volontaire : elle n’exclut pas l’infraction, elle détermine laquelle. Remise obtenue par tromperie : escroquerie. Remise licite à titre précaire, puis détournement : abus de confiance. Aucune remise parce que la victime refuse : tentative. On traite donc les faits victime par victime, puis le rôle de Yassine.',
        ],
      },
      {
        titre: 'Fait 1 — Mme L. : escroquerie (art. 313-1 du code pénal)',
        paragraphes: [
          'Élément matériel, en trois temps. La tromperie : Karim use d’une fausse qualité (chef d’équipe certifié d’une entreprise dont il ne fait pas partie) et de manœuvres frauduleuses (tenue au logo de l’entreprise, attestation d’assurance et devis fabriqués, urgence mise en scène de la toiture qui menace de s’effondrer). C’est ce qui dépasse le simple mensonge, lequel, isolé, ne suffit pas à caractériser l’escroquerie : ici, le mensonge est corroboré par des éléments extérieurs destinés à lui donner force et crédit. La remise : Mme L., déterminée par cette tromperie, remet un chèque de 4 000 euros. Le préjudice : elle perd cette somme sans contrepartie, Karim encaissant le chèque sans jamais revenir.',
          'Élément moral : Karim a conscience d’utiliser des moyens frauduleux en vue d’obtenir la remise ; son argument selon lequel la remise était « volontaire » est inopérant, car le consentement de la victime a été vicié par la tromperie, ce qui est précisément le mécanisme de l’escroquerie. Il n’y a en revanche pas vol (art. 311-1) : aucune soustraction, la chose a été remise.',
          'Élément légal : ces faits, prévus et réprimés par l’article 313-1 du code pénal — qui réprime le fait, « soit par l’usage d’un faux nom ou d’une fausse qualité, soit par l’abus d’une qualité vraie, soit par l’emploi de manœuvres frauduleuses, de tromper une personne physique ou morale et de la déterminer ainsi, à son préjudice ou au préjudice d’un tiers, à remettre des fonds, des valeurs ou un bien quelconque » —, constituent une escroquerie, qui est un délit.',
          'Discussion : la circonstance aggravante de l’article 313-2 du code pénal tenant à la particulière vulnérabilité de la victime, due notamment à son âge et apparente ou connue de l’auteur, peut être envisagée : Mme L. a 78 ans, vit seule, et Karim exploite une prétendue urgence. Mais l’âge seul ne suffit pas : le candidat signale la piste, cherche dans le dossier ce qui établit une particulière vulnérabilité connue de Karim, et ne l’affirme pas sans élément. C’est la discussion motivée qui rapporte les points, pas l’affirmation.',
        ],
      },
      {
        titre: 'Fait 2 — M. D. : abus de confiance (art. 314-1 du code pénal)',
        paragraphes: [
          'Élément matériel : une remise préalable et précaire — M. D. confie sa perceuse et 1 500 euros à charge d’acheter des matériaux, de restituer l’outil et le reliquat ; Karim n’en devient pas propriétaire, il en est détenteur précaire. Un acte de détournement : il vend la perceuse et dépense l’argent, se comportant en propriétaire. Un préjudice : M. D. perd l’outil et les fonds. Élément moral : Karim a conscience de la précarité de sa détention et de l’obligation de restitution ou d’affectation, et détourne malgré tout.',
          'Élément légal : ces faits, prévus et réprimés par l’article 314-1 du code pénal — « le fait par une personne de détourner, au préjudice d’autrui, des fonds, des valeurs ou un bien quelconque qui lui ont été remis et qu’elle a acceptés à charge de les rendre, de les représenter ou d’en faire un usage déterminé » —, constituent un abus de confiance, qui est un délit.',
          'Distinctions attendues : pas de vol, car il n’y a pas soustraction frauduleuse, la remise était volontaire et licite ; pas d’escroquerie, car cette remise n’a pas été obtenue par une tromperie, M. D. connaissait Karim et lui a fait confiance librement. C’est exactement la frontière entre les deux infractions : dans l’escroquerie, la tromperie précède et détermine la remise ; dans l’abus de confiance, la remise est régulière et le détournement la suit.',
        ],
      },
      {
        titre: 'Yassine — Faux, complicité d’escroquerie, recel',
        paragraphes: [
          'Fabrication des documents : faux au sens de l’article 441-1 du code pénal, « altération frauduleuse de la vérité, de nature à causer un préjudice, accomplie par quelque moyen que ce soit, dans un écrit ou tout autre support d’expression de la pensée qui a pour objet ou qui peut avoir pour effet d’établir la preuve d’un droit ou d’un fait ayant des conséquences juridiques ». L’attestation d’assurance et le devis à en-tête altèrent la vérité dans des écrits destinés à établir une qualité et une garantie ; le préjudice, au moins possible, est caractérisé. Yassine les a fabriqués en sachant leur destination : son argument (« je n’ai fait qu’imprimer des papiers ») tombe dès lors que la connaissance de l’usage frauduleux est établie. L’usage de ces faux par Karim relève de la même incrimination, pour Karim cette fois.',
          'Complicité d’escroquerie : en fournissant les documents qui ont servi à tromper Mme L., en connaissance de cause, Yassine aide ou assiste l’auteur principal au sens de l’article 121-7 du code pénal ; il est punissable comme complice de l’escroquerie, en plus de sa qualité d’auteur du faux. Le candidat distingue les deux casquettes au lieu de choisir l’une contre l’autre.',
          'Réception des 400 euros : recel au sens de l’article 321-1 du code pénal, fait de détenir ou de transmettre une chose en sachant qu’elle provient d’un crime ou d’un délit, ou d’en faire office d’intermédiaire. Yassine reçoit et conserve le prix de vente de la perceuse en sachant qu’elle avait été confiée à son frère et détournée : connaissance de l’origine frauduleuse et acte matériel de détention sont réunis. Ce recel est distinct de sa complicité d’escroquerie, qui portait sur d’autres faits et une autre victime.',
        ],
      },
      {
        titre: 'M. P. — Tentative d’escroquerie, et conclusion',
        paragraphes: [
          'Aucune remise n’a eu lieu, mais la tentative d’escroquerie est punissable en vertu de l’article 313-3 du code pénal. Il faut un commencement d’exécution : Karim ne s’est pas borné à préparer, il s’est présenté chez M. P. avec la tenue et les faux documents et a demandé l’acompte, actes qui tendent directement à la tromperie et à la remise. L’échec tient au refus de M. P. et à l’appel à la police, circonstances indépendantes de la volonté de Karim : pas de désistement volontaire. La tentative est donc caractérisée ; à l’inverse, la seule fabrication des documents, sans démarche auprès d’une victime, serait restée un acte préparatoire pour l’escroquerie (tout en constituant déjà le faux).',
          'Conclusion, par personne : Karim pourrait être poursuivi comme auteur de l’escroquerie au préjudice de Mme L. (aggravation discutée), de l’abus de confiance au préjudice de M. D., de l’usage de faux et de la tentative d’escroquerie au préjudice de M. P. Yassine pourrait être poursuivi comme auteur du faux, complice de l’escroquerie et auteur du recel. Il y a concours d’infractions au sens de l’article 132-2 du code pénal, ce qui entraîne l’application des articles 132-3 et 132-4 du code pénal. L’argument de la remise « volontaire » est écarté dans les deux cas, pour des raisons opposées que la copie doit expliciter.',
        ],
      },
      {
        titre: 'Récapitulatif des qualifications',
        paragraphes: [],
        tableau: {
          colonnes: ['Infraction', 'Auteur / complice', 'Article', 'Classification', 'Circonstance aggravante — statut'],
          lignes: [
          ['Escroquerie', 'Karim — auteur', 'Art. 313-1 C. pén.', 'Délit', 'Vulnérabilité de la victime (art. 313-2) : en suspens — l’âge seul ne suffit pas'],
          ['Abus de confiance', 'Karim — auteur', 'Art. 314-1 C. pén.', 'Délit', '—'],
          ['Usage de faux', 'Karim — auteur', 'Art. 441-1 C. pén.', 'Délit', '—'],
          ['Tentative d’escroquerie', 'Karim — auteur', 'Art. 313-3 et 121-5 C. pén.', 'Délit', '—'],
          ['Faux', 'Yassine — auteur', 'Art. 441-1 C. pén.', 'Délit', '—'],
          ['Complicité d’escroquerie par aide ou assistance', 'Yassine — complice', 'Art. 121-7 C. pén.', 'Délit (comme l’infraction principale)', '—'],
          ['Recel', 'Yassine — auteur', 'Art. 321-1 C. pén.', 'Délit', '—'],
          ],
        },
      },
    ],
    autoEvaluation: [
      'Ai-je démontré chaque infraction dans l’ordre — matériel, moral, puis phrase légale PRQC avec l’article exact ?',
      'Ai-je montré ce qui, chez Mme L., dépasse le simple mensonge : fausse qualité et manœuvres corroborées par des éléments extérieurs ?',
      'Ai-je enchaîné tromperie, remise déterminée par la tromperie, préjudice, dans cet ordre ?',
      'Pour M. D., ai-je établi la remise précaire à charge de rendre ou d’affecter, puis le détournement ?',
      'Ai-je expliqué pourquoi il n’y a ni vol ni escroquerie dans le second fait, et ni vol dans le premier ?',
      'Ai-je distingué les trois rôles de Yassine : auteur du faux, complice de l’escroquerie, receleur ?',
      'Ai-je caractérisé le commencement d’exécution et l’absence de désistement volontaire pour la tentative ?',
      'Ai-je discuté la vulnérabilité de Mme L. sans l’affirmer sur le seul âge, puis conclu sur le concours ?',
    ],
  },
  {
    id: 'jeu2-ecrit-2',
    jeu: 'jeu-2',
    epreuve: 'Écrit 2 — Procédure pénale (4 h, coefficient 3)',
    titre: 'Sujet fictif d’entraînement — Faux artisan en enquête préliminaire : audition libre, perquisition sans assentiment, garde à vue',
    dureeMinutes: 240,
    coefficient: 3,
    consignes: [
      'Sujet d’entraînement fictif, créé pour la préparation : ce n’est ni un sujet officiel ni une annale.',
      'Durée : 4 heures. Coefficient 3. Répartition conseillée : articulation de la procédure environ 2 heures, les deux procès-verbaux rédigés intégralement environ 1 heure, rapport de synthèse environ 1 heure.',
      'Vous êtes le brigadier-chef de police Sophie MARCHAND, officier de police judiciaire à la brigade de sûreté urbaine de Nantes (44). La procédure porte le numéro 2026/4417.',
      '1° Établissez l’articulation de la procédure : énumérez tous les procès-verbaux, avec pour chacun la date, l’heure, la qualité du rédacteur et l’objet ; précisez brièvement les éléments qu’il apporte à l’enquête. Justifiez le cadre d’enquête retenu dès la saisine.',
      '2° Rédigez intégralement : le procès-verbal de perquisition au domicile de M. Karim T. sans son assentiment, et le procès-verbal de notification de placement en garde à vue de M. Karim T.',
      '3° Dans un rapport de synthèse, relatez vos investigations et dégagez les faits répréhensibles en précisant leur qualification pénale.',
      'Tous les éléments manquants (noms, identités) sont à imaginer, sans dénaturer le thème.',
    ],
    sujet: [
      {
        titre: 'Étape 1 — La plainte, trois semaines après les faits (2 mars 2026)',
        paragraphes: [
          'Le 2 mars 2026 à 10 h 00, Mme L., 78 ans, demeurant à Nantes, se présente au commissariat et dépose plainte. Le 9 février 2026, un homme se présentant comme « chef d’équipe certifié » d’une entreprise de rénovation, en tenue de travail au logo de cette entreprise, lui a fait signer un devis et remettre un chèque de 4 000 euros d’acompte pour des travaux de toiture présentés comme urgents, en lui montrant une attestation d’assurance décennale. Aucun travail n’a été réalisé et l’entreprise, contactée par Mme L., affirme ne pas connaître cet homme et n’avoir jamais émis ces documents.',
          'Mme L. vous remet la copie du devis, de l’attestation présentée et de son relevé bancaire montrant l’encaissement du chèque le 11 février 2026. Elle décrit l’homme et indique qu’il circulait à bord d’une camionnette blanche dont elle a relevé une partie de l’immatriculation.',
        ],
      },
      {
        titre: 'Étape 2 — Les vérifications (3 au 10 mars 2026)',
        paragraphes: [
          'Vos recherches permettent d’identifier le titulaire du compte sur lequel le chèque a été encaissé : M. Karim T., 38 ans, ancien artisan radié, demeurant à Nantes. La camionnette correspond à un véhicule loué à son nom début février. Le procureur de la République de Nantes, avisé de l’identification du suspect, vous demande de poursuivre les investigations et de lui rendre compte avant toute mesure de contrainte.',
          'Une seconde victime, M. D., voisin de Mme L., se manifeste le 6 mars : il avait confié à Karim T., qu’il connaissait, sa perceuse professionnelle et 1 500 euros pour acheter des matériaux ; l’outil a été revendu et l’argent dépensé. Il dépose plainte à son tour.',
        ],
      },
      {
        titre: 'Étape 3 — Audition libre, refus d’assentiment, perquisition (12 mars 2026)',
        paragraphes: [
          'Convoqué le 12 mars 2026, Karim T. se présente librement au service à 9 h 00. Entendu dans le cadre d’une audition libre, il reconnaît s’être présenté chez Mme L. mais soutient avoir « simplement eu du retard » sur le chantier. À 10 h 30, au vu de ses déclarations contradictoires et des éléments recueillis, vous décidez de le placer en garde à vue ; il demande l’assistance d’un avocat.',
          'Vous envisagez une perquisition à son domicile pour rechercher les faux documents, la tenue de travail et le produit des faits. Karim T. refuse expressément de donner son assentiment. Le procureur de la République saisit le juge des libertés et de la détention, qui autorise la perquisition. Elle est réalisée le 12 mars à 15 h 00 en présence de Karim T. ; vous y découvrez une tenue de travail au logo de l’entreprise, un stock d’attestations et de devis vierges à en-tête de l’entreprise, et 2 300 euros en espèces, le tout saisi et placé sous scellés.',
        ],
      },
      {
        titre: 'Étape 4 — Auditions et suites (12 et 13 mars 2026)',
        paragraphes: [
          'Entendu en garde à vue en présence de son avocat, Karim T. finit par reconnaître les faits au préjudice de Mme L. et de M. D. Il désigne son frère Yassine, imprimeur, comme le fabricant des documents. Yassine, convoqué et entendu librement le 13 mars, admet avoir imprimé les documents en sachant à quoi ils serviraient.',
          'Il est mis fin à la garde à vue de Karim T. le 13 mars 2026 à 10 h 00. Le procureur de la République vous demande de lui notifier une convocation par officier de police judiciaire (COPJ) et de transmettre la procédure ; pour Yassine, entendu librement, il vous demande également une COPJ.',
        ],
      },
      {
        titre: 'Identités',
        paragraphes: [
          'Mis en cause : M. Karim T., né le 14/05/1987 à Nantes (44), sans profession, demeurant 18 rue des Lilas à Nantes (44) ; M. Yassine T., né le 02/09/1990 à Nantes (44), imprimeur, demeurant 5 impasse des Pins à Nantes (44).',
          'Victimes : Mme L., 78 ans, retraitée, demeurant à Nantes (44) ; M. D., voisin de Mme L., demeurant à Nantes (44).',
        ],
      },
    ],
    grilleTitre:
      'Convention du site (reconstruction pédagogique, pas un barème officiel ni celui de la formation) — Épreuve 2 : articulation de la procédure 12 points, procès-verbaux rédigés intégralement 4 points (2 + 2), rapport de synthèse 4 points (total 20).',
    grille: [
      { critere: 'Articulation de la procédure', points: 12, attendu: 'Cadre d’enquête préliminaire justifié dès la saisine (faits anciens de trois semaines, pas de flagrance) et tenu jusqu’au bout ; enchaînement chronologique complet : plaintes, vérifications, réquisitions, avis au procureur, audition libre, bascule en garde à vue, refus d’assentiment, autorisation du juge des libertés et de la détention, perquisition, auditions, audition libre du frère, compte rendu au magistrat, fin de garde à vue et COPJ. Date, heure, qualité du rédacteur et objet pour chaque procès-verbal.' },
      { critere: 'Procès-verbal de perquisition sans assentiment rédigé intégralement', points: 2, attendu: 'En-tête, numéro de procédure, cadre d’enquête préliminaire (art. 75 et 76 du code de procédure pénale), refus d’assentiment acté, autorisation du juge des libertés et de la détention visée, heures légales respectées, présence de l’occupant, description des découvertes, saisies et scellés numérotés, déclarations de l’intéressé, lecture et signatures.' },
      { critere: 'Procès-verbal de notification de placement en garde à vue rédigé intégralement', points: 2, attendu: 'Cadre (art. 77, 62-2 et 63-1 du code de procédure pénale), point de départ de la mesure tenant compte de l’audition libre immédiatement précédente, qualifications soupçonnées, motifs de l’article 62-2, notification complète des droits, demande d’avocat actée, avis au procureur, signatures.' },
      { critere: 'Rapport de synthèse', points: 4, attendu: 'Structure : objet, affaire, références, pièces jointes, les faits, l’enquête, conclusion avec qualifications pénales motivées pour les deux mis en cause, états civils, vu et transmis. Récit fidèle, sans élément inventé qui dénature le thème.' },
    ],
    corrige: [
      {
        titre: 'Corrigé structuré — Le cadre : enquête préliminaire, pas flagrance',
        paragraphes: [
          'Proposition de corrigé d’entraînement fictif : d’autres choix stratégiques sont possibles s’ils respectent le formalisme et la logique d’enquête. Le point de départ est le choix du cadre. Les faits datent du 9 février, la plainte du 2 mars : l’infraction ne vient pas de se commettre, l’auteur n’est pas désigné par la clameur publique et aucun indice apparent ne rattache un fait actuel à un suspect présent. Les conditions de la flagrance (art. 53 du code de procédure pénale) ne sont pas réunies. L’enquête est donc menée en enquête préliminaire (art. 75 du code de procédure pénale), sous le contrôle du procureur de la République, et ce cadre commande tous les actes : pas de perquisition sans assentiment exprès et écrit sauf autorisation du juge des libertés et de la détention (art. 76), garde à vue dans les conditions de l’article 77, auditions libres de suspect selon l’article 61-1.',
          'Deux qualifications structurent la procédure dès la saisine : l’escroquerie (art. 313-1 du code pénal) au préjudice de Mme L., et le faux et usage de faux (art. 441-1 du code pénal) pour l’attestation et le devis ; la plainte de M. D. ajoute l’abus de confiance (art. 314-1 du code pénal).',
        ],
      },
      {
        titre: 'Articulation attendue — Saisine et vérifications (2 au 10 mars)',
        paragraphes: [],
        tableau: {
          colonnes: ['N°', 'Heure', 'Rédacteur (qualité)', 'Objet', 'Apport / piège'],
          lignes: [
          ['PV 01', '2 mars 10 h 00', 'Officier de police judiciaire', 'audition et plainte de Mme L. contre X pour escroquerie et usage de faux', 'récit circonstancié, description de l’auteur et du véhicule, remise des copies du devis, de l’attestation et du relevé bancaire annexés ; information des droits de la victime, récépissé et copie du procès-verbal remis.'],
          ['PV 02', '2 mars 11 h 30', 'Non précisé dans le corrigé', 'procès-verbal de saisine et de cadre d’enquête — enquête préliminaire (art. 75), flagrance écartée avec motivation (faits vieux de trois semaines)', 'avis au procureur de la République.'],
          ['PV 03', '3 mars', 'Non précisé dans le corrigé', 'recherches et vérifications — entreprise contactée, qui dénie tout lien avec l’auteur et les documents', 'recherches sur le véhicule de location.'],
          ['PV 04', '4 mars', 'Non précisé dans le corrigé', 'réquisition à l’établissement bancaire (art. 77-1-1 du code de procédure pénale) aux fins d’identification du titulaire du compte d’encaissement', 'réponse annexée : Karim T.'],
          ['PV 05', '5 mars', 'Non précisé dans le corrigé', 'recherches sur Karim T., ancien artisan radié, adresse vérifiée', 'compte rendu au procureur de la République, qui demande la poursuite des investigations et un compte rendu avant toute mesure de contrainte.'],
          ['PV 06', '6 mars', 'Non précisé dans le corrigé', 'audition et plainte de M. D. contre Karim T. pour abus de confiance', 'remise de la perceuse et des fonds à charge d’affectation et de restitution, revente et dépense alléguées ; droits de la victime, récépissé et copie.'],
          ['PV 07', '10 mars', 'Non précisé dans le corrigé', 'convocation de Karim T. pour audition libre le 12 mars à 9 h 00', 'préparation des actes à venir et compte rendu au magistrat.'],
          ],
        },
      },
      {
        titre: 'Articulation attendue — Audition libre, garde à vue, perquisition (12 mars)',
        paragraphes: [],
        tableau: {
          colonnes: ['N°', 'Heure', 'Rédacteur (qualité)', 'Objet', 'Apport / piège'],
          lignes: [
          ['PV 08', '12 mars 9 h 00', 'Non précisé dans le corrigé', 'notification des droits dans le cadre de l’audition libre de Karim T. (art. 61-1 du code de procédure pénale)', 'il est suspect, pas simple témoin : qualification soupçonnée, droit de quitter les lieux, droit au silence, avocat dès le début, consultation des procès-verbaux de ses auditions, choix exprimé et signatures.'],
          ['PV 09', '9 h 15', 'Non précisé dans le corrigé', 'audition libre', 'il reconnaît sa présence chez Mme L. mais invoque un simple retard, en contradiction avec le démenti de l’entreprise et l’encaissement du chèque.'],
          ['PV 10', '10 h 30', 'Non précisé dans le corrigé', 'notification du placement en garde à vue, procès-verbal rédigé intégralement (voir ci-dessous). Point de vigilance majeur : la garde à vue prolonge immédiatement l’audition libre, le décompte du délai commence donc à courir à partir du début de l’audition libre, soit 9 h 00, et non à 10 h 30.', '—'],
          ['PV 11', '10 h 40', 'Non précisé dans le corrigé', 'avis au procureur de la République du placement en garde à vue (art. 63 du code de procédure pénale), avec heure de début de la mesure, motifs et qualifications', 'avis à l’avocat demandé.'],
          ['PV 12', '11 h 30', 'Non précisé dans le corrigé', 'demande d’assentiment à perquisition au domicile de Karim T. et refus exprès de l’intéressé, acté par procès-verbal.', '—'],
          ['PV 13', '12 h 00', 'Non précisé dans le corrigé', 'compte rendu au procureur de la République et demande d’autorisation de perquisition sans assentiment', 'saisine du juge des libertés et de la détention, ordonnance d’autorisation annexée à la procédure (art. 76 du code de procédure pénale, l’enquête portant sur des délits punis d’une peine d’emprisonnement égale ou supérieure à trois ans).'],
          ['PV 14', '15 h 00', 'Non précisé dans le corrigé', 'perquisition au domicile, procès-verbal rédigé intégralement (voir ci-dessous)', 'découvertes et scellés.'],
          ['PV 15', '17 h 00', 'Non précisé dans le corrigé', 'entretien de Karim T. avec son avocat, mise à disposition des pièces consultables, entretien de 30 minutes.', '—'],
          ['PV 16', '18 h 00', 'Non précisé dans le corrigé', 'audition du gardé à vue assisté de son avocat', 'aveux circonstanciés sur les deux victimes, désignation de son frère comme fabricant des documents, présentation des scellés.'],
          ['PV 17', '19 h 30', 'Non précisé dans le corrigé', 'compte rendu au magistrat', 'convocation de Yassine T. pour audition libre le lendemain.'],
          ],
        },
      },
      {
        titre: 'Articulation attendue — Frère, fin de garde à vue et transmission (13 mars)',
        paragraphes: [],
        tableau: {
          colonnes: ['N°', 'Heure', 'Rédacteur (qualité)', 'Objet', 'Apport / piège'],
          lignes: [
          ['PV 18', '13 mars 8 h 30', 'Non précisé dans le corrigé', 'notification des droits en audition libre de Yassine T. (art. 61-1), suspect de faux et de complicité d’escroquerie.', '—'],
          ['PV 19', '8 h 45', 'Non précisé dans le corrigé', 'audition libre', 'il admet la fabrication des documents en connaissance de leur destination.'],
          ['PV 20', '9 h 30', 'Non précisé dans le corrigé', 'compte rendu au procureur de la République', 'décision : fin de garde à vue de Karim T. à 10 h 00 avec COPJ, COPJ pour Yassine T., transmission de la procédure.'],
          ['PV 21', '13 mars 9 h 45', 'Non précisé dans le corrigé', 'notification du déroulement et de la fin de la garde à vue de Karim T. (art. 64 du code de procédure pénale)', 'motifs du placement, jour et heure de début en tenant compte de l’audition libre, durée des auditions et des repos, heures d’alimentation, demandes présentées et suite donnée, fin de la mesure le 13 mars à 10 h 00, soit dans le délai initial de 24 heures décompté depuis le 12 mars à 9 h 00.'],
          ['PV 22', '10 h 00', 'Non précisé dans le corrigé', 'notification des COPJ aux deux mis en cause, avec rappel des faits reprochés et de la date de convocation. La procédure, ses copies et les scellés sont transmis au parquet avec le rapport de synthèse.', '—'],
          ],
        },
      },
      {
        titre: 'Procès-verbal attendu n° 1 — Perquisition sans assentiment au domicile de Karim T.',
        paragraphes: [
          'En-tête : République française, ministère de l’Intérieur, direction générale de la police nationale ; procès-verbal numéro 2026/4417/14 ; affaire contre Karim T., escroquerie, abus de confiance, faux et usage de faux ; objet : perquisition au domicile de M. Karim T., 18 rue des Lilas à Nantes (44), sans son assentiment, sur autorisation du juge des libertés et de la détention.',
          'Corps du procès-verbal : « L’an deux mille vingt-six, le douze mars, à quinze heures, nous, Sophie MARCHAND, brigadier-chef de police en fonction à la brigade de sûreté urbaine de Nantes, officier de police judiciaire en résidence à Nantes, poursuivant l’enquête préliminaire, vu les articles 75 et 76 du code de procédure pénale, vu le refus exprès d’assentiment de M. Karim T. acté par procès-verbal numéro 2026/4417/12, vu l’ordonnance d’autorisation du juge des libertés et de la détention près le tribunal judiciaire de Nantes en date du 12 mars 2026, annexée à la présente procédure, assistée de…, en présence constante et effective de M. Karim T., gardé à vue, procédons à une perquisition minutieuse de son domicile aux fins de rechercher les faux documents, la tenue de travail et le produit des infractions. » Mention que l’opération débute à 15 h 00, dans les heures légales.',
          'Découvertes décrites une à une, avec interpellation de l’intéressé sur l’origine de chaque objet et ses déclarations entre guillemets : tenue de travail au logo de l’entreprise, saisie et placée sous scellé numéro UN ; stock d’attestations et de devis vierges à en-tête de l’entreprise, scellé numéro DEUX ; 2 300 euros en espèces, scellé numéro TROIS. Mention que la perquisition, terminée sans incident à 16 h 15, ne permet de découvrir aucun autre objet, trace ou indice utile, et que les lieux sont laissés en l’état.',
          'Clôture : après lecture faite personnellement, M. Karim T. persiste et signe avec les assistants et l’officier de police judiciaire, le procès-verbal ainsi que les fiches des trois scellés constitués. Mentions à ne pas oublier : cadre préliminaire, refus d’assentiment, autorisation du juge des libertés et de la détention visée et annexée, heures de début et de fin, présence constante et effective, numérotation des scellés en lettres, signatures.',
        ],
      },
      {
        titre: 'Procès-verbal attendu n° 2 — Notification de placement en garde à vue de Karim T.',
        paragraphes: [
          'En-tête : procès-verbal numéro 2026/4417/10 ; affaire contre Karim T. ; objet : notification de placement en garde à vue. « L’an deux mille vingt-six, le douze mars, à dix heures trente, nous, Sophie MARCHAND…, étant au service, poursuivant l’enquête préliminaire, vu les articles 75 et 77 du code de procédure pénale, vu l’article 62-2 du même code, notifions à M. Karim T. qu’il est placé en garde à vue. »',
          'Mentions obligatoires énoncées une à une : la mesure prend effet à compter du 12 mars 2026 à 9 h 00, heure du début de son audition libre immédiatement précédente, dont elle est le prolongement ; sa durée maximale est de 24 heures, renouvelable une fois dans les conditions légales ; il existe une ou plusieurs raisons plausibles de soupçonner qu’il a commis les délits d’escroquerie, d’abus de confiance et d’usage de faux, dont la qualification, la date et le lieu présumés lui sont indiqués ; la garde à vue est l’unique moyen de parvenir à au moins l’un des objectifs de l’article 62-2 du code de procédure pénale, énoncés précisément (permettre l’exécution des investigations impliquant sa présence, notamment la perquisition envisagée ; empêcher qu’il ne modifie les preuves ou ne se concerte avec son frère ; garantir sa présentation devant le procureur de la République).',
          'Droits notifiés (art. 63-1 du code de procédure pénale) : faire prévenir un proche et, le cas échéant, son employeur ou les autorités consulaires ; communiquer avec un tiers ; être examiné par un médecin ; être assisté d’un avocat dès le début de la mesure, choisi ou désigné d’office, avec entretien préalable et assistance aux auditions ; consulter certaines pièces de la procédure ; faire des déclarations, répondre aux questions ou se taire ; être informé dans une langue qu’il comprend ; présenter des observations au procureur de la République ou au juge des libertés et de la détention sur la prolongation éventuelle. Remise du formulaire de déclaration des droits.',
          'Déclarations de l’intéressé à la première personne : prise d’acte du placement et de son point de départ à 9 h 00, demande d’assistance d’un avocat commis d’office actée, choix exprimés sur l’avis à proche et l’examen médical. Lecture faite par lui-même, M. Karim T. persiste et signe avec l’officier de police judiciaire à 10 h 45. Piège de nullité à éviter : faire partir le délai de la notification de 10 h 30 alors que l’audition libre a commencé à 9 h 00.',
        ],
      },
      {
        titre: 'Rapport de synthèse attendu — Structure et contenu',
        paragraphes: [
          'En-tête : Nantes, le 13 mars 2026 ; le brigadier-chef de police Sophie MARCHAND, en fonction à la brigade de sûreté urbaine de Nantes, à Monsieur le procureur de la République près le tribunal judiciaire de Nantes, sous couvert de la voie hiérarchique. Objet : escroquerie, abus de confiance, faux et usage de faux. Affaire : contre Karim T. et Yassine T. Références : vos instructions téléphoniques. Pièces jointes : la procédure 2026/4417 comprenant 22 procès-verbaux, sa copie et les scellés judiciaires transmis au greffe.',
          'Introduction : « J’ai l’honneur de vous rendre compte des résultats de l’enquête préliminaire diligentée avec l’assistance des effectifs du service, et pour laquelle vous avez été tenu régulièrement informé. »',
          'Les faits : le 9 février 2026, un homme se présentant comme chef d’équipe certifié d’une entreprise de rénovation obtient de Mme L., 78 ans, un chèque d’acompte de 4 000 euros au moyen d’une fausse qualité, d’une tenue au logo de l’entreprise et de documents fabriqués ; aucun travail n’est réalisé. Le même homme, auquel M. D. avait confié une perceuse professionnelle et 1 500 euros à charge d’affectation et de restitution, revend l’outil et dépense les fonds.',
          'L’enquête : plaintes des deux victimes ; démenti de l’entreprise ; identification de Karim T. par la réquisition bancaire et le véhicule de location ; audition libre du 12 mars, déclarations contradictoires, placement en garde à vue avec point de départ à l’audition libre ; refus d’assentiment à perquisition, autorisation du juge des libertés et de la détention, perquisition fructueuse (tenue, faux documents vierges, espèces sous scellés UN à TROIS) ; aveux circonstanciés en présence de l’avocat ; audition libre de Yassine T., qui admet la fabrication des documents en connaissance de cause ; décisions du parquet : fin de garde à vue le 13 mars à 10 h 00, COPJ pour les deux mis en cause.',
          'Conclusion : « Des éléments rassemblés au cours de cette enquête, il ressort que M. Karim T. pourrait être poursuivi pour escroquerie, faits prévus par l’article 313-1 du code pénal, abus de confiance, faits prévus par l’article 314-1 du code pénal, et usage de faux, faits prévus par l’article 441-1 du code pénal ; et que M. Yassine T. pourrait être poursuivi pour faux, faits prévus par l’article 441-1 du code pénal, et complicité d’escroquerie, faits prévus par les articles 121-7 et 313-1 du code pénal. » Puis états civils complets des mis en cause, signature, « vu et transmis » daté, et destinataires.',
        ],
      },
      {
        titre: 'Pièges de nullité et points de vigilance',
        paragraphes: [
          'Cadre : justifier l’enquête préliminaire dès la saisine et écarter la flagrance avec motivation ; ne jamais emprunter à la flagrance un pouvoir qu’elle seule donne. En préliminaire, la perquisition suppose l’assentiment exprès et écrit de l’occupant (art. 76 du code de procédure pénale) ; à défaut, l’autorisation du juge des libertés et de la détention, saisi par le procureur, est indispensable lorsque les conditions légales sont réunies, et l’ordonnance doit être annexée à la procédure.',
          'Bascule audition libre → garde à vue : le suspect entendu librement bénéficie des droits de l’article 61-1 avant toute question sur les faits ; si la garde à vue prolonge immédiatement l’audition libre, le délai de garde à vue court depuis le début de l’audition libre. Motifs de l’article 62-2 énoncés, notification des droits complète, avis au procureur et à l’avocat sans délai, procès-verbal de déroulement et de fin (art. 64) avec toutes les mentions.',
          'Actes matériels : présence constante et effective de l’occupant à la perquisition, heures légales, description précise des objets, scellés numérotés et fiches signées. Victimes : droits notifiés, récépissé et copie remis à chaque plainte. Durée de l’enquête : le délai de l’article 75-3 du code de procédure pénale court, pour chaque personne, à compter du premier acte d’audition libre, de garde à vue ou de perquisition la concernant ; le candidat peut le signaler sans en faire le cœur de la copie.',
        ],
      },
    ],
    autoEvaluation: [
      'Ai-je justifié l’enquête préliminaire et écarté la flagrance dès la saisine, avec les dates à l’appui ?',
      'Mon articulation couvre-t-elle toute la période, sans trou chronologique, avec date, heure, rédacteur et objet pour chaque procès-verbal ?',
      'Ai-je traité Karim T. en audition libre de suspect (art. 61-1) avant son placement en garde à vue ?',
      'Le point de départ de la garde à vue tient-il compte du début de l’audition libre immédiatement précédente ?',
      'Ai-je acté le refus d’assentiment, puis l’autorisation du juge des libertés et de la détention, avant la perquisition ?',
      'Les deux procès-verbaux intégraux comportent-ils en-tête, cadre, mentions obligatoires, heures et signatures ?',
      'Mon rapport suit-il la structure objet, affaire, références, pièces jointes, faits, enquête, conclusion qualifiée, vu et transmis ?',
      'Les qualifications finales distinguent-elles escroquerie, abus de confiance, faux et complicité, pour chaque mis en cause ?',
    ],
  },
  {
    id: 'jeu2-oral',
    jeu: 'jeu-2',
    epreuve: 'Oral — Simulation jury : exposé puis questions du magistrat et du commissaire (préparation 40 min, entretien 20 min, coefficient 1)',
    titre: 'Scénario fictif d’entraînement — Le témoin devenu suspect : audition libre, bascule en garde à vue et nullités à éviter',
    dureeMinutes: 40,
    coefficient: 1,
    consignes: [
      'Scénario d’entraînement fictif, créé pour la préparation : ce n’est ni un sujet officiel ni une annale.',
      'Préparation : 40 minutes. Entretien : 20 minutes devant un jury composé d’un magistrat et d’un commissaire, coefficient 1.',
      'Préparation : un exposé en trois temps — chapeau (identité, qualification, cadre, saisine), déroulé circonstancié des actes, suites judiciaires envisagées.',
      'Après l’exposé, le jury vous interroge : entraînez-vous avec les questions et relances de la simulation ci-dessous. Répondez à voix haute ou par écrit, puis seulement ensuite révélez la relance suivante. N’inventez aucun élément absent du scénario : « je vérifierais » vaut mieux qu’une invention.',
    ],
    sujet: [
      {
        titre: 'Dossier à exposer (scénario fictif d’entraînement)',
        paragraphes: [
          'Vous êtes officier de police judiciaire, chargé d’une enquête préliminaire pour escroquerie au préjudice de Mme L., 78 ans, qui a remis un chèque de 4 000 euros à un faux artisan, Karim T., identifié par réquisition bancaire. Le 12 mars 2026, vous convoquez pour être entendu comme témoin son frère Yassine, imprimeur, dont le nom apparaît sur la facture d’impression des faux documents, sans qu’à ce stade aucun élément ne permette de dire qu’il connaissait leur destination.',
          'Entendu comme témoin à 9 h 00, Yassine explique d’abord avoir imprimé « des documents pour un client ». À 9 h 40, confronté à la facture et au fichier d’impression retrouvé dans son atelier lors d’une visite consentie, il reconnaît avoir su que les attestations serviraient à « rassurer des clients » de son frère. À 9 h 45, il demande s’il peut partir et refuse de répondre à d’autres questions.',
          'Vous devez exposer au jury la conduite à tenir à cet instant précis, puis la suite de la procédure : statut de Yassine, droits à notifier, sort des déclarations déjà recueillies, actes restant à accomplir à l’égard des deux frères, et suites judiciaires envisageables. Karim T. n’a pas encore été entendu ; il est convoqué le lendemain.',
        ],
      },
      {
        titre: 'Ce que le jury évalue',
        paragraphes: [
          'La qualification juridique exacte des faits et le cadre d’enquête, tenus sans confusion du début à la fin de l’exposé.',
          'La maîtrise du changement de statut : à quel moment le témoin devient suspect, quels droits naissent à cet instant, et ce qu’il advient des déclarations antérieures.',
          'La structuration de l’exposé (chapeau, déroulé, suites), la précision des articles cités et la posture professionnelle face aux relances du magistrat et du commissaire.',
        ],
      },
    ],
    grille: [
      { critere: 'Chapeau et structuration de l’exposé', points: 3, attendu: 'Présentation (identité, qualité, service), qualification pénale avec articles, cadre d’enquête préliminaire justifié, saisine, mis en cause et victime annoncés ; plan en trois temps suivi.' },
      { critere: 'Qualification et cadre', points: 4, attendu: 'Escroquerie (art. 313-1 du code pénal) et faux (art. 441-1) qualifiés avec leurs éléments ; enquête préliminaire (art. 75 du code de procédure pénale) justifiée par l’ancienneté des faits, sans emprunt à la flagrance.' },
      { critere: 'Bascule témoin → suspect et droits', points: 6, attendu: 'Moment de la bascule identifié : dès l’apparition de raisons plausibles de soupçonner Yassine, l’audition comme témoin cesse ; choix motivé entre audition libre de suspect (art. 61-1) et garde à vue (art. 62-2 et 77) selon la contrainte nécessaire ; droits notifiés avant toute nouvelle question sur les faits ; sort des déclarations antérieures discuté sans les présenter comme acquises.' },
      { critere: 'Actes restants et suites judiciaires', points: 4, attendu: 'Actes hiérarchisés : audition de Karim T., perquisitions dans les formes de l’article 76, saisies et scellés, confrontation éventuelle, compte rendu au procureur ; suites proposées sans décider à la place du magistrat (COPJ, présentation, classement partiel).' },
      { critere: 'Réponses aux questions et relances du jury', points: 3, attendu: 'Réponses exactes sur les délais, les droits et les nullités encourues ; « je vérifierais » plutôt qu’une invention ; écoute et reformulation des questions.' },
    ],
    grilleControleMethode: GRILLE_CONTROLE_METHODE_ORAL,
    corrige: [
      {
        titre: 'Exposé attendu — Chapeau et qualification',
        paragraphes: [
          'Corrigé d’entraînement fictif : une trame possible, pas un texte officiel. « Monsieur le procureur, Monsieur le commissaire, brigadier-chef Sophie MARCHAND, officier de police judiciaire à la brigade de sûreté urbaine de Nantes. Je vais vous exposer une enquête préliminaire pour escroquerie et faux, ouverte sur la plainte de Mme L., 78 ans, qui a remis 4 000 euros à un faux artisan, Karim T., identifié par réquisition bancaire. Les faits datent de trois semaines : le cadre est l’enquête préliminaire de l’article 75 du code de procédure pénale, la flagrance est exclue. Mon exposé suivra trois temps : les faits et leur qualification, le déroulé des actes avec le point délicat du changement de statut d’un témoin devenu suspect, puis les suites envisagées. »',
          'Qualification : escroquerie (art. 313-1 du code pénal) — fausse qualité et manœuvres frauduleuses déterminant la remise des fonds au préjudice de Mme L. ; faux (art. 441-1 du code pénal) pour l’attestation et le devis fabriqués. À ce stade, Karim T. est le suspect principal ; son frère Yassine n’est entendu que comme témoin, aucun élément ne prouvant encore qu’il connaissait la destination des documents.',
        ],
      },
      {
        titre: 'Le point délicat — Le témoin devient suspect à 9 h 40',
        paragraphes: [
          'À 9 h 40, Yassine reconnaît avoir su que les attestations serviraient à tromper les clients de son frère : il existe désormais une ou plusieurs raisons plausibles de soupçonner qu’il a commis ou tenté de commettre une infraction (faux, complicité d’escroquerie). À cet instant, il ne peut plus être entendu comme témoin. Deux voies, à choisir et motiver : poursuivre en audition libre de suspect, avec notification préalable des droits de l’article 61-1 du code de procédure pénale (qualification soupçonnée, droit de quitter les lieux, droit au silence, avocat dès le début, consultation des procès-verbaux de ses auditions) ; ou, si la contrainte est nécessaire et si les conditions de l’article 62-2 sont réunies, le placer en garde à vue dans les formes de l’article 77, avec notification des droits de l’article 63-1 et avis au procureur.',
          'Yassine demande à partir et refuse de répondre : en audition libre, il peut quitter les lieux à tout moment, et son refus de répondre ne justifie pas à lui seul une garde à vue ; celle-ci ne peut être décidée que si elle constitue l’unique moyen de parvenir à l’un des objectifs de l’article 62-2, par exemple empêcher une concertation avec son frère ou la disparition des fichiers d’impression. Le candidat expose ce raisonnement au lieu de trancher par réflexe. S’il est placé en garde à vue dans le prolongement immédiat de son audition, le délai court depuis le début de celle-ci.',
          'Sort des déclarations antérieures : celles recueillies avant l’apparition des soupçons, alors qu’il était véritablement témoin, figurent au procès-verbal avec leur heure ; en revanche, aucune question sur les faits ne doit plus lui être posée avant la notification de ses droits de suspect, faute de quoi la régularité des déclarations obtenues serait contestable. Le procès-verbal doit faire apparaître l’heure exacte du changement de statut et la notification des droits : c’est cette traçabilité qui protège la procédure.',
        ],
      },
      {
        titre: 'Actes restants et suites à proposer',
        paragraphes: [
          'Actes à accomplir, hiérarchisés : saisie et placement sous scellés des fichiers et documents d’impression, dans les formes de l’enquête préliminaire ; perquisition éventuelle à l’atelier ou au domicile de Yassine avec son assentiment exprès et écrit ou, à défaut, sur autorisation du juge des libertés et de la détention (art. 76 du code de procédure pénale) ; audition de Karim T. le lendemain, en audition libre ou en garde à vue selon les éléments et la contrainte nécessaire, avec les mêmes garanties ; confrontation des deux frères si elle est utile ; compte rendu au procureur de la République avant toute mesure de contrainte nouvelle.',
          'Suites à proposer sans décider à la place du magistrat : transmission de la procédure au parquet avec rapport de synthèse qualifiant les faits pour chacun des frères ; COPJ ou présentation selon les instructions du procureur ; sort des scellés et restitution éventuelle des fonds à la victime sur autorisation du magistrat. Terminer en se tenant aux instructions du parquet et en reformulant ce qui a été décidé.',
        ],
      },
    ],
    autoEvaluation: [
      'Mon chapeau annonce-t-il identité, qualification avec articles, cadre préliminaire justifié et plan en trois temps ?',
      'Ai-je identifié l’heure exacte de la bascule témoin → suspect et ce qui la déclenche ?',
      'Ai-je choisi entre audition libre (art. 61-1) et garde à vue (art. 62-2 et 77) en motivant par la contrainte nécessaire ?',
      'Ai-je dit qu’aucune question sur les faits ne suit avant la notification des droits de suspect ?',
      'Ai-je traité le refus de répondre et la demande de partir sans en faire un motif automatique de garde à vue ?',
      'Ai-je pensé au point de départ du délai de garde à vue si elle prolonge immédiatement l’audition ?',
      'Mes actes restants respectent-ils les formes du préliminaire, notamment l’article 76 pour les perquisitions ?',
      'Ai-je proposé les suites sans décider à la place du magistrat ?',
    ],
    jury: [
      {
        id: 'j2o-q1',
        membre: 'Magistrat',
        question: 'À quel moment précis Yassine cesse-t-il d’être un témoin, et qu’est-ce qui déclenche ce changement de statut ?',
        relances: [
          'Vous l’avez entendu 40 minutes comme témoin : ses premières déclarations sont-elles utilisables ?',
          'Et si les soupçons étaient apparus dès la convocation, avant même l’audition ?',
        ],
        attendu: 'La bascule a lieu à 9 h 40, quand Yassine reconnaît avoir su la destination frauduleuse des documents : il existe alors des raisons plausibles de le soupçonner de faux et de complicité d’escroquerie. Les déclarations recueillies avant, alors qu’il était véritablement témoin, restent au procès-verbal avec leur heure ; aucune question sur les faits ne doit suivre avant la notification des droits de suspect. Si les soupçons préexistaient à la convocation, il aurait fallu le convoquer d’emblée comme suspect en audition libre (art. 61-1), pas comme témoin.',
      },
      {
        id: 'j2o-q2',
        membre: 'Commissaire',
        question: 'Yassine veut partir et ne veut plus répondre. Concrètement, que faites-vous dans les cinq minutes ?',
        relances: [
          'Son silence suffit-il à justifier une garde à vue ?',
          'Que notez-vous au procès-verbal, et à quelle heure ?',
        ],
        attendu: 'Arrêter l’audition comme témoin, lui notifier ses droits de suspect en audition libre (art. 61-1) s’il accepte de rester, ou le laisser partir s’il le souhaite : en audition libre, il peut quitter les locaux à tout moment. Le refus de répondre ne justifie pas à lui seul une garde à vue ; celle-ci suppose l’unique moyen de parvenir à un objectif de l’article 62-2, par exemple empêcher une concertation ou une disparition de preuves, et doit être motivée comme telle. Le procès-verbal mentionne l’heure du changement de statut, la notification des droits et le choix exprimé.',
      },
      {
        id: 'j2o-q3',
        membre: 'Magistrat',
        question: 'Vous placez finalement Yassine en garde à vue à 10 h 00. De quand court le délai, et quand expire-t-il ?',
        relances: [
          'Quels motifs de l’article 62-2 invoquez-vous, précisément ?',
          'Qui avisez-vous, et dans quel délai ?',
        ],
        attendu: 'La garde à vue prolonge immédiatement l’audition commencée à 9 h 00 : le délai court depuis 9 h 00 et le délai initial de 24 heures expire le lendemain à 9 h 00. Les motifs de l’article 62-2 doivent être concrets : exécution d’investigations impliquant sa présence, empêchement de concertation avec son frère ou de modification des preuves, garantie de présentation au procureur. Avis au procureur dès le placement, notification complète des droits de l’article 63-1, avocat avisé sans délai.',
      },
      {
        id: 'j2o-q4',
        membre: 'Commissaire',
        question: 'Vous voulez perquisitionner l’atelier de Yassine pour saisir les fichiers d’impression. Dans quel cadre, et avec quelles formes ?',
        relances: [
          'Il refuse son assentiment : que faites-vous ?',
          'Et si l’atelier est aussi son domicile ?',
        ],
        attendu: 'Enquête préliminaire : la perquisition suppose l’assentiment exprès et écrit de l’occupant (art. 76 du code de procédure pénale) ; à défaut, autorisation du juge des libertés et de la détention saisi par le procureur, lorsque les conditions légales sont réunies, ordonnance annexée à la procédure. Heures légales, présence de l’occupant ou de témoins, saisies décrites et placées sous scellés numérotés. Le caractère de domicile renforce la protection : aucune entrée sans assentiment ou autorisation.',
      },
      {
        id: 'j2o-q5',
        membre: 'Magistrat',
        question: 'Qualifiez précisément les faits reprochés à chacun des deux frères.',
        relances: [
          'Yassine est-il auteur, coauteur ou complice de l’escroquerie ?',
          'La vulnérabilité de Mme L. change-t-elle la qualification ?',
        ],
        attendu: 'Karim : escroquerie (art. 313-1 du code pénal) et usage de faux (art. 441-1). Yassine : auteur du faux (fabrication des documents) et complice de l’escroquerie par fourniture de moyens en connaissance de cause (art. 121-7), pas coauteur faute d’acte de tromperie auprès de la victime. La particulière vulnérabilité de Mme L. peut être discutée au titre de l’article 313-2, sans l’affirmer sur le seul âge : il faut une vulnérabilité apparente ou connue de l’auteur, établie au dossier.',
      },
      {
        id: 'j2o-q6',
        membre: 'Commissaire',
        question: 'Karim est convoqué demain. Comment préparez-vous son audition pour ne pas fragiliser la procédure ?',
        relances: [
          'Audition libre ou garde à vue : quels critères de choix ?',
          'Que faites-vous si, convoqué comme témoin, il devient suspect en cours d’audition ?',
        ],
        attendu: 'Karim est suspect dès la convocation : il est convoqué pour une audition libre de suspect (art. 61-1) ou, si la contrainte est nécessaire et les conditions de l’article 62-2 réunies, interpellé et placé en garde à vue. Le choix se motive par les objectifs poursuivis (investigations impliquant sa présence, risque de concertation ou de disparition de preuves, présentation au magistrat), pas par commodité. Il ne doit en aucun cas être convoqué comme témoin alors que les soupçons existent déjà ; si un témoin devient suspect en cours d’audition, on arrête, on notifie les droits de suspect avant toute nouvelle question sur les faits, et on acte l’heure de la bascule.',
      },
    ],
  },
];
