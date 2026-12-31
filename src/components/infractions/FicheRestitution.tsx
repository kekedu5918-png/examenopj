'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';

import { FlashcardRichText } from '@/components/flashcards/flashcard-rich-text';
import { recordFlashcardAnswer } from '@/components/flashcards/flashcards-progress';
import { noterErreurParCoeur } from '@/components/infractions/par-coeur-erreur';
import type {
  RestitutionFlashcardItem,
  RestitutionItem,
  RestitutionPiegeItem,
  RestitutionQuizItem,
} from '@/components/infractions/restitution-types';
import { GlassCard } from '@/components/ui/GlassCard';
import { recordFlashcardReview } from '@/features/examenopj/actions/record-flashcard-review';
import {
  answerRestitutionQuizAction,
  type RestitutionAnswerResult,
} from '@/features/infractions/actions/restitution-actions';

/**
 * Bloc « Vérifie que tu sais » en fin de fiche (lot apprentissage actif,
 * 2026-12-22) : il subsiste comme SYNTHÈSE (chantier 3, audit
 * 2026-12-24 volet 3) — la première production a lieu plus tôt, dans
 * l'auto-test des éléments placé juste après les éléments constitutifs
 * (`FicheAutoTestElements`). L'assemblage (`buildRestitutionFiche`) ne
 * fournit plus que les questions de quiz strictement rattachées, sans
 * plafond : ni piège (déjà dans l'essentiel en tête de fiche) ni
 * flashcard (verso = matériel/moral déjà affichés) ne sont re-servis
 * ici comme des « révélations ». Le rendu des items flashcard/piège
 * reste supporté pour compatibilité des DTO.
 *
 * Toute erreur alimente le Par cœur SM-2 existant : la fiche est notée
 * « dontKnow » (miroir local + compte), et une flashcard ratée est aussi
 * notée dans sa propre file flashcards. Les bonnes réponses ne notent
 * rien : la maîtrise Par cœur reste réservée à l'auto-test mot pour mot.
 */

type QuizState =
  | { phase: 'idle' }
  | { phase: 'loading'; chosen: string }
  | { phase: 'done'; chosen: string; result: Extract<RestitutionAnswerResult, { ok: true }> }
  | { phase: 'error'; chosen: string };

type RevealState = { revealed: boolean; grade: 'know' | 'dontKnow' | null };

function RevealItem({
  etiquette,
  titre,
  prompt,
  reveal,
  richText,
  onGrade,
}: {
  etiquette: string;
  titre: string;
  prompt: string;
  reveal: string;
  richText?: boolean;
  onGrade: (grade: 'know' | 'dontKnow') => void;
}) {
  const [state, setState] = useState<RevealState>({ revealed: false, grade: null });

  const grade = (value: 'know' | 'dontKnow') => {
    if (state.grade) return;
    setState({ revealed: true, grade: value });
    onGrade(value);
  };

  return (
    <li className='rounded-xl border border-ij-border bg-ij-surface p-4'>
      <p className='flex flex-wrap items-center gap-2'>
        <span className='inline-flex rounded-full bg-ij-accent-soft px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-ij-accent'>
          {etiquette}
        </span>
        <span className='[font-family:Georgia,serif] text-base font-semibold text-ij-text'>
          {titre}
        </span>
      </p>
      <p className='mt-2 text-sm leading-relaxed text-ij-text-subtle'>{prompt}</p>
      {state.revealed ? (
        <div className='mt-3 rounded-lg bg-ij-bg p-3 text-sm leading-relaxed text-ij-text'>
          {richText ? <FlashcardRichText text={reveal} /> : <p>{reveal}</p>}
        </div>
      ) : (
        <button
          type='button'
          onClick={() => setState({ revealed: true, grade: null })}
          className='mt-3 min-h-[44px] w-full rounded-lg bg-ij-accent-soft px-4 text-sm font-semibold text-ij-accent ring-1 ring-ij-accent/40 transition hover:bg-ij-accent-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-ij-accent'
        >
          Révéler
        </button>
      )}
      {state.revealed && !state.grade ? (
        <div className='mt-3 grid grid-cols-2 gap-2'>
          <button
            type='button'
            onClick={() => grade('know')}
            className='min-h-[44px] rounded-lg border border-ij-accent bg-ij-accent px-3 text-sm font-semibold text-ij-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-ij-accent'
          >
            Je savais
          </button>
          <button
            type='button'
            onClick={() => grade('dontKnow')}
            className='min-h-[44px] rounded-lg border border-ij-border bg-ij-surface px-3 text-sm font-semibold text-ij-text hover:border-ij-danger-deep/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ij-accent'
          >
            Je ne savais pas
          </button>
        </div>
      ) : null}
      {state.grade ? (
        <p role='status' className='mt-3 text-sm text-ij-text-subtle'>
          {state.grade === 'know'
            ? 'Bien — continue.'
            : 'Noté : ça part en révision espacée, au moment où tu en auras besoin.'}
        </p>
      ) : null}
    </li>
  );
}

