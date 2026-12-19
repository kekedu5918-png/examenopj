'use client';

import { type FormEvent, useEffect, useState } from 'react';
import Link from 'next/link';

import { describeAuthError } from '@/app/(auth)/auth-error-message';
import { PasswordField } from '@/app/(auth)/auth-fields';
import { Button } from '@/components/ui/button';
import { createSupabaseBrowserClient } from '@/libs/supabase/supabase-browser';

export function ResetPasswordForm() {
  const [ready, setReady] = useState<boolean | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    createSupabaseBrowserClient()
      .auth.getSession()
      .then(({ data }) => setReady(!!data.session))
      .catch(() => setReady(false));
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorText(null);
    const fd = new FormData(e.currentTarget);
    const password = String(fd.get('password') || '');
    const confirm = String(fd.get('confirm') || '');
    if (password !== confirm) {
      setErrorText('Les deux mots de passe ne correspondent pas.');
      return;
    }
    setPending(true);
    try {
      const { error } = await createSupabaseBrowserClient().auth.updateUser({ password });
      if (error) {
        setErrorText(describeAuthError(error));
        setPending(false);
        return;
      }
      setDone(true);
      setPending(false);
    } catch {
      setErrorText('Réinitialisation impossible. Demandez un nouveau lien.');
      setPending(false);
    }
  }

  if (done) {
    return (
      <div className='space-y-3 text-sm text-ij-text' role='status'>
        <p className='rounded-md border border-ij-success/40 bg-ij-success/10 px-3 py-2 text-ij-success'>
          Mot de passe mis à jour. Vous pouvez reprendre vos révisions.
        </p>
        <Button asChild className='min-h-11 w-full bg-ij-accent hover:bg-ij-accent'>
          <Link href='/account'>Aller à mon compte</Link>
        </Button>
      </div>
    );
  }

  if (ready === false) {
    return (
      <div className='space-y-3 text-sm text-ij-text'>
        <p className='rounded-md border border-ij-danger/40 bg-ij-danger/10 px-3 py-2 text-ij-danger'>
          Ce lien est expiré ou déjà utilisé. Demandez-en un nouveau.
        </p>
        <Button asChild className='min-h-11 w-full bg-ij-accent hover:bg-ij-accent'>
          <Link href='/mot-de-passe-oublie'>Recevoir un nouveau lien</Link>
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className='space-y-4'>
      {errorText ? (
        <p
          role='alert'
          className='rounded-md border border-ij-danger/40 bg-ij-danger/10 px-3 py-2 text-sm text-ij-danger'
        >
          {errorText}
        </p>
      ) : null}
      <PasswordField
        label='Nouveau mot de passe'
        autoComplete='new-password'
        minLength={6}
        hint='6 caractères minimum.'
        disabled={pending || ready === null}
      />
      <PasswordField
        label='Confirmez le nouveau mot de passe'
        name='confirm'
        autoComplete='new-password'
        minLength={6}
        disabled={pending || ready === null}
      />
      <Button
        type='submit'
        className='min-h-11 w-full bg-ij-accent hover:bg-ij-accent'
        disabled={pending || ready === null}
      >
        {pending ? 'Mise à jour…' : 'Enregistrer le nouveau mot de passe'}
      </Button>
    </form>
  );
}
