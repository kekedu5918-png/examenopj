/**
 * Mission du jour : 3 quêtes générées uniquement depuis des données réelles
 * (cartes dues SM-2, file d'erreurs, thème le plus faible, définitions
 * maîtrisées, leçon suivante du parcours), compatibles avec le quota gratuit
 * (5 questions de quiz + 5 flashcards par jour, voir
 * `src/features/access/get-content-access.ts`).
 *
 * Fonction pure : l'appelant (serveur ou client) fournit l'état réel, la
 * mission est déterministe pour un jour Paris donné. Les identifiants de
 * quête sont stables (`<jour>:<kind>`) pour l'idempotence XP/journal.
 */

import { type ExamPhase } from './exam-phase';
import { type ParisDayId,XP_RULES } from './habit';

/** Quotas gratuits journaliers (miroir de get-content-access, sans import serveur). */
export const FREE_QUIZ_QUESTIONS_PER_DAY = 5;
export const FREE_FLASHCARDS_PER_DAY = 5;

/** Plafonds de cible en accès complet (session raisonnable, pas un marathon). */
export const MISSION_PREMIUM_CAPS = { dueCards: 10, quizQuestions: 10, definitions: 5 } as const;
export const MISSION_FREE_DEFINITIONS_TARGET = 3;

export type DueCard = {
  cardId: string;
  /** `flashcard_reviews.next_review_at` (ISO) ou `null` si jamais planifiée. */
  nextReviewAt: string | null;
  /** `flashcard_reviews.interval_days` (SM-2). */
  intervalDays: number;
  /** `flashcard_reviews.scope` : une même carte peut exister en plusieurs scopes. */
  scope?: string;
};

/**
 * Révisions dues dédupliquées : `flashcard_reviews` est unique par
 * (user, card_id, scope), donc une même carte peut apparaître plusieurs fois.
 * On garde une seule entrée par carte (échéance la plus ancienne, puis
 * intervalle le plus court), uniquement celles dues à `now`, triées de la
 * plus en retard à la moins en retard.
 */
export function dedupeDueCards(cards: readonly DueCard[], now: Date = new Date()): DueCard[] {
  const byCard = new Map<string, DueCard>();
  for (const card of cards) {
    const cardId = card.cardId?.trim();
    if (!cardId || !card.nextReviewAt) continue;
    const dueAt = new Date(card.nextReviewAt).getTime();
    if (!Number.isFinite(dueAt) || dueAt > now.getTime()) continue;
    const existing = byCard.get(cardId);
    if (
      !existing ||
      dueAt < new Date(existing.nextReviewAt as string).getTime() ||
      (dueAt === new Date(existing.nextReviewAt as string).getTime() &&
        card.intervalDays < existing.intervalDays)
    ) {
      byCard.set(cardId, { ...card, cardId });
    }
  }
  return [...byCard.values()].sort((a, b) => {
    const byDue =
      new Date(a.nextReviewAt as string).getTime() - new Date(b.nextReviewAt as string).getTime();
    return byDue !== 0 ? byDue : a.intervalDays - b.intervalDays;
  });
}

export type MissionQuestKind =
  | 'due_cards'
  | 'quiz_mistakes'
  | 'quiz_weak_theme'
  | 'quiz_global'
  | 'definitions'
  | 'lesson'
  | 'reading'
  | 'targeted_session'
  | 'simulation'
  | 'chaine';

export type MissionQuest = {
  /** Stable pour le jour : `<parisDay>:<kind>` (idempotence XP/journal). */
  id: string;
  kind: MissionQuestKind;
  label: string;
  detail: string;
  href: string;
  /** Objectif chiffré de la quête (jamais au-delà du quota restant en gratuit). */
  target: number;
  /** Progression réelle du jour, plafonnée à `target` pour l'affichage. */
  progress: number;
  unit: 'cartes' | 'questions' | 'définitions' | 'leçon' | 'fiche' | 'sujet' | 'chaîne';
  xpReward: number;
  status: 'todo' | 'done';
};

export type DailyMission = {
  parisDay: ParisDayId;
  quests: MissionQuest[];
  completedCount: number;
  totalXpReward: number;
  /** Bonus crédité quand les 3 quêtes sont terminées. */
  completionBonusXp: number;
  isComplete: boolean;
};

