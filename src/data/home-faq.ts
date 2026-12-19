/** FAQ page d’accueil — unique source pour UI + JSON-LD FAQPage. */
import { OFFRE_ESSAI_JOURS, OFFRE_FAQ_DIFFERENCE } from '@/constants/offre';
export type HomeFaqItem = {
  question: string;
  answer: string;
};

export const HOME_PAGE_FAQ_ITEMS: readonly HomeFaqItem[] = [
  {
    question: 'Qui peut passer l’examen OPJ ?',
    answer:
      "L'examen OPJ est ouvert aux fonctionnaires actifs de la Police nationale titulaires, comptant au moins 3 ans de services effectifs et possédant un casier judiciaire vierge.",
  },
  {
    question: 'Combien d’épreuves comporte l’examen OPJ ?',
    answer:
      "L'examen OPJ comporte 3 épreuves : l'Épreuve 1 (DPG/DPS, 3h, coef. 2), l'Épreuve 2 (procédure pénale et rédaction de PV, 4h) et l'Épreuve 3 (oral, mise en situation, 40 min de préparation).",
  },
  {
    question: 'Le contenu d’ExamenOPJ est-il à jour pour la session 2027 ?',
    answer:
      "Oui : le contenu est aligné sur le programme officiel, réformes législatives récentes comprises, pour les examens du 8 janvier 2027 et de juin 2027. Le compte à rebours du site vise le 8 janvier, première échéance.",
  },
  {
    question: 'Quelle est la différence entre l’accès gratuit et Premium ?',
    answer: OFFRE_FAQ_DIFFERENCE,
  },
  {
    question: `Comment fonctionne l’essai de ${OFFRE_ESSAI_JOURS} jours ?`,
    answer:
      `La création d’un compte gratuit débloque automatiquement ${OFFRE_ESSAI_JOURS} jours d’accès complet, identique au Premium, sans carte bancaire. À la fin de l’essai, le compte repasse en accès gratuit (fondamentaux, infractions et mode Par cœur en accès libre, 5 quiz et 5 flashcards par jour) sauf si vous passez Premium à 4,99 €/mois ou en Pass annuel à 30 €.`,
  },
];
