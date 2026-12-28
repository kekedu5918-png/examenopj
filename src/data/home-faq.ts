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
      "Les membres du corps d'encadrement et d'application de la police nationale, dès leur nomination en qualité de gardiens de la paix stagiaires (art. A. 13 du code de procédure pénale, arrêté du 10 mars 2026).",
  },
  {
    question: 'Combien d’épreuves comporte l’examen OPJ ?',
    answer:
      "L'examen OPJ comporte 3 épreuves : l'Épreuve 1 (DPG/DPS, 3h, coef. 2), l'Épreuve 2 (procédure pénale et rédaction de PV, 4h, coef. 3), l'Épreuve 3 (oral, mise en situation, 40 min de préparation + 20 min d'épreuve, coef. 1).",
  },
  {
    question: 'Le contenu d’ExamenOPJ est-il à jour pour la session 2027 ?',
    answer:
      "Oui. Le contenu suit le programme officiel, réformes récentes comprises, pour les examens du 8 janvier 2027 et de juin 2027. Le compte à rebours du site suit la session que tu vises : le 8 janvier par défaut, ou ton repère de juin si tu choisis cette session.",
  },
  {
    question: 'Quelle est la différence entre l’accès gratuit et Premium ?',
    answer: OFFRE_FAQ_DIFFERENCE,
  },
  {
    question: `Comment fonctionne l’essai de ${OFFRE_ESSAI_JOURS} jours ?`,
    answer:
      `Quand tu crées ton compte gratuit, tu as automatiquement ${OFFRE_ESSAI_JOURS} jours d’accès complet, comme avec Premium, sans carte bancaire. À la fin de l’essai, tu repasses en accès gratuit : fondamentaux, infractions et mode Par cœur en accès libre, 5 quiz et 5 flashcards par jour. Tu pourras ensuite passer Premium à 4,99 €/mois ou prendre le Pass annuel à 30 € — la souscription en ligne n’est pas encore ouverte.`,
  },
];
