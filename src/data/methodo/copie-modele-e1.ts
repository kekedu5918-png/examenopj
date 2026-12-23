import { E1_OUVERTURE } from '@/data/methodo/methode-epreuve1';
import type { CritereGrille } from '@/data/methodo/methodo-types';

import 'server-only';

/**
 * Modèle de copie épreuve 1 complet — axe 7.
 *
 * Support choisi : le corrigé E1 du jeu 2 d’examen blanc
 * (`src/data/examen-blanc-jeu2.ts`, « Le faux artisan »), le plus complet
 * des deux corrigés E1 du site : chaque infraction y est déjà démontrée
 * dans l’ordre matériel → moral → légal (PRQC), la tentative y est
 * démontrée au niveau matériel, la participation de Yassine y est
 * distinguée en trois rôles, et la conclusion est par personne avec
 * concours d’infractions (art. 132-2, 132-3, 132-4). Il avait déjà servi
 * de base de modèle.
 *
 * Ce fichier ne contient AUCUN contenu juridique nouveau : c’est une
 * restructuration en copie continue du corrigé existant, augmentée
 * d’annotations pédagogiques rattachées au barème de formation
 * (démonstration 15, introduction 1, présentation 2, conclusion 2).
 * Les points documentés « en suspens » du corrigé source (circonstance
 * aggravante de vulnérabilité, art. 313-2) sont conservés tels quels.
 *
 * Étiquette honnête, affichée avec la copie : copie fictive reconstruite
 * à partir du corrigé d’entraînement du site — jamais une copie
 * officielle ni une copie réelle de candidat.
 */

export const ETIQUETTE_COPIE_MODELE_E1 =
  'Copie fictive d’entraînement, reconstruite à partir du corrigé du jeu 2 d’examen blanc du site — ce n’est ni une copie officielle ni une copie réelle de candidat. Le barème annoté est le barème de formation (démonstration 15, introduction 1, présentation 2, conclusion 2), pas le barème du jury.';

export type SectionCopieModeleE1 = {
  id: string;
  titre: string;
  /** Critère du barème auquel la section se rattache. */
  bareme: string;
  /** Annotation marginale pédagogique, comme sur les copies de calibration. */
  annotation: string;
  /** Vrai pour les sections montrées dans l’aperçu gratuit. */
  apercuGratuit?: boolean;
  paragraphes: string[];
};

