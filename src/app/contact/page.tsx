import type { Metadata } from 'next';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { openGraphForPage } from '@/utils/seo-metadata';

const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'contact@examenopj.fr';

const contactTitle = 'Contact';
const contactDescription = 'Contacter l’équipe ExamenOPJ.';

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
        Pour toute question sur l&apos;abonnement, un problème technique ou une demande liée aux données personnelles,
        écrivez-nous à l&apos;adresse ci-dessous. Nous répondons en général sous quelques jours ouvrés.
      </p>
      <a
        href={mailto}
        className='inline-flex rounded-xl border border-ij-accent/40 bg-ij-accent-soft px-6 py-4 text-base font-semibold text-ij-accent transition-colors hover:border-ij-accent/60 hover:bg-ij-accent-soft'
      >
        {contactEmail}
      </a>
      <p className='mt-8 text-xs text-ij-text-muted'>
        Adresse configurable via la variable d&apos;environnement{' '}
        <code className='rounded bg-ij-surface px-1.5 py-0.5 text-ij-text'>NEXT_PUBLIC_CONTACT_EMAIL</code>.
      </p>
    </article>
    </InteriorPageShell>
  );
}