export function FicheRestitution({
  infractionId,
  items,
}: {
  infractionId: string;
  items: RestitutionItem[];
}) {
  const errorNotedRef = useRef(false);
  const [errorCount, setErrorCount] = useState(0);
  const [doneCount, setDoneCount] = useState(0);

  if (items.length === 0) return null;

  const noterErreur = () => {
    setErrorCount((n) => n + 1);
    if (errorNotedRef.current) return;
    errorNotedRef.current = true;
    noterErreurParCoeur(infractionId);
  };

  const itemDone = () => setDoneCount((n) => n + 1);

  return (
    <section id='verifie-que-tu-sais' aria-labelledby='verifie-que-tu-sais-titre' className='scroll-mt-[7.75rem] lg:scroll-mt-24'>
      <GlassCard padding='p-6' className='mt-5 space-y-4'>
        <div>
          <h2
            id='verifie-que-tu-sais-titre'
            className='[font-family:Georgia,serif] text-base font-bold uppercase leading-snug tracking-wide text-ij-accent'
          >
            Vérifie que tu sais
          </h2>
          <p className='mt-2 text-base leading-relaxed text-ij-text-subtle'>
            Réponds de mémoire, avant de relire la fiche : c’est l’effort de restitution qui fait
            retenir. Tes erreurs partent dans ton Par cœur, en révision espacée.
          </p>
        </div>

        <ul className='space-y-3'>
          {items.map((item, i) => {
            if (item.kind === 'quiz') {
              return (
                <QuizItemWithFiche
                  key={`quiz-${item.id}`}
                  item={item}
                  infractionId={infractionId}
                  onError={noterErreur}
                  onDone={itemDone}
                />
              );
            }
            if (item.kind === 'flashcard') {
              return (
                <RevealItem
                  key={`flashcard-${item.id}`}
                  etiquette='Flashcard de la fiche'
                  titre={item.nom}
                  prompt='Énonce les éléments constitutifs de mémoire, puis révèle pour vérifier.'
                  reveal={item.reveal}
                  richText
                  onGrade={(grade) => {
                    itemDone();
                    if (grade === 'dontKnow') {
                      recordFlashcardAnswer(item.scope, item.id, 'dontKnow');
                      void recordFlashcardReview({
                        cardId: item.id,
                        scope: item.scope,
                        bucket: 'dontKnow',
                      }).catch(() => {});
                      noterErreur();
                    }
                  }}
                />
              );
            }
            const piege: RestitutionPiegeItem = item;
            return (
              <RevealItem
                key={`piege-${i}`}
                etiquette={piege.etiquette === 'Piège' ? 'Piège de la fiche' : 'Repère de la fiche'}
                titre={piege.etiquette === 'Piège' ? 'Le piège à connaître' : 'Le repère à retenir'}
                prompt={
                  piege.etiquette === 'Piège'
                    ? 'Quel est le piège de cette fiche ? Énonce-le avant de révéler.'
                    : 'Quel est le repère essentiel de cette fiche ? Énonce-le avant de révéler.'
                }
                reveal={piege.reveal}
                onGrade={(grade) => {
                  itemDone();
                  if (grade === 'dontKnow') noterErreur();
                }}
              />
            );
          })}
        </ul>

        <p className='text-sm text-ij-text-subtle' aria-live='polite'>
          {doneCount} / {items.length} vérifiées
          {errorCount > 0
            ? ' — cette fiche rejoint tes révisions Par cœur.'
            : doneCount === items.length
              ? ' — sans faute sur cette fiche.'
              : '.'}
        </p>
        {errorCount > 0 ? (
          <p>
            <Link
              href='/infractions'
              className='inline-flex min-h-[44px] items-center font-semibold text-ij-accent underline underline-offset-2'
            >
              Ouvrir le Par cœur
            </Link>
          </p>
        ) : null}
      </GlassCard>
    </section>
  );
}