export type DailyMissionInput = {
  parisDay: ParisDayId;
  /**
   * Phase de préparation du jour (lot 1 « parcours candidat »), calculée
   * par l'appelant depuis la date d'examen globale. Optionnelle : absente
   * ou `null`, la mission composée est exactement la mission historique.
   */
  examPhase?: ExamPhase | null;
  /** Accès complet (Premium/essai) : cibles élargies, pas de plafond quota. */
  hasFullAccess: boolean;
  /** Cartes dues brutes (dédupliquées ici) ou déjà dédupliquées. */
  dueCards: readonly DueCard[];
  now?: Date;
  /** Questions en file d'erreurs (réelle, ex. `examenopj:quiz-mistake-queue`). */
  mistakeCount: number;
  /** Thème déjà travaillé au record le plus faible, ou `null` si aucun historique. */
  weakestTheme: { numero: number; titre: string; bestPercent: number } | null;
  masteredDefinitions: number;
  totalDefinitions: number;
  /**
   * Définitions « Par cœur » dues (SM-2, scope `par-coeur` de
   * `flashcard_reviews`) : file distincte des flashcards. Quand elle est
   * non vide, la quête définitions du jour vise ces dues — jamais les
   * deux files à la fois, et une carte Par cœur ne compte jamais comme
   * une flashcard due (double comptage exclu, y compris si elle arrive
   * par erreur dans `dueCards`).
   */
  parCoeurDueCards?: readonly DueCard[];
  /** Révisions Par cœur réellement notées aujourd'hui (progression de la quête dues). */
  parCoeurReviewedToday?: number;
  /** Prochaine leçon du parcours (href réel), ou `null`. */
  nextLesson: { title: string; href: string } | null;
  /** Consommation réelle du jour, pour plafonner les cibles au quota restant. */
  usedToday: { quizQuestions: number; flashcards: number };
  /** Progression réelle du jour par type d'activité. */
  doneToday: {
    flashcardsReviewed: number;
    quizQuestions: number;
    definitionsMastered: number;
    lessonsCompleted: number;
    /** Fiches fondamentaux lues aujourd'hui (quête de repli). */
    fichesRead?: number;
    /** Chaînes de qualification terminées aujourd'hui (lot 2). */
    chainesTerminees?: number;
  };
  /**
   * Au moins une chaîne de qualification est proposable (lot 2) :
   * alimentée par l'appelant depuis le catalogue des sujets publics.
   * Absent ou faux, la mission composée est exactement la mission
   * historique — la quête `chaine` n'apparaît qu'en phase Consolider.
   */
  chaineDisponible?: boolean;
};

function quest(
  parisDay: ParisDayId,
  kind: MissionQuestKind,
  fields: Omit<MissionQuest, 'id' | 'kind' | 'xpReward' | 'status' | 'progress'> & {
    rawProgress: number;
  },
): MissionQuest {
  const progress = Math.min(fields.target, Math.max(0, fields.rawProgress));
  const { rawProgress: _raw, ...rest } = fields;
  return {
    ...rest,
    id: `${parisDay}:${kind}`,
    kind,
    progress,
    xpReward: XP_RULES.missionQuest.perQuest,
    status: progress >= fields.target ? 'done' : 'todo',
  };
}

/**
 * Construit les 3 quêtes du jour, par priorité :
 * 1. révisions dues (SM-2) si le quota flashcards le permet, sinon définitions ;
 * 2. quiz (erreurs > thème faible > global) si le quota quiz le permet, sinon leçon/définitions ;
 * 3. définitions par cœur, sinon leçon du parcours, sinon quiz/cartes selon quota.
 * Aucune quête ne demande plus que le quota gratuit restant : si un quota est
 * épuisé, la quête correspondante est remplacée, jamais affichée bloquée.
 *
 * En phase `consolider` (lot 3 « parcours candidat »), l'ordre est formalisé
 * et verrouillé par test : (1) dues SM-2, (2) erreurs / thème faible /
 * session ciblée, (3) leçon-fondamental (`lesson`, repli `reading` quand
 * aucune leçon n'est disponible), les définitions passant en complément.
 * Le lot 2 y insère la quête `chaine` (qualification en chaîne) entre le
 * quiz et la leçon quand une chaîne est disponible : elle reste une
 * quête parmi les 3, à budget fermé, jamais une 4ᵉ quête.
 * En phase `simulations` (lot 4) : (1) dues SM-2 si elles existent,
 * (2) quiz erreurs/thème (la session ciblée acceptée s'y insère ensuite,
 * via `applyTargetedSessionToMission`), (3) quête `simulation` — puis
 * compléments jusqu'à 3 quêtes, jamais davantage.
 * Sans `examPhase` (ou à `null`), l'ordre historique ci-dessus s'applique
 * tel quel — rétro-compatibilité stricte.
 */
