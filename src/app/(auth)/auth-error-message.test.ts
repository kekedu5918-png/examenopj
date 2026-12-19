import { describe, expect, it } from 'vitest';

import { describeAuthError, isEmailNotConfirmedError } from '@/app/(auth)/auth-error-message';
import type { AuthError } from '@supabase/supabase-js';

function authError(message: string, code?: string): AuthError {
  return { message, code, name: 'AuthApiError', status: 400 } as AuthError;
}

describe('describeAuthError — toujours en français', () => {
  it('traduit les cas connus', () => {
    expect(describeAuthError(authError('Email not confirmed', 'email_not_confirmed'))).toContain(
      'Confirmez votre adresse e-mail',
    );
    expect(
      describeAuthError(authError('Invalid login credentials', 'invalid_credentials')),
    ).toContain('incorrect');
    expect(describeAuthError(authError('User already registered'))).toContain('existe déjà');
    expect(
      describeAuthError(
        authError('For security purposes, you can only request this after 60 seconds'),
      ),
    ).toContain('Patientez');
  });

  it('ne renvoie jamais le message technique anglais', () => {
    const unknown = describeAuthError(authError('Database error saving new user'));
    expect(unknown).not.toContain('Database');
    expect(unknown).toContain('Une erreur est survenue');
    const redirect = describeAuthError(authError('Invalid redirect URL: https://x'));
    expect(redirect).not.toContain('Supabase');
    expect(redirect).not.toContain('Redirect URLs');
  });

  it('détecte l’e-mail non confirmé pour le renvoi de lien', () => {
    expect(isEmailNotConfirmedError(authError('Email not confirmed'))).toBe(true);
    expect(isEmailNotConfirmedError(authError('Invalid login credentials'))).toBe(false);
  });
});
