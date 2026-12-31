'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { NAV_FONDAMENTAUX_LINK, NAV_INFRACTIONS_LINK } from '@/app/navigation';
import { BrandWordmark } from '@/components/layout/BrandWordmark';
import { getSiteLastUpdatedLabel } from '@/constants/site';
import { requestCookieConsentOpen } from '@/lib/analytics/consent';

/**
 * « Gérer les cookies » : rouvre le panneau de consentement existant
 * (CookieConsentBanner) pour modifier ou retirer son accord — les
 * mentions légales promettent un consentement révocable à tout moment.
 * Rendu comme les liens légaux voisins, mais c'est une action, pas une page.
 */
function CookieSettingsButton() {
  return (
    <button type='button' onClick={requestCookieConsentOpen} className={colLink}>
      Gérer les cookies
    </button>
  );
}

const colLink =
  'inline-flex min-h-10 items-center text-sm text-ij-text-muted transition-colors duration-150 hover:text-ij-text hover:translate-x-0.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ij-bg';

const GROUPS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: 'Apprendre',
    links: [
      NAV_FONDAMENTAUX_LINK,
      NAV_INFRACTIONS_LINK,
      { href: '/enquetes', label: 'Enquêtes' },
      { href: '/epreuves', label: 'Épreuves' },
    ],
  },
  {
    title: "S'entraîner",
    links: [
      { href: '/entrainement/quiz', label: 'Quiz' },
      { href: '/entrainement/flashcards', label: 'Flashcards' },
      { href: '/entrainement/articulation', label: 'Articulation' },
      { href: '/entrainement/redaction-pv', label: 'Rédaction PV' },
      { href: '/entrainement', label: 'Hub entraînement' },
    ],
  },
  {
    title: 'Premium',
    links: [
      { href: '/pricing', label: 'Tarifs & abonnements' },
      { href: '/inscription', label: 'Créer un compte' },
      { href: '/login', label: 'Se connecter' },
    ],
  },
  {
    title: 'Informations',
    links: [
      { href: '/a-propos', label: 'À propos' },
      { href: '/contact', label: 'Contact' },
      { href: '/mentions-legales', label: 'Mentions légales' },
      { href: '/politique-de-confidentialite', label: 'Confidentialité' },
      { href: '/cgv', label: 'CGV' },
    ],
  },
];

const ESSENTIAL_LINKS = [
  { href: '/pricing', label: 'Tarifs' },
  { href: '/a-propos', label: 'À propos' },
  { href: '/contact', label: 'Contact' },
  { href: '/mentions-legales', label: 'Mentions légales' },
  { href: '/cgv', label: 'CGV' },
];

/**
 * Dégagement navigation basse (mobile) : la réserve historique sur
 * `body` (padding-bottom, globals.css) est inopérante — `body` a une
 * hauteur définie (100 %) et le contenu déborde, le padding reste donc
 * au bas de la boîte du body au lieu de suivre le contenu (audit
 * 2026-12-31, point 2 : dernière ligne du pied de page sous la nav de
 * 28 à 59 px selon les pages). La réserve vit dans le pied de page
 * lui-même (classe `pb-[calc(5.5rem+…)]` ci-dessous, neutralisée en
 * bureau où la nav basse n'existe pas) : la dernière ligne reste
 * au-dessus de la nav dans tous les cas de figure.
 */
export function Footer() {
  const pathname = usePathname();

  // Accueil allégé (2026-12-20) : le footer complet faisait 1 205 px sur
  // mobile, soit 1,4 écran à lui seul. Sur l'accueil, liens essentiels
  // visibles et tous les autres repliés dans un <details> rendu côté
  // serveur — aucun lien perdu pour les moteurs ni pour l'utilisateur.
  if (pathname === '/') {
    return (
      <footer data-site-footer className='relative mt-auto border-t border-ij-border bg-ij-surface pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] lg:pb-0'>
        <div className='relative mx-auto max-w-6xl px-4 py-3 sm:px-6 sm:py-6'>
          <div className='flex flex-wrap items-start justify-between gap-x-6 gap-y-3'>
            <div>
              <BrandWordmark href='/' size='footer' />
              <p className='mt-1.5 max-w-xs text-sm leading-relaxed text-ij-text-muted'>
                OPJ 2027 · indépendant, non affilié à l&apos;administration.
              </p>
            </div>
            <nav aria-label='Liens essentiels' className='flex flex-wrap gap-x-4'>
              {ESSENTIAL_LINKS.map((l) => (
                <Link key={l.href} href={l.href} className={colLink}>
                  {l.label}
                </Link>
              ))}
              <CookieSettingsButton />
            </nav>
          </div>
          <details className='group mt-2 border-t border-ij-border'>
            <summary className='inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-ij-accent [&::-webkit-details-marker]:hidden'>
              <span className='group-open:hidden'>Tous les liens du site</span>
              <span className='hidden group-open:inline'>Replier les liens du site</span>
              <span aria-hidden className='transition-transform group-open:rotate-180'>
                ▾
              </span>
            </summary>
            <div className='grid gap-6 pb-2 pt-2 sm:grid-cols-2 lg:grid-cols-4'>
              {GROUPS.map((group) => (
                <div key={group.title}>
                  <p className='mb-2 text-xs font-bold uppercase tracking-[0.14em] text-ij-text'>{group.title}</p>
                  <ul className='space-y-0.5'>
                    {group.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className={colLink}>
                          {l.label}
                        </Link>
                      </li>
                    ))}
                    {group.title === 'Informations' && (
                      <li>
                        <CookieSettingsButton />
                      </li>
                    )}
                  </ul>
                </div>
              ))}
            </div>
          </details>
          <div className='flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-ij-border pt-2.5'>
            <p className='text-xs text-ij-text-muted' suppressHydrationWarning>
              © {new Date().getFullYear()} ExamenOPJ.fr
            </p>
            <p className='text-xs text-ij-text-muted'>Dernière mise à jour : {getSiteLastUpdatedLabel()}</p>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer data-site-footer className='relative mt-auto border-t border-ij-border bg-ij-surface pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] lg:pb-0'>
      <div className='relative mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-12'>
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

        <div className='grid gap-8 sm:grid-cols-2 lg:grid-cols-4'>
          {GROUPS.map((group) => (
            <div key={group.title}>
              <p className='mb-4 text-xs font-bold uppercase tracking-[0.14em] text-ij-text'>{group.title}</p>
              <ul className='space-y-0.5'>
                {group.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={colLink}>
                      {l.label}
                    </Link>
                  </li>
                ))}
                {group.title === 'Informations' && (
                  <li>
                    <CookieSettingsButton />
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className='mt-8 flex flex-col items-center justify-between gap-3 border-t border-ij-border pt-6 md:flex-row'>
          <p className='text-xs text-ij-text-muted' suppressHydrationWarning>
            © {new Date().getFullYear()} ExamenOPJ.fr
          </p>
          <p className='text-xs text-ij-text-muted'>Dernière mise à jour : {getSiteLastUpdatedLabel()}</p>
        </div>
      </div>
    </footer>
  );
}
