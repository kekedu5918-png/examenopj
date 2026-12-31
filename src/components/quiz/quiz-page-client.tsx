'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { scrollTopInstant,SessionFocus } from '@/components/session/SessionFocus';
import { useToast } from '@/components/ui/use-toast';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { publicThemes, themeMeta, themeShortLabel } from '@/data/themes-public';
import { mirrorServerQuota } from '@/features/access/daily-quota-client';
import type { ContentAccessSnapshot } from '@/features/access/get-content-access';
import {
  EntrainementClientError,
  fetchEntrainementQuota,
  startQuizSession,
} from '@/features/entrainement/client';
import type { QuizExemple } from '@/features/entrainement/exemple';
import type {
  EntrainementQuotaSnapshot,
  QuizDomaine,
  QuizQuestionDTO,
} from '@/features/entrainement/types';
import { recordQuizAttempt } from '@/features/examenopj/actions/record-quiz-attempt';
import {
  type BadgeId,
  getBadgeDefinition,
  getQuizStreak,
  recordQuizCompleted,
  recordThemePerfectScore,
} from '@/lib/quiz-gamification';
import { buildQuizReturn, type SessionReturnSummary } from '@/lib/session-return';

import { QuizInterface, type QuizMcqSessionResult } from './quiz-interface';
import { QuizInterfaceHardcore } from './quiz-interface-hardcore';
import { QuizSetupView } from './quiz-setup-view';
import {
  getQuizStorageKey,
  isThemeQuizMode,
  type QuizAnswerMode,
  type QuizMode,
  readBestQuizPercent,
  recordModuleQuizBestPercent,
  recordQuizBestPercent,
} from './quiz-utils';
import { SessionComplete } from './SessionComplete';

type Phase = 'setup' | 'quiz' | 'result';

const MISTAKE_QUEUE_KEY = 'examenopj:quiz-mistake-queue';
function readMistakeQueue(): string[] {
  try { const v = JSON.parse(localStorage.getItem(MISTAKE_QUEUE_KEY) ?? '[]'); return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []; } catch { return []; }
}
function writeMistakeQueue(ids: string[]) {
  try { localStorage.setItem(MISTAKE_QUEUE_KEY, JSON.stringify([...new Set(ids)].slice(0, 60))); } catch { /* ignore */ }
}

type LaunchConfig = {
  mode: QuizMode;
  theme?: number;
  domain?: QuizDomaine;
  limit: 10 | 20 | 30 | 'all';
  answerMode: QuizAnswerMode;
};

type QuizPageClientProps = {
  /** Défini par la page serveur (Premium, essai 7 j, ou freemium). */
  initialAccess?: ContentAccessSnapshot;
  /** Première question de la banque, en exemple lecture seule (SSR). */
  exempleQuestion?: QuizExemple | null;
};

