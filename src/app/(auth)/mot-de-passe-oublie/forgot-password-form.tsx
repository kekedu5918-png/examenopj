'use client';

import { type FormEvent, useState } from 'react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { createSupabaseBrowserClient } from '@/libs/supabase/supabase-browser';

export function ForgotPasswordForm() {
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    const email = String(new FormData(e.currentTarget).get('email') || '').trim();
    try {
      const supabase = createSupabaseBrowserClient();
      await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/reinitialiser-mot-de-passe`,
      });
    } catch {
      // Message volontairement identique dans tous les cas : aucune énumération de comptes.
    }
    setSent(true);
    setPending(false);
  }

  if (sent) {
    return (
      <div className='space-y-3 text-sm text-ij-text' role='status'>
        <p className='rounded-md border border-ij-success/40 bg-ij-success/10 px-3 py-2 text-ij-success'>
          Si un compte existe avec cette adresse, un lien de réinitialisation vient d’être envoyé.
          Ouvrez-le pour choisir un nouveau mot de passe.
        </p>
        <p>
          Pensez à vérifier vos courriers indésirables. Le lien est à usage unique et expire
          rapidement.
        </p>
        <p>
          <Link href='/login' className='underline underline-offset-2'>
            Retour à la connexion
          </Link>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className='space-y-4'>
      <Input
        name='email'
        type='email'
        placeholder='E-mail de votre compte'
        required
        autoComplete='email'
        disabled={pending}
        className='min-h-11'
      />
      <Button type='submit' className='min-h-11 w-full bg-ij-accent hover:bg-ij-accent' disabled={pending}>
        {pending ? 'Envoi…' : 'Recevoir le lien de réinitialisation'}
      </Button>
    </form>
  );
}