export function buildDailyMission(input: DailyMissionInput): DailyMission {
  const { parisDay, hasFullAccess } = input;
  // Source unique par file : les flashcards dues excluent le scope
  // `par-coeur`, les définitions Par cœur dues viennent de leur propre
  // entrée. Une même révision ne peut donc valider qu'une seule quête.
  const due = dedupeDueCards(
    input.dueCards.filter((c) => c.scope !== 'par-coeur'),
    input.now ?? new Date(),
  );
  const parCoeurDue = dedupeDueCards(input.parCoeurDueCards ?? [], input.now ?? new Date());
  // Capacité du jour = quota restant + progression déjà réalisée : une
  // quête terminée reste affichée « done » même quand le quota gratuit
  // est épuisé, au lieu de disparaître de la mission.
  const quizRemaining = hasFullAccess
    ? MISSION_PREMIUM_CAPS.quizQuestions
    : Math.min(
        FREE_QUIZ_QUESTIONS_PER_DAY,
        Math.max(0, FREE_QUIZ_QUESTIONS_PER_DAY - Math.max(0, input.usedToday.quizQuestions)) +
          Math.max(0, input.doneToday.quizQuestions),
      );
  const flashRemaining = hasFullAccess
    ? MISSION_PREMIUM_CAPS.dueCards
    : Math.min(
        FREE_FLASHCARDS_PER_DAY,
        Math.max(0, FREE_FLASHCARDS_PER_DAY - Math.max(0, input.usedToday.flashcards)) +
          Math.max(0, input.doneToday.flashcardsReviewed),
      );
  const definitionsLeft = Math.max(0, input.totalDefinitions - input.masteredDefinitions);
  const definitionsTarget = Math.min(
    definitionsLeft,
    hasFullAccess ? MISSION_PREMIUM_CAPS.definitions : MISSION_FREE_DEFINITIONS_TARGET,
  );

  const quests: MissionQuest[] = [];
  const usedKinds = new Set<MissionQuestKind>();
  const push = (q: MissionQuest) => {
    if (usedKinds.has(q.kind) || quests.length >= 3) return;
    usedKinds.add(q.kind);
    quests.push(q);
  };

  const dueCardsQuest = (): MissionQuest | null => {
    if (due.length === 0 || flashRemaining <= 0) return null;
    const target = Math.min(due.length, flashRemaining);
    return quest(parisDay, 'due_cards', {
      label: 'Réviser ce qui est dû',
      detail:
        target < due.length
          ? `${target} cartes sur ${due.length} dues${hasFullAccess ? '' : ' (quota gratuit du jour)'}`
          : `${due.length} carte${due.length > 1 ? 's' : ''} due${due.length > 1 ? 's' : ''} aujourd’hui`,
      href: '/entrainement/flashcards',
      target,
      rawProgress: input.doneToday.flashcardsReviewed,
      unit: 'cartes',
    });
  };

  const quizQuest = (): MissionQuest | null => {
    if (quizRemaining <= 0) return null;
    if (input.mistakeCount > 0) {
      const target = Math.min(input.mistakeCount, quizRemaining);
      return quest(parisDay, 'quiz_mistakes', {
        label: 'Retravailler vos erreurs',
        detail: `${target} question${target > 1 ? 's' : ''} sur ${input.mistakeCount} en file d’erreurs`,
        href: '/entrainement/quiz',
        target,
        rawProgress: input.doneToday.quizQuestions,
        unit: 'questions',
      });
    }
    if (input.weakestTheme && input.weakestTheme.bestPercent < 80) {
      return quest(parisDay, 'quiz_weak_theme', {
        label: `Renforcer : ${input.weakestTheme.titre}`,
        // Même duplication que quiz_global : le compte est déjà porté
        // par la cible de la quête, pas par le détail.
        detail: `Votre record sur ce thème : ${Math.round(input.weakestTheme.bestPercent)} %`,
        href: `/entrainement/quiz?mode=module&f=${input.weakestTheme.numero}`,
        target: quizRemaining,
        rawProgress: input.doneToday.quizQuestions,
        unit: 'questions',
      });
    }
    return quest(parisDay, 'quiz_global', {
      label: 'Quiz global du jour',
      // Le compte est porté par la cible de la quête (rendu « détail ·
      // cible unité » sur l'accueil) : le répéter ici produisait
      // « 5 questions, correction immédiate · 5 questions » (audit
      // 2026-12-31, point 7).
      detail: 'Correction immédiate',
      href: '/entrainement/quiz',
      target: quizRemaining,
      rawProgress: input.doneToday.quizQuestions,
      unit: 'questions',
    });
  };

  const definitionsQuest = (): MissionQuest | null => {
    // Dues Par cœur d'abord : la quête définitions (kind inchangé, donc
    // même idempotence XP/journal et aucune migration) vise les
    // définitions arrivées à échéance SM-2, avec pour progression les
    // révisions Par cœur du jour — pas les nouvelles maîtrises, pas les
    // flashcards.
    if (parCoeurDue.length > 0) {
      const target = Math.min(
        parCoeurDue.length,
        hasFullAccess ? MISSION_PREMIUM_CAPS.definitions : MISSION_FREE_DEFINITIONS_TARGET,
      );
      return quest(parisDay, 'definitions', {
        label: 'Par cœur : définitions dues',
        detail: `${parCoeurDue.length} définition${parCoeurDue.length > 1 ? 's' : ''} Par cœur due${parCoeurDue.length > 1 ? 's' : ''} · ${input.masteredDefinitions}/${input.totalDefinitions} maîtrisées`,
        href: '/infractions?vue=mot-pour-mot',
        target,
        rawProgress: input.parCoeurReviewedToday ?? 0,
        unit: 'définitions',
      });
    }
    if (definitionsTarget <= 0) return null;
    return quest(parisDay, 'definitions', {
      label: 'Par cœur : nouvelles définitions',
      detail: `${input.masteredDefinitions}/${input.totalDefinitions} définitions maîtrisées`,
      href: '/infractions?vue=mot-pour-mot',
      target: definitionsTarget,
      rawProgress: input.doneToday.definitionsMastered,
      unit: 'définitions',
    });
  };

  const lessonQuest = (): MissionQuest | null => {
    if (!input.nextLesson) return null;
    return quest(parisDay, 'lesson', {
      label: `Parcours : ${input.nextLesson.title}`,
      detail: 'Valider la leçon à 80 % ou plus',
      href: input.nextLesson.href,
      target: 1,
      rawProgress: input.doneToday.lessonsCompleted,
      unit: 'leçon',
    });
  };

  const readingQuest = (): MissionQuest =>
    quest(parisDay, 'reading', {
      label: 'Lire une fiche fondamentaux',
      detail: 'Une fiche de cours, hors quota quiz et flashcards',
      href: '/fondamentaux',
      target: 1,
      rawProgress: input.doneToday.fichesRead ?? 0,
      unit: 'fiche',
    });

  /**
   * Quête simulation (lot 4, phase `simulations` uniquement) : 1 sujet
   * complet chronométré d'examen blanc, alternance E1/E2 déterministe par
   * parité du jour Paris (jour calendaire pair → E1, impair → E2 ; deux
   * jours consécutifs alternent donc toujours). Aucune durée affichée :
   * le sujet EST la session du jour, pas une étape minutée. Aucune
   * progression inventée : l'examen blanc ne produit ni outcome de
   * re-test ni ligne de journal consommée ici, la quête reste « à faire »
   * tant qu'aucune source réelle ne dit le contraire. Le détail ne
   * prétend pas à un sujet neuf : les sujets tentés ne sont pas connus de
   * ce compositeur (risque §5.3 du plan, assumé tel quel).
   */
  /**
   * Quête chaîne de qualification (lot 2, phase `consolider` uniquement) :
   * une chaîne complète (guidée puis libre), qui entraîne la production
   * de l'Écrit 1 maillon par maillon. Progression réelle uniquement :
   * le nombre de chaînes terminées aujourd'hui, fourni par l'appelant.
   */
  const chaineQuest = (): MissionQuest | null => {
    if (input.examPhase !== 'consolider' || !input.chaineDisponible) return null;
    return quest(parisDay, 'chaine', {
      label: 'Qualification en chaîne',
      detail: 'Un micro-sujet complet : relever, qualifier, éléments, PRQC — maillon par maillon.',
      href: '/entrainement/chaine',
      target: 1,
      rawProgress: input.doneToday.chainesTerminees ?? 0,
      unit: 'chaîne',
    });
  };

  const simulationQuest = (): MissionQuest | null => {
    if (input.examPhase !== 'simulations') return null;
    const [year, month, dayOfMonth] = parisDay.split('-').map(Number);
    const dayNumber = Math.floor(Date.UTC(year, month - 1, dayOfMonth) / 86_400_000);
    const epreuve = dayNumber % 2 === 0 ? 'E1' : 'E2';
    return quest(parisDay, 'simulation', {
      label: `Simulation : sujet ${epreuve}`,
      detail:
        'Un sujet complet chronométré d’examen blanc, à traiter en conditions réelles : c’est la session du jour.',
      href: '/entrainement/examen-blanc',
      target: 1,
      rawProgress: 0,
      unit: 'sujet',
    });
  };

  // Priorités, puis compléments jusqu'à 3 quêtes réalisables aujourd'hui.
  // Phase simulations (lot 4) : dues → ciblée/quiz → simulation, puis
  // compléments. Phase consolider (lot 3) : la leçon-fondamental passe
  // avant les définitions (qui deviennent le complément). Sinon, ordre
  // historique inchangé.
  // Phase Simulations : la leçon nouvelle est EXCLUE des constructeurs
  // et du filet de sécurité (chantier « date et phase unifiées »,
  // 2026-12-28). La règle du plan hebdomadaire pour cette fenêtre —
  // « aucune notion nouvelle » — et la mission disent désormais la même
  // chose par construction : en dernière semaine, on entretient et on
  // simule, on n'attaque plus de leçon du parcours.
  const builders =
    input.examPhase === 'simulations'
      ? [dueCardsQuest, quizQuest, simulationQuest, definitionsQuest]
      : input.examPhase === 'consolider'
        ? [dueCardsQuest, quizQuest, chaineQuest, lessonQuest, definitionsQuest]
        : [dueCardsQuest, quizQuest, definitionsQuest, lessonQuest];
  for (const build of builders) {
    const q = build();
    if (q) push(q);
    if (quests.length >= 3) break;
  }
  // Filets de sécurité si des sources manquent (ex. tout est maîtrisé) :
  // quiz global ou définitions restent proposables tant qu'un quota le permet.
  if (quests.length < 3 && quizRemaining > 0 && !usedKinds.has('quiz_global')) {
    const q = quizQuest();
    if (q) push(q);
  }
  if (quests.length < 3) {
    const q =
      definitionsQuest() ??
      (input.examPhase === 'simulations' ? null : lessonQuest()) ??
      dueCardsQuest();
    if (q) push(q);
  }
  // Dernier repli hors quota : garantit 3 quêtes même quota gratuit épuisé.
  if (quests.length < 3) push(readingQuest());


  const completedCount = quests.filter((q) => q.status === 'done').length;
  return {
    parisDay,
    quests,
    completedCount,
    totalXpReward: quests.reduce((sum, q) => sum + q.xpReward, 0),
    completionBonusXp: XP_RULES.missionComplete.bonus,
    isComplete: quests.length > 0 && completedCount === quests.length,
  };
}

