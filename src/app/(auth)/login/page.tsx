import Link from 'next/link';
import { redirect } from 'next/navigation';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { getSession } from '@/features/account/controllers/get-session';
import { hasPremiumAccess } from '@/features/account/controllers/has-premium-access';
import { safeInternalPath } from '@/utils/safe-internal-path';

import { OAuthSection } from '../oauth-buttons';

import { LoginForm } from './login-form';

type LoginPageProps = {
  searchParams?: { next?: string; error?: string };
};

function loginQueryBanner(error: string | undefined): string | null {
  if (!error) return null;
  if (error === 'auth_callback') {
    return 'Connexion interrompue après le lien e-mail ou OAuth. Réessayez depuis la page de connexion ou demandez un nouveau lien.';
  }
  if (error === '1') {
    return 'La précédente tentative a échoué. Réessayez ci-dessous.';
  }
  return null;
}

export default async function LoginPage({ searchParams = {} }: LoginPageProps) {
  const session = await getSession();
  const premium = session ? await hasPremiumAccess() : false;
  const nextPath = safeInternalPath(searchParams.next, '/account');

  if (session && premium) {
    redirect('/account');
  }

  if (session && !premium) {
    redirect(nextPath);
  }

  const banner = loginQueryBanner(searchParams.error);

  return (
    <InteriorPageShell maxWidth='4xl' glow={SHELL_GLOW.auth} pad='compact' innerClassName='flex min-h-[70vh] items-center justify-center'>
    <main className='w-full max-w-md'>
      <div className='w-full space-y-4 rounded-xl border border-ij-border bg-ij-surface p-6 shadow-ij-card'>
        <h1 className='text-2xl font-bold text-ds-text-primary'>Connexion</h1>
        {banner ? (
          <p className='rounded-md border border-ij-danger/40 bg-ij-danger/10 px-3 py-2 text-sm text-ij-danger'>
            {banner}{' '}
            {searchParams.error !== 'auth_callback' ? (
              <>
                <Link href='/inscription' className='underline underline-offset-2'>
                  Créer un compte
                </Link>
                .
              </>
            ) : null}
          </p>
        ) : null}
        <OAuthSection />
        <LoginForm nextPath={nextPath} />
        <p className='text-center text-sm text-ij-text'>
          Pas encore de compte ?{' '}
          <Link href='/inscription' className='text-ij-warning underline underline-offset-2'>
            S&apos;inscrire gratuitement
          </Link>
        </p>
      </div>
    </main>
    </InteriorPageShell>
  );
}
