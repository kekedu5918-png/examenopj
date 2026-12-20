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
      bleedBgClassName='bg-[#f7f7f5] '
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
                    ? 'bg-[#1b4d3e] text-[#f7f7f5]'
                    : i + 1 === step
                      ? 'bg-[#1b4d3e] text-[#f7f7f5] ring-2 ring-[#1b4d3e]/40'
                      : 'bg-[#ffffff] text-[#5f5f64]',
                )}
              >
                {i + 1 < step ? '✓' : i + 1}
              </div>
              {i < STAGES.length - 1 && (
                <div className={cn('h-0.5 w-8', i + 1 < step ? 'bg-[#1b4d3e]' : 'bg-[#ffffff]')} />
              )}
            </div>
          ))}
        </div>

        <Progress value={(step / total) * 100} className='mb-6 h-1.5 bg-[#ffffff] [&>div]:bg-[#1b4d3e]' />

        <div className='rounded-2xl border border-[#e6e6e1] bg-[#ffffff] p-6 shadow-ij-card'>
          <h1 className='[font-family:Georgia,serif] mb-1 text-2xl font-bold text-[#111113]'>{title}</h1>
          {subtitle && <p className='mb-5 text-sm text-[#5f5f64]'>{subtitle}</p>}
          {children}
        </div>
      </div>
    </OnboardingScreenShell>
  );
}

// ─────────────────────────────────────────────────────────
// ÉTAPE 1 — Phase de formation
// ─────────────────────────────────────────────────────────
const PHASES: Array<{ id: FormationPhase; label: string; desc: string; icon: string }> = [
  { id: 'early', label: 'Je viens de démarrer', desc: 'Formation commencée il y a moins de 2 semaines', icon: '🌱' },
  { id: 'mid', label: 'Je suis à mi-parcours', desc: '4 à 8 semaines de formation déjà effectuées', icon: '📚' },
  { id: 'late', label: 'Je suis en phase finale', desc: 'Révision intensive, examen en ligne de mire', icon: '🎯' },
];