/**
 * Progression réelle de la quête `chaine`, appliquée côté client à la
 * mission composée côté serveur (fusion chaine-essentiel) : les chaînes
 * terminées ne sont persistées que dans le registre local des erreurs
 * (appareil du candidat, voir `countChaineSessionsOnDay`), que le serveur
 * ne peut pas lire — même patron que la session ciblée ci-dessous, dont
 * la progression est elle aussi relue du registre par `DailyMissionCard`.
 * Aucune quête ajoutée ni retirée : seule la progression (plafonnée à la
 * cible) et le statut de la quête `chaine` existante sont mis à jour,
 * compteurs de la mission recalculés. Sans quête `chaine` (hors phase
 * Consolider ou chaîne indisponible), la mission est rendue inchangée.
 */
export function applyChaineProgressToMission(
  mission: DailyMission,
  chainesTerminees: number,
): DailyMission {
  const index = mission.quests.findIndex((q) => q.kind === 'chaine');
  if (index < 0) return mission;
  const current = mission.quests[index];
  const progress = Math.min(current.target, Math.max(0, chainesTerminees));
  if (progress === current.progress) return mission;
  const updated: MissionQuest = {
    ...current,
    progress,
    status: progress >= current.target ? 'done' : 'todo',
  };
  const quests = mission.quests.map((q, i) => (i === index ? updated : q));
  const completedCount = quests.filter((q) => q.status === 'done').length;
  return {
    ...mission,
    quests,
    completedCount,
    isComplete: quests.length > 0 && completedCount === quests.length,
  };
}