export function QuizPageClient({ initialAccess, exempleQuestion }: QuizPageClientProps) {
  const searchParams = useSearchParams();
  const { toast } = useToast();

  const access: ContentAccessSnapshot = initialAccess ?? {
    tier: 'full',
    maxQuizQuestionsPerDay: null,
    maxFlashcardsPerDay: null,
  };

  // Quota et couverture de la banque : état serveur (compteurs seuls,
  // la banque et ses réponses ne sont plus dans le bundle client).
  const [quotaSnapshot, setQuotaSnapshot] = useState<EntrainementQuotaSnapshot | null>(null);
  const [launching, setLaunching] = useState(false);
  const [launchError, setLaunchError] = useState<string | null>(null);

  const themeNums = useMemo(
    () => (quotaSnapshot?.quizThemes ?? []).map((t) => t.numero),
    [quotaSnapshot]
  );

  const themeOptions = useMemo(() => {
    return themeNums
      .map((n) => {
        const meta = themeMeta(n);
        return { numero: n, titre: meta?.titre ?? 'Thème du programme' };
      })
      .filter(Boolean);
  }, [themeNums]);

  const [phase, setPhase] = useState<Phase>('setup');
  const [mode, setMode] = useState<QuizMode>('global');
  const [theme, setTheme] = useState<number>(1);
  const [domain, setDomain] = useState<QuizDomaine>('DPS');
  const [limit, setLimit] = useState<10 | 20 | 30 | 'all'>(10);
  const [answerMode, setAnswerMode] = useState<QuizAnswerMode>('mcq');
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestionDTO[]>([]);
  const [sessionToken, setSessionToken] = useState<string>('');
  const [launchConfig, setLaunchConfig] = useState<LaunchConfig | null>(null);
  const [sessionResult, setSessionResult] = useState<QuizMcqSessionResult | null>(null);
  const [lastQuizPersonalBest, setLastQuizPersonalBest] = useState(false);
  const [streakDays, setStreakDays] = useState(0);
  const [mistakeQueueCount, setMistakeQueueCount] = useState(0);
  const [deltaVsPrevious, setDeltaVsPrevious] = useState<number | null>(null);
  const [mistakesQueued, setMistakesQueued] = useState(0);
  const [retour, setRetour] = useState<SessionReturnSummary | null>(null);
  useEffect(() => { if (phase === 'setup') setMistakeQueueCount(readMistakeQueue().length); }, [phase]);

  // État serveur du quota, relu à chaque retour à l'écran de lancement.
  useEffect(() => {
    if (phase !== 'setup') return;
    let cancelled = false;
    void fetchEntrainementQuota()
      .then((snapshot) => {
        if (cancelled) return;
        setQuotaSnapshot(snapshot);
        mirrorServerQuota('quiz', snapshot.quiz.used, snapshot.parisDay);
      })
      .catch(() => {
        if (!cancelled) setLaunchError('Quota indisponible pour le moment — réessayez.');
      });
    return () => {
      cancelled = true;
    };
  }, [phase]);

  useEffect(() => {
    setStreakDays(getQuizStreak());
  }, [phase]);

  const maxDailyQuiz = quotaSnapshot?.quiz.limit ?? access.maxQuizQuestionsPerDay;
  const quizUsedToday = quotaSnapshot?.quiz.used ?? 0;
  const quizRemainingToday = quotaSnapshot
    ? quotaSnapshot.quiz.remaining
    : access.maxQuizQuestionsPerDay;

  const storageKey = useMemo(
    () =>
      getQuizStorageKey(
        mode,
        isThemeQuizMode(mode) ? theme : undefined,
        mode === 'domain' ? domain : undefined,
        answerMode
      ),
    [mode, theme, domain, answerMode]
  );

  const [localBest, setLocalBest] = useState<number | null>(null);
  useEffect(() => {
    if (phase !== 'setup') return;
    setLocalBest(readBestQuizPercent(storageKey));
  }, [storageKey, phase]);

  /** `?hardcore=1` : mode réponse libre au chargement (une fois, évite d’écraser le choix utilisateur). */
  useEffect(() => {
    const p = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('hardcore') : null;
    if (p === '1' || p === 'true') {
      setAnswerMode('hardcore');
    }
  }, []);

  /** Liens profonds : `/quiz?f=f03`, `/quiz?mode=module&f=3` (ou `mode=theme`), domain, global… */
  useEffect(() => {
    const modeParam = searchParams.get('mode');
    const domainParam = searchParams.get('domain');
    const fParam = searchParams.get('f');

    const resolveThemeNum = (raw: string | null): number | null => {
      if (!raw) return null;
      const n = Number.parseInt(raw, 10);
      if (!Number.isNaN(n) && themeNums.includes(n)) return n;
      const legacy = raw.match(/^f(\d{1,2})$/i); const meta = legacy ? publicThemes.find((f) => f.numero === Number(legacy[1])) : undefined;
      if (meta && themeNums.includes(meta.numero)) return meta.numero;
      return null;
    };

    if (modeParam === 'global') {
      setMode('global');
      return;
    }

    const resolvedF = resolveThemeNum(fParam);

    if ((modeParam === 'theme' || modeParam === 'module') && resolvedF != null) {
      setMode('module');
      setTheme(resolvedF);
      return;
    }

    if (!modeParam && resolvedF != null) {
      setMode('module');
      setTheme(resolvedF);
      return;
    }

    if (modeParam === 'domain' && domainParam) {
      const map: Record<string, QuizDomaine> = {
        DPS: 'DPS',
        DPG: 'DPG',
        procedure: 'Procédure pénale',
        'procedure-penale': 'Procédure pénale',
      };
      const d = map[domainParam];
      if (d) {
        setMode('domain');
        setDomain(d);
      }
    }
  }, [searchParams, themeNums]);

  const poolPreviewLength = useMemo(() => {
    if (!quotaSnapshot) return 0;
    const poolSize =
      mode === 'module'
        ? (quotaSnapshot.quizThemes.find((t) => t.numero === theme)?.count ?? 0)
        : mode === 'domain'
          ? (quotaSnapshot.quizDomains.find((d) => d.domaine === domain)?.count ?? 0)
          : quotaSnapshot.quizTotal;
    const wanted = limit === 'all' ? poolSize : Math.min(limit, poolSize);
    return quizRemainingToday == null ? wanted : Math.min(wanted, quizRemainingToday);
  }, [quotaSnapshot, mode, theme, domain, limit, quizRemainingToday]);

  async function launchSession(cfg: LaunchConfig, mistakeIds?: string[]) {
    if (launching) return;
    setLaunching(true);
    setLaunchError(null);
    try {
      const session = await startQuizSession({
        mode: cfg.mode,
        theme: isThemeQuizMode(cfg.mode) ? cfg.theme : undefined,
        domain: cfg.mode === 'domain' ? cfg.domain : undefined,
        limit: cfg.limit,
        answerMode: cfg.answerMode,
        mistakeIds,
      });
      if (session.questions.length === 0) {
        setLaunchError('Aucune question pour cette sélection.');
        return;
      }
      mirrorServerQuota('quiz', session.quota.used, session.parisDay);
      setQuotaSnapshot((prev) =>
        prev ? { ...prev, quiz: session.quota, parisDay: session.parisDay } : prev,
      );
      setLaunchConfig(cfg);
      setSessionQuestions(session.questions);
      setSessionToken(session.sessionToken);
      setSessionResult(null);
      scrollTopInstant();
      setPhase('quiz');
    } catch (error) {
      if (error instanceof EntrainementClientError && error.code === 'quota_exhausted') {
        if (error.quota) {
          setQuotaSnapshot((prev) =>
            prev ? { ...prev, quiz: error.quota!, parisDay: error.parisDay ?? prev.parisDay } : prev,
          );
          mirrorServerQuota('quiz', error.quota.used, error.parisDay ?? '');
        }
        setPhase('setup');
      } else {
        setLaunchError(
          error instanceof Error ? error.message : 'Lancement impossible — réessayez.',
        );
      }
    } finally {
      setLaunching(false);
    }
  }

  function handleLaunch() {
    void launchSession({
      mode,
      limit,
      answerMode,
      ...(isThemeQuizMode(mode) ? { theme } : {}),
      ...(mode === 'domain' ? { domain } : {}),
    });
  }

  function finalizeQuizSession(result: QuizMcqSessionResult) {
    const pct = result.score;
    const correct = result.correctAnswers;
    const total = result.totalQuestions;
    const key = launchConfig
      ? getQuizStorageKey(
          launchConfig.mode,
          isThemeQuizMode(launchConfig.mode) ? launchConfig.theme : undefined,
          launchConfig.mode === 'domain' ? launchConfig.domain : undefined,
          launchConfig.answerMode
        )
      : storageKey;
    const prevBest = readBestQuizPercent(key);
    const roundedPct = Math.round(pct * 10) / 10;
    // Pas de « record » à 20 % : record seulement si score solide et précédent battu.
    const isPB = prevBest != null && roundedPct > prevBest && roundedPct >= 50;
    try {
      const lastKey = `examenopj:quiz-last-percent:${key}`;
      const prevLastRaw = localStorage.getItem(lastKey);
      const prevLast = prevLastRaw == null ? null : Number(prevLastRaw);
      setDeltaVsPrevious(prevLast != null && Number.isFinite(prevLast) ? Math.round(roundedPct - prevLast) : null);
      localStorage.setItem(lastKey, String(roundedPct));
    } catch { setDeltaVsPrevious(null); }
    const wrongIds = result.mistakeIds ?? [];
    const rightIds = sessionQuestions.filter((q) => !wrongIds.includes(q.id)).map((q) => q.id);
    const queue = readMistakeQueue().filter((id) => !rightIds.includes(id));
    const added = wrongIds.filter((id) => !queue.includes(id));
    writeMistakeQueue([...queue, ...wrongIds]);
    setMistakesQueued(added.length);
    setMistakeQueueCount(readMistakeQueue().length);
    // Bilan retour (lot A) : file d'erreurs réelle après écriture et
    // résultats par thème de cette session, rien d'estimé.
    setRetour(
      buildQuizReturn({
        correct,
        total,
        mistakeQueueCount: readMistakeQueue().length,
        sessionId: sessionToken || undefined,
        outcomes: sessionQuestions.map((q) => ({
          themeLabel: themeShortLabel(q.theme),
          ok: !wrongIds.includes(q.id),
          // Erreurs nommées + registre de re-test (chantier 1) : la
          // question elle-même est le libellé ; l'article n'est connu
          // que réponse par réponse, il n'est donc pas affiché ici.
          itemKey: q.id,
          itemLabel: q.question,
          pointKey: `quiz-theme:${q.theme}`,
          pointLabel: themeMeta(q.theme)?.titre ?? themeShortLabel(q.theme),
          // Lien « Revoir la fiche » de l'erreur, collecté depuis les
          // feedbacks de correction (audit 2026-12-31, point 3) : le
          // bilan le rend sur l'erreur nommée, ancre exacte comprise.
          ...(result.mistakeReviews?.[q.id]
            ? { review: result.mistakeReviews[q.id] }
            : {}),
        })),
      }),
    );
    recordQuizBestPercent(key, pct);
    setLastQuizPersonalBest(isPB);
    setSessionResult(result);
    setPhase('result');

    if (launchConfig && isThemeQuizMode(launchConfig.mode) && launchConfig.theme != null) {
      const meta = publicThemes.find((f) => f.numero === launchConfig.theme);
      if (meta) recordModuleQuizBestPercent(`f${String(meta.numero).padStart(2, '0')}`, pct);
    }


    if (launchConfig) {
      void recordQuizAttempt({
        mode: launchConfig.mode,
        themeNum: isThemeQuizMode(launchConfig.mode) ? (launchConfig.theme ?? null) : null,
        domainKey: launchConfig.mode === 'domain' ? (launchConfig.domain ?? null) : null,
        score: correct,
        total,
        percent: pct,
      });
    }

    const gamification = recordQuizCompleted();
    setStreakDays(gamification.streak);

    const earnedNow: BadgeId[] = [...gamification.newBadges];
    if (
      pct === 100 &&
      launchConfig &&
      isThemeQuizMode(launchConfig.mode) &&
      launchConfig.theme != null
    ) {
      const themeBadgeIsNew = recordThemePerfectScore(launchConfig.theme);
      if (themeBadgeIsNew && !earnedNow.includes('theme-100')) earnedNow.push('theme-100');
    }

    /**
     * Toasts gamification — un toast par badge nouvellement gagné, plus un toast streak
     * sur les paliers significatifs (3, 7, 14, 30) si pas de badge déclenché en parallèle.
     */
    earnedNow.forEach((badgeId) => {
      const def = getBadgeDefinition(badgeId);
      if (!def) return;
      toast({
        title: `Nouveau badge : ${def.label}`,
        description: def.description,
      });
    });

    if (gamification.streak > 0 && earnedNow.length === 0) {
      const streakMilestone = [3, 7, 14, 30, 60, 100].includes(gamification.streak);
      if (streakMilestone) {
        toast({
          title: `Série de ${gamification.streak} jours`,
          description: 'Continue comme ça — c’est la régularité qui paie.',
        });
      }
    }

    if (isPB && prevBest != null && earnedNow.length === 0) {
      toast({
        title: 'Nouveau record personnel',
        description: `${roundedPct} % sur cette session — ton meilleur score sur ce mode.`,
      });
    }
  }

  function handleMcqComplete(result: QuizMcqSessionResult) {
    finalizeQuizSession(result);
  }

  function handleHardcoreComplete(
    correct: number,
    total: number,
    mistakeIds: string[],
    mistakeReviews: Record<string, { fondamentalSlug: string; ficheSection: string | null }>,
  ) {
    const pct = total > 0 ? (correct / total) * 100 : 0;
    finalizeQuizSession({
      score: pct,
      correctAnswers: correct,
      totalQuestions: total,
      mistakeTopics: [],
      mistakeIds,
      mistakeReviews,
    });
  }

  function handleChangerMode() {
    scrollTopInstant();
    setPhase('setup');
    setSessionQuestions([]);
    setLaunchConfig(null);
    setSessionResult(null);
    setLastQuizPersonalBest(false);
  }

  if (phase === 'quiz') {
    return (
      <InteriorPageShell fullBleed bleedBgClassName='bg-ij-bg' maxWidth='full' glow={SHELL_GLOW.quiz} pad='none' innerClassName='pt-0'>
        <SessionFocus />
        {(launchConfig?.answerMode ?? answerMode) === 'hardcore' ? (
          <div className='mx-auto max-w-2xl px-4 pt-4'>
            <button type='button' onClick={handleChangerMode} className='inline-flex min-h-11 items-center text-sm font-semibold text-ij-accent'>
              ← Quitter la session
            </button>
          </div>
        ) : null}
        {(launchConfig?.answerMode ?? answerMode) === 'hardcore' ? (
          <QuizInterfaceHardcore
            questions={sessionQuestions}
            sessionToken={sessionToken}
            onComplete={handleHardcoreComplete}
          />
        ) : (
          <QuizInterface
            questions={sessionQuestions}
            sessionToken={sessionToken}
            onComplete={handleMcqComplete}
            onQuit={handleChangerMode}
            streak={streakDays}
          />
        )}
      </InteriorPageShell>
    );
  }

  if (phase === 'result') {
    if (!sessionResult) {
      return null;
    }
    return (
      <InteriorPageShell fullBleed bleedBgClassName='bg-ij-bg' maxWidth='6xl' glow={SHELL_GLOW.quiz} pad='tight'>
        <SessionFocus />
        <SessionComplete
          score={sessionResult.score}
          totalQuestions={sessionResult.totalQuestions}
          correctAnswers={sessionResult.correctAnswers}
          streakAfter={streakDays}
          isPersonalBest={lastQuizPersonalBest}
          mistakeTopics={sessionResult.mistakeTopics}
          deltaVsPrevious={deltaVsPrevious}
          mistakesQueued={mistakesQueued}
          retour={retour ?? undefined}
          reviewBlockedByQuota={quizRemainingToday === 0}
          onContinue={handleChangerMode}
          onReviewMistakes={() => {
            const ids = sessionResult.mistakeIds ?? [];
            if (ids.length === 0) return;
            // Nouvelle distribution serveur : le quota du jour s'applique
            // aussi à la révision des erreurs.
            void launchSession(
              { mode: 'global', limit: 'all', answerMode: launchConfig?.answerMode ?? 'mcq' },
              ids,
            );
          }}
        />
      </InteriorPageShell>
    );
  }

  if (phase === 'setup') {
    return (
      <QuizSetupView
        maxDailyQuiz={maxDailyQuiz}
        quizUsedToday={quizUsedToday}
        quizRemainingToday={quizRemainingToday}
        streakDays={streakDays}
        localBest={localBest}
        mode={mode}
        setMode={setMode}
        theme={theme}
        setTheme={setTheme}
        domain={domain}
        setDomain={setDomain}
        themeOptions={themeOptions}
        limit={limit}
        setLimit={setLimit}
        answerMode={answerMode}
        setAnswerMode={setAnswerMode}
        poolPreviewLength={poolPreviewLength}
        exemple={exempleQuestion ?? null}
        poolLoading={!quotaSnapshot}
        launching={launching || !quotaSnapshot}
        launchError={launchError}
        onLaunch={handleLaunch}
        quotaBlocked={maxDailyQuiz != null && quizUsedToday >= maxDailyQuiz}
        mistakeQueueCount={mistakeQueueCount}
        onReviewQueue={() => {
          const ids = readMistakeQueue();
          if (ids.length === 0) return;
          void launchSession({ mode: 'global', limit: 20, answerMode: 'mcq' }, ids);
        }}
      />
    );
  }

  return null;
}
