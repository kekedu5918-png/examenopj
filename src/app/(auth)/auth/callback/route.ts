// ref: https://github.com/vercel/next.js/blob/canary/examples/with-supabase/app/auth/callback/route.ts

import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

import { getTrialStartAt, isUserInSignupTrialPeriod } from '@/features/access/trial-window';
import { getPremiumPassForUser } from '@/features/account/controllers/get-premium-pass';
import { createSupabaseServerClient } from '@/libs/supabase/supabase-server-client';
import type { Database } from '@/libs/supabase/types';
import { safeInternalPath } from '@/utils/safe-internal-path';
import { getSiteUrl } from '@/utils/site-url';

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');
  const nextRaw = requestUrl.searchParams.get('next');
  const nextPath = safeInternalPath(nextRaw, '/account');
  const siteUrl = getSiteUrl();

  if (!code) {
    return NextResponse.redirect(new URL('/login?error=auth_callback', siteUrl));
  }

  const supabase = await createSupabaseServerClient();
  const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);

  if (exchangeError) {
    return NextResponse.redirect(new URL('/login?error=auth_callback', siteUrl));
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.id) {
    return NextResponse.redirect(new URL('/login?error=auth_callback', siteUrl));
  }

  // Reprise d'une offre choisie avant auth (confirmation e-mail / OAuth) :
  // retour direct à la page tarifs en mode checkout, sans passer par
  // l'onboarding ni le contrôle d'abonnement qui perdait l'offre.
  if (nextPath.startsWith('/pricing')) {
    return NextResponse.redirect(new URL(nextPath, siteUrl));
  }

  const { data: userSubscription } = await supabase
    .from('subscriptions')
    .select('id')
    .in('status', ['trialing', 'active'])
    .eq('user_id', user.id)
    .maybeSingle();

  const premiumPass = await getPremiumPassForUser(user.id);
  const inSignupTrial = isUserInSignupTrialPeriod(getTrialStartAt(user));
  const isPasswordRecovery = nextPath === '/reinitialiser-mot-de-passe';
  if (!isPasswordRecovery && !userSubscription && !premiumPass && !inSignupTrial) {
    return NextResponse.redirect(new URL('/pricing', siteUrl));
  }

  // Rediriger vers l'onboarding si pas encore complété (nouveaux inscrits)
  type OnboardingCompletedPick = Pick<
    Database['public']['Tables']['onboarding_progress']['Row'],
    'completed'
  >;

  const { data: onboardingRaw } = await supabase
    .from('onboarding_progress')
    .select('completed')
    .eq('user_id', user.id)
    .maybeSingle();

  const onboarding = onboardingRaw as OnboardingCompletedPick | null;

  const isNewUser = !onboarding;
  const onboardingPending = isNewUser || onboarding?.completed === false;

  if (!isPasswordRecovery && onboardingPending && nextPath === '/account') {
    return NextResponse.redirect(new URL('/onboarding', siteUrl));
  }

  return NextResponse.redirect(new URL(nextPath, siteUrl));
}
