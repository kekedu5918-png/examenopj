'use server';

import { redirect } from 'next/navigation';

import { createSupabaseServerClient } from '@/libs/supabase/supabase-server-client';
import { ActionResponse } from '@/types/action-response';
import { getURL } from '@/utils/get-url';
import { safeInternalPath } from '@/utils/safe-internal-path';

/**
 * Actions serveur restantes (OAuth, OTP, déconnexion).
 * Inscription / connexion par mot de passe : `signup-form.tsx` et `login-form.tsx` (client Supabase + cookies).
 * `nextPath` (interne uniquement) préserve par exemple l'offre choisie sur la
 * page tarifs à travers le retour OAuth.
 */
export async function signInWithOAuth(
  provider: 'github' | 'google',
  nextPath?: string,
): Promise<ActionResponse> {
  const supabase = await createSupabaseServerClient();
  const safeNext = nextPath ? safeInternalPath(nextPath, '/account') : null;

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: getURL(
        safeNext ? `/auth/callback?next=${encodeURIComponent(safeNext)}` : '/auth/callback',
      ),
    },
  });

  if (error) {
    console.error(error);
    return { data: null, error };
  }

  if (!data.url) {
    return { data: null, error: new Error('URL OAuth indisponible') };
  }

  redirect(data.url);
}

export async function signInWithEmail(email: string): Promise<ActionResponse> {
  const supabase = await createSupabaseServerClient();

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: getURL('/auth/callback'),
    },
  });

  if (error) {
    console.error(error);
    return { data: null, error: error };
  }

  return { data: null, error: null };
}

export async function signOut(): Promise<ActionResponse> {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error(error);
    return { data: null, error: error };
  }

  return { data: null, error: null };
}
