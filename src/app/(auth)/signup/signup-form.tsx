'use client';

import { type FormEvent, useState } from 'react';
import Link from 'next/link';

import { describeAuthError } from '@/app/(auth)/auth-error-message';
import { EmailField, PasswordField, ResendConfirmation } from '@/app/(auth)/auth-fields';
import { Button } from '@/components/ui/button';
import { loginPathForOffer, type OfferId, OFFERS, resumeCheckoutPath } from '@/features/pricing/offers';
import { AnalyticsEvents, track } from '@/lib/analytics/events';
import { createSupabaseBrowserClient } from '@/libs/supabase/supabase-browser';

export function SignUpForm({ offer = null }: { offer?: OfferId | null }) {
  const nextPath = offer ? resumeCheckoutPath(offer) : '/account';
  const [errorText, setErrorText] = useState<string | null>(null);
  const [successEmail, setSuccessEmail] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    track(AnalyticsEvents.signupStart, { source: 'email' });
    setErrorText(null);
    setPending(true);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const email = String(fd.get('email') || '').trim();
    const password = String(fd.get('password') || '');
    // L'offre choisie survit à la confirmation e-mail via `next`.
    const emailRedirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`;

    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo },
      });

      if (error) {
        setErrorText(describeAuthError(error));
        setPending(false);
        return;
      }

      if (data.session) {
        window.location.assign(`/post-login?next=${encodeURIComponent(nextPath)}`);
        return;
      }

      setSuccessEmail(email);
      setPending(false);
    } catch {
      setErrorText('Inscription impossible. Réessayez ou vérifiez votre connexion.');
      setPending(false);
    }
  }

  if (successEmail) {
    return (
      <div
        role='status'
        className='space-y-3 rounded-md border border-[#1a7f4b]/40 bg-white px-3 py-3 text-sm text-[#1a7f4b]'
      >
        <p className='font-medium'>Compte créé ! Plus qu’une étape.</p>
        <p>
          Ouvrez le lien de confirmation envoyé à <strong>{successEmail}</strong> pour activer
          votre compte et démarrer vos 7 jours d’accès complet, puis{' '}
          <Link href={loginPathForOffer(offer)} className='underline underline-offset-2'>
            connectez-vous
          </Link>
          . Pensez à vérifier vos courriers indésirables.
          {offer
            ? ` Votre offre ${OFFERS[offer].name} (${OFFERS[offer].priceLabel}) sera reprise automatiquement.`
            : ''}
        </p>
        <ResendConfirmation email={successEmail} nextPath={nextPath} />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className='space-y-4'>
      {errorText ? (
        <p
          role='alert'
          className='rounded-md border border-[#c0392b]/40 bg-white px-3 py-2 text-sm text-[#c0392b]'
        >
          {errorText}
        </p>
      ) : null}
      <EmailField disabled={pending} autoFocus />
      <PasswordField
        autoComplete='new-password'
        minLength={6}
        hint='6 caractères minimum. Vos 7 jours d’accès complet démarrent à la confirmation de votre compte, pas avant.'
        disabled={pending}
      />
      <Button
        type='submit'
        className='min-h-11 w-full bg-[#1b4d3e] font-semibold text-[#f7f7f5] hover:bg-[#e8efe9] hover:text-[#111113]'
        disabled={pending}
      >
        {pending
          ? 'Création…'
          : offer
            ? `Créer mon compte et continuer — ${OFFERS[offer].name} ${OFFERS[offer].priceLabel}`
            : 'Créer mon compte gratuitement'}
      </Button>
      <p className='text-sm leading-relaxed text-[#5f5f64]'>
        Après l’envoi, vous recevrez un e-mail de confirmation : cliquez sur son lien pour
        activer votre compte. Vos 7 jours d’accès complet démarrent à cette confirmation,
        pas à l’envoi du formulaire.
      </p>
    </form>
  );
}
