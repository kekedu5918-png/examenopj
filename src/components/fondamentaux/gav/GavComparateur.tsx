'use client';

import { useCallback, useRef, useState } from 'react';
import Link from 'next/link';

import { recordFlashcardAnswer } from '@/components/flashcards/flashcards-progress';
import type { GavCritere, GavEntrainementQuestion } from '@/data/gav-comparateur';
import { recordFlashcardReview } from '@/features/examenopj/actions/record-flashcard-review';

/**
 * Direction C « Comparer · Deviner · Vérifier » (lot apprentissage actif,
 * 2026-12-22) sur le comparatif garde à vue / audition libre.
 *
 * - Comparer (défaut, rendu dès le chargement, sans interaction requise) :
 *   les deux statuts côte à côte pour chaque critère, à toutes les
 *   largeurs — jamais l'un sous l'autre.
 * - S'entraîner : identifier le statut de mémoire, fait par fait. Une
 *   erreur note la flashcard du critère dans le Par cœur SM-2 existant
 *   (miroir local + compte), exactement comme une réponse « Je ne sais
 *   pas » dans les flashcards : aucune file parallèle.
 */

const FLASHCARDS_SCOPE = 'c:procedure-penale';

type GavComparateurProps = {
  criteres: GavCritere[];
  questions: GavEntrainementQuestion[];
  /** Critère → identifiant public opaque de sa flashcard comparatif. */
  sm2CardIds: Record<string, string>;
};

function ModeButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type='button'
      aria-pressed={active}
      onClick={onClick}
      className={`min-h-[48px] rounded-xl border px-4 text-sm font-bold transition-colors ${
        active
          ? 'border-ij-accent bg-ij-accent text-white'
          : 'border-ij-border bg-ij-surface text-ij-text hover:border-ij-accent/50'
      }`}
    >
      {children}
    </button>
  );
}

function StatutCell({
  titre,
  valeur,
  article,
}: {
  titre: string;
  valeur: string;
  article?: string;
}) {
  return (
    <div className='rounded-xl border border-ij-border/50 bg-ij-surface p-3 sm:p-4'>
      <p className='text-[11px] font-bold uppercase tracking-[0.08em] text-ij-accent'>{titre}</p>
      <p className='mt-1.5 text-sm font-medium leading-relaxed text-ij-text'>{valeur}</p>
      {article ? <p className='mt-2 text-xs text-ij-text-muted'>{article}</p> : null}
    </div>
  );
}

