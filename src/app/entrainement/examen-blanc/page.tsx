import type { Metadata } from 'next';
import Link from 'next/link';

import { ContentPremiumOverlay } from '@/components/access/ContentPremiumOverlay';
import { ExamenBlancClient } from '@/components/entrainement/ExamenBlancClient';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { getContentAccess } from '@/features/access/get-content-access';
import { openGraphForPage } from '@/utils/seo-metadata';

const title = 'Examen blanc chronométré — Examen OPJ';
const description =
  'Trois sujets fictifs d’entraînement au format des épreuves OPJ : écrit droit pénal 3 h, écrit procédure 4 h, oral compte rendu au magistrat, avec minuteur, grille et corrigé type.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/entrainement/examen-blanc' },
  ...openGraphForPage('/entrainement/examen-blanc', title, description),
};

/** Accès selon la session : ne pas figer le gate Premium au build. */
export const dynamic = 'force-dynamic';

export default async function ExamenBlancPage() {
  const access = await getContentAccess();
  const locked = access.tier === 'freemium';

  const inner = (
    <InteriorPageShell maxWidth='5xl' glow={SHELL_GLOW.coursHub} pad='default'>
      <nav className='mb-6 text-sm text-ij-text-muted'>
        <Link href='/entrainement' className='text-ij-accent hover:opacity-90'>
          Entraînement
        </Link>
        <span className='mx-2'>/</span>
        <span className='text-ij-text'>Examen blanc</span>
      </nav>
      <SectionTitle
        badge='PREMIUM'
        badgeClassName='bg-ij-warning/15 text-ij-warning'
        title='Examen blanc chronométré'
        subtitle='Sujets fictifs d’entraînement, au format des trois épreuves : minuteur, grille de correction sur 20, corrigé type et auto-évaluation. Ce ne sont ni des sujets officiels ni des annales.'
        size='display'
        titleGradient
        titleAs='h1'
        className='mb-8'
      />
      <ExamenBlancClient />
    </InteriorPageShell>
  );

  if (locked) {
    return (
      <ContentPremiumOverlay
        title='Examen blanc — réservé au Premium'
        description='Les trois sujets chronométrés, leurs grilles et corrigés types sont débloqués avec l’offre Premium. Les fondamentaux, les infractions et le mode Par cœur restent en accès libre.'
      >
        {inner}
      </ContentPremiumOverlay>
    );
  }

  return inner;
}
