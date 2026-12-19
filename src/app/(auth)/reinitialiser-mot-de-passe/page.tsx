import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';

import { ResetPasswordForm } from './reset-password-form';

export const metadata = { title: 'Nouveau mot de passe — ExamenOPJ' };

export default function ResetPasswordPage() {
  return (
    <InteriorPageShell maxWidth='4xl' glow={SHELL_GLOW.auth} pad='compact' innerClassName='flex min-h-[70vh] items-center justify-center'>
      <main className='w-full max-w-md'>
        <div className='w-full space-y-4 rounded-xl border border-[#e6e6e1] bg-[#ffffff] p-6 shadow-ij-card'>
          <h1 className='[font-family:Georgia,serif] text-2xl font-bold text-[#111113]'>Nouveau mot de passe</h1>
          <p className='text-sm text-[#111113]'>Choisissez un mot de passe que vous n’utilisez pas ailleurs.</p>
          <ResetPasswordForm />
        </div>
      </main>
    </InteriorPageShell>
  );
}