export const COPIE_MODELE_E1: {
  id: string;
  titre: string;
  sujetTitre: string;
  sujet: string[];
  ouverture: string;
  introductionListe: string[];
  sections: SectionCopieModeleE1[];
  notation: CritereGrille[];
} = {
  id: 'copie-modele-e1-faux-artisan',
  titre: 'Modèle de copie épreuve 1 complet — Le faux artisan (jeu 2 d’examen blanc)',
  sujetTitre: 'Le faux artisan : escroquerie, dépôt détourné, faux et recel (sujet fictif d’entraînement)',
  sujet: [
    'Karim T., 38 ans, ancien ouvrier du bâtiment radié du registre des artisans, se présente au domicile de Mme L., 78 ans, qui vit seule. Il porte une tenue de travail au logo d’une entreprise de rénovation connue, se dit « chef d’équipe certifié » de cette entreprise et lui présente une attestation d’assurance décennale ainsi qu’un devis à en-tête de l’entreprise, documents qu’il a fait fabriquer par son frère Yassine, imprimeur, en sachant qu’ils étaient destinés à tromper des clients. Il explique à Mme L. que sa toiture menace de s’effondrer et qu’il faut signer et verser un acompte immédiatement pour « bloquer le chantier ». Convaincue, Mme L. lui remet un chèque de 4 000 euros. Karim encaisse le chèque et ne reviendra jamais.',
    'Le voisin de Mme L., M. D., qui connaît Karim de longue date et sait qu’il est artisan, lui confie la semaine suivante sa perceuse professionnelle, d’une valeur de 900 euros, ainsi que 1 500 euros en espèces, à charge pour Karim d’acheter les matériaux d’une terrasse et de lui restituer la perceuse et le reliquat. Karim vend la perceuse à un brocanteur et dépense l’argent. Yassine, qui savait d’où provenait la perceuse et dans quelles conditions elle avait été confiée à son frère, accepte d’en recevoir le prix de vente, 400 euros, qu’il conserve.',
    'Quelques jours plus tard, Karim se présente chez un autre particulier, M. P., avec la même tenue et les mêmes documents, et lui demande un acompte de 3 000 euros pour des travaux urgents. M. P., méfiant, refuse de payer et appelle la police ; Karim prend la fuite sans avoir rien obtenu.',
    'Interpellé, Karim reconnaît les faits. Il soutient que Mme L. et M. D. lui ont « remis volontairement » l’argent et la perceuse, donc qu’il n’y a ni vol ni infraction. Yassine affirme qu’il n’a « fait qu’imprimer des papiers » et reçu « un remboursement » de son frère.',
  ],
  ouverture: E1_OUVERTURE,
  introductionListe: [
    '1) l’escroquerie commise au préjudice de Mme L. ;',
    '2) l’abus de confiance commis au préjudice de M. D. ;',
    '3) le faux et l’usage de faux ;',
    '4) le recel du produit de l’abus de confiance ;',
    '5) la tentative d’escroquerie commise au préjudice de M. P.',
  ],
  sections: [
    {
      id: 'fait-1-escroquerie',
      titre: 'Fait 1 — Mme L. : escroquerie (art. 313-1 du code pénal)',
      bareme: 'Démonstration — 15 pts',
      annotation:
        'Première démonstration complète : matériel en trois temps (tromperie, remise, préjudice), moral appliqué à l’argument de la remise « volontaire », puis phrase légale PRQC. La circonstance aggravante est discutée et laissée en suspens, pas affirmée.',
      apercuGratuit: true,
      paragraphes: [
        'Élément matériel, en trois temps. La tromperie : Karim use d’une fausse qualité (chef d’équipe certifié d’une entreprise dont il ne fait pas partie) et de manœuvres frauduleuses (tenue au logo de l’entreprise, attestation d’assurance et devis fabriqués, urgence mise en scène de la toiture qui menace de s’effondrer). C’est ce qui dépasse le simple mensonge, lequel, isolé, ne suffit pas à caractériser l’escroquerie : ici, le mensonge est corroboré par des éléments extérieurs destinés à lui donner force et crédit. La remise : Mme L., déterminée par cette tromperie, remet un chèque de 4 000 euros. Le préjudice : elle perd cette somme sans contrepartie, Karim encaissant le chèque sans jamais revenir.',
        'Élément moral : Karim a conscience d’utiliser des moyens frauduleux en vue d’obtenir la remise ; son argument selon lequel la remise était « volontaire » est inopérant, car le consentement de la victime a été vicié par la tromperie, ce qui est précisément le mécanisme de l’escroquerie. Il n’y a en revanche pas vol (art. 311-1) : aucune soustraction, la chose a été remise.',
        'Élément légal : ces faits, prévus et réprimés par l’article 313-1 du code pénal — qui réprime le fait, « soit par l’usage d’un faux nom ou d’une fausse qualité, soit par l’abus d’une qualité vraie, soit par l’emploi de manœuvres frauduleuses, de tromper une personne physique ou morale et de la déterminer ainsi, à son préjudice ou au préjudice d’un tiers, à remettre des fonds, des valeurs ou un bien quelconque » —, constituent une escroquerie, qui est un délit.',
        'Discussion — circonstance aggravante : celle de l’article 313-2 du code pénal, tenant à la particulière vulnérabilité de la victime, due notamment à son âge et apparente ou connue de l’auteur, peut être envisagée : Mme L. a 78 ans, vit seule, et Karim exploite une prétendue urgence. Mais l’âge seul ne suffit pas : la copie signale la piste, cherche dans le dossier ce qui établit une particulière vulnérabilité connue de Karim, et ne l’affirme pas sans élément. Point de vigilance conservé du corrigé source : circonstance aggravante de vulnérabilité (art. 313-2) en suspens — l’âge seul ne suffit pas. C’est la discussion motivée qui rapporte les points, pas l’affirmation.',
      ],
    },
    {
      id: 'fait-2-abus-de-confiance',
      titre: 'Fait 2 — M. D. : abus de confiance (art. 314-1 du code pénal)',
      bareme: 'Démonstration — 15 pts',
      annotation:
        'Même ordre de démonstration. Le point qui rapporte : les distinctions avec le vol et l’escroquerie sont démontrées, pas seulement annoncées — c’est la frontière entre les deux remises volontaires qui fait le sujet.',
      paragraphes: [
        'Élément matériel : une remise préalable et précaire — M. D. confie sa perceuse et 1 500 euros à charge d’acheter des matériaux, de restituer l’outil et le reliquat ; Karim n’en devient pas propriétaire, il en est détenteur précaire. Un acte de détournement : il vend la perceuse et dépense l’argent, se comportant en propriétaire. Un préjudice : M. D. perd l’outil et les fonds.',
        'Élément moral : Karim a conscience de la précarité de sa détention et de l’obligation de restitution ou d’affectation, et détourne malgré tout.',
        'Élément légal : ces faits, prévus et réprimés par l’article 314-1 du code pénal — « le fait par une personne de détourner, au préjudice d’autrui, des fonds, des valeurs ou un bien quelconque qui lui ont été remis et qu’elle a acceptés à charge de les rendre, de les représenter ou d’en faire un usage déterminé » —, constituent un abus de confiance, qui est un délit.',
        'Distinctions attendues : pas de vol, car il n’y a pas soustraction frauduleuse, la remise était volontaire et licite ; pas d’escroquerie, car cette remise n’a pas été obtenue par une tromperie, M. D. connaissait Karim et lui a fait confiance librement. C’est exactement la frontière entre les deux infractions : dans l’escroquerie, la tromperie précède et détermine la remise ; dans l’abus de confiance, la remise est régulière et le détournement la suit.',
      ],
    },
    {
      id: 'yassine-faux-complicite-recel',
      titre: 'Yassine — Faux, complicité d’escroquerie, recel',
      bareme: 'Démonstration — 15 pts (participation : art. 121-4, 121-6, 121-7)',
      annotation:
        'Participation traitée ici, infraction par infraction : Yassine n’est pas coauteur de l’escroquerie (art. 121-4 écarté, il n’en réalise pas les éléments), il en est complice par fourniture de moyens (art. 121-7, puni comme l’auteur par l’art. 121-6), et auteur du faux et du recel. Trois rôles distingués, jamais confondus.',
      paragraphes: [
        'Fabrication des documents — Élément matériel : Yassine fabrique l’attestation d’assurance et le devis à en-tête, écrits qui altèrent la vérité et sont destinés à établir une qualité et une garantie. Élément moral : il les fabrique en sachant leur destination frauduleuse — son argument (« je n’ai fait qu’imprimer des papiers ») tombe dès lors que la connaissance de l’usage frauduleux est établie. Élément légal : ces faits constituent un faux au sens de l’article 441-1 du code pénal, « altération frauduleuse de la vérité, de nature à causer un préjudice, accomplie par quelque moyen que ce soit, dans un écrit ou tout autre support d’expression de la pensée qui a pour objet ou qui peut avoir pour effet d’établir la preuve d’un droit ou d’un fait ayant des conséquences juridiques » ; le préjudice, au moins possible, est caractérisé. L’usage de ces faux par Karim relève de la même incrimination, pour Karim cette fois.',
        'Complicité d’escroquerie : en fournissant les documents qui ont servi à tromper Mme L., en connaissance de cause, Yassine aide ou assiste l’auteur principal au sens de l’article 121-7 du code pénal ; il est punissable comme complice de l’escroquerie (art. 121-6 du code pénal), en plus de sa qualité d’auteur du faux. La copie distingue les deux casquettes au lieu de choisir l’une contre l’autre.',
        'Réception des 400 euros — élément matériel : Yassine reçoit et conserve le prix de vente de la perceuse. Élément moral : il savait d’où provenait la perceuse et dans quelles conditions elle avait été confiée à son frère. Élément légal : ces faits constituent un recel au sens de l’article 321-1 du code pénal, fait de détenir ou de transmettre une chose en sachant qu’elle provient d’un crime ou d’un délit, ou d’en faire office d’intermédiaire. Ce recel est distinct de sa complicité d’escroquerie, qui portait sur d’autres faits et une autre victime.',
      ],
    },
    {
      id: 'fait-3-tentative',
      titre: 'M. P. — Tentative d’escroquerie',
      bareme: 'Démonstration — 15 pts (tentative démontrée au niveau matériel)',
      annotation:
        'La tentative se démontre au niveau matériel : commencement d’exécution distingué des actes préparatoires, et absence de désistement volontaire. Pas de remise, donc pas d’escroquerie consommée — et pas d’infraction inventée pour combler.',
      paragraphes: [
        'Élément matériel : aucune remise n’a eu lieu, mais il y a commencement d’exécution — Karim ne s’est pas borné à préparer, il s’est présenté chez M. P. avec la tenue et les faux documents et a demandé l’acompte, actes qui tendent directement à la tromperie et à la remise. À l’inverse, la seule fabrication des documents, sans démarche auprès d’une victime, serait restée un acte préparatoire pour l’escroquerie (tout en constituant déjà le faux).',
        'Élément moral : l’intention d’obtenir la remise par les mêmes moyens frauduleux que chez Mme L. est établie par la démarche elle-même ; l’échec tient au refus de M. P. et à l’appel à la police, circonstances indépendantes de la volonté de Karim : pas de désistement volontaire.',
        'Élément légal : la tentative d’escroquerie est punissable en vertu de l’article 313-3 du code pénal (avec l’article 121-5 du code pénal pour la tentative). La tentative est donc caractérisée.',
      ],
    },
    {
      id: 'conclusion',
      titre: 'Conclusion — par personne, puis concours d’infractions',
      bareme: 'Conclusion — 2 pts',
      annotation:
        'Conclusion par personne d’abord, concours ensuite : c’est l’ordre du barème. La responsabilité de chacun est pleine et entière en l’état du dossier — aucune cause d’irresponsabilité ni de justification n’est soulevée par les faits du thème, et la copie le dit sans en inventer.',
      paragraphes: [
        'Karim pourrait être poursuivi comme auteur de l’escroquerie au préjudice de Mme L. (aggravation discutée, en suspens), de l’abus de confiance au préjudice de M. D., de l’usage de faux et de la tentative d’escroquerie au préjudice de M. P. Sa responsabilité est pleine et entière : l’argument de la remise « volontaire » est écarté dans les deux cas, pour des raisons opposées que la copie a explicitées.',
        'Yassine pourrait être poursuivi comme auteur du faux, complice de l’escroquerie et auteur du recel. Sa responsabilité est pleine et entière : ni l’argument de la simple impression ni celui du « remboursement » ne résistent aux éléments du thème.',
        'Il y a concours d’infractions au sens de l’article 132-2 du code pénal, ce qui entraîne l’application des articles 132-3 et 132-4 du code pénal.',
      ],
    },
  ],
  notation: [
    {
      critere: 'Démonstration (barème de formation)',
      points: 15,
      attendu:
        'Sur 15 : chaque infraction démontrée dans l’ordre matériel → moral → légal (phrase PRQC) ; circonstances aggravantes traitées une à une et conclues (retenue, écartée ou en suspens motivé) ; tentative démontrée au niveau matériel ; participation discutée (121-4, 121-6, 121-7) ; responsabilité conclue par personne. −5 points par mauvaise infraction.',
    },
    {
      critere: 'Introduction (barème de formation)',
      points: 1,
      attendu: 'Sur 1 : ouverture par la phrase exacte de la formation, suivie de la liste numérotée des infractions simples contextualisées.',
    },
    {
      critere: 'Présentation (barème de formation)',
      points: 2,
      attendu: 'Sur 2 : copie continue, un développement par fait dans l’ordre de l’introduction, titres alignés sur la liste, copie terminée dans le temps.',
    },
    {
      critere: 'Conclusion (barème de formation)',
      points: 2,
      attendu: 'Sur 2 : conclusion par personne, puis concours d’infractions discuté (art. 132-2, 132-3, 132-4). Une note de 5/20 ou moins est éliminatoire.',
    },
  ],
};