export function GavComparateur({ criteres, questions, sm2CardIds }: GavComparateurProps) {
  const [mode, setMode] = useState<'comparer' | 'entrainer'>('comparer');
  const [index, setIndex] = useState(0);
  const [choix, setChoix] = useState<0 | 1 | null>(null);
  const [bonnes, setBonnes] = useState(0);
  const [erreurs, setErreurs] = useState<string[]>([]);
  const [termine, setTermine] = useState(false);
  const notedRef = useRef<Set<string>>(new Set());

  const noterErreur = useCallback(
    (critere: string) => {
      if (notedRef.current.has(critere)) return;
      notedRef.current.add(critere);
      const cardId = sm2CardIds[critere];
      if (!cardId) return;
      recordFlashcardAnswer(FLASHCARDS_SCOPE, cardId, 'dontKnow');
      void recordFlashcardReview({ cardId, scope: FLASHCARDS_SCOPE, bucket: 'dontKnow' }).catch(
        () => {
          /* compte indisponible : le miroir local fait foi, comme dans les flashcards */
        },
      );
    },
    [sm2CardIds],
  );

  const repondre = (value: 0 | 1) => {
    if (choix !== null) return;
    const question = questions[index]!;
    setChoix(value);
    if (value === question.reponse) {
      setBonnes((n) => n + 1);
    } else {
      setErreurs((prev) => [...prev, question.critere]);
      noterErreur(question.critere);
    }
  };

  const suivant = () => {
    if (index < questions.length - 1) {
      setIndex((i) => i + 1);
      setChoix(null);
    } else {
      setTermine(true);
    }
  };

  const recommencer = () => {
    setIndex(0);
    setChoix(null);
    setBonnes(0);
    setErreurs([]);
    setTermine(false);
  };

  const question = questions[index];

  return (
    <div data-testid='gav-comparateur'>
      <div className='grid grid-cols-2 gap-2' role='group' aria-label='Mode du comparatif'>
        <ModeButton active={mode === 'comparer'} onClick={() => setMode('comparer')}>
          Comparer
        </ModeButton>
        <ModeButton active={mode === 'entrainer'} onClick={() => setMode('entrainer')}>
          S’entraîner
        </ModeButton>
      </div>

      {mode === 'comparer' ? (
        <div className='mt-4 space-y-3'>
          <p className='text-sm leading-relaxed text-ij-text-muted'>
            Les deux statuts, critère par critère, toujours sous les yeux en même temps : c’est le
            contraste qui fait retenir.
          </p>
          {criteres.map((critere) => (
            <article
              key={critere.nom}
              className='rounded-xl border border-ij-border/50 bg-ij-surface-2/40 p-3 sm:p-4'
            >
              <h3 className='font-ij-display text-base font-semibold text-ij-text'>
                {critere.nom}
              </h3>
              <div className='mt-2 grid grid-cols-2 gap-2 sm:gap-3'>
                <StatutCell titre='Garde à vue' valeur={critere.gav} article={critere.gavArticle} />
                <StatutCell
                  titre='Audition libre'
                  valeur={critere.auditionLibre}
                  article={critere.auditionLibreArticle}
                />
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className='mt-4 rounded-xl border border-ij-border/50 bg-ij-surface p-4 sm:p-5'>
          {termine ? (
            <div>
              <p className='font-ij-display text-xl font-semibold text-ij-text'>
                Résultat : {bonnes} / {questions.length}
              </p>
              <div className='mt-4 overflow-x-auto'>
                <table className='w-full border-collapse text-left text-sm'>
                  <thead>
                    <tr className='border-b border-ij-border text-xs uppercase tracking-[0.06em] text-ij-text-muted'>
                      <th scope='col' className='py-2 pr-3 font-bold'>Fait</th>
                      <th scope='col' className='py-2 pr-3 font-bold'>Statut correct</th>
                      <th scope='col' className='py-2 font-bold'>Article</th>
                    </tr>
                  </thead>
                  <tbody>
                    {questions.map((q) => (
                      <tr key={q.critere} className='border-b border-ij-border/40 align-top'>
                        <td className='py-2 pr-3 leading-relaxed text-ij-text'>{q.fait}</td>
                        <td className='py-2 pr-3 font-semibold text-ij-text'>
                          {q.reponse === 0 ? 'Garde à vue' : 'Audition libre'}
                        </td>
                        <td className='py-2 whitespace-nowrap text-ij-text-muted'>{q.article}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {erreurs.length > 0 ? (
                <div className='mt-3 rounded-xl border border-dashed border-ij-accent/60 bg-ij-accent-soft/50 p-4 text-sm leading-relaxed text-ij-text'>
                  <p className='font-semibold'>À revoir en Par cœur :</p>
                  <p className='mt-1'>
                    {erreurs.join(' · ')}. Ces critères rejoignent tes flashcards procédure et
                    reviendront en révision espacée, comme une réponse « Je ne sais pas ».
                  </p>
                  <Link
                    href='/flashcards?cat=procedure-penale'
                    className='mt-3 inline-flex min-h-[44px] items-center font-semibold text-ij-accent underline underline-offset-2'
                  >
                    Ouvrir les flashcards procédure
                  </Link>
                </div>
              ) : (
                <p className='mt-2 text-sm leading-relaxed text-ij-text-muted'>
                  Sans faute : ces critères sont ancrés. Repasse par le comparatif pour les
                  critères longs (droits notifiés, mineurs).
                </p>
              )}
              <button
                type='button'
                onClick={recommencer}
                className='mt-4 min-h-[48px] rounded-xl border border-ij-accent bg-ij-accent px-5 text-sm font-bold text-white'
              >
                Recommencer
              </button>
            </div>
          ) : question ? (
            <div>
              {/* Le critère n'est pas affiché avant la réponse : le nommer
                  transformerait l'identification du statut en lecture. Il
                  n'apparaît qu'avec le feedback, ci-dessous. */}
              <p className='font-ij-display text-lg font-semibold leading-snug text-ij-text'>
                « {question.fait} »
              </p>
              <p className='mt-1 text-sm text-ij-text-muted'>De quel statut s’agit-il ?</p>
              <div className='mt-4 grid gap-2'>
                {(['Garde à vue', 'Audition libre'] as const).map((label, i) => {
                  const value = i as 0 | 1;
                  const isRight = choix !== null && question.reponse === value;
                  const isWrong = choix === value && question.reponse !== value;
                  return (
                    <button
                      key={label}
                      type='button'
                      disabled={choix !== null}
                      onClick={() => repondre(value)}
                      aria-pressed={choix === value}
                      className={`min-h-[48px] rounded-xl border px-4 text-left text-sm font-semibold transition-colors ${
                        isRight
                          ? 'border-ij-accent bg-ij-accent-soft text-ij-text'
                          : isWrong
                            ? 'border-ij-danger/60 bg-ij-danger/10 text-ij-text'
                            : 'border-ij-border bg-ij-surface text-ij-text hover:border-ij-accent/50'
                      } disabled:cursor-default`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
              {choix !== null ? (
                <div
                  role='status'
                  className={`mt-4 rounded-xl p-4 text-sm leading-relaxed ${
                    choix === question.reponse
                      ? 'bg-ij-accent-soft text-ij-text'
                      : 'bg-ij-danger/10 text-ij-text'
                  }`}
                >
                  <p className='text-xs font-bold uppercase tracking-[0.08em] text-ij-accent'>
                    Critère : {question.critere}
                  </p>
                  <p className='mt-1'>
                    <strong>{choix === question.reponse ? 'Exact. ' : 'Non — c’était l’autre statut. '}</strong>
                    {question.pourquoi}
                  </p>
                  <button
                    type='button'
                    onClick={suivant}
                    className='mt-3 min-h-[48px] rounded-xl border border-ij-accent bg-ij-accent px-5 text-sm font-bold text-white'
                  >
                    {index < questions.length - 1 ? 'Question suivante' : 'Voir mon résultat'}
                  </button>
                </div>
              ) : null}
              <p className='mt-3 text-sm font-semibold tabular-nums text-ij-text-muted'>
                Question {index + 1} / {questions.length} · Réussies : {bonnes}
              </p>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
