'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CalendarDays } from 'lucide-react';

import {
  EXAM_SESSION_STORAGE_KEY,
  EXAM_SESSIONS,
  examSessionDisplayLabel,
  type ExamSessionId,
  isExamSessionId,
  parseExamSessionChoice,
  type ResolvedExamSession,
  resolveExamSession,
  serializeExamSessionChoice,
} from '@/lib/exam-session';

/**
 * Session visée par le candidat (pièce « date choisie »).
 *
 * Support par défaut : localStorage (fonctionne en anonyme). Pour les
 * comptes connectés, la préférence est synchronisée via
 * `GET/PATCH /api/user-preferences` (`examSession`), avec la même règle
 * de priorité que `ThemeHintSync` : un choix explicite local n'est
 * jamais écrasé par le serveur, et aucun appel API n'est fait sans
 * cookie de session Supabase.
 */

function hasSessionCookie(): boolean {
  return document.cookie.split(';').some((c) => c.trim().includes('-auth-token'));
}

function readLocalChoice(): ExamSessionId | null {
  try {
    return parseExamSessionChoice(localStorage.getItem(EXAM_SESSION_STORAGE_KEY));
  } catch {
    return null;
  }
}

export type ExamSessionState = {
  /** Choix explicite (local ou compte), `null` = aucun choix. */
  choice: ExamSessionId | null;
  /** Session résolue pour aujourd'hui (choix, ou défaut le plus proche). */
  resolved: ResolvedExamSession;
  /** Vrai une fois le choix local (et éventuellement compte) lu. */
  loaded: boolean;
  select: (id: ExamSessionId) => void;
};

export function useExamSession(): ExamSessionState {
  // Hors contexte routeur (tests unitaires de composants parents), le
  // refresh serveur est simplement ignoré : le choix local reste appliqué.
  let router: ReturnType<typeof useRouter> | null = null;
  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    router = useRouter();
  } catch {
    router = null;
  }
  const [choice, setChoice] = useState<ExamSessionId | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const local = readLocalChoice();
    if (local !== null) {
      setChoice(local);
      setLoaded(true);
      return;
    }
    setLoaded(true);
    // Pas de choix local : la préférence du compte peut s'appliquer,
    // uniquement si une session est présente (sinon, silence réseau).
    if (!hasSessionCookie()) return;
    void (async () => {
      try {
        const res = await fetch('/api/user-preferences', { credentials: 'include' });
        if (!res.ok || cancelled) return;
        const data = (await res.json()) as { examSession?: unknown };
        if (cancelled) return;
        // Un choix local posé entre-temps reste prioritaire.
        if (readLocalChoice() !== null) return;
        if (isExamSessionId(data.examSession)) setChoice(data.examSession);
      } catch {
        // Réseau indisponible : résolution par défaut, sans bruit.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const select = useCallback(
    (id: ExamSessionId) => {
      setChoice(id);
      try {
        localStorage.setItem(EXAM_SESSION_STORAGE_KEY, serializeExamSessionChoice(id));
      } catch {
        // Stockage indisponible : le choix vaut pour cette page.
      }
      if (hasSessionCookie()) {
        void fetch('/api/user-preferences', {
          method: 'PATCH',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ examSession: id }),
        }).catch(() => {
          // Échec silencieux : le choix local reste la source affichée.
        });
      }
      // Recalcule les composants serveur (mission du jour, phase…).
      router?.refresh();
    },
    [router],
  );

  return { choice, resolved: resolveExamSession(choice, new Date()), loaded, select };
}

function SessionOptions({
  name,
  value,
  onSelect,
}: {
  name: string;
  value: ExamSessionId;
  onSelect: (id: ExamSessionId) => void;
}) {
  return (
    <div className='space-y-2' role='radiogroup' aria-label='Session visée'>
      {EXAM_SESSIONS.map((session) => (
        <label
          key={session.id}
          className='flex cursor-pointer items-start gap-3 rounded-lg border border-ij-border bg-ij-surface px-3 py-2.5'
        >
          <input
            type='radio'
            name={name}
            value={session.id}
            checked={value === session.id}
            onChange={() => onSelect(session.id)}
            className='mt-1 h-4 w-4 shrink-0 border-ij-border text-ij-accent focus:ring-ij-accent/30'
          />
          <span className='text-sm leading-snug text-ij-text'>{session.optionLabel}</span>
        </label>
      ))}
    </div>
  );
}

/**
 * Sélecteur de session visée. Deux variantes, aucun écran bloquant :
 * - `card` : carte complète pour la page compte / réglages ;
 * - `inline` : ligne discrète sous le badge de phase de la mission.
 */
export function ExamSessionPicker({ variant = 'card' }: { variant?: 'card' | 'inline' }) {
  const { choice, resolved, loaded, select } = useExamSession();

  if (variant === 'inline') {
    return (
      <details className='mt-2 text-sm text-ij-text-muted'>
        <summary className='inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 rounded-lg py-2 font-medium text-ij-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 [&::-webkit-details-marker]:hidden'>
          Session visée : {loaded ? examSessionDisplayLabel(resolved) : '…'} · Modifier
        </summary>
        <div className='mt-1 max-w-md'>
          <SessionOptions name='exam-session-inline' value={resolved.id} onSelect={select} />
          {choice === null ? (
            <p className='mt-2 text-xs leading-relaxed text-ij-text-muted'>
              Par défaut, la session la plus proche est visée. Ton choix reste sur cet appareil et,
              si tu es connecté, sur ton compte.
            </p>
          ) : null}
        </div>
      </details>
    );
  }

  return (
    <div className='space-y-3'>
      <div className='flex items-start gap-3'>
        <CalendarDays className='mt-0.5 h-5 w-5 shrink-0 text-ij-text-muted' aria-hidden />
        <div className='min-w-0 flex-1 space-y-3'>
          <p className='text-sm leading-relaxed text-ij-text-muted'>
            La phase de préparation, le J-x et l’écran de sortie se calent sur la session que tu
            vises. La session de juin 2027 n’a pas de jour officiel communiqué : le site utilise
            alors un repère de planification au 1er juin, dit comme tel partout.
          </p>
          <SessionOptions name='exam-session-card' value={resolved.id} onSelect={select} />
          <p className='text-xs leading-relaxed text-ij-text-muted'>
            {choice === null
              ? 'Aucun choix enregistré : la session la plus proche est visée par défaut.'
              : 'Choix enregistré sur cet appareil et, si tu es connecté, sur ton compte.'}
          </p>
        </div>
      </div>
    </div>
  );
}
