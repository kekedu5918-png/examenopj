'use client';

import { useCallback, useEffect, useState } from 'react';

import type {
  AutotestAnswerResponse,
  AutotestQuestionDTO,
  AutotestSessionResponse,
} from '@/features/fondamentaux-autotest/types';

/**
 * Auto-test de fin de fiche (fondamentaux, parties 1 à 6) : 4 questions
 * sur les notions, seuils et pièges de la fiche. Les questions sont distribuées par le serveur
 * sans les réponses ; l'explication n'arrive qu'après le choix du
 * candidat, question par question. Cibles tactiles >= 44 px, DA H.
 * L'ancre #auto-test est portée par le panneau onglet (FichePremium).
 */

type Etat =
  | { phase: 'chargement' }
  | { phase: 'erreur'; message: string }
  | {
      phase: 'pret';
      sessionToken: string;
      questions: AutotestQuestionDTO[];
      choix: Record<string, number>;
      corrections: Record<string, AutotestAnswerResponse>;
      enCours: string | null;
    };

export function FicheAutotest({ slug }: { slug: string }) {
  const [etat, setEtat] = useState<Etat>({ phase: 'chargement' });

  const charger = useCallback(async () => {
    setEtat({ phase: 'chargement' });
    try {
      const res = await fetch('/api/fondamentaux/autotest/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug }),
      });
      const data = (await res.json()) as AutotestSessionResponse & { error?: string };
      if (!res.ok) throw new Error(data.error ?? 'Auto-test indisponible.');
      setEtat({
        phase: 'pret',
        sessionToken: data.sessionToken,
        questions: data.questions,
        choix: {},
        corrections: {},
        enCours: null,
      });
    } catch (e) {
      setEtat({
        phase: 'erreur',
        message: e instanceof Error ? e.message : 'Auto-test indisponible.',
      });
    }
  }, [slug]);

  useEffect(() => {
    void charger();
  }, [charger]);

  const repondre = async (questionId: string, selectedIndex: number) => {
    if (etat.phase !== 'pret' || etat.corrections[questionId] || etat.enCours) return;
    const { sessionToken } = etat;
    setEtat({ ...etat, choix: { ...etat.choix, [questionId]: selectedIndex }, enCours: questionId });
    try {
      const res = await fetch('/api/fondamentaux/autotest/answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionToken, questionId, selectedIndex }),
      });
      const data = (await res.json()) as AutotestAnswerResponse & { error?: string };
      if (!res.ok) throw new Error(data.error ?? 'Correction indisponible.');
      setEtat((prev) =>
        prev.phase === 'pret'
          ? { ...prev, corrections: { ...prev.corrections, [questionId]: data }, enCours: null }
          : prev,
      );
    } catch (e) {
      setEtat({
        phase: 'erreur',
        message: e instanceof Error ? e.message : 'Correction indisponible.',
      });
    }
  };

  const repondues = etat.phase === 'pret' ? Object.keys(etat.corrections).length : 0;
  const justes =
    etat.phase === 'pret'
      ? Object.values(etat.corrections).filter((c) => c.isCorrect).length
      : 0;

  return (
    <section
      aria-labelledby='auto-test-titre'
      className='mt-4 rounded-2xl border border-ij-border bg-ij-surface p-4 sm:p-6'
      data-testid='fiche-autotest'
    >
      <div className='flex flex-wrap items-baseline justify-between gap-2'>
        <h2 id='auto-test-titre' className='font-ij-serif text-xl font-semibold text-ij-text'>
          Auto-test — vérifier la fiche
        </h2>
        {etat.phase === 'pret' ? (
          <p className='text-sm text-ij-text-muted' aria-live='polite'>
            {repondues}/{etat.questions.length} répondues
            {repondues === etat.questions.length ? ` · ${justes} juste${justes > 1 ? 's' : ''}` : ''}
          </p>
        ) : null}
      </div>
      <p className='mt-1 text-sm text-ij-text-muted'>
        Quatre questions sur les notions et les pièges de cette fiche. L’explication arrive
        après votre réponse.
      </p>

      {etat.phase === 'chargement' ? (
        <p className='mt-4 text-sm text-ij-text-muted'>Chargement des questions…</p>
      ) : null}

      {etat.phase === 'erreur' ? (
        <div className='mt-4 space-y-3'>
          <p className='text-sm text-ij-text'>{etat.message}</p>
          <button
            type='button'
            onClick={() => void charger()}
            className='min-h-[44px] rounded-full border border-ij-border bg-ij-surface px-5 text-sm font-semibold text-ij-text'
          >
            Réessayer
          </button>
        </div>
      ) : null}

      {etat.phase === 'pret' ? (
        <ol className='mt-5 space-y-6'>
          {etat.questions.map((q, qi) => {
            const correction = etat.corrections[q.id];
            const choix = etat.choix[q.id];
            return (
              <li key={q.id}>
                <p className='font-semibold text-ij-text'>
                  <span className='text-ij-accent'>{qi + 1}.</span> {q.question}
                </p>
                <div className='mt-3 grid gap-2' role='group' aria-label={`Question ${qi + 1}`}>
                  {q.options.map((option, oi) => {
                    const estChoix = choix === oi;
                    const estBonne = correction?.correctIndex === oi;
                    const classes = correction
                      ? estBonne
                        ? 'border-ij-accent bg-ij-accent/10 text-ij-text'
                        : estChoix
                          ? 'border-ij-danger bg-ij-danger/10 text-ij-text'
                          : 'border-ij-border text-ij-text-muted'
                      : 'border-ij-border text-ij-text hover:border-ij-accent/60';
                    return (
                      <button
                        key={oi}
                        type='button'
                        disabled={Boolean(correction) || etat.enCours === q.id}
                        aria-pressed={estChoix}
                        onClick={() => void repondre(q.id, oi)}
                        className={`min-h-[44px] rounded-xl border px-4 py-3 text-left text-sm leading-relaxed ${classes}`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
                {correction ? (
                  <div
                    className='mt-3 rounded-xl border border-ij-border/60 bg-ij-surface-2/60 p-4'
                    aria-live='polite'
                  >
                    <p className='text-sm font-semibold text-ij-text'>
                      {correction.isCorrect ? 'Juste.' : 'Pas tout à fait.'}{' '}
                      <span className='font-normal text-ij-text-muted'>{correction.article}</span>
                    </p>
                    <p className='mt-1 text-sm leading-relaxed text-ij-text-muted'>
                      {correction.explanation}
                    </p>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>
      ) : null}

      {etat.phase === 'pret' && repondues === etat.questions.length ? (
        <button
          type='button'
          onClick={() => void charger()}
          className='mt-6 min-h-[44px] rounded-full bg-ij-accent px-5 text-sm font-semibold text-white'
        >
          Refaire l’auto-test
        </button>
      ) : null}
    </section>
  );
}
