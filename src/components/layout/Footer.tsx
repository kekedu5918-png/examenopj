import Link from 'next/link';

import { BrandWordmark } from '@/components/layout/BrandWordmark';
import { getSiteLastUpdatedLabel } from '@/constants/site';

const colLink =
  'inline-flex min-h-10 items-center text-sm text-ij-text-muted transition-colors duration-150 hover:text-ij-text hover:translate-x-0.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ij-bg';

export function Footer() {
  return (
    <footer data-site-footer className='relative mt-auto border-t border-ij-border bg-ij-surface'>

      <div className='relative mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-12'>
        {/* Top section */}
        <div className='mb-8 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end'>
          <div>
            <div className='mb-3'>
              <BrandWordmark href='/' size='footer' />
            </div>
            <p className='max-w-xs text-sm leading-relaxed text-ij-text-muted'>
              Préparation complète à l&apos;examen OPJ session 2027.
              <br />
              Site indépendant · Non affilié à l&apos;administration.
            </p>
          </div>

        </div>

        {/* Links grid */}
        <div className='grid gap-8 sm:grid-cols-2 lg:grid-cols-4'>
          <div>
            <p className='mb-4 text-xs font-bold uppercase tracking-[0.14em] text-ij-text'>Apprendre</p>
            <ul className='space-y-0.5'>
              {[
                { href: '/fondamentaux', label: 'Fondamentaux' },
                { href: '/infractions', label: 'Infractions' },
                { href: '/enquetes', label: 'Enquêtes' },
                { href: '/epreuves', label: 'Épreuves' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={colLink}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className='mb-4 text-xs font-bold uppercase tracking-[0.14em] text-ij-text'>
              S&apos;entraîner
            </p>
            <ul className='space-y-0.5'>
              {[
                { href: '/entrainement/quiz', label: 'Quiz' },
                { href: '/entrainement/flashcards', label: 'Flashcards' },
                { href: '/entrainement/articulation', label: 'Articulation' },
                { href: '/entrainement/redaction-pv', label: 'Rédaction PV' },
                { href: '/entrainement', label: 'Hub entraînement' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={colLink}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className='mb-4 text-xs font-bold uppercase tracking-[0.14em] text-ij-text'>Premium</p>
            <ul className='space-y-0.5'>
              {[
                { href: '/pricing', label: 'Tarifs & abonnements' },
                { href: '/inscription', label: "Créer un compte" },
                { href: '/login', label: 'Se connecter' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={colLink}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className='mb-4 text-xs font-bold uppercase tracking-[0.14em] text-ij-text'>Informations</p>
            <ul className='space-y-0.5'>
              {[
                { href: '/a-propos', label: 'À propos' },
                { href: '/contact', label: 'Contact' },
                { href: '/mentions-legales', label: 'Mentions légales' },
                { href: '/cgv', label: 'CGV' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={colLink}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className='mt-8 flex flex-col items-center justify-between gap-3 border-t border-ij-border pt-6 md:flex-row'>
          <p className='text-xs text-ij-text-muted' suppressHydrationWarning>
            © {new Date().getFullYear()} ExamenOPJ.fr · Tous droits réservés
          </p>
          <p className='text-xs text-ij-text-muted'>
            Dernière mise à jour : {getSiteLastUpdatedLabel()}
          </p>
        </div>
      </div>
    </footer>
  );
}
