'use client';

import { type FormEvent, useState } from 'react';
import Link from 'next/link';

import { describeAuthError, isEmailNotConfirmedError } from '@/app/(auth)/auth-error-message';
import { EmailField, PasswordField, ResendConfirmation } from '@/app/(auth)/auth-fields';
import { Button } from '@/components/ui/button';
import { AnalyticsEvents, track } from '@/lib/analytics/events';
import { createSupabaseBrowserClient } from '@/libs/supabase/supabase-browser';
import { safeInternalPath } from '@/utils/safe-internal-path';

type LoginFormProps = {
  nextPath: string;
};

export function LoginForm({ nextPath }: LoginFormProps) {
  const [errorText, setErrorText] = useState<string | null>(null);
  const [unconfirmedEmail, setUnconfirmedEmail] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorText(null);
    setUnconfirmedEmail(null);
    setPending(true);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const email = String(fd.get('email') || '').trim();
    const password = String(fd.get('password') || '');
    const nextRaw = String(fd.get('next') || '');
    const dest = safeInternalPath(nextRaw, nextPath);

    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setErrorText(describeAuthError(error));
        if (isEmailNotConfirmedError(error)) setUnconfirmedEmail(email);
        setPending(false);
        return;
      }
      track(AnalyticsEvents.loginSuccess, { method: 'password' });
      // Navigation complète : évite la course refresh RSC /login + push (boucles ou clignotements).
      const postLogin = `/post-login?next=${encodeURIComponent(dest)}`;
      window.location.assign(postLogin);
    } catch {
      setErrorText('Connexion impossible. Réessayez ou vérifiez votre connexion.');
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className='space-y-4'>
      {errorText ? (
        <div
          role='alert'
          className='space-y-2 rounded-md border border-[#c0392b]/40 bg-white px-3 py-2 text-sm text-[#c0392b]'
        >
          <p>
            {errorText}{' '}
            <Link href='/inscription' className='underline underline-offset-2'>
              Créer un compte
            </Link>
            .
          </p>
          {unconfirmedEmail ? <ResendConfirmation email={unconfirmedEmail} /> : null}
        </div>
      ) : null}
      <input type='hidden' name='next' value={nextPath} />
      <EmailField disabled={pending} autoFocus />
      <PasswordField disabled={pending} />
      <p className='text-right text-sm'>
        <Link href='/mot-de-passe-oublie' className='text-[#1b4d3e] font-semibold underline underline-offset-2'>
          Mot de passe oublié ?
        </Link>
      </p>
      <Button type='submit' className='min-h-11 w-full bg-[#1b4d3e] hover:bg-[#1b4d3e]' disabled={pending}>
        {pending ? 'Connexion…' : 'Se connecter'}
      </Button>
    </form>
  );
}
