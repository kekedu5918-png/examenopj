import Link from 'next/link';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';

import { ForgotPasswordForm } from './forgot-password-form';

export const metadata = { title: 'Mot de passe oublié — ExamenOPJ' };

export default function ForgotPasswordPage() {
  return (
    <InteriorPageShell maxWidth='4xl' glow={SHELL_GLOW.auth} pad='compact' innerClassName='flex min-h-[70vh] items-center justify-center'>
      <main className='w-full max-w-md'>
        <div className='w-full space-y-4 rounded-xl border border-[#e6e6e1] bg-[#ffffff] p-6 shadow-ij-card'>
          <h1 className='[font-family:Georgia,serif] text-2xl font-bold text-[#111113]'>Mot de passe oublié</h1>
          <p className='text-sm text-[#111113]'>
            Indiquez l’e-mail de votre compte : nous vous enverrons un lien pour choisir un nouveau
            mot de passe.
          </p>
          <ForgotPasswordForm />
          <p className='text-center text-sm text-[#111113]'>
            Vous vous en souvenez ?{' '}
            <Link href='/login' className='text-[#1b4d3e] font-semibold underline underline-offset-2'>
              Se connecter
            </Link>
          </p>
        </div>
      </main>
    </InteriorPageShell>
  );
}
