'use client';

import { type ReactNode, useEffect, useId, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Flame,
  Home,
  Layers,
  Menu,
  Route,
  Scale,
  Search,
  Target,
  Trophy,
  User,
  X,
  Zap,
} from 'lucide-react';

import {
  MOBILE_DRAWER_PRIMARY_LINKS,
  NAV_FONDAMENTAUX_LINK,
  NAV_INFRACTIONS_LINK,
  SITE_HEADER_ENTRAINER_LINKS,
  SITE_HEADER_EPREUVES_LINKS,
} from '@/app/navigation';
import { AccountMenu } from '@/components/account-menu';
import { BrandWordmark } from '@/components/layout/BrandWordmark';
import { TrialReminderBanner } from '@/components/layout/TrialReminderBanner';
import { ActionResponse } from '@/types/action-response';
import { cn } from '@/utils/cn';

type TrialReminder = { daysLeft: number; endsAtIso: string };

type SiteHeaderClientProps = {
  homeHref: string;
  isLoggedIn: boolean;
  isPremium: boolean;
  signOut: () => Promise<ActionResponse>;
  trialReminder: TrialReminder | null;
  /** Série réelle (serveur, journal d'activité — source unique). */
  initialStreak?: number;
  /** XP réel du compte ; null = lecture impossible, pilule masquée (aucun chiffre inventé). */
  initialXp?: number | null;
  /**
   * Jours avant la date effective de la session visée par le candidat
   * (source unique : `exam-session.ts`, via `Header`). Jamais une
   * constante : un candidat de juin reçoit son propre J-x.
   */
  daysUntilExam?: number | null;
  /** Libellé court de la session visée (ex. « Juin 2027 (repère : 1er juin) »). */
  examSessionLabel?: string;
  /** Vrai pour juin : la date affichée est un repère de planification. */
  examSessionIsPlanningAnchor?: boolean;
};

