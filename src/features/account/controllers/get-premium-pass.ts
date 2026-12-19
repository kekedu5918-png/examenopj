import { isPremiumPassActive } from '@/features/access/premium-pass';
import { createSupabaseServerClient } from '@/libs/supabase/supabase-server-client';
import type { Database } from '@/libs/supabase/types';

export type PremiumPass = Database['public']['Tables']['premium_passes']['Row'];

/** Pass session actif de l'utilisateur connecté, ou null. Tolère l'absence de table avant migration. */
export async function getPremiumPass(): Promise<PremiumPass | null> {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  return getPremiumPassForUser(user.id);
}

export async function getPremiumPassForUser(userId: string): Promise<PremiumPass | null> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from('premium_passes')
    .select('*')
    .eq('user_id', userId)
    .eq('status', 'active')
    .gt('access_until', new Date().toISOString())
    .order('access_until', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    // Avant application de la migration premium_passes, ne pas casser le site.
    console.error('[premium pass] lecture impossible', error.message);
    return null;
  }
  return isPremiumPassActive(data) ? data : null;
}
