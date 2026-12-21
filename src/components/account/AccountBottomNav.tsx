'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, LayoutDashboard, LineChart, Search, UserRound } from 'lucide-react';

import { cn } from '@/utils/cn';

const links = [
  { href: '/dashboard/parcours', label: 'Parcours', Icon: LayoutDashboard },
  { href: '/fondamentaux', label: 'Fondamentaux', shortLabel: 'Fiches', Icon: BookOpen },
  { href: '/dashboard/recherche', label: 'Rechercher', Icon: Search },
  { href: '/dashboard/progression', label: 'Progrès', Icon: LineChart },
  { href: '/account', label: 'Compte', Icon: UserRound },
] as const;

/**
 * Navigation bas d’écran (mobile) — activable avec `NEXT_PUBLIC_ACCOUNT_BOTTOM_NAV=1`.
 */
export function AccountBottomNav() {
  const pathname = usePathname();

  if (process.env.NEXT_PUBLIC_ACCOUNT_BOTTOM_NAV !== '1') {
    return null;
  }

  return (
    <nav
      className='fixed inset-x-0 bottom-0 z-40 border-t border-[#e6e6e1] bg-[#f7f7f5]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden'
      aria-label='Navigation rapide compte'
    >
      <ul className='mx-auto flex max-w-lg items-stretch justify-around gap-1 px-2 py-2'>
        {links.map((link) => {
          const { href, label, Icon } = link;
          const shortLabel = 'shortLabel' in link ? link.shortLabel : label;
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <li key={href} className='flex min-w-0 flex-1'>
              <Link
                href={href}
                aria-label={label}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex min-h-11 w-full flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-1.5 text-xs font-medium transition-colors',
                  active ? 'text-[#1b4d3e] ' : 'text-[#5f5f64] hover:text-[#111113]',
                )}
              >
                <Icon className='h-5 w-5 shrink-0' aria-hidden />
                <span aria-hidden className='whitespace-nowrap leading-none'>{shortLabel}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
