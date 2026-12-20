import { PropsWithChildren } from 'react';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { getSession } from '@/features/account/controllers/get-session';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/**
 * Espace membre : compte requis. La progression est accessible au
 * freemium comme au Premium — les contenus Premium gardent leurs
 * propres gardes (atelier PV, rapport, enquêtes, méthodologies).
 * `/espace-gratuit` reste le hub d'orientation des comptes gratuits.
 */
export default async function DashboardLayout({ children }: PropsWithChildren) {
  const session = await getSession();
  if (!session) {
    redirect('/login');
  }

  // Chrome H global (sidebar desktop + barre flottante mobile) : pas de
  // seconde sidebar ni de bottom-nav propre au dashboard.
  return (
    <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.dashboard} pad='compact' className='min-h-[60vh]'>
      {children}
    </InteriorPageShell>
  );
}
