import type { Metadata } from 'next';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { getSession } from '@/features/account/controllers/get-session';
import { getUserStreakCurrent } from '@/lib/learningPath';

import { BadgesGalleryClient } from './BadgesGalleryClient';

const title = 'Mes badges — Examen OPJ';
const description =
  'Suivez votre progression : badges débloqués (série, sessions, sans-faute thématique) et étapes restantes.';

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
};

export default async function BadgesPage() {
  const session = await getSession();
  // Série source unique : journal d'activité, calculée côté serveur.
  const streak = session ? await getUserStreakCurrent(session.user.id).catch(() => 0) : 0;
  return (
    <InteriorPageShell maxWidth='5xl' glow={SHELL_GLOW.dashboard} pad='default'>
      <SectionTitle
        badge='PROGRESSION'
        badgeClassName='bg-ij-warning/15 text-ij-warning'
        title='Mes badges'
        subtitle="Chaque session, chaque jour, chaque sans-faute compte. Visualisez les badges déjà débloqués et les prochains à atteindre."
        size='display'
        titleGradient
        titleAs='h1'
        className='mb-10'
      />
      <BadgesGalleryClient streak={streak} />
    </InteriorPageShell>
  );
}
