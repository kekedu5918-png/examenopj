'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Home, Layers, Target } from 'lucide-react';

import { NAV_FONDAMENTAUX_LINK, NAV_INFRACTIONS_LINK } from '@/app/navigation';
import { cn } from '@/utils/cn';

function isActivePath(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Navigation basse FRÉQUENCE (Lot 3 bis, cohérence chrome).
 *
 * L'ancienne barre flottante mobile vivait dans le chrome H
 * (`SiteHeaderClient`) ; la bascule globale de l'en-tête FRÉQUENCE la
 * remplace par celle-ci : même géométrie (barre flottante, 4 entrées,
 * réserve basse du body inchangée), mêmes destinations principales —
 * Accueil, Fondamentaux, Infractions — plus le Quiz, geste quotidien
 * du système. États aux tokens : repos encre secondaire, actif panneau
 * mission + gyro (jamais un second primaire plein : la barre navigue,
 * elle n'agit pas). Masquée en session focalisée par la règle
 * `body[data-session-focus]` de globals.css ([data-fq-bottomnav]).
 */
export function FrequenceBottomNav({ homeHref }: { homeHref: string }) {
  const pathname = usePathname() ?? '/';

  const items = [
    {
      href: homeHref,
      label: 'Accueil',
      icon: <Home aria-hidden />,
      active: pathname === '/' || pathname === homeHref,
    },
    {
      href: NAV_FONDAMENTAUX_LINK.href,
      label: NAV_FONDAMENTAUX_LINK.label,
      icon: <BookOpen aria-hidden />,
      active: isActivePath(pathname, NAV_FONDAMENTAUX_LINK.href),
    },
    {
      href: NAV_INFRACTIONS_LINK.href,
      label: NAV_INFRACTIONS_LINK.label,
      icon: <Layers aria-hidden />,
      active: isActivePath(pathname, NAV_INFRACTIONS_LINK.href),
    },
    {
      href: '/entrainement/quiz',
      label: 'Quiz',
      icon: <Target aria-hidden />,
      active: isActivePath(pathname, '/entrainement/quiz') || isActivePath(pathname, '/quiz'),
    },
  ];

  return (
    <nav
      data-fq-bottomnav
      className='fixed inset-x-3 z-[60] rounded-[1.4rem] border border-fq-line/10 bg-fq-n1/95 p-1.5 backdrop-blur lg:hidden'
      style={{ bottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
      aria-label='Navigation rapide'
    >
      <div className='grid grid-cols-4'>
        {items.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            aria-current={item.active ? 'page' : undefined}
            aria-label={item.label}
            className={cn(
              'flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-2xl px-0.5 text-xs font-medium tracking-tight transition-colors [&>svg]:size-5',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fq-gyro/60',
              item.active ? 'bg-fq-mission font-semibold text-fq-gyro' : 'text-fq-text-2 hover:text-fq-text',
            )}
          >
            {item.icon}
            <span aria-hidden className='whitespace-nowrap leading-none'>
              {item.label}
            </span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