/** Question de quiz : correction côté serveur, après réponse seulement. */
function QuizItemWithFiche({
  item,
  infractionId,
  onError,
  onDone,
}: {
  item: RestitutionQuizItem;
  infractionId: string;
  onError: () => void;
  onDone: () => void;
}) {
  const [state, setState] = useState<QuizState>({ phase: 'idle' });
  const doneRef = useRef(false);

  const answer = async (option: string) => {
    if (state.phase !== 'idle') return;
    setState({ phase: 'loading', chosen: option });
    try {
      const result = await answerRestitutionQuizAction({
        infractionId,
        questionPublicId: item.id,
        chosenOption: option,
      });
      if (!result.ok) {
        setState({ phase: 'error', chosen: option });
        return;
      }
      setState({ phase: 'done', chosen: option, result });
      if (!doneRef.current) {
        doneRef.current = true;
        onDone();
      }
      if (!result.isCorrect) onError();
    } catch {
      setState({ phase: 'error', chosen: option });
    }
  };

  const done = state.phase === 'done' ? state : null;

  return (
    <li className='rounded-xl border border-ij-border bg-ij-surface p-4'>
      {item.distinction ? (
        <p className='mb-2'>
          <span className='inline-flex rounded-full bg-ij-accent-soft px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-ij-accent'>
            Question de distinction
          </span>
          <span className='mt-1 block text-xs leading-relaxed text-ij-text-subtle'>
            Elle confronte cette fiche à une infraction voisine : c’est la distinction qu’elle
            teste.
          </span>
        </p>
      ) : null}
      <p className='[font-family:Georgia,serif] text-base font-semibold leading-snug text-ij-text'>
        {item.question}
      </p>
      <div className='mt-3 grid gap-2'>
        {item.options.map((option) => {
          const isChosen = 'chosen' in state && state.chosen === option;
          const isCorrect = done?.result.correctOption === option;
          return (
            <button
              key={option}
              type='button'
              disabled={state.phase !== 'idle'}
              onClick={() => void answer(option)}
              aria-pressed={isChosen}
              className={`min-h-[44px] rounded-lg border px-3 py-2 text-left text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ij-accent ${
                isCorrect
                  ? 'border-ij-accent bg-ij-accent-soft text-ij-text'
                  : isChosen && done && !done.result.isCorrect
                    ? 'border-ij-danger-deep/60 bg-ij-danger-soft text-ij-text'
                    : 'border-ij-border bg-ij-surface text-ij-text hover:border-ij-accent/50'
              } disabled:cursor-default`}
            >
              {option}
            </button>
          );
        })}
      </div>
      {done ? (
        <div
          role='status'
          className={`mt-3 rounded-lg p-3 text-sm leading-relaxed ${
            done.result.isCorrect ? 'bg-ij-accent-soft text-ij-text' : 'bg-ij-danger-soft text-ij-text'
          }`}
        >
          <p>
            <strong>{done.result.isCorrect ? 'Exact. ' : 'Non. '}</strong>
            {done.result.explanation}
          </p>
          {done.result.article ? (
            <p className='mt-1 text-xs font-semibold text-ij-accent'>{done.result.article}</p>
          ) : null}
        </div>
      ) : null}
      {state.phase === 'error' ? (
        <p role='status' className='mt-3 text-sm text-ij-danger-deep'>
          Correction indisponible pour le moment — réessaie dans un instant.
        </p>
      ) : null}
    </li>
  );
}