function isActivePath(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ij-bg';

const sideLink =
  'flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-[15px] font-medium transition-colors motion-safe:duration-200';
const sideActive = 'bg-ij-accent-soft font-semibold text-ij-accent';
const sideInactive = 'text-ij-text-muted hover:bg-ij-surface-2 hover:text-ij-text';

function SideNavLink({
  href,
  label,
  shortLabel,
  icon,
  active,
  expanded,
}: {
  href: string;
  label: string;
  /** Libellé court du rail 1024–1279px (icône + mot, jamais tronqué). */
  shortLabel?: string;
  icon: ReactNode;
  active: boolean;
  /** Rail déplié en surimpression (< 1280px) : libellés complets visibles. */
  expanded: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      aria-label={shortLabel && shortLabel !== label ? `${shortLabel} — ${label}` : label}
      title={label}
      className={cn(
        sideLink,
        expanded
          ? 'justify-start'
          : 'flex-col justify-center gap-1 px-1 py-2 text-center xl:flex-row xl:justify-start xl:gap-3 xl:px-3 xl:text-left',
        active ? sideActive : sideInactive,
        focusRing,
      )}
    >
      <span className='shrink-0 [&>svg]:size-[18px]' aria-hidden>
        {icon}
      </span>
      <span className={expanded ? 'inline' : 'hidden xl:inline'}>{label}</span>
      {!expanded ? (
        <span aria-hidden className='whitespace-nowrap text-xs font-semibold leading-none xl:hidden'>
          {shortLabel ?? label}
        </span>
      ) : null}
    </Link>
  );
}

/**
 * Chrome H : sidebar fixe desktop, en-tête série/XP/J- examen, barre
 * flottante mobile. L'espace est réservé par globals.css (padding du corps) ;
 * les sessions focalisées masquent tout via [data-site-header].
 */
export function SiteHeaderClient({
  homeHref,
  isLoggedIn,
  isPremium,
  signOut,
  trialReminder,
  initialStreak = 0,
  initialXp = null,
  daysUntilExam = null,
  examSessionLabel = '8 janvier 2027',
  examSessionIsPlanningAnchor = false,
}: SiteHeaderClientProps) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion() === true;
  const [mobileOpen, setMobileOpen] = useState(false);
  /** Sidebar repliée en rail d'icônes entre 1024 et 1279px ; dépliée en surimpression. */
  const [railOpen, setRailOpen] = useState(false);
  const quizStreak = initialStreak;
  const mobileMenuId = useId();

  useEffect(() => {
    setMobileOpen(false);
    setRailOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const examLabel =
    daysUntilExam === null ? null : daysUntilExam <= 0 ? 'Jour J' : `J-${daysUntilExam}`;

  const pills = (avecExamen: boolean) => (
    <>
      {isLoggedIn ? (
        <Link
          href='/dashboard/badges'
          className={cn(
            'inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-ij-border bg-ij-surface px-3.5 py-1.5 text-sm shadow-ij-soft transition-colors hover:border-ij-border-strong',
            focusRing,
          )}
          aria-label={`Série : ${quizStreak} jour${quizStreak > 1 ? 's' : ''} — un jour de repos ne la casse pas`}
        >
          <Flame className='size-4 text-ij-accent' aria-hidden />
          <strong className='font-bold tabular-nums text-ij-text'>{quizStreak}</strong>
          <span className='text-ij-text-muted'>jour{quizStreak > 1 ? 's' : ''} de série</span>
        </Link>
      ) : null}
      {isLoggedIn && initialXp !== null ? (
        <span
          className='inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-ij-border bg-ij-surface px-3.5 py-1.5 text-sm shadow-ij-soft'
          aria-label={`${initialXp.toLocaleString('fr-FR')} points d'expérience`}
        >
          <strong className='font-bold tabular-nums text-ij-text'>{initialXp.toLocaleString('fr-FR')}</strong>
          <span className='text-ij-text-muted'>XP</span>
        </span>
      ) : null}
      {avecExamen && examLabel ? (
        <span className='inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-ij-border bg-ij-surface px-3.5 py-1.5 text-sm shadow-ij-soft'>
          <strong className='font-bold tabular-nums text-ij-text'>{examLabel}</strong>
          <span className='text-ij-text-muted'>{examSessionLabel}</span>
        </span>
      ) : null}
    </>
  );

  // Pilules compactes de la barre mobile unique (lot B) : chiffres seuls,
  // libellés complets conservés en aria-label et dans le tiroir.
  const pillsCompact = (
    <>
      {isLoggedIn ? (
        <Link
          href='/dashboard/badges'
          className={cn(
            'inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full border border-ij-border bg-ij-surface px-2.5 py-1 text-xs shadow-ij-soft',
            focusRing,
          )}
          aria-label={`Série : ${quizStreak} jour${quizStreak > 1 ? 's' : ''} — un jour de repos ne la casse pas`}
        >
          <Flame className='size-3.5 text-ij-accent' aria-hidden />
          <strong className='font-bold tabular-nums text-ij-text'>{quizStreak}</strong>
        </Link>
      ) : null}
      {isLoggedIn && initialXp !== null ? (
        <span
          className='inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full border border-ij-border bg-ij-surface px-2.5 py-1 text-xs shadow-ij-soft'
          aria-label={`${initialXp.toLocaleString('fr-FR')} points d'expérience`}
        >
          <strong className='font-bold tabular-nums text-ij-text'>{initialXp.toLocaleString('fr-FR')}</strong>
          <span className='text-ij-text-muted'>XP</span>
        </span>
      ) : null}
      {examLabel ? (
        <span
          className='inline-flex min-h-11 shrink-0 items-center rounded-full border border-ij-border bg-ij-surface px-2.5 py-1 text-xs shadow-ij-soft'
          aria-label={
            examSessionIsPlanningAnchor
              ? `Repère de planification dans ${daysUntilExam} jours : session de juin 2027, jour officiel non communiqué, repère au 1er juin`
              : `Examen dans ${daysUntilExam} jours, le ${examSessionLabel}`
          }
        >
          <strong className='font-bold tabular-nums text-ij-text'>{examLabel}</strong>
        </span>
      ) : null}
    </>
  );

  // Barre basse mobile (chantier 3) : 3 destinations + « Menu », le
  // seul déclencheur du tiroir. Un seul vocabulaire : « Fondamentaux »
  // pour /fondamentaux (jamais « Fiches », qui confondait avec les
  // fiches infractions). Le Quiz n'est plus répété ici : il vit dans
  // le groupe « S'entraîner » du menu, comme sur desktop.
  const mobileBarItems = [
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
  ];
  // Page hors barre basse (enquêtes, épreuves, entraînement, bilan,
  // tarifs, connexion…) : c'est « Menu » qui porte l'état actif,
  // jamais un onglet voisin au hasard. Bilan/Tarifs vivent dans le menu.
  const mobileMenuActive = !mobileBarItems.some((item) => item.active);

  // contents : le wrapper ne doit pas borner la barre mobile sticky
  return (
    <div data-site-header className='contents'>
      {trialReminder ? (
        <TrialReminderBanner daysLeft={trialReminder.daysLeft} endsAtIso={trialReminder.endsAtIso} />
      ) : null}

      {/* ——— Sidebar desktop ——— */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-[60] hidden flex-col border-r border-ij-border bg-ij-surface transition-[width] duration-200 motion-reduce:transition-none lg:flex',
          railOpen ? 'w-60 shadow-ij-elevated' : 'w-20 xl:w-60',
        )}
        aria-label='Navigation principale'
      >
        <div
          className={cn(
            'flex gap-2 pb-2 pt-5 xl:pt-7',
            railOpen
              ? 'items-start justify-between px-6'
              : 'flex-col items-center px-2 xl:flex-row xl:items-start xl:justify-between xl:px-6',
          )}
        >
          <div className={railOpen ? 'block' : 'hidden xl:block'}>
            <BrandWordmark href={homeHref} />
          </div>
          <Link
            href={homeHref}
            aria-label='examenopj.fr — accueil'
            title='examenopj.fr — accueil'
            className={cn(
              'inline-flex min-h-11 items-center whitespace-nowrap rounded-lg px-1 font-ij-serif text-lg font-bold leading-none tracking-tight text-ij-text',
              railOpen ? 'hidden' : 'block xl:hidden',
              focusRing,
            )}
          >
            opj
          </Link>
          <button
            type='button'
            onClick={() => setRailOpen((o) => !o)}
            aria-expanded={railOpen}
            aria-label={railOpen ? 'Replier la navigation' : 'Déplier la navigation'}
            title={railOpen ? 'Replier la navigation' : 'Déplier la navigation'}
            className={cn(
              'hidden h-11 w-11 shrink-0 items-center justify-center rounded-lg text-ij-text-muted transition-colors hover:bg-ij-surface-2 hover:text-ij-text lg:flex xl:hidden',
              focusRing,
            )}
          >
            {railOpen ? (
              <ChevronLeft className='size-5' aria-hidden />
            ) : (
              <ChevronRight className='size-5' aria-hidden />
            )}
          </button>
        </div>
        <nav className={cn('min-h-0 flex-1 overflow-y-auto py-4 xl:py-5', railOpen ? 'px-4' : 'px-2 xl:px-4')} aria-label='Menu'>
          <div className='space-y-1'>
            <SideNavLink href={homeHref} label='Accueil' icon={<Home />} active={pathname === '/' || pathname === '/account'} expanded={railOpen} />
            <SideNavLink href={NAV_FONDAMENTAUX_LINK.href} label={NAV_FONDAMENTAUX_LINK.label} icon={<BookOpen />} active={isActivePath(pathname, '/fondamentaux')} expanded={railOpen} />
            <SideNavLink href='/infractions' label='Infractions' icon={<Layers />} active={isActivePath(pathname, '/infractions')} expanded={railOpen} />
            <SideNavLink href='/enquetes' label='Enquêtes' icon={<Search />} active={isActivePath(pathname, '/enquetes')} expanded={railOpen} />
            <SideNavLink href='/methodologie' label='Méthodologie' icon={<Route />} active={isActivePath(pathname, '/methodologie')} expanded={railOpen} />
          </div>

          <details className='group mt-2' open={isActivePath(pathname, '/epreuves')}>
            <summary
              title='Épreuves'
              onClick={() => {
                if (!railOpen && window.innerWidth < 1280) setRailOpen(true);
              }}
              className={cn(sideLink, 'cursor-pointer list-none [&::-webkit-details-marker]:hidden', railOpen ? 'justify-start' : 'flex-col justify-center gap-1 px-1 py-2 text-center xl:flex-row xl:justify-start xl:gap-3 xl:px-3 xl:text-left', isActivePath(pathname, '/epreuves') ? sideActive : sideInactive, focusRing)}
            >
              <Scale className='size-[18px] shrink-0' aria-hidden />
              <span className={railOpen ? 'inline' : 'hidden xl:inline'}>Épreuves</span>
              {!railOpen ? <span aria-hidden className='whitespace-nowrap text-xs font-semibold leading-none xl:hidden'>Épreuves</span> : null}
              <ChevronDown className={cn('ml-auto size-4 transition-transform group-open:rotate-180', railOpen ? 'block' : 'hidden xl:block')} aria-hidden />
            </summary>
            <div className={cn('ml-9 space-y-0.5 py-1', railOpen ? 'block' : 'hidden xl:block')}>
              {SITE_HEADER_EPREUVES_LINKS.map((item) => {
                const itemActive = pathname === item.href;
                return (
                <Link key={item.href} href={item.href} aria-current={itemActive ? 'page' : undefined} className={cn('flex min-h-11 items-center rounded-lg px-3 py-2 text-sm transition-colors hover:bg-ij-surface-2 hover:text-ij-text', itemActive ? 'bg-ij-accent-soft font-semibold text-ij-accent' : 'text-ij-text-muted', focusRing)}>
                  {item.label}
                </Link>
                );
              })}
            </div>
          </details>

          <details className='group' open={isActivePath(pathname, '/entrainement') || isActivePath(pathname, '/quiz')}>
            <summary
              title="S'entraîner"
              onClick={() => {
                if (!railOpen && window.innerWidth < 1280) setRailOpen(true);
              }}
              className={cn(sideLink, 'cursor-pointer list-none [&::-webkit-details-marker]:hidden', railOpen ? 'justify-start' : 'flex-col justify-center gap-1 px-1 py-2 text-center xl:flex-row xl:justify-start xl:gap-3 xl:px-3 xl:text-left', isActivePath(pathname, '/entrainement') || isActivePath(pathname, '/quiz') ? sideActive : sideInactive, focusRing)}
            >
              <Target className='size-[18px] shrink-0' aria-hidden />
              <span className={railOpen ? 'inline' : 'hidden xl:inline'}>S&apos;entraîner</span>
              {!railOpen ? <span aria-hidden className='whitespace-nowrap text-xs font-semibold leading-none xl:hidden'>Entraîner</span> : null}
              <ChevronDown className={cn('ml-auto size-4 transition-transform group-open:rotate-180', railOpen ? 'block' : 'hidden xl:block')} aria-hidden />
            </summary>
            <div className={cn('ml-9 space-y-0.5 py-1', railOpen ? 'block' : 'hidden xl:block')}>
              {SITE_HEADER_ENTRAINER_LINKS.map((item) => {
                const itemActive = pathname === item.href;
                return (
                <Link key={item.href} href={item.href} aria-current={itemActive ? 'page' : undefined} className={cn('flex min-h-11 items-center rounded-lg px-3 py-2 text-sm transition-colors hover:bg-ij-surface-2 hover:text-ij-text', itemActive ? 'bg-ij-accent-soft font-semibold text-ij-accent' : 'text-ij-text-muted', focusRing)}>
                  {item.label}
                </Link>
                );
              })}
            </div>
          </details>

          {isLoggedIn ? (
            <div className='mt-5 space-y-1 border-t border-ij-border pt-5'>
              <SideNavLink href='/dashboard' label='Bilan' icon={<CheckCircle2 />} active={pathname === '/dashboard'} expanded={railOpen} />
              <SideNavLink href='/dashboard/parcours' label='Mon parcours' shortLabel='Parcours' icon={<Zap />} active={isActivePath(pathname, '/dashboard/parcours')} expanded={railOpen} />
              <SideNavLink href='/dashboard/progression' label='Progression' shortLabel='Progrès' icon={<Trophy />} active={isActivePath(pathname, '/dashboard/progression')} expanded={railOpen} />
              <SideNavLink href='/account' label='Compte' icon={<User />} active={isActivePath(pathname, '/account')} expanded={railOpen} />
            </div>
          ) : null}
          <div className='mt-5 space-y-1 border-t border-ij-border pt-5'>
            <SideNavLink href='/pricing' label='Tarifs' icon={<Scale />} active={isActivePath(pathname, '/pricing')} expanded={railOpen} />
          </div>
        </nav>

        <div className={cn('shrink-0 space-y-3 bg-ij-surface pb-6 pt-2', railOpen ? 'px-4' : 'px-2 xl:px-4')}>
          {examLabel ? (
            <div className={cn('rounded-2xl border border-ij-accent/25 bg-ij-accent-soft px-4 py-3.5', railOpen ? 'block' : 'hidden xl:block')}>
              <p className='font-ij-serif text-2xl font-bold leading-none text-ij-accent'>{examLabel}</p>
              <p className='mt-1.5 text-[13px] leading-snug text-ij-text-muted'>
                {examSessionIsPlanningAnchor
                  ? 'Session de juin 2027 : repère de planification au 1er juin — jour officiel non communiqué. Douze minutes par jour suffisent à avancer.'
                  : `Écrits du ${examSessionLabel}. Douze minutes par jour suffisent à avancer.`}
              </p>
            </div>
          ) : null}
          {!isPremium && pathname !== '/pricing' ? (
            <Link
              href='/pricing'
              title='Premium · 4,99 €/mois ou Pass annuel 30 € · 12 mois'
              className={cn('flex min-h-11 items-center justify-center gap-2 rounded-xl bg-ij-accent px-2 py-2.5 text-center text-sm font-semibold text-white transition-opacity hover:opacity-90 xl:px-4', focusRing)}
            >
              <span className={cn('flex-col items-center gap-1', railOpen ? 'hidden' : 'flex xl:hidden')}>
                <Zap className='size-4 shrink-0' aria-hidden />
                <span aria-hidden className='whitespace-nowrap text-xs font-semibold leading-none'>Premium</span>
              </span>
              <span className={railOpen ? 'block' : 'hidden xl:block'}>
                Premium · 4,99 €/mois
                <span className='block text-xs font-medium text-white/85'>ou Pass annuel 30 € · 12 mois</span>
              </span>
            </Link>
          ) : null}
          {isLoggedIn ? (
            <div className={cn('items-center px-1', railOpen ? 'flex' : 'hidden xl:flex')}>
              <span className='text-sm font-medium text-ij-text-muted'>{isPremium ? 'Premium actif' : 'Compte gratuit'}</span>
            </div>
          ) : (
            <>
            {!railOpen ? (
              <Link
                href='/login'
                aria-label='Connexion'
                title='Connexion'
                className={cn('flex min-h-11 flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-ij-text-muted transition-colors hover:bg-ij-surface-2 hover:text-ij-text xl:hidden', focusRing)}
              >
                <User className='size-[18px]' aria-hidden />
                <span aria-hidden className='whitespace-nowrap text-xs font-semibold leading-none'>Connexion</span>
              </Link>
            ) : null}
            <div className={cn('items-center px-1 text-sm', railOpen ? 'flex' : 'hidden xl:flex')}>
              <Link href='/login' className={cn('inline-flex min-h-11 items-center rounded-md px-1 font-medium text-ij-text-muted transition-colors hover:text-ij-text', focusRing)}>
                Déjà un compte ? Connexion
              </Link>
            </div>
            </>
          )}
        </div>
      </aside>

      {/* ——— En-tête état desktop (série / XP / J-) ——— */}
      <header className='fixed left-20 right-0 top-0 z-40 hidden h-14 xl:left-60 items-center gap-2.5 bg-ij-bg/90 px-8 backdrop-blur lg:flex' aria-label='Votre état de préparation'>
        {pills(false)}
        <div className='ml-auto'>
          {isLoggedIn ? (
            <AccountMenu signOut={signOut} />
          ) : pathname !== '/' ? (
            <Link href='/inscription' className={cn('inline-flex min-h-11 items-center rounded-xl bg-ij-accent px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90', focusRing)}>
              Commencer gratuitement
            </Link>
          ) : null}
        </div>
      </header>

      {/* ——— Barre supérieure mobile : une seule ligne (lot B, ~60px) ——— */}
      <header className='sticky top-0 z-[60] border-b border-ij-border bg-ij-surface/95 backdrop-blur lg:hidden' aria-label='Navigation principale'>
        <div className='flex items-center gap-2 px-3 py-1.5'>
          <BrandWordmark href={homeHref} compact className='shrink-0' />
          <div
            className='flex min-w-0 flex-1 items-center justify-end gap-1.5 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
            role='group'
            aria-label='Votre état de préparation'
          >
            {pillsCompact}
          </div>
          {!isPremium && pathname !== '/pricing' ? (
            <Link href='/pricing' className={cn('inline-flex min-h-11 shrink-0 items-center rounded-full bg-ij-accent px-3 py-1.5 text-xs font-semibold text-white', focusRing)}>
              Premium
            </Link>
          ) : null}
        </div>
      </header>

      {/* ——— Barre flottante mobile ——— */}
      <nav
        className='fixed inset-x-3 z-[60] rounded-[1.4rem] border border-ij-border bg-ij-surface/95 p-1.5 shadow-ij-elevated backdrop-blur lg:hidden'
        style={{ bottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
        aria-label='Navigation rapide'
      >
        <div className='grid grid-cols-4'>
          {mobileBarItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              aria-current={item.active ? 'page' : undefined}
              aria-label={item.label}
              className={cn(
                'flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-2xl px-0.5 text-xs font-medium tracking-tight transition-colors [&>svg]:size-5',
                item.active ? 'bg-ij-accent-soft font-semibold text-ij-accent' : 'text-ij-text-muted hover:text-ij-text',
                focusRing,
              )}
            >
              {item.icon}
              <span aria-hidden className='whitespace-nowrap leading-none'>{item.label}</span>
            </Link>
          ))}
          <button
            type='button'
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls={mobileMenuId}
            aria-label={mobileMenuActive ? 'Menu (page actuelle dans le menu)' : 'Menu'}
            className={cn(
              'flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-2xl px-0.5 text-xs font-medium tracking-tight transition-colors [&>svg]:size-5',
              mobileMenuActive
                ? 'bg-ij-accent-soft font-semibold text-ij-accent'
                : 'text-ij-text-muted hover:text-ij-text',
              focusRing,
            )}
          >
            <Menu aria-hidden />
            Menu
          </button>
        </div>
      </nav>

      {/* ——— Tiroir mobile ——— */}
      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.button
              type='button'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={reduceMotion ? { duration: 0 } : undefined}
              className='fixed inset-0 z-[1001] bg-ij-text/40 lg:hidden'
              aria-label='Fermer le menu'
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              id={mobileMenuId}
              role='dialog'
              aria-modal='true'
              aria-label='Menu de navigation'
              initial={reduceMotion ? { opacity: 0 } : { x: '100%' }}
              animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { x: '100%' }}
              transition={{ type: 'tween', duration: reduceMotion ? 0 : 0.28 }}
              className='fixed right-0 top-0 z-[1002] flex h-full w-[min(88vw,320px)] flex-col border-l border-ij-border bg-ij-surface shadow-ij-elevated lg:hidden'
            >
              <div className='flex items-center justify-between border-b border-ij-border px-4 py-3'>
                <span className='font-ij-serif text-lg font-bold text-ij-text'>Menu</span>
                <button
                  type='button'
                  onClick={() => setMobileOpen(false)}
                  className={cn('flex h-11 w-11 items-center justify-center rounded-lg text-ij-text-muted transition-colors hover:text-ij-text', focusRing)}
                  aria-label='Fermer'
                >
                  <X className='h-5 w-5' aria-hidden />
                </button>
              </div>
              <nav className='flex-1 overflow-y-auto px-3 py-4' aria-label='Navigation mobile'>
                <div className='flex flex-wrap gap-2 pb-4' role='group' aria-label='Votre état de préparation'>
                  {pills(true)}
                </div>
                <form action='/recherche' method='get' role='search' className='pb-3'>
                  <label htmlFor='menu-mobile-recherche' className='sr-only'>
                    Rechercher dans Fondamentaux ou Infractions
                  </label>
                  <div className='flex items-center gap-2 rounded-xl border border-ij-border bg-ij-bg p-1.5 focus-within:border-ij-accent'>
                    <Search className='ml-2 size-5 shrink-0 text-ij-text-subtle' aria-hidden />
                    <input
                      id='menu-mobile-recherche'
                      name='q'
                      type='search'
                      placeholder='Rechercher : garde à vue…'
                      className='min-h-11 min-w-0 flex-1 bg-transparent text-base text-ij-text outline-none placeholder:text-ij-text-subtle'
                    />
                    <button
                      type='submit'
                      className={cn('inline-flex min-h-11 shrink-0 items-center rounded-lg bg-ij-accent px-3 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90', focusRing)}
                    >
                      OK
                    </button>
                  </div>
                </form>
                {[
                  ...MOBILE_DRAWER_PRIMARY_LINKS,
                  ...(isLoggedIn
                    ? [
                        { href: '/dashboard', label: 'Bilan' },
                        { href: '/dashboard/parcours', label: 'Mon parcours' },
                        { href: '/dashboard/progression', label: 'Progression' },
                      ]
                    : []),
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className='block border-b border-ij-border py-3 text-sm font-medium text-ij-text transition-colors hover:bg-ij-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ij-accent/50'
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <MobileAccordion title='Épreuves' defaultOpen={isActivePath(pathname, '/epreuves')}>
                  {SITE_HEADER_EPREUVES_LINKS.map((item) => (
                    <Link key={item.href} href={item.href} className='flex min-h-11 items-center border-b border-ij-border py-2.5 pl-2 text-sm text-ij-text transition-colors hover:bg-ij-surface-2' onClick={() => setMobileOpen(false)}>
                      {item.label}
                    </Link>
                  ))}
                </MobileAccordion>
                <MobileAccordion title="S'entraîner" defaultOpen={isActivePath(pathname, '/entrainement') || isActivePath(pathname, '/quiz')}>
                  {SITE_HEADER_ENTRAINER_LINKS.map((item) => (
                    <Link key={item.href} href={item.href} className='flex min-h-11 items-center border-b border-ij-border py-2.5 pl-2 text-sm text-ij-text transition-colors hover:bg-ij-surface-2' onClick={() => setMobileOpen(false)}>
                      {item.label}
                    </Link>
                  ))}
                </MobileAccordion>
                <Link
                  href='/pricing'
                  className='flex min-h-11 items-center justify-between border-b border-ij-border py-3 text-sm font-semibold text-ij-text transition-colors hover:bg-ij-surface-2'
                  onClick={() => setMobileOpen(false)}
                >
                  Tarifs
                  <span className='text-xs font-medium text-ij-text-muted'>Essai 7 jours · 4,99 €/mois ou Pass 30 €</span>
                </Link>
              </nav>
              <div className='border-t border-ij-border p-4'>
                {isLoggedIn ? (
                  <div className='flex flex-col gap-2'>
                    <Link href='/account' className={cn('flex min-h-11 items-center justify-center rounded-xl border border-ij-border py-2.5 text-center text-sm text-ij-text transition-colors hover:bg-ij-surface-2', focusRing)} onClick={() => setMobileOpen(false)}>
                      Compte
                    </Link>
                    <AccountMenu signOut={signOut} />
                  </div>
                ) : (
                  <div className='flex flex-col gap-2'>
                    <Link href='/login' className={cn('flex min-h-11 items-center justify-center rounded-xl border border-ij-border py-2.5 text-center text-sm text-ij-text transition-colors hover:bg-ij-surface-2', focusRing)} onClick={() => setMobileOpen(false)}>
                      Connexion
                    </Link>
                    <Link href='/inscription' className={cn('flex min-h-11 items-center justify-center rounded-xl bg-ij-accent py-2.5 text-center text-sm font-semibold text-white transition-opacity hover:opacity-90', focusRing)} onClick={() => setMobileOpen(false)}>
                      Commencer gratuitement
                    </Link>
                  </div>
                )}
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function MobileAccordion({
  title,
  defaultOpen = false,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className='border-b border-ij-border'>
      <button
        type='button'
        className='flex min-h-11 w-full items-center justify-between py-3 text-left text-sm font-semibold text-ij-text transition-colors hover:text-ij-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ij-accent/50'
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        {title}
        <ChevronDown className={cn('h-4 w-4 transition-transform', open && 'rotate-180')} aria-hidden />
      </button>
      {open ? <div className='pb-2'>{children}</div> : null}
    </div>
  );
}
