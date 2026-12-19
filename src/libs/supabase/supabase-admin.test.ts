import { describe, expect, it } from 'vitest';

import { hasSupabaseAdminKey, resolveSupabaseAdminKey } from './supabase-admin';

describe('resolveSupabaseAdminKey', () => {
  it('préfère SUPABASE_SERVICE_ROLE_KEY quand elle existe', () => {
    expect(
      resolveSupabaseAdminKey({
        SUPABASE_SERVICE_ROLE_KEY: 'service-role',
        SUPABASE_SECRET_KEY: 'secret',
      })
    ).toBe('service-role');
  });

  it('accepte SUPABASE_SECRET_KEY posée par l’intégration Supabase/Vercel', () => {
    expect(resolveSupabaseAdminKey({ SUPABASE_SECRET_KEY: 'secret' })).toBe('secret');
    expect(hasSupabaseAdminKey({ SUPABASE_SECRET_KEY: 'secret' })).toBe(true);
  });

  it('retourne undefined sans aucune des deux variables', () => {
    expect(resolveSupabaseAdminKey({})).toBeUndefined();
    expect(hasSupabaseAdminKey({})).toBe(false);
  });
});
