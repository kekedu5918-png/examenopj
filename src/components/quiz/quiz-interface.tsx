'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

import {
  fluiditeSlideEnter,
  fluiditeSlideTransition,
} from '@/components/entrainement/fluidite-motion';
import { QuizCard } from '@/components/quiz/QuizCard';
import { SessionProgress } from '@/components/quiz/SessionProgress';
import { submitQuizAnswer } from '@/features/entrainement/client';
import type { QuizQuestionDTO } from '@/features/entrainement/types';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';

/** Résultat de session QCM — passé au parent à la dernière question. */
export type QuizMcqSessionResult = {
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  xpGained: number;
  mistakeTopics: string[];
  mistakeIds?: string[];
};

type QuizInterfaceProps = {
  questions: QuizQuestionDTO[];
  /** Jeton signé de la session distribuée par le serveur. */
  sessionToken: string;
  onComplete: (result: QuizMcqSessionResult) => void;
  /** Retour au hub / setup (barre SessionProgress). */
  onQuit: () => void;
  /** Série affichée dans SessionProgress (ex. getQuizStreak côté parent). */
  streak: number;
};

export function QuizInterface({ questions, sessionToken, onComplete, onQuit, streak }: QuizInterfaceProps) {
  const reduceMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [lives, setLives] = useState(3);
  const [xpGained, setXpGained] = useState(0);
  const [mistakeTopics, setMistakeTopics] = useState<string[]>([]);
  const [mistakeIds, setMistakeIds] = useState<string[]>([]);
  const [answerStreak, setAnswerStreak] = useState(0);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }); }, [index]);

  const total = questions.length;
  const q = questions[index];
  const isLast = index >= total - 1;

  function handleCardAnswer(isCorrect: boolean, _selectedIndex: number) {
    if (!q) return;

    const newCorrect = correctCount + (isCorrect ? 1 : 0);
    const newXp = xpGained + (isCorrect ? 10 : 0);
    const newMistakes =
      !isCorrect && !mistakeTopics.includes(q.domaine)
        ? [...mistakeTopics, q.domaine]
        : mistakeTopics;

    setCorrectCount(newCorrect);
    setXpGained(newXp);
    setAnswerStreak((v) => (isCorrect ? v + 1 : 0));
    const newMistakeIds = !isCorrect && !mistakeIds.includes(q.id) ? [...mistakeIds, q.id] : mistakeIds;
    if (!isCorrect) setMistakeIds(newMistakeIds);
    if (!isCorrect) {
      setLives((l) => Math.max(0, l - 1));
      setMistakeTopics(newMistakes);
    }

    if (isLast) {
      const score = total > 0 ? (newCorrect / total) * 100 : 0;
      onComplete({
        score,
        correctAnswers: newCorrect,
        totalQuestions: total,
        xpGained: newXp,
        mistakeTopics: newMistakes,
        mistakeIds: newMistakeIds,
      });
      return;
    }

    setIndex((i) => i + 1);
  }

  if (!q || total === 0) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-ij-border bg-ij-surface/95 p-8 text-center text-ij-text-subtle">
        Aucune question pour cette sélection.
      </div>
    );
  }

  return (
    <div className="w-full">
      <SessionProgress
        current={index + 1}
        total={total}
        lives={lives}
        xpGained={xpGained}
        streak={streak}
        answerStreak={answerStreak}
        onQuit={onQuit}
      />

      <div className="mx-auto w-full max-w-2xl px-4 pb-16 pt-6">
        {/*
          Transition entre questions : fondu + glissement directionnel
          (le quiz n'avance que vers la question suivante, direction = 1).
          Purement visuelle : l'index change de façon synchrone dans
          handleCardAnswer, la nouvelle question est interactive dès son
          montage, l'animation ne verrouille aucun input.
        */}
        <motion.div
          key={q.id}
          data-fluidite-direction={1}
          data-reduced-motion={reduceMotion ? 'true' : 'false'}
          initial={fluiditeSlideEnter(1, !!reduceMotion)}
          animate={{ opacity: 1, x: 0 }}
          transition={fluiditeSlideTransition(!!reduceMotion)}
        >
          <QuizCard
            question={q.question}
            options={q.options}
            questionNumber={index + 1}
            totalQuestions={total}
            onSubmit={(selectedIndex) =>
              submitQuizAnswer({ sessionToken, questionId: q.id, selectedIndex })
            }
            onAnswer={handleCardAnswer}
          />
        </motion.div>
      </div>
    </div>
  );
}
