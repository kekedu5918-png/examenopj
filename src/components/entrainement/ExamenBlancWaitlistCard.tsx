'use client';

import { useId, useState } from 'react';
import Link from 'next/link';
import type { FormEvent } from 'react';

export type WaitlistSource = 'examen-blanc' | 'accueil' | 'pricing';

type Props = {
  /** Placement du formulaire : transmis à POST /api/waitlist. */
  source?: WaitlistSource;
  /** 'card' = carte complète (page examen blanc) ; 'compact' = bloc court (accueil, /pricing). */
  variant?: 'card' | 'compact';
};

/**
 * Capture e-mail waitlist (cap-9, A-C1/A-L1) — multi-placement :
 * examen blanc (carte complète), accueil et /pricing (variante compacte).
 * Promesse corrigée : sessions de janvier ET juin 2027 (l'écrit le plus
 * proche est le 8 janvier 2027). Lien vers la politique de
 * confidentialité sous le formulaire : la waitlist y est déclarée.
 * Aucun compteur affiché : le GET public a été fermé (A-L2).
 */
export function ExamenBlancWaitlistCard({ source = 'examen-blanc', variant = 'card' }: Props = {}) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'err'>('idle');
  const [message, setMessage] = useState<string | null>(null);
  const reactId = useId().replace(/[^a-zA-Z0-9]/g, '');
  const inputId = `waitlist-email-${source}-${reactId}`;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setMessage(null);
    setStatus('loading');
    try {
      const r = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source }),
      });
      const j: unknown = await r.json().catch(() => ({}));
      if (!r.ok) {
        setStatus('err');
        setMessage(
          j && typeof j === 'object' && 'error' in j && typeof (j as { error: unknown }).error === 'string'
            ? (j as { error: string }).error
            : 'Impossible d’enregistrer pour le moment.',
        );
        return;
      }
      setStatus('ok');
      setEmail('');
      setMessage(
        j && typeof j === 'object' && 'message' in j && typeof (j as { message: unknown }).message === 'string'
          ? (j as { message: string }).message
          : 'Tu seras prévenu à l’ouverture des sessions de janvier et juin 2027.',
      );
    } catch {
      setStatus('err');
      setMessage('Erreur réseau. Réessaie.');
    }
  }

  const compact = variant === 'compact';

  return (
    <div className='rounded-[12px] border border-dashed border-ij-border bg-ij-surface p-6 md:p-8'>
      <h2 className='[font-family:Georgia,serif] text-xl font-bold text-ij-text md:text-2xl'>
        {compact ? 'Examen blanc 2027 — sois prévenu' : 'Examen blanc — Mode chronométré'}
      </h2>
      <p className='mt-2 text-sm leading-relaxed text-ij-text-subtle md:text-base'>
        De nouvelles sessions arrivent pour les examens de janvier et juin 2027. Laisse ton e-mail : tu seras prévenu
        à leur ouverture.
      </p>
      <form onSubmit={onSubmit} className='mt-6 flex flex-col gap-3 sm:flex-row sm:items-stretch'>
        <label htmlFor={inputId} className='sr-only'>
          Adresse e-mail
        </label>
        <input
          id={inputId}
          type='email'
          name='email'
          autoComplete='email'
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder='ton@email.fr'
          className='min-h-11 flex-1 rounded-lg border border-ij-border bg-ij-bg px-4 py-2.5 text-sm text-ij-text placeholder:text-ij-text-subtle focus:border-ij-accent/40 focus:outline-none focus:ring-2 focus:ring-ij-accent/25'
        />
        <button
          type='submit'
          disabled={status === 'loading'}
          className='rounded-lg bg-ij-accent px-6 py-2.5 text-sm font-semibold text-ij-bg transition hover:bg-ij-accent disabled:cursor-not-allowed disabled:bg-ij-disabled-bg disabled:text-ij-disabled-text'
        >
          {status === 'loading' ? 'Envoi…' : 'Me prévenir'}
        </button>
      </form>
      {message ? (
        <p
          className={`mt-3 text-sm ${status === 'ok' ? 'text-ij-accent' : 'text-ij-danger'}`}
          role={status === 'err' ? 'alert' : 'status'}
        >
          {message}
        </p>
      ) : null}
      <p className='mt-4 text-xs text-ij-text-subtle'>
        Un seul e-mail, à l’ouverture des sessions de janvier et juin 2027. Rien d’autre. Ton adresse est conservée
        jusqu’à cet envoi ou jusqu’à ta désinscription — détails dans la{' '}
        <Link href='/politique-de-confidentialite' className='font-semibold underline underline-offset-2'>
          politique de confidentialité
        </Link>
        .
      </p>
    </div>
  );
}
