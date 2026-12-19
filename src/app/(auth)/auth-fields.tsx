'use client';

import { useId, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

import { describeAuthError } from '@/app/(auth)/auth-error-message';
import { Input } from '@/components/ui/input';
import { createSupabaseBrowserClient } from '@/libs/supabase/supabase-browser';

const labelClass = 'mb-1.5 block text-sm font-medium text-ij-text';

/** Champ e-mail avec label visible et associé (jamais un simple placeholder). */
export function EmailField({
  label = 'Adresse e-mail',
  disabled,
  autoFocus,
}: {
  label?: string;
  disabled?: boolean;
  autoFocus?: boolean;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <Input
        id={id}
        name='email'
        type='email'
        placeholder='vous@exemple.fr'
        required
        autoComplete='email'
        inputMode='email'
        autoFocus={autoFocus}
        disabled={disabled}
        className='min-h-11 text-base'
      />
    </div>
  );
}

/** Champ mot de passe avec label visible et bouton œil afficher/masquer. */
export function PasswordField({
  label = 'Mot de passe',
  name = 'password',
  autoComplete = 'current-password',
  minLength,
  hint,
  disabled,
}: {
  label?: string;
  name?: string;
  autoComplete?: 'current-password' | 'new-password';
  minLength?: number;
  hint?: string;
  disabled?: boolean;
}) {
  const id = useId();
  const hintId = useId();
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <div className='relative'>
        <Input
          id={id}
          name={name}
          type={visible ? 'text' : 'password'}
          required
          minLength={minLength}
          autoComplete={autoComplete}
          aria-describedby={hint ? hintId : undefined}
          disabled={disabled}
          className='min-h-11 pr-12 text-base'
        />
        <button
          type='button'
          onClick={() => setVisible((v) => !v)}
          aria-pressed={visible}
          aria-label={visible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
          className='absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-md text-ij-text-muted transition-colors hover:text-ij-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ij-accent/50'
        >
          {visible ? <EyeOff className='h-5 w-5' aria-hidden /> : <Eye className='h-5 w-5' aria-hidden />}
        </button>
      </div>
      {hint ? (
        <p id={hintId} className='mt-1.5 text-xs text-ij-text-muted'>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Renvoi du lien de confirmation d'inscription (Supabase `auth.resend`).
 * Message volontairement neutre : aucune énumération de comptes.
 */
export function ResendConfirmation({ email, nextPath }: { email: string; nextPath?: string }) {
  const [state, setState] = useState<'idle' | 'pending' | 'sent' | 'error'>('idle');
  const [errorText, setErrorText] = useState<string | null>(null);

  async function handleResend() {
    if (!email || state === 'pending') return;
    setState('pending');
    setErrorText(null);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email,
        options: {
          emailRedirectTo: nextPath
            ? `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`
            : `${window.location.origin}/auth/callback`,
        },
      });
      if (error) {
        setErrorText(describeAuthError(error));
        setState('error');
        return;
      }
      setState('sent');
    } catch {
      setErrorText('Renvoi impossible. Vérifiez votre connexion puis réessayez.');
      setState('error');
    }
  }

  if (state === 'sent') {
    return (
      <p role='status' className='text-sm text-ij-success'>
        Si un compte en attente de confirmation existe avec cette adresse, un nouveau lien vient
        d’être envoyé. Pensez à vérifier vos courriers indésirables.
      </p>
    );
  }

  return (
    <div className='space-y-2'>
      <button
        type='button'
        onClick={handleResend}
        disabled={!email || state === 'pending'}
        className='inline-flex min-h-11 items-center font-medium text-ij-accent underline underline-offset-2 disabled:cursor-not-allowed disabled:opacity-50'
      >
        {state === 'pending' ? 'Renvoi en cours…' : 'Renvoyer le lien de confirmation'}
      </button>
      {errorText ? (
        <p role='alert' className='text-sm text-ij-danger'>
          {errorText}
        </p>
      ) : null}
    </div>
  );
}