function Stage1Phase({ onNext }: { onNext: (phase: FormationPhase) => void }) {
  const [selected, setSelected] = useState<FormationPhase | null>(null);

  return (
    <OnboardingStage step={1} total={4} title='📍 Où en êtes-vous ?' subtitle="En 2 minutes, créons VOTRE plan d'études personnalisé.">
      <div className='space-y-3'>
        {PHASES.map((p) => (
          <button
            key={p.id}
            onClick={() => setSelected(p.id)}
            className={cn(
              'w-full rounded-xl border px-4 py-4 text-left transition-all',
              selected === p.id
                ? 'border-[#1b4d3e] bg-[#e8efe9] text-[#111113] ring-1 ring-[#1b4d3e]'
                : 'border-[#e6e6e1] bg-[#ffffff]/60 text-[#111113] hover:border-[#c9c9c2]',
            )}
          >
            <div className='flex items-start gap-3'>
              <span className='text-xl'>{p.icon}</span>
              <div>
                <p className='font-semibold'>{p.label}</p>
                <p className='text-xs text-[#5f5f64]'>{p.desc}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <Button
        className='mt-6 w-full bg-[#1b4d3e] hover:bg-[#1b4d3e]'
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
  { id: 'infractions', label: 'Infractions (les 55)', desc: 'Les articles et éléments, trop à retenir' },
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
          ? 'border-[#1b4d3e] bg-[#e8efe9] text-[#111113]'
          : 'border-[#e6e6e1] bg-[#ffffff]/50 text-[#111113] hover:border-[#c9c9c2]',
      )}
    >
      <div className='flex items-start gap-3'>
        <div
          className={cn(
            'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 text-xs font-bold',
            checked ? 'border-[#1b4d3e] bg-[#1b4d3e] text-[#f7f7f5]' : 'border-[#e6e6e1]',
          )}
        >
          {checked ? '✓' : ''}
        </div>
        <div>
          <p className='font-medium text-sm'>{label}</p>
          <p className='text-xs text-[#5f5f64]'>{desc}</p>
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
    <OnboardingStage step={2} total={4} title='🎯 Vos forces et faiblesses' subtitle='Cochez tout ce qui vous correspond (plusieurs choix possibles).'>
      <div className='space-y-4'>
        <div>
          <p className='mb-2 text-xs font-semibold uppercase tracking-wider text-[#1a7f4b]'>✅ Mes forces</p>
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
          <p className='mb-2 text-xs font-semibold uppercase tracking-wider text-[#c0392b]'>⚠️ Mes points faibles</p>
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
        <Button variant='outline' className='border-[#e6e6e1] text-[#111113]' onClick={onBack}>
          ← Retour
        </Button>
        <Button
          className='flex-1 bg-[#1b4d3e] hover:bg-[#1b4d3e]'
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
        title='⚡ Diagnostic éclair'
        subtitle={loadError ?? 'Chargement…'}
      >
        <div className='h-32 animate-pulse rounded-xl bg-[#f1f1ee]' />
      </OnboardingStage>
    );
  }

  return (
    <OnboardingStage
      step={3}
      total={4}
      title={`⚡ Diagnostic éclair — Q${currentQ + 1}/5`}
      subtitle="Pas de panique ! C'est juste pour adapter votre plan."
    >
      <div className='relative min-h-[min(70vh,28rem)]'>
        {isSubmitting ? (
          <div
            className='absolute inset-0 z-30 flex flex-col items-center justify-center rounded-xl bg-[#ffffff] backdrop-blur-[2px]'
            role='status'
            aria-live='polite'
            aria-busy='true'
          >
            <div className='mb-4 text-4xl'>⚙️</div>
            <p className='text-lg font-bold text-[#111113]'>Génération de votre plan…</p>
            <p className='mt-2 text-sm text-[#5f5f64]'>Analyse de vos réponses</p>
          </div>
        ) : null}

        {loadError ? (
          <div className='mb-4 rounded-lg border border-[#c0392b]/40 bg-white px-3 py-2 text-sm text-[#c0392b]'>
            {loadError}
          </div>
        ) : null}

        {submitError ? (
          <div className='mb-4 rounded-lg border border-[#c0392b]/40 bg-white px-3 py-2 text-sm text-[#c0392b]'>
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
                i < currentQ ? 'bg-[#1b4d3e]' : i === currentQ ? 'bg-[#e8efe9]' : 'bg-[#ffffff]',
              )}
            />
          ))}
        </div>

        <p className='text-base font-medium text-[#111113]'>{question.text}</p>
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
                !showFeedback && 'border-[#e6e6e1] bg-[#ffffff]/60 text-[#111113] hover:border-[#c9c9c2]',
                isRight && 'border-[#1a7f4b] bg-white text-[#1a7f4b]',
                isWrong && 'border-[#c0392b] bg-white text-[#c0392b]',
                showFeedback && !isRight && !isWrong && 'border-[#e6e6e1] bg-[#ffffff]/30 text-[#5f5f64]',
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
            isCorrect ? 'bg-white text-[#1a7f4b]' : 'bg-white text-[#9a6b12]',
          )}
        >
          {isCorrect ? '✅ Bonne réponse ! ' : '❌ Pas tout à fait. '}
          <span className='text-[#111113]'>{feedback?.explanation}</span>
        </div>
      )}

      <div className='mt-5 flex gap-3'>
        {currentQ === 0 && !showFeedback && (
          <Button variant='outline' className='border-[#e6e6e1] text-[#111113]' onClick={onBack}>
            ← Retour
          </Button>
        )}
        {showFeedback && (
          <Button className='flex-1 bg-[#1b4d3e] hover:bg-[#1b4d3e]' onClick={handleNext} disabled={isSubmitting}>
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
    color: 'text-[#1a7f4b]',
     message: 'Excellent ! Vous avez déjà de solides bases. Focalisez-vous sur les cas pratiques avancés.',
  },
  Intermédiaire: {
    color: 'text-[#1b4d3e]',
     message: 'Très bien ! Vous avez les fondamentaux. Consolidez et entraînez-vous sur les enquêtes.',
  },
  Débutant: {
    color: 'text-[#9a6b12]',
     message: 'Pas de panique ! Le programme va vous guider pas à pas vers la réussite.',
  },
  Novice: {
    color: 'text-[#c0392b]',
     message: 'C\'est un bon début ! On commence par les bases, brique par brique.',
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
          <div className='rounded-xl border border-[#9a6b12]/40 bg-white px-4 py-3 text-sm text-[#9a6b12]'>
            <p className='font-medium text-[#9a6b12]'>Enregistrement à finaliser</p>
            <p className='mt-1 text-[#9a6b12]'>{saveWarning}</p>
            {onRetrySave ? (
              <Button
                type='button'
                className='mt-3 min-h-11 w-full bg-[#111113] text-white hover:bg-[#111113] hover:opacity-95'
                disabled={isRetrying}
                onClick={onRetrySave}
              >
                {isRetrying ? 'Enregistrement…' : 'Réessayer l’enregistrement'}
              </Button>
            ) : null}
          </div>
        ) : null}

        {/* Résultat */}
        <div className='rounded-2xl border border-[#1b4d3e]/30 bg-[#ffffff] p-6 shadow-ij-card'>
          <h1 className='[font-family:Georgia,serif] text-2xl font-bold text-[#111113]'>
            Diagnostic complété !
          </h1>
          <p className='mt-1 text-sm text-[#5f5f64]'>Voici votre profil et votre plan d&apos;études personnalisé.</p>

          <div className='mt-4 flex items-center gap-4'>
            <div>
              <p className='text-xs text-[#5f5f64]'>Votre niveau</p>
              <p className={`text-xl font-bold ${meta.color}`}>{result.level}</p>
            </div>
            <div className='h-10 w-px bg-[#e6e6e1]' />
            <div>
              <p className='text-xs text-[#5f5f64]'>Score diagnostic</p>
              <p className='text-xl font-bold text-[#111113]'>{result.score}/5 ({result.score_percent}%)</p>
            </div>
          </div>

          <p className='mt-3 rounded-lg bg-[#f7f7f5] px-3 py-2 text-sm text-[#111113]'>{meta.message}</p>

          {result.strengths.length > 0 && (
            <div className='mt-4'>
              <p className='mb-1.5 text-xs font-semibold uppercase tracking-wider text-[#1a7f4b]'>Points forts</p>
              <ul className='space-y-1'>
                {result.strengths.map((s, i) => (
                  <li key={i} className='text-sm text-[#1a7f4b]'>✓ {s}</li>
                ))}
              </ul>
            </div>
          )}

          {result.weaknesses_feedback.length > 0 && (
            <div className='mt-3'>
              <p className='mb-1.5 text-xs font-semibold uppercase tracking-wider text-[#9a6b12]'>À améliorer</p>
              <ul className='space-y-1'>
                {result.weaknesses_feedback.map((w, i) => (
                  <li key={i} className='text-sm text-[#9a6b12]'>⚠️ {w}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Plan */}
        <div className='rounded-2xl border border-[#1b4d3e]/30 bg-[#ffffff] p-6 shadow-ij-card'>
          <h2 className='[font-family:Georgia,serif] mb-1 text-lg font-bold text-[#111113]'>Votre plan personnalisé</h2>
          <p className='mb-4 text-sm text-[#5f5f64]'>
            {result.plan.total_weeks} semaines de plan — examens 2027 — 8 janvier et juin
          </p>

          <div className='space-y-3'>
            {result.plan.phases.map((phase) => (
              <div key={phase.phase_number} className='rounded-xl border border-[#e6e6e1] bg-[#ffffff]/50 p-4'>
                <div className='mb-2 flex items-center gap-2'>
                  <span className='flex h-6 w-6 items-center justify-center rounded-full bg-[#1b4d3e] text-xs font-bold text-[#f7f7f5]'>
                    {phase.phase_number}
                  </span>
                  <p className='font-semibold text-[#111113]'>{phase.name}</p>
                  <span className='ml-auto text-xs text-[#5f5f64]'>
                    {phase.duration_weeks > 0 ? `${phase.duration_weeks} sem.` : 'Adapté'}
                  </span>
                </div>
                <ul className='space-y-1'>
                  {phase.topics.map((t) => (
                    <li key={t.id} className='flex items-start gap-2 text-xs text-[#111113]'>
                      <span className='mt-0.5 text-[#1b4d3e]'>•</span>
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
                <p className='mt-2 text-xs text-[#5f5f64]'>⏱ {phase.daily_time_minutes} min / jour</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className='rounded-2xl border border-[#e6e6e1] bg-[#ffffff] p-5'>
          <p className='mb-1 text-xs font-semibold uppercase tracking-wider text-[#5f5f64]'>Accès inclus</p>
          <ul className='mb-4 space-y-1 text-sm text-[#111113]'>
            <li>✓ 7 jours d&apos;accès complet offerts à l&apos;inscription</li>
            <li>✓ Ensuite : 5 quiz/jour gratuits, illimités en Premium</li>
            <li>✓ Flashcards avec révisions programmées</li>
          </ul>

          <Button
            className='w-full bg-[#1b4d3e] hover:bg-[#1b4d3e] text-base font-semibold'
            onClick={() => router.push('/account')}
          >
            🚀 Commencer mon plan →
          </Button>
          <Button
            variant='outline'
            className='mt-2 w-full border-[#e6e6e1] text-[#111113]'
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
        <div className='mb-6 text-6xl'>🎓</div>
        <h1 className='[font-family:Georgia,serif] mb-3 text-3xl font-bold text-[#111113]'>
          Bienvenue sur ExamenOPJ
        </h1>
        <p className='mb-2 text-lg text-[#111113]'>
          Excellente décision ! Vous êtes au bon endroit pour préparer votre examen OPJ.
        </p>
        <p className='mb-8 text-sm text-[#5f5f64]'>
          En 2 minutes, créons <span className='font-semibold text-[#1b4d3e]'>VOTRE</span> plan d&apos;études personnalisé.
        </p>

        <div className='mx-auto mb-8 max-w-xs space-y-3'>
          <div className='flex items-center gap-3 rounded-lg bg-[#ffffff]/60 px-4 py-3 text-left'>
            <span className='flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1b4d3e] text-xs font-bold text-[#f7f7f5]'>1</span>
            <p className='text-sm text-[#111113]'>Votre situation actuelle</p>
          </div>
          <div className='flex items-center gap-3 rounded-lg bg-[#ffffff]/60 px-4 py-3 text-left'>
            <span className='flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1b4d3e] text-xs font-bold text-[#f7f7f5]'>2</span>
            <p className='text-sm text-[#111113]'>Vos forces et faiblesses</p>
          </div>
          <div className='flex items-center gap-3 rounded-lg bg-[#ffffff]/60 px-4 py-3 text-left'>
            <span className='flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1b4d3e] text-xs font-bold text-[#f7f7f5]'>3</span>
            <p className='text-sm text-[#111113]'>5 questions diagnostic</p>
          </div>
        </div>

        <Button
          className='w-full max-w-xs bg-[#1b4d3e] text-base font-semibold hover:bg-[#1b4d3e]'
          onClick={onStart}
        >
          C&apos;est parti ! →
        </Button>
        <p className='mt-3 text-xs text-[#5f5f64]'>⏱ Durée estimée : 2 minutes</p>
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
          className='inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-[#5f5f64] underline underline-offset-4 transition-colors hover:text-[#111113] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]/50 disabled:opacity-50'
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
