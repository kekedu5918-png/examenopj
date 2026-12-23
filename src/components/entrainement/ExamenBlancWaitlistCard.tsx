'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';

export function ExamenBlancWaitlistCard() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'err'>('idle');
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setMessage(null);
    setStatus('loading');
    try {
      const r = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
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
      setMessage('Tu seras prévenu à l’ouverture des sessions de juin 2027.');
    } catch {
      setStatus('err');
      setMessage('Erreur réseau. Réessayez.');
    }
  }

  return (
    <div className='rounded-[12px] border border-dashed border-[#e6e6e1] bg-[#ffffff] p-6 md:p-8'>
      <h2 className='[font-family:Georgia,serif] text-xl font-bold text-[#111113] md:text-2xl'>Examen blanc — Mode chronométré</h2>
      <p className='mt-2 text-sm leading-relaxed text-[#5f5f64] md:text-base'>
        De nouvelles sessions arrivent pour l’examen de juin 2027. Laisse ton e-mail : tu seras
        prévenu à leur ouverture.
      </p>
      <form onSubmit={onSubmit} className='mt-6 flex flex-col gap-3 sm:flex-row sm:items-stretch'>
        <label htmlFor='waitlist-email' className='sr-only'>
          Adresse e-mail
        </label>
        <input
          id='waitlist-email'
          type='email'
          name='email'
          autoComplete='email'
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder='ton@email.fr'
          className='min-h-11 flex-1 rounded-lg border border-[#e6e6e1] bg-[#f7f7f5] px-4 py-2.5 text-sm text-[#111113] placeholder:text-[#5f5f64] focus:border-[#1b4d3e]/40 focus:outline-none focus:ring-2 focus:ring-[#1b4d3e]/25'
        />
        <button
          type='submit'
          disabled={status === 'loading'}
          className='rounded-lg bg-[#1b4d3e] px-6 py-2.5 text-sm font-semibold text-[#f7f7f5] transition hover:bg-[#1b4d3e] disabled:cursor-not-allowed disabled:bg-[#e9ebe7] disabled:text-[#3f4a45]'
        >
          {status === 'loading' ? 'Envoi…' : 'Me prévenir'}
        </button>
      </form>
      {message ? (
        <p
          className={`mt-3 text-sm ${status === 'ok' ? 'text-[#1a7f4b]' : 'text-[#c0392b]'}`}
          role={status === 'err' ? 'alert' : 'status'}
        >
          {message}
        </p>
      ) : null}
      <p className='mt-4 text-xs text-[#5f5f64]'>
        Un seul e-mail, à l’ouverture des sessions de juin 2027. Rien d’autre.
      </p>
    </div>
  );
}