/**
 * Session ciblée acceptée la veille (chantier 2 du lot « plan sincère »),
 * insérée dans la mission du jour À BUDGET FERMÉ :
 * - elle ne vaut que le jour cible (`targetDay` = jour de la mission) ;
 * - elle REMPLACE la dernière quête qui n'est pas les cartes dues SM-2 —
 *   la mission garde son plafond de 3 quêtes, rien ne s'additionne, et
 *   le bloc remplacé est nommé dans le détail de la quête ;
 * - VETO SM-2 : la quête `due_cards` n'est jamais remplacée ni déplacée ;
 *   si la mission ne contenait que des dues (impossible par construction,
 *   une seule quête de dues existe), la mission reste inchangée.
 * - En phase Simulations (lot 4), la quête `simulation` n'est pas non plus
 *   remplaçable : la session ciblée acceptée prend le créneau 2 (la quête
 *   quiz qu'elle remplace), jamais celui du sujet, et ne crée pas de
 *   4ᵉ quête — le remplacement se fait toujours en place.
 * La progression vient des résultats réels enregistrés sur le point le
 * jour même (registre des erreurs), fournis par l'appelant.
 */
export function applyTargetedSessionToMission(
  mission: DailyMission,
  accepted: {
    pointKey: string;
    pointLabel: string;
    href: string;
    justification: string;
    errorCount: number;
    targetDay: ParisDayId;
  } | null,
  progressToday: number,
): DailyMission {
  if (!accepted || accepted.targetDay !== mission.parisDay) return mission;
  // Bloc remplaçable : tout sauf les cartes dues SM-2 (veto). En phase
  // Simulations, la quête `simulation` est protégée elle aussi : la
  // ciblée prend le créneau de la quête quiz (créneau 2 du §2 du plan) —
  // à défaut de quête quiz, le dernier bloc remplaçable hors sujet.
  let replaceIndex = -1;
  if (mission.quests.some((q) => q.kind === 'simulation')) {
    replaceIndex = mission.quests.findIndex((q) =>
      ['quiz_mistakes', 'quiz_weak_theme', 'quiz_global'].includes(q.kind),
    );
  }
  if (replaceIndex < 0) {
    for (let i = mission.quests.length - 1; i >= 0; i -= 1) {
      const kind = mission.quests[i].kind;
      if (kind !== 'due_cards' && kind !== 'simulation') {
        replaceIndex = i;
        break;
      }
    }
  }
  if (replaceIndex < 0) return mission;
  const replaced = mission.quests[replaceIndex];
  const target = Math.max(1, Math.min(accepted.errorCount, MISSION_PREMIUM_CAPS.quizQuestions));
  const progress = Math.min(target, Math.max(0, progressToday));
  const targeted: MissionQuest = {
    id: `${mission.parisDay}:targeted_session`,
    kind: 'targeted_session',
    label: `Session ciblée : ${accepted.pointLabel}`,
    detail: `${accepted.justification} · acceptée hier : elle remplace « ${replaced.label} » dans la mission du jour. Tes cartes dues gardent la priorité.`,
    href: accepted.href,
    target,
    progress,
    unit: 'questions',
    xpReward: XP_RULES.missionQuest.perQuest,
    status: progress >= target ? 'done' : 'todo',
  };
  const quests = mission.quests.map((q, i) => (i === replaceIndex ? targeted : q));
  const completedCount = quests.filter((q) => q.status === 'done').length;
  return {
    ...mission,
    quests,
    completedCount,
    totalXpReward: quests.reduce((sum, q) => sum + q.xpReward, 0),
    isComplete: quests.length > 0 && completedCount === quests.length,
  };
}
