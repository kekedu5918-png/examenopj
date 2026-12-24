import { addDaysToDayId, diffDayIds, type ParisDayId,parisDayId } from './habit';

/**
 * Suivi honnête des erreurs de session (lot « plan sincère », chantier 1).
 *
 * Vocabulaire verrouillé :
 * - une erreur commise dans une session est marquée « à re-tester » —
 *   jamais « corrigée » à chaud, dans la même session ;
 * - elle ne passe « corrigée » que si elle est re-testée lors d'un jour
 *   Paris ULTÉRIEUR (J+1, J+3…) et réussie sans aide ce jour-là ;
 * - un re-test échoué la laisse « à re-tester » et redémarre la fenêtre
 *   depuis ce nouvel échec.
 *
 * Aucune file parallèle : ce registre local (même support que la file
 * d'erreurs quiz `examenopj:quiz-mistake-queue`, qui reste la file de
 * re-test des questions) indexe les erreurs par item et par point, et
 * pointe vers les mécanismes existants — file d'erreurs pour le quiz,
 * planning SM-2 pour les flashcards et le Par cœur (une carte ratée y
 * est déjà reprogrammée par le code de notation existant). Le registre
 * ne stocke que le statut de re-test, pas de nouvelle file de contenus.
 *
 * Fonctions pures : l'appelant fournit le jour Paris et l'identifiant de
 * session ; l'idempotence par session rend les doubles montages sûrs.
 */

export type RetestSource = 'quiz' | 'flashcards' | 'par-coeur' | 'chaine';

/** Résultat d'un item dans une session, du point de vue du re-test. */
export type RetestOutcome = {
  /** Identifiant stable de l'item (question, carte, définition). */
  itemKey: string;
  source: RetestSource;
  /** Point stable auquel l'erreur se rattache (thème, famille…). */
  pointKey: string;
  /** Libellé humain du point, sans code interne. */
  pointLabel: string;
  /** Libellé humain de l'item (question, nom de carte, infraction). */
  label: string;
  themeLabel: string;
  /** Article / cadre légal quand la donnée existe, sinon absent. */
  reference?: string;
  ok: boolean;
  /** Réussite obtenue avec une aide affichée : ne vaut pas correction. */
  aided?: boolean;
};

export type RetestStatus = 'a-retester' | 'corrigee';

export type RetestRecord = {
  itemKey: string;
  source: RetestSource;
  pointKey: string;
  pointLabel: string;
  label: string;
  themeLabel: string;
  reference?: string;
  status: RetestStatus;
  /** Jour Paris du dernier échec (fenêtre de correction ancrée dessus). */
  markedDay: ParisDayId;
  markedSessionId: string;
  /** Jour Paris de la correction vérifiée, `null` tant qu'à re-tester. */
  resolvedDay: ParisDayId | null;
  /** Chaque échec, par jour et session distincte (preuve du chantier 2). */
  errorEvents: { day: ParisDayId; sessionId: string }[];
  /**
   * Re-tests postérieurs au marquage. `eligible` = jour strictement
   * postérieur au dernier échec : seul un re-test éligible peut corriger.
   */
  retestEvents: { day: ParisDayId; ok: boolean; eligible: boolean }[];
};

export type RetestRefusal = { pointKey: string; refusedDay: ParisDayId };

export type AcceptedTomorrowSession = {
  pointKey: string;
  pointLabel: string;
  href: string;
  /** Justification chiffrée affichée au moment de la proposition. */
  justification: string;
  errorCount: number;
  sessionCount: number;
  acceptedDay: ParisDayId;
  /** Jour Paris où la session doit apparaître dans la mission. */
  targetDay: ParisDayId;
  /** Événement analytics « réalisée » déjà émis (une seule fois). */
  completionTracked?: boolean;
};

export type TomorrowProposal = { pointKey: string; day: ParisDayId };

export type RetestAcceptance = { pointKey: string; acceptedDay: ParisDayId; targetDay: ParisDayId };

export type RetestLedger = {
  records: RetestRecord[];
  processedSessionIds: string[];
  refusals: RetestRefusal[];
  accepted: AcceptedTomorrowSession | null;
  /** Propositions affichées (dénominateur du taux d'acceptation). */
  proposals: TomorrowProposal[];
  /** Acceptations passées (numérateur du taux, réalisation du lendemain). */
  acceptances: RetestAcceptance[];
};

export function emptyRetestLedger(): RetestLedger {
  return {
    records: [],
    processedSessionIds: [],
    refusals: [],
    accepted: null,
    proposals: [],
    acceptances: [],
  };
}

export type ApplySessionResult = {
  ledger: RetestLedger;
  /** Erreurs nouvellement marquées ou re-marquées « à re-tester ». */
  marked: RetestRecord[];
  /** Erreurs passées « corrigée » par cette session (re-test éligible). */
  resolved: RetestRecord[];
  /** Erreurs re-testées ce jour-là mais toujours pas corrigées. */
  stillPending: RetestRecord[];
};

