'use client';

import { type ReactNode, useEffect, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { OnboardingStepIndicator } from '@/components/onboarding/OnboardingStepIndicator';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import {
  fetchDiagnosticQuestions,
  submitDiagnosticAnswer,
} from '@/features/entrainement/client';
import {
  completeDiagnostic,
  saveOnboardingStage,
  skipOnboarding,
} from '@/features/onboarding/actions/onboarding-actions';
import {
  DIAGNOSTIC_SESSION_STORAGE_KEY,
  type DiagnosticAnswer,
  type DiagnosticAnswerFeedback,
  type DiagnosticQuestionDTO,
  type DiagnosticResult,
  type FormationPhase,
} from '@/features/onboarding/types';
import { cn } from '@/utils/cn';

// ─────────────────────────────────────────────────────────
// Utilitaire stage label
// ─────────────────────────────────────────────────────────
const STAGES = [
  'Votre situation',
  'Forces & faiblesses',
  'Diagnostic',
  'Votre plan',
] as const;

const ONBOARDING_SHELL_INNER =
  'flex min-h-screen flex-col items-center justify-center px-4 py-10';

function OnboardingScreenShell({ children }: { children: ReactNode }) {
  return (
    <InteriorPageShell
      fullBleed
      bleedBgClassName='bg-ij-bg '
      maxWidth='full'
      glow={SHELL_GLOW.auth}
      pad='none'
      innerClassName={ONBOARDING_SHELL_INNER}
    >
      {children}
    </InteriorPageShell>
  );
}

// ─────────────────────────────────────────────────────────
// Wrapper commun d'un écran
// ─────────────────────────────────────────────────────────
function OnboardingStage({
  step,
  total,
  title,
  subtitle,
  children,
}: {
  step: number;
  total: number;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <OnboardingScreenShell>
      <div className='w-full max-w-lg'>
        {/* Breadcrumb */}
        <div className='mb-2 flex items-center gap-2'>
          {STAGES.map((label, i) => (
            <div key={label} className='flex items-center gap-2'>
              <div
                className={cn(
                  'flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold',
                  i + 1 < step
                    ? 'bg-ij-accent text-ij-bg'
                    : i + 1 === step
                      ? 'bg-ij-accent text-ij-bg ring-2 ring-ij-accent/40'
                      : 'bg-ij-surface text-ij-text-subtle',
                )}
              >
                {i + 1 < step ? '✓' : i + 1}
              </div>
              {i < STAGES.length - 1 && (
                <div className={cn('h-0.5 w-8', i + 1 < step ? 'bg-ij-accent' : 'bg-ij-surface')} />
              )}
            </div>
          ))}
        </div>

        <Progress value={(step / total) * 100} className='mb-6 h-1.5 bg-ij-surface [&>div]:bg-ij-accent' />

        <div className='rounded-2xl border border-ij-border bg-ij-surface p-6 shadow-ij-card'>
          <h1 className='[font-family:Georgia,serif] mb-1 text-2xl font-bold text-ij-text'>{title}</h1>
          {subtitle && <p className='mb-5 text-sm text-ij-text-subtle'>{subtitle}</p>}
          {children}
        </div>
      </div>
    </OnboardingScreenShell>
  );
}

// ─────────────────────────────────────────────────────────
// ÉTAPE 1 — Phase de formation
// ─────────────────────────────────────────────────────────
const PHASES: Array<{ id: FormationPhase; label: string; desc: string }> = [
  { id: 'early', label: 'Je viens de démarrer', desc: 'Formation commencée il y a moins de 2 semaines' },
  { id: 'mid', label: 'Je suis à mi-parcours', desc: '4 à 8 semaines de formation déjà effectuées' },
  { id: 'late', label: 'Je suis en phase finale', desc: 'Révision intensive, examen en ligne de mire' },
];

function Stage1Phase({ onNext }: { onNext: (phase: FormationPhase) => void }) {
  const [selected, setSelected] = useState<FormationPhase | null>(null);

  return (
    <OnboardingStage step={1} total={4} title='Où en êtes-vous ?' subtitle='Deux minutes pour construire votre plan de révision.'>
      <div className='space-y-3'>
        {PHASES.map((p) => (
          <button
            key={p.id}
            onClick={() => setSelected(p.id)}
            className={cn(
              'w-full rounded-xl border px-4 py-4 text-left transition-all',
              selected === p.id
                ? 'border-ij-accent bg-ij-accent-soft text-ij-text ring-1 ring-ij-accent'
                : 'border-ij-border bg-ij-surface/60 text-ij-text hover:border-ij-border-medium',
            )}
          >
            <div>
              <p className='font-semibold'>{p.label}</p>
              <p className='text-xs text-ij-text-subtle'>{p.desc}</p>
            </div>
          </button>
        ))}
      </div>

      <Button
        className='mt-6 w-full bg-ij-accent hover:bg-ij-accent'
        disabled={!selected}
        onClick={() => selected && onNext(selected)}
      >
        Continuer →
      </Button>
    </OnboardingStage>
  );
}

// ─────────────────────────────────────────────────────────
// ÉTAPE 2 — Forces & faiblesses
// ─────────────────────────────────────────────────────────
const STRENGTHS_OPTIONS = [
  { id: 'procedure', label: 'Procédure pénale', desc: 'GAV, perquisition, cadre légal — naturel pour moi' },
  { id: 'redaction', label: 'Rédaction de PV', desc: 'Écrire un procès-verbal, c\'est acquis' },
  { id: 'infractions_culture', label: 'Culture générale infractions', desc: 'Je retiens facilement les articles' },
];

const WEAKNESSES_OPTIONS = [
  { id: 'infractions', label: 'Infractions (les 168)', desc: 'Les articles et éléments, trop à retenir' },
  { id: 'oral', label: 'Oral (stress, expression)', desc: 'Peur de m\'exprimer devant le jury' },
  { id: 'time', label: 'Gestion du temps', desc: 'Peur de ne pas finir les 3h ou 4h d\'épreuve' },
  { id: 'procedure', label: 'Procédure pénale', desc: 'GAV, nullités, délais — peu maîtrisés' },
];

function CheckItem({
  label,
  desc,
  checked,
  onChange,
}: {
  label: string;
  desc: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <button
      onClick={onChange}
      className={cn(
        'w-full rounded-xl border px-4 py-3 text-left transition-all',
        checked
          ? 'border-ij-accent bg-ij-accent-soft text-ij-text'
          : 'border-ij-border bg-ij-surface/50 text-ij-text hover:border-ij-border-medium',
      )}
    >
      <div className='flex items-start gap-3'>
        <div
          className={cn(
            'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 text-xs font-bold',
            checked ? 'border-ij-accent bg-ij-accent text-ij-bg' : 'border-ij-border',
          )}
        >
          {checked ? '✓' : ''}
        </div>
        <div>
          <p className='font-medium text-sm'>{label}</p>
          <p className='text-xs text-ij-text-subtle'>{desc}</p>
        </div>
      </div>
    </button>
  );
}

function Stage2StrengthsWeaknesses({
  onNext,
  onBack,
}: {
  onNext: (strengths: string[], weaknesses: string[]) => void;
  onBack: () => void;
}) {
  const [strengths, setStrengths] = useState<Set<string>>(new Set());
  const [weaknesses, setWeaknesses] = useState<Set<string>>(new Set());

  const toggle = (set: Set<string>, setFn: (s: Set<string>) => void, id: string) => {
    const next = new Set(set);
    next.has(id) ? next.delete(id) : next.add(id);
    setFn(next);
  };

  return (
    <OnboardingStage step={2} total={4} title='Vos forces et vos points à travailler' subtitle='Cochez tout ce qui vous correspond (plusieurs choix possibles).'>
      <div className='space-y-4'>
        <div>
          <p className='mb-2 text-xs font-semibold uppercase tracking-wider text-ij-accent'>Mes forces</p>
          <div className='space-y-2'>
            {STRENGTHS_OPTIONS.map((o) => (
              <CheckItem
                key={o.id}
                label={o.label}
                desc={o.desc}
                checked={strengths.has(o.id)}
                onChange={() => toggle(strengths, setStrengths, o.id)}
              />
            ))}
          </div>
        </div>

        <div>
          <p className='mb-2 text-xs font-semibold uppercase tracking-wider text-ij-danger'>Mes points faibles</p>
          <div className='space-y-2'>
            {WEAKNESSES_OPTIONS.map((o) => (
              <CheckItem
                key={o.id}
                label={o.label}
                desc={o.desc}
                checked={weaknesses.has(o.id)}
                onChange={() => toggle(weaknesses, setWeaknesses, o.id)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className='mt-6 flex gap-3'>
        <Button variant='outline' className='border-ij-border text-ij-text' onClick={onBack}>
          ← Retour
        </Button>
        <Button
          className='flex-1 bg-ij-accent hover:bg-ij-accent'
          onClick={() => onNext([...strengths], [...weaknesses])}
        >
          Lancer le diagnostic →
        </Button>
      </div>
    </OnboardingStage>
  );
}

// ─────────────────────────────────────────────────────────
// ÉTAPE 3 — Quiz diagnostic (5 questions)
// ─────────────────────────────────────────────────────────
function Stage3Diagnostic({
  onComplete,
  onBack,
  isSubmitting,
  submitError,
}: {
  onComplete: (answers: DiagnosticAnswer[]) => void;
  onBack: () => void;
  isSubmitting: boolean;
  submitError: string | null;
}) {
  const [hydrated, setHydrated] = useState(false);
  const [questions, setQuestions] = useState<DiagnosticQuestionDTO[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<DiagnosticAnswer[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<DiagnosticAnswerFeedback | null>(null);
  const showFeedback = feedback !== null;

  // Questions distribuées par le serveur, sans réponse ni explication.
  useEffect(() => {
    let cancelled = false;
    void fetchDiagnosticQuestions()
      .then((loaded) => {
        if (cancelled) return;
        setQuestions(loaded);
        try {
          const raw = sessionStorage.getItem(DIAGNOSTIC_SESSION_STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw) as { currentQ?: number; answers?: DiagnosticAnswer[] };
            if (parsed && typeof parsed.currentQ === 'number' && Array.isArray(parsed.answers)) {
              const q = parsed.currentQ;
              const ans = parsed.answers;
              if (q >= 0 && q < loaded.length && ans.length === q) {
                setCurrentQ(q);
                setAnswers(ans);
              }
            }
          }
        } catch {
          /* ignore */
        }
        setHydrated(true);
      })
      .catch(() => {
        if (!cancelled) {
          setLoadError('Diagnostic indisponible pour le moment — réessayez.');
          setHydrated(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const persistProgress = (q: number, nextAnswers: DiagnosticAnswer[]) => {
    try {
      sessionStorage.setItem(
        DIAGNOSTIC_SESSION_STORAGE_KEY,
        JSON.stringify({ currentQ: q, answers: nextAnswers }),
      );
    } catch {
      /* ignore */
    }
  };

  const question = questions[currentQ];
  const isCorrect = feedback?.isCorrect ?? false;
  const isLast = currentQ === questions.length - 1;

  const handleSelect = async (optionId: string) => {
    if (showFeedback || !question) return;
    setSelectedAnswer(optionId);
    try {
      setFeedback(
        await submitDiagnosticAnswer({ questionId: question.id, answerId: optionId }),
      );
    } catch {
      setSelectedAnswer(null);
      setLoadError('Correction impossible pour le moment — réessayez votre choix.');
    }
  };

  const handleNext = () => {
    if (!question) return;
    const newAnswers = [
      ...answers,
      {
        question_id: question.id,
        answer: selectedAnswer ?? 'd',
        correct: feedback?.isCorrect ?? false,
      },
    ];
    setAnswers(newAnswers);

    if (isLast) {
      onComplete(newAnswers);
    } else {
      const nextQ = currentQ + 1;
      setCurrentQ(nextQ);
      setSelectedAnswer(null);
      setFeedback(null);
      persistProgress(nextQ, newAnswers);
    }
  };

  if (!hydrated || !question) {
    return (
      <OnboardingStage
        step={3}
        total={4}
        title='Diagnostic — 5 questions'
        subtitle={loadError ?? 'Chargement…'}
      >
        <div className='h-32 animate-pulse rounded-xl bg-ij-surface-3' />
      </OnboardingStage>
    );
  }

  return (
    <OnboardingStage
      step={3}
      total={4}
      title={`Diagnostic — question ${currentQ + 1}/5`}
      subtitle='Pour adapter votre plan. Sans enjeu : ce diagnostic ne compte pas dans vos résultats.'
    >
      <div className='relative min-h-[min(70vh,28rem)]'>
        {isSubmitting ? (
          <div
            className='absolute inset-0 z-30 flex flex-col items-center justify-center rounded-xl bg-ij-surface backdrop-blur-[2px]'
            role='status'
            aria-live='polite'
            aria-busy='true'
          >
            <p className='text-lg font-bold text-ij-text'>Préparation de votre plan…</p>
            <p className='mt-2 text-sm text-ij-text-subtle'>Analyse de vos réponses</p>
          </div>
        ) : null}

        {loadError ? (
          <div className='mb-4 rounded-lg border border-ij-danger/40 bg-ij-surface px-3 py-2 text-sm text-ij-danger'>
            {loadError}
          </div>
        ) : null}

        {submitError ? (
          <div className='mb-4 rounded-lg border border-ij-danger/40 bg-ij-surface px-3 py-2 text-sm text-ij-danger'>
            {submitError}
          </div>
        ) : null}

      <div className='mb-5'>
        <div className='mb-4 flex gap-1'>
          {questions.map((_, i) => (
            <div
              key={i}
              className={cn(
                'h-1.5 flex-1 rounded-full',
                i < currentQ ? 'bg-ij-accent' : i === currentQ ? 'bg-ij-accent-soft' : 'bg-ij-surface',
              )}
            />
          ))}
        </div>

        <p className='text-base font-medium text-ij-text'>{question.text}</p>
      </div>

      <div className='space-y-2'>
        {question.options.map((opt) => {
          const isSelected = selectedAnswer === opt.id;
          const isRight = showFeedback && opt.id === feedback?.correctId;
          const isWrong = showFeedback && isSelected && !isCorrect;

          return (
            <button
              key={opt.id}
              onClick={() => handleSelect(opt.id)}
              className={cn(
                'w-full rounded-xl border px-4 py-3 text-left text-sm transition-all',
                !showFeedback && 'border-ij-border bg-ij-surface/60 text-ij-text hover:border-ij-border-medium',
                isRight && 'border-ij-accent bg-ij-surface text-ij-accent',
                isWrong && 'border-ij-danger bg-ij-surface text-ij-danger',
                showFeedback && !isRight && !isWrong && 'border-ij-border bg-ij-surface/30 text-ij-text-subtle',
              )}
            >
              {opt.text}
            </button>
          );
        })}
      </div>

      {showFeedback && (
        <div
          className={cn(
            'mt-4 rounded-lg p-3 text-sm',
            isCorrect ? 'bg-ij-surface text-ij-accent' : 'bg-ij-surface text-ij-warning',
          )}
        >
          {isCorrect ? 'Bonne réponse. ' : 'Pas tout à fait. '}
          <span className='text-ij-text'>{feedback?.explanation}</span>
        </div>
      )}

      <div className='mt-5 flex gap-3'>
        {currentQ === 0 && !showFeedback && (
          <Button variant='outline' className='border-ij-border text-ij-text' onClick={onBack}>
            ← Retour
          </Button>
        )}
        {showFeedback && (
          <Button className='flex-1 bg-ij-accent hover:bg-ij-accent' onClick={handleNext} disabled={isSubmitting}>
            {isLast ? 'Voir mon plan →' : 'Question suivante →'}
          </Button>
        )}
      </div>
      </div>
    </OnboardingStage>
  );
}

// ─────────────────────────────────────────────────────────
// ÉTAPE 4 — Résultats + Plan personnalisé
// ─────────────────────────────────────────────────────────
const LEVEL_META: Record<string, { color: string; message: string }> = {
  Expert: {
    color: 'text-ij-accent',
     message: 'Vous avez déjà de solides bases. Cap sur les cas pratiques avancés.',
  },
  Intermédiaire: {
    color: 'text-ij-accent',
     message: 'Vous avez les fondamentaux. Consolidez, puis entraînez-vous sur les enquêtes.',
  },
  Débutant: {
    color: 'text-ij-warning',
     message: 'Le programme vous guide pas à pas, en commençant par les bases.',
  },
  Novice: {
    color: 'text-ij-danger',
     message: 'On commence par les bases, une étape à la fois.',
  },
};

function Stage4Results({
  result,
  saveWarning,
  onRetrySave,
  isRetrying,
}: {
  result: DiagnosticResult;
  saveWarning?: string | null;
  onRetrySave?: () => void;
  isRetrying?: boolean;
}) {
  const router = useRouter();
  const meta = LEVEL_META[result.level] ?? LEVEL_META['Débutant'];

  return (
    <OnboardingScreenShell>
      <div className='w-full max-w-lg space-y-5'>
        {saveWarning ? (
          <div className='rounded-xl border border-ij-warning/40 bg-ij-surface px-4 py-3 text-sm text-ij-warning'>
            <p className='font-medium text-ij-warning'>Enregistrement à finaliser</p>
            <p className='mt-1 text-ij-warning'>{saveWarning}</p>
            {onRetrySave ? (
              <Button
                type='button'
                className='mt-3 min-h-11 w-full bg-ij-text text-ij-bg hover:bg-ij-text hover:opacity-95'
                disabled={isRetrying}
                onClick={onRetrySave}
              >
                {isRetrying ? 'Enregistrement…' : 'Réessayer l’enregistrement'}
              </Button>
            ) : null}
          </div>
        ) : null}

        {/* Résultat */}
        <div className='rounded-2xl border border-ij-accent/30 bg-ij-surface p-6 shadow-ij-card'>
          <h1 className='[font-family:Georgia,serif] text-2xl font-bold text-ij-text'>
            Diagnostic terminé
          </h1>
          <p className='mt-1 text-sm text-ij-text-subtle'>Votre niveau estimé et votre plan de révision.</p>

          <div className='mt-4 flex items-center gap-4'>
            <div>
              <p className='text-xs text-ij-text-subtle'>Votre niveau</p>
              <p className={`text-xl font-bold ${meta.color}`}>{result.level}</p>
            </div>
            <div className='h-10 w-px bg-ij-border' />
            <div>
              <p className='text-xs text-ij-text-subtle'>Score diagnostic</p>
              <p className='text-xl font-bold text-ij-text'>{result.score}/5 ({result.score_percent}%)</p>
            </div>
          </div>

          <p className='mt-3 rounded-lg bg-ij-bg px-3 py-2 text-sm text-ij-text'>{meta.message}</p>

          {result.strengths.length > 0 && (
            <div className='mt-4'>
              <p className='mb-1.5 text-xs font-semibold uppercase tracking-wider text-ij-accent'>Points forts</p>
              <ul className='space-y-1'>
                {result.strengths.map((s, i) => (
                  <li key={i} className='text-sm text-ij-accent'>✓ {s}</li>
                ))}
              </ul>
            </div>
          )}

          {result.weaknesses_feedback.length > 0 && (
            <div className='mt-3'>
              <p className='mb-1.5 text-xs font-semibold uppercase tracking-wider text-ij-warning'>À améliorer</p>
              <ul className='space-y-1'>
                {result.weaknesses_feedback.map((w, i) => (
                  <li key={i} className='text-sm text-ij-warning'>– {w}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Plan */}
        <div className='rounded-2xl border border-ij-accent/30 bg-ij-surface p-6 shadow-ij-card'>
          <h2 className='[font-family:Georgia,serif] mb-1 text-lg font-bold text-ij-text'>Votre plan personnalisé</h2>
          <p className='mb-4 text-sm text-ij-text-subtle'>
            {result.plan.total_weeks} semaines de plan — examens 2027 — 8 janvier et juin
          </p>

          <div className='space-y-3'>
            {result.plan.phases.map((phase) => (
              <div key={phase.phase_number} className='rounded-xl border border-ij-border bg-ij-surface/50 p-4'>
                <div className='mb-2 flex items-center gap-2'>
                  <span className='flex h-6 w-6 items-center justify-center rounded-full bg-ij-accent text-xs font-bold text-ij-bg'>
                    {phase.phase_number}
                  </span>
                  <p className='font-semibold text-ij-text'>{phase.name}</p>
                  <span className='ml-auto text-xs text-ij-text-subtle'>
                    {phase.duration_weeks > 0 ? `${phase.duration_weeks} sem.` : 'Adapté'}
                  </span>
                </div>
                <ul className='space-y-1'>
                  {phase.topics.map((t) => (
                    <li key={t.id} className='flex items-start gap-2 text-xs text-ij-text'>
                      <span className='mt-0.5 text-ij-accent'>•</span>
                      <span>
                        {t.name}
                        {t.items_per_week ? ` (${t.items_per_week}/semaine)` : ''}
                        {t.frequency ? ` — ${t.frequency}` : ''}
                        {t.count ? ` (${t.count})` : ''}
                        {t.sessions ? ` — ${t.sessions}` : ''}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className='mt-2 text-xs text-ij-text-subtle'>{phase.daily_time_minutes} min par jour</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className='rounded-2xl border border-ij-border bg-ij-surface p-5'>
          <p className='mb-1 text-xs font-semibold uppercase tracking-wider text-ij-text-subtle'>Accès inclus</p>
          <ul className='mb-4 space-y-1 text-sm text-ij-text'>
            <li>✓ 7 jours d&apos;accès complet offerts à l&apos;inscription</li>
            <li>✓ Ensuite : 5 quiz et 5 flashcards par jour en gratuit, illimités en Premium</li>
            <li>✓ Flashcards avec révisions programmées</li>
          </ul>

          <Button
            className='w-full bg-ij-accent hover:bg-ij-accent text-base font-semibold'
            onClick={() => router.push('/dashboard')}
          >
            Commencer mon plan →
          </Button>
          <Button
            variant='outline'
            className='mt-2 w-full border-ij-border text-ij-text'
            onClick={() => router.push('/dashboard/progression')}
          >
            Voir ma progression
          </Button>
        </div>
      </div>
    </OnboardingScreenShell>
  );
}

// ─────────────────────────────────────────────────────────
// ÉCRAN 0 — Bienvenue
// ─────────────────────────────────────────────────────────
function Stage0Welcome({ onStart }: { onStart: () => void }) {
  return (
    <OnboardingScreenShell>
      <div className='w-full max-w-lg text-center'>
        <h1 className='[font-family:Georgia,serif] mb-3 text-3xl font-bold text-ij-text'>
          Bienvenue sur ExamenOPJ
        </h1>
        <p className='mb-2 text-lg text-ij-text'>
          Préparez votre examen OPJ avec un plan adapté à votre niveau.
        </p>
        <p className='mb-8 text-sm text-ij-text-subtle'>
          Trois étapes pour construire votre plan de révision personnalisé.
        </p>

        <div className='mx-auto mb-8 max-w-xs space-y-3'>
          <div className='flex items-center gap-3 rounded-lg bg-ij-surface/60 px-4 py-3 text-left'>
            <span className='flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ij-accent text-xs font-bold text-ij-bg'>1</span>
            <p className='text-sm text-ij-text'>Votre situation actuelle</p>
          </div>
          <div className='flex items-center gap-3 rounded-lg bg-ij-surface/60 px-4 py-3 text-left'>
            <span className='flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ij-accent text-xs font-bold text-ij-bg'>2</span>
            <p className='text-sm text-ij-text'>Vos forces et faiblesses</p>
          </div>
          <div className='flex items-center gap-3 rounded-lg bg-ij-surface/60 px-4 py-3 text-left'>
            <span className='flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ij-accent text-xs font-bold text-ij-bg'>3</span>
            <p className='text-sm text-ij-text'>5 questions diagnostic</p>
          </div>
        </div>

        <Button
          className='w-full max-w-xs bg-ij-accent text-base font-semibold hover:bg-ij-accent'
          onClick={onStart}
        >
          Commencer →
        </Button>
        <p className='mt-3 text-xs text-ij-text-subtle'>Durée estimée : 2 minutes</p>
      </div>
    </OnboardingScreenShell>
  );
}

// ─────────────────────────────────────────────────────────
// Composant racine
// ─────────────────────────────────────────────────────────
export function OnboardingFlow() {
  const router = useRouter();
  const [skipping, setSkipping] = useState(false);
  const [stage, setStage] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [formationPhase, setFormationPhase] = useState<FormationPhase>('mid');
  const [weaknesses, setWeaknesses] = useState<string[]>([]);
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [diagnosticError, setDiagnosticError] = useState<string | null>(null);
  const [saveWarning, setSaveWarning] = useState<string | null>(null);
  const [retryPayload, setRetryPayload] = useState<{
    formationPhase: FormationPhase;
    weaknesses: string[];
    answers: DiagnosticAnswer[];
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleStage1 = (phase: FormationPhase) => {
    setFormationPhase(phase);
    startTransition(async () => {
      await saveOnboardingStage(1, { formation_phase: phase });
    });
    setStage(2);
  };

  const handleStage2 = (strengths: string[], w: string[]) => {
    setWeaknesses(w);
    try {
      sessionStorage.removeItem(DIAGNOSTIC_SESSION_STORAGE_KEY);
    } catch {
      /* ignore */
    }
    startTransition(async () => {
      await saveOnboardingStage(2, { strengths, weaknesses: w });
    });
    setStage(3);
  };

  const handleDiagnosticComplete = (answers: DiagnosticAnswer[]) => {
    setDiagnosticError(null);
    setSaveWarning(null);
    startTransition(async () => {
      try {
        const res = await completeDiagnostic(formationPhase, weaknesses, answers);
        try {
          sessionStorage.removeItem(DIAGNOSTIC_SESSION_STORAGE_KEY);
        } catch {
          /* ignore */
        }
        setResult(res.result);
        setRetryPayload({ formationPhase, weaknesses, answers });
        setSaveWarning(res.saved ? null : res.saveError ?? null);
        setStage(4);
      } catch {
        setDiagnosticError(
          'Impossible de finaliser pour le moment. Vérifiez votre connexion et touchez « Voir mon plan » à nouveau.',
        );
      }
    });
  };

  const handleRetrySave = () => {
    if (!retryPayload) return;
    setSaveWarning(null);
    startTransition(async () => {
      try {
        const res = await completeDiagnostic(
          retryPayload.formationPhase,
          retryPayload.weaknesses,
          retryPayload.answers,
        );
        setResult(res.result);
        setSaveWarning(res.saved ? null : res.saveError ?? null);
      } catch {
        setSaveWarning('Nouvel échec. Réessayez dans quelques minutes ou après vous être reconnecté.');
      }
    });
  };

  if (stage === 4 && result) {
    return (
      <>
        <OnboardingStepIndicator currentStep={stage} />
        <Stage4Results
          result={result}
          saveWarning={saveWarning}
          onRetrySave={retryPayload ? handleRetrySave : undefined}
          isRetrying={isPending}
        />
      </>
    );
  }

  const handleSkip = () => {
    setSkipping(true);
    startTransition(async () => {
      await skipOnboarding().catch(() => ({ ok: false }));
      router.push('/account');
    });
  };

  return (
    <>
      <OnboardingStepIndicator currentStep={stage} />
      <div className='mx-auto flex w-full max-w-lg justify-end px-4 pt-4'>
        <button
          type='button'
          onClick={handleSkip}
          disabled={skipping}
          className='inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-ij-text-subtle underline underline-offset-4 transition-colors hover:text-ij-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50 disabled:opacity-50'
        >
          {skipping ? 'Un instant…' : 'Passer pour l’instant →'}
        </button>
      </div>
      {stage === 0 && <Stage0Welcome onStart={() => setStage(1)} />}
      {stage === 1 && <Stage1Phase onNext={handleStage1} />}
      {stage === 2 && (
        <Stage2StrengthsWeaknesses onNext={handleStage2} onBack={() => setStage(1)} />
      )}
      {stage === 3 && (
        <Stage3Diagnostic
          onComplete={handleDiagnosticComplete}
          onBack={() => {
            try {
              sessionStorage.removeItem(DIAGNOSTIC_SESSION_STORAGE_KEY);
            } catch {
              /* ignore */
            }
            setStage(2);
          }}
          isSubmitting={isPending}
          submitError={diagnosticError}
        />
      )}
    </>
  );
}
