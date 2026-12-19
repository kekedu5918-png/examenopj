import type { Database } from '@/libs/supabase/types';
import { getEnvVar } from '@/utils/get-env-var';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

let supabaseAdminSingleton: SupabaseClient<Database> | null = null;

/**
 * Clé admin Supabase : nom historique `SUPABASE_SERVICE_ROLE_KEY`, ou nouveau
 * nom `SUPABASE_SECRET_KEY` posé par l'intégration Supabase/Vercel.
 * Les deux désignent la même clé service_role.
 */
export function resolveSupabaseAdminKey(
  env: Record<string, string | undefined> = process.env
): string | undefined {
  return env.SUPABASE_SERVICE_ROLE_KEY || env.SUPABASE_SECRET_KEY || undefined;
}

export function hasSupabaseAdminKey(
  env: Record<string, string | undefined> = process.env
): boolean {
  return Boolean(resolveSupabaseAdminKey(env));
}

/** Lazy init so `next build` does not require the service role key until a route actually runs. */
export function getSupabaseAdminClient(): SupabaseClient<Database> {
  if (!supabaseAdminSingleton) {
    supabaseAdminSingleton = createClient<Database>(
      getEnvVar(process.env.NEXT_PUBLIC_SUPABASE_URL, 'NEXT_PUBLIC_SUPABASE_URL'),
      getEnvVar(
        resolveSupabaseAdminKey(),
        'SUPABASE_SERVICE_ROLE_KEY (ou SUPABASE_SECRET_KEY)'
      )
    );
  }
  return supabaseAdminSingleton;
}
