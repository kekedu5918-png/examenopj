import type { Metadata } from 'next';
import Link from 'next/link';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { openGraphForPage } from '@/utils/seo-metadata';


// Contenu public identique pour tous les visiteurs (aucune lecture de
// session ni de droit d'accès côté serveur sur cette page ; le chrome
// personnalisé est isolé derrière Suspense dans le layout) : ISR 1 h.
export const revalidate = 3600;
const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'contact@examenopj.fr';

const contactTitle = 'Contact';
const contactDescription =
  'Une question sur votre abonnement, un souci technique ou vos données personnelles ? Écrivez à l’équipe ExamenOPJ, réponse sous quelques jours ouvrés.';

export const metadata: Metadata = {
  title: contactTitle,
  description: contactDescription,
  alternates: { canonical: '/contact' },
  ...openGraphForPage('/contact', contactTitle, contactDescription),
};

export default function ContactPage() {
  const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent('Contact ExamenOPJ')}`;

  return (
    <InteriorPageShell maxWidth='4xl' glow={SHELL_GLOW.contact} pad='default'>
      <article className='mx-auto max-w-2xl text-ij-text'>
        <h1 className='mb-4 font-display text-3xl font-bold text-ij-text'>Contact</h1>
        <p className='mb-8 text-sm leading-relaxed text-ij-text-muted'>
          Pour toute question sur l&apos;abonnement, un problème technique ou une demande liée aux données
          personnelles, écrivez-nous à l&apos;adresse ci-dessous. Nous répondons en général sous quelques jours
          ouvrés.
        </p>
        <a
          href={mailto}
          className='inline-flex max-w-full break-all rounded-xl border border-ij-accent/40 bg-ij-accent-soft px-6 py-4 text-base font-semibold text-ij-accent transition-colors hover:border-ij-accent/60 hover:bg-ij-accent-soft'
        >
          {contactEmail}
        </a>
        <p className='mt-8 text-sm leading-relaxed text-ij-text-muted'>
          Pour une question sur les offres et les prix, consultez d&apos;abord la page{' '}
          <Link href='/pricing' className='text-ij-accent underline-offset-2 hover:underline'>
            Tarifs
          </Link>{' '}
          et nos{' '}
          <Link href='/cgv' className='text-ij-accent underline-offset-2 hover:underline'>
            conditions générales de vente
          </Link>
          . Pensez à indiquer l&apos;adresse e-mail de votre compte : nous retrouverons votre dossier plus vite.
        </p>
      </article>
    </InteriorPageShell>
  );
}