/**
 * Applique les résultats d'une session au registre.
 *
 * Règles, dans l'ordre :
 * 1. session déjà traitée (même `sessionId`) → aucun effet (idempotent) ;
 * 2. échec → l'item est (re)marqué « à re-tester », ancré sur ce jour ;
 * 3. réussite sans aide, un jour strictement postérieur au dernier
 *    échec → « corrigée » ; le même jour (même session ou session
 *    ultérieure du même jour) → reste « à re-tester » ;
 * 4. réussite avec aide → jamais une correction.
 */
export function applySessionOutcomes(
  ledger: RetestLedger,
  input: { sessionId: string; day: ParisDayId; outcomes: readonly RetestOutcome[] },
): ApplySessionResult {
  if (ledger.processedSessionIds.includes(input.sessionId)) {
    return { ledger, marked: [], resolved: [], stillPending: [] };
  }
  const records = ledger.records.map((r) => ({
    ...r,
    errorEvents: [...r.errorEvents],
    retestEvents: [...r.retestEvents],
  }));
  const byKey = new Map(records.map((r) => [r.itemKey, r]));
  const marked: RetestRecord[] = [];
  const resolved: RetestRecord[] = [];
  const stillPending: RetestRecord[] = [];

  for (const outcome of input.outcomes) {
    const itemKey = outcome.itemKey?.trim();
    if (!itemKey) continue;
    const existing = byKey.get(itemKey);
    if (!outcome.ok || outcome.aided) {
      // Échec (ou réussite aidée, qui ne prouve rien) : (re)marquage.
      if (existing) {
        const isRetest = diffDayIds(existing.markedDay, input.day) > 0;
        if (isRetest) {
          existing.retestEvents.push({ day: input.day, ok: false, eligible: true });
          stillPending.push(existing);
        }
        existing.status = 'a-retester';
        existing.resolvedDay = null;
        existing.markedDay = input.day;
        existing.markedSessionId = input.sessionId;
        existing.pointKey = outcome.pointKey;
        existing.pointLabel = outcome.pointLabel;
        existing.label = outcome.label;
        existing.themeLabel = outcome.themeLabel;
        if (outcome.reference) existing.reference = outcome.reference;
        if (!existing.errorEvents.some((e) => e.sessionId === input.sessionId)) {
          existing.errorEvents.push({ day: input.day, sessionId: input.sessionId });
        }
        if (!marked.includes(existing)) marked.push(existing);
      } else {
        const record: RetestRecord = {
          itemKey,
          source: outcome.source,
          pointKey: outcome.pointKey,
          pointLabel: outcome.pointLabel,
          label: outcome.label,
          themeLabel: outcome.themeLabel,
          ...(outcome.reference ? { reference: outcome.reference } : {}),
          status: 'a-retester',
          markedDay: input.day,
          markedSessionId: input.sessionId,
          resolvedDay: null,
          errorEvents: [{ day: input.day, sessionId: input.sessionId }],
          retestEvents: [],
        };
        records.push(record);
        byKey.set(itemKey, record);
        marked.push(record);
      }
      continue;
    }
    // Réussite sans aide : ne corrige que si le jour est postérieur.
    if (!existing || existing.status !== 'a-retester') continue;
    const eligible = diffDayIds(existing.markedDay, input.day) > 0;
    existing.retestEvents.push({ day: input.day, ok: true, eligible });
    if (eligible) {
      existing.status = 'corrigee';
      existing.resolvedDay = input.day;
      resolved.push(existing);
    } else {
      stillPending.push(existing);
    }
  }

  return {
    ledger: {
      ...ledger,
      records,
      processedSessionIds: [...ledger.processedSessionIds, input.sessionId].slice(-200),
    },
    marked,
    resolved,
    stillPending,
  };
}

/**
 * Mesure du re-test, calculable à tout moment depuis le registre
 * persisté (aucun compteur séparé à entretenir) :
 * - `retestSuccessRateJ1J3` : parmi les items dont le PREMIER re-test
 *   éligible tombe à J+1…J+3 du dernier échec qui l'a précédé, part de
 *   ceux réussis à ce premier re-test. `null` tant qu'aucun item n'a
 *   connu un tel re-test (on ne publie pas un taux sans données).
 * Les événements PostHog `retest_marked` / `retest_corrected` émis par
 * le panneau donnent la même lecture côté analytics, après consentement.
 */
