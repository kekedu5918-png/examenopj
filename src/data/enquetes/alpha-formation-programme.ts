/**
 * Programme de formation — Enquête Alpha.
 * Synthèses courtes rédigées pour le candidat à partir des intitulés du
 * programme et du scénario Alpha : elles donnent le cap de chaque thème,
 * sans se substituer aux fiches détaillées du site ni aux textes en vigueur.
 */

export type AlphaFormationThemeItem = {
  id: string;
  /** Intitulé du thème au programme de formation. */
  titre: string;
  /** Synthèse candidat : ce que le thème couvre et son lien avec Alpha. */
  corps: string;
  /** Fiche riche pré-assemblée (ex. thèmes procédure Alpha). */
  richModuleId?: 'cadres-flagrance' | 'pv-formalisme-probant';
};

export type AlphaFormationSection = {
  id: 'dps' | 'procedure';
  titre: string;
  items: AlphaFormationThemeItem[];
};

export const ALPHA_FORMATION_TITRE = 'Enquête « Alpha »';

export const ALPHA_FORMATION_SCENARIO =
  'Vol dans un domicile, auteur identifié en flagrant délit.';

export const ALPHA_FORMATION_SECTIONS: AlphaFormationSection[] = [
  {
    id: 'dps',
    titre: 'Droit pénal spécial',
    items: [
      {
        id: 'biens',
        titre:
          'Atteintes aux biens (vol, extorsion, escroquerie et infractions voisines, détournements, recel et infractions assimilées, falsification des moyens de paiement)',
        corps:
          'Le socle de qualifications d’Alpha : savoir distinguer le vol des infractions voisines (extorsion, escroquerie, détournements, recel) à partir de leurs éléments constitutifs, puis repérer les circonstances qui aggravent la peine. Dans le scénario, c’est ce tri qui permet de qualifier le vol au domicile et d’écarter les qualifications qui ne collent pas aux faits.',
      },
    ],
  },
  {
    id: 'procedure',
    titre: 'Procédure pénale',
    items: [
      {
        id: 'cadres-flag',
        titre: "Les cadres juridiques (généralités), l'enquête de flagrant délit",
        corps:
          'Choisir le bon cadre d’enquête conditionne les actes que l’OPJ peut accomplir et leur régularité. Alpha se joue en flagrant délit : il faut savoir ce qui caractérise ce cadre, ce qu’il autorise et à quel moment on en sort.',
        richModuleId: 'cadres-flagrance',
      },
      {
        id: 'pv-probant',
        titre: 'Le formalisme et la valeur probante des procès-verbaux',
        corps:
          'Un PV mal formalisé fragilise toute la procédure : mentions obligatoires, signature, délais et valeur probante selon le type d’acte. C’est le fil rouge d’Alpha, du premier PV de saisine jusqu’au rapport de synthèse.',
        richModuleId: 'pv-formalisme-probant',
      },
      {
        id: 'plainte-taj',
        titre:
          "La plainte et l'audition de témoin. Les droits des victimes ; la présentation et l'identification à partir de fiches TAJ",
        corps:
          'Recueillir la plainte de la victime, l’informer de ses droits et auditionner les témoins sans orienter leurs déclarations. Le thème couvre aussi l’identification d’un suspect à partir de fiches photographiques, en évitant tout procédé suggestif.',
      },
      {
        id: 'pv-renseignements',
        titre: 'Le PV de renseignements',
        corps:
          'Consigner par écrit les informations recueillies hors audition formelle — renseignements, vérifications, démarches — pour garder une trace datée et exploitable au dossier. Dans Alpha, il sert à tracer ce qui ne relève ni des constatations ni des auditions.',
      },
      {
        id: 'constatations-voisinage',
        titre: "Les constatations et l'enquête de voisinage",
        corps:
          'Décrire objectivement la scène (état des lieux, traces, désordre) sans interprétation, puis recueillir ce que le voisinage a vu ou entendu. Ces premiers éléments matériels orientent la qualification et la recherche de l’auteur.',
      },
      {
        id: 'presentation-suspect',
        titre: 'La présentation de suspect à témoin ou victime',
        corps:
          'Présenter le suspect à la victime ou au témoin dans des conditions qui garantissent la fiabilité de la reconnaissance et le respect des droits de la personne présentée. L’acte doit être formalisé pour pouvoir être discuté ensuite.',
      },
      {
        id: 'interpellation',
        titre: "L'interpellation",
        corps:
          'Appréhender l’auteur identifié en flagrant délit : conditions, usage proportionné de la contrainte et formalités immédiates. C’est le basculement d’Alpha, de la constatation des faits à la mise en cause d’une personne.',
      },
      {
        id: 'gav-majeur',
        titre: 'La garde à vue (régime général majeur)',
        corps:
          'Le régime général de la garde à vue d’un majeur : décision et notification des droits, information des proches et du parquet, assistance de l’avocat, examen médical et contrôle de la durée. Chaque étape doit être tracée au dossier, car les irrégularités se paient en nullités.',
      },
      {
        id: 'perquisition-fouille',
        titre: 'La perquisition et la fouille intégrale',
        corps:
          'Rechercher des preuves au domicile ou sur la personne dans le respect du cadre applicable et de la dignité des personnes. Le thème distingue perquisition, visite domiciliaire et fouille, qui n’obéissent pas aux mêmes règles.',
      },
      {
        id: 'saisie-scelles',
        titre: 'La saisie et la mise sous scellé, la restitution',
        corps:
          'Saisir les objets utiles à la manifestation de la vérité, les placer sous scellés pour garantir leur intégrité, puis gérer leur restitution quand ils ne sont plus nécessaires. La chaîne de traçabilité des scellés est un point de vigilance constant.',
      },
      {
        id: 'audition-mis-en-cause',
        titre: "L'audition du mis en cause",
        corps:
          'Entendre la personne soupçonnée en respectant ses droits, notamment celui de se taire et d’être assistée, et consigner fidèlement ses déclarations. Dans Alpha, c’est le moment de confronter l’auteur aux éléments matériels recueillis.',
      },
      {
        id: 'action-publique-civile',
        titre: "L'action publique et l'action civile",
        corps:
          'Distinguer l’action publique, qui vise la sanction de l’infraction et appartient au ministère public, de l’action civile, qui vise la réparation du préjudice de la victime. Savoir qui peut déclencher chacune et comment elles s’articulent.',
      },
      {
        id: 'saisine-convocation',
        titre: 'La saisine des juridictions de jugement — la convocation par OPJ',
        corps:
          'Les voies par lesquelles une affaire arrive devant la juridiction de jugement, dont la convocation délivrée par l’OPJ sur instruction du parquet. C’est l’aboutissement procédural d’Alpha : orienter le mis en cause vers la suite judiciaire décidée.',
      },
    ],
  },
];