export function computeRetestMetrics(ledger: RetestLedger): {
  markedTotal: number;
  pendingCount: number;
  correctedCount: number;
  retestedInWindow: number;
  correctedAtFirstWindowRetest: number;
  retestSuccessRateJ1J3: number | null;
} {
  let retestedInWindow = 0;
  let correctedAtFirstWindowRetest = 0;
  for (const record of ledger.records) {
    // Rejoue les événements dans l'ordre chronologique pour retrouver,
    // pour chaque échec, le premier re-test éligible qui le suit.
    let anchor: ParisDayId = record.markedDay;
    let counted = false;
    const events: { day: ParisDayId; kind: 'error' | 'retest'; ok?: boolean; eligible?: boolean }[] = [
      ...record.errorEvents.map((e) => ({ day: e.day, kind: 'error' as const })),
      ...record.retestEvents.map((e) => ({
        day: e.day,
        kind: 'retest' as const,
        ok: e.ok,
        eligible: e.eligible,
      })),
    ].sort((a, b) => diffDayIds(b.day, a.day));
    let seenError = false;
    for (const event of events) {
      if (event.kind === 'error') {
        // Un nouvel échec après un échec précédent EST le premier
        // re-test (échoué) de cet échec-là, s'il tombe dans la fenêtre.
        if (seenError && !counted) {
          const gap = diffDayIds(anchor, event.day);
          if (gap >= 1 && gap <= 3) retestedInWindow += 1;
        }
        anchor = event.day;
        counted = false;
        seenError = true;
        continue;
      }
      if (counted || !event.eligible) continue;
      const gap = diffDayIds(anchor, event.day);
      if (gap < 1 || gap > 3) continue;
      counted = true;
      retestedInWindow += 1;
      if (event.ok) correctedAtFirstWindowRetest += 1;
    }
  }
  return {
    markedTotal: ledger.records.length,
    pendingCount: ledger.records.filter((r) => r.status === 'a-retester').length,
    correctedCount: ledger.records.filter((r) => r.status === 'corrigee').length,
    retestedInWindow,
    correctedAtFirstWindowRetest,
    retestSuccessRateJ1J3:
      retestedInWindow > 0 ? correctedAtFirstWindowRetest / retestedInWindow : null,
  };
}

// ---------------------------------------------------------------------------
// Persistance locale : même support que la file d'erreurs quiz existante
// (localStorage, appareil de l'utilisateur). Le SM-2 flashcards / Par
// cœur reste, lui, synchronisé au compte par le code existant ; ce
// registre ne fait que suivre le statut de re-test des erreurs.
// ---------------------------------------------------------------------------

export const RETEST_LEDGER_KEY = 'examenopj:retest-ledger';

export function readRetestLedger(): RetestLedger {
  try {
    const raw = localStorage.getItem(RETEST_LEDGER_KEY);
    if (!raw) return emptyRetestLedger();
    const parsed = JSON.parse(raw) as Partial<RetestLedger>;
    return {
      records: Array.isArray(parsed.records) ? parsed.records : [],
      processedSessionIds: Array.isArray(parsed.processedSessionIds)
        ? parsed.processedSessionIds
        : [],
      refusals: Array.isArray(parsed.refusals) ? parsed.refusals : [],
      accepted: parsed.accepted ?? null,
      proposals: Array.isArray(parsed.proposals) ? parsed.proposals : [],
      acceptances: Array.isArray(parsed.acceptances) ? parsed.acceptances : [],
    };
  } catch {
    return emptyRetestLedger();
  }
}

export function writeRetestLedger(ledger: RetestLedger): void {
  try {
    localStorage.setItem(RETEST_LEDGER_KEY, JSON.stringify(ledger));
  } catch {
    /* stockage indisponible : le suivi reste en mémoire de session */
  }
}

/**
 * Chaînes de qualification terminées un jour Paris donné, relues depuis
 * ce même registre — la seule persistance existante des chaînes (lot 2) :
 * `ChaineClient.terminerChaine()` y applique la session complète via
 * `applySessionOutcomes`, une seule fois (garde locale + idempotence par
 * session), avec un identifiant de la forme
 * `chaine-<sujetId>-<millisecondes epoch>` forgé à l'ouverture de la
 * session (`Date.now()`). Chaque identifiant ainsi traité dont
 * l'horodatage tombe le jour demandé vaut donc une chaîne terminée ce
 * jour-là. Les sessions des autres sources (quiz, flashcards, Par cœur)
 * n'ont pas ce préfixe et ne sont jamais comptées.
 */
export function countChaineSessionsOnDay(ledger: RetestLedger, day: ParisDayId): number {
  let count = 0;
  for (const sessionId of ledger.processedSessionIds) {
    if (!sessionId.startsWith('chaine-')) continue;
    const timestamp = Number(sessionId.slice(sessionId.lastIndexOf('-') + 1));
    if (!Number.isFinite(timestamp) || timestamp <= 0) continue;
    if (parisDayId(new Date(timestamp)) === day) count += 1;
  }
  return count;
}

/** Jour cible d'une session acceptée aujourd'hui : demain, jour Paris. */
export function tomorrowOf(day: ParisDayId): ParisDayId {
  return addDaysToDayId(day, 1);
}
