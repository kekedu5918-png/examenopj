'use client';

import { type ReactNode, useEffect, useId, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Flame,
  Home,
  Layers,
  Menu,
  Scale,
  Search,
  Target,
  Trophy,
  User,
  X,
  Zap,
} from 'lucide-react';

import { SITE_HEADER_ENTRAINER_LINKS, SITE_HEADER_EPREUVES_LINKS } from '@/app/navigation';
import { AccountMenu } from '@/components/account-menu';
import { BrandWordmark } from '@/components/layout/BrandWordmark';
import { TrialReminderBanner } from '@/components/layout/TrialReminderBanner';
import { getQuizStreak, isStreakAtRisk } from '@/lib/quiz-gamification';
import { ActionResponse } from '@/types/action-response';
import { cn } from '@/utils/cn';

type TrialReminder = { daysLeft: number; endsAtIso: string };

type SiteHeaderClientProps = {
  homeHref: string;
  isLoggedIn: boolean;
  isPremium: boolean;
  signOut: () => Promise<ActionResponse>;
  trialReminder: TrialReminder | null;
  /** Série réelle (serveur) ; le client peut la relever après une session locale. */
  initialStreak?: number;
  /** XP réel du compte ; null = lecture impossible, pilule masquée (aucun chiffre inventé). */
  initialXp?: number | null;
  /** Jours avant l'examen du 8 janvier 2027, calculés côté serveur. */
  daysUntilExam?: number | null;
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
  icon,
  active,
}: {
  href: string;
  label: string;
  icon: ReactNode;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={cn(sideLink, active ? sideActive : sideInactive, focusRing)}
    >
      <span className='shrink-0 [&>svg]:size-[18px]' aria-hidden>
        {icon}
      </span>
      {label}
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
}: SiteHeaderClientProps) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion() === true;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [quizStreak, setQuizStreak] = useState(initialStreak);
  const [streakAtRisk, setStreakAtRisk] = useState(false);
  const mobileMenuId = useId();

  useEffect(() => {
    const syncStreak = () => {
      setQuizStreak(Math.max(initialStreak, getQuizStreak()));
      setStreakAtRisk(isStreakAtRisk());
    };
    syncStreak();
    window.addEventListener('examenopj:quiz-gamification', syncStreak);
    window.addEventListener('storage', syncStreak);
    return () => {
      window.removeEventListener('examenopj:quiz-gamification', syncStreak);
      window.removeEventListener('storage', syncStreak);
    };
  }, [initialStreak]);

  useEffect(() => {
    setQuizStreak(Math.max(initialStreak, getQuizStreak()));
    setStreakAtRisk(isStreakAtRisk());
    setMobileOpen(false);
  }, [pathname, initialStreak]);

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

  const pills = (
    <>
      {isLoggedIn ? (
        <Link
          href='/dashboard/badges'
          className={cn(
            'inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-ij-border bg-ij-surface px-3.5 py-1.5 text-sm shadow-ij-soft transition-colors hover:border-ij-border-strong',
            focusRing,
          )}
          aria-label={
            streakAtRisk && quizStreak > 0
              ? `Série de ${quizStreak} jour${quizStreak > 1 ? 's' : ''} en danger — un quiz aujourd'hui pour la conserver`
              : `Série : ${quizStreak} jour${quizStreak > 1 ? 's' : ''}`
          }
        >
          <Flame className={cn('size-4', streakAtRisk && quizStreak > 0 ? 'text-ij-danger' : 'text-ij-warning')} aria-hidden />
          <strong className='font-bold tabular-nums text-ij-text'>{quizStreak}</strong>
          <span className='text-ij-text-muted'>jour{quizStreak > 1 ? 's' : ''} de série</span>
          {streakAtRisk && quizStreak > 0 ? <span className='font-semibold text-ij-danger'>à sauver</span> : null}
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
      {examLabel ? (
        <span className='inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-ij-border bg-ij-surface px-3.5 py-1.5 text-sm shadow-ij-soft'>
          <strong className='font-bold tabular-nums text-ij-text'>{examLabel}</strong>
          <span className='text-ij-text-muted'>8 janvier 2027</span>
        </span>
      ) : null}
    </>
  );

  const mobileBarItems = [
    { href: homeHref, label: 'Accueil', icon: <Home aria-hidden />, active: pathname === '/' || pathname === '/account' },
    { href: '/fondamentaux', label: 'Fondamentaux', icon: <BookOpen aria-hidden />, active: isActivePath(pathname, '/fondamentaux') },
    { href: '/entrainement/quiz', label: 'Quiz', icon: <Target aria-hidden />, active: isActivePath(pathname, '/entrainement') || isActivePath(pathname, '/quiz') },
    isLoggedIn
      ? { href: '/dashboard', label: 'Bilan', icon: <CheckCircle2 aria-hidden />, active: isActivePath(pathname, '/dashboard') }
      : { href: '/pricing', label: 'Tarifs', icon: <Scale aria-hidden />, active: isActivePath(pathname, '/pricing') },
  ];

  // contents : le wrapper ne doit pas borner la barre mobile sticky
  return (
    <div data-site-header className='contents'>
      {trialReminder ? (
        <TrialReminderBanner daysLeft={trialReminder.daysLeft} endsAtIso={trialReminder.endsAtIso} />
      ) : null}

      {/* ——— Sidebar desktop ——— */}
      <aside
        className='fixed inset-y-0 left-0 z-[60] hidden w-60 flex-col border-r border-ij-border bg-ij-surface lg:flex'
        aria-label='Navigation principale'
      >
        <div className='px-6 pb-2 pt-7'>
          <BrandWordmark href={homeHref} />
        </div>
        <nav className='min-h-0 flex-1 overflow-y-auto px-4 py-5' aria-label='Menu'>
          <div className='space-y-1'>
            <SideNavLink href={homeHref} label='Accueil' icon={<Home />} active={pathname === '/' || pathname === '/account'} />
            <SideNavLink href='/fondamentaux' label='Fondamentaux' icon={<BookOpen />} active={isActivePath(pathname, '/fondamentaux')} />
            <SideNavLink href='/infractions' label='Infractions' icon={<Layers />} active={isActivePath(pathname, '/infractions')} />
            <SideNavLink href='/enquetes' label='Enquêtes' icon={<Search />} active={isActivePath(pathname, '/enquetes')} />
          </div>

          <details className='group mt-2' open={isActivePath(pathname, '/epreuves')}>
            <summary className={cn(sideLink, 'cursor-pointer list-none [&::-webkit-details-marker]:hidden', isActivePath(pathname, '/epreuves') ? sideActive : sideInactive, focusRing)}>
              <Scale className='size-[18px] shrink-0' aria-hidden />
              Épreuves
              <ChevronDown className='ml-auto size-4 transition-transform group-open:rotate-180' aria-hidden />
            </summary>
            <div className='ml-9 space-y-0.5 py-1'>
              {SITE_HEADER_EPREUVES_LINKS.map((item) => (
                <Link key={item.href} href={item.href} className={cn('flex min-h-10 items-center rounded-lg px-3 py-2 text-sm text-ij-text-muted transition-colors hover:bg-ij-surface-2 hover:text-ij-text', focusRing)}>
                  {item.label}
                </Link>
              ))}
            </div>
          </details>

          <details className='group' open={isActivePath(pathname, '/entrainement') || isActivePath(pathname, '/quiz')}>
            <summary className={cn(sideLink, 'cursor-pointer list-none [&::-webkit-details-marker]:hidden', isActivePath(pathname, '/entrainement') || isActivePath(pathname, '/quiz') ? sideActive : sideInactive, focusRing)}>
              <Target className='size-[18px] shrink-0' aria-hidden />
              S&apos;entraîner
              <ChevronDown className='ml-auto size-4 transition-transform group-open:rotate-180' aria-hidden />
            </summary>
            <div className='ml-9 space-y-0.5 py-1'>
              {SITE_HEADER_ENTRAINER_LINKS.map((item) => (
                <Link key={item.href} href={item.href} className={cn('flex min-h-10 items-center rounded-lg px-3 py-2 text-sm text-ij-text-muted transition-colors hover:bg-ij-surface-2 hover:text-ij-text', focusRing)}>
                  {item.label}
                </Link>
              ))}
            </div>
          </details>

          {isLoggedIn ? (
            <div className='mt-5 space-y-1 border-t border-ij-border pt-5'>
              <SideNavLink href='/dashboard' label='Bilan' icon={<CheckCircle2 />} active={pathname === '/dashboard'} />
              <SideNavLink href='/dashboard/parcours' label='Mon parcours' icon={<Zap />} active={isActivePath(pathname, '/dashboard/parcours')} />
              <SideNavLink href='/dashboard/progression' label='Progression' icon={<Trophy />} active={isActivePath(pathname, '/dashboard/progression')} />
              <SideNavLink href='/account' label='Compte' icon={<User />} active={isActivePath(pathname, '/account')} />
            </div>
          ) : null}
          <div className='mt-5 space-y-1 border-t border-ij-border pt-5'>
            <SideNavLink href='/pricing' label='Tarifs' icon={<Scale />} active={isActivePath(pathname, '/pricing')} />
          </div>
        </nav>

        <div className='shrink-0 space-y-3 bg-ij-surface px-4 pb-6 pt-2'>
          {examLabel ? (
            <div className='rounded-2xl border border-ij-accent/25 bg-ij-accent-soft px-4 py-3.5'>
              <p className='font-ij-serif text-2xl font-bold leading-none text-ij-accent'>{examLabel}</p>
              <p className='mt-1.5 text-[13px] leading-snug text-ij-text-muted'>
                Écrits du 8 janvier 2027. Douze minutes par jour suffisent à avancer.
              </p>
            </div>
          ) : null}
          {!isPremium ? (
            <Link
              href='/pricing'
              className={cn('flex min-h-11 items-center justify-center rounded-xl bg-ij-accent px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90', focusRing)}
            >
              Premium · 4,99 €/mois
            </Link>
          ) : null}
          {isLoggedIn ? (
            <div className='flex items-center justify-between px-1'>
              <span className='text-sm font-medium text-ij-text-muted'>{isPremium ? 'Premium actif' : 'Compte gratuit'}</span>
              <AccountMenu signOut={signOut} />
            </div>
          ) : (
            <div className='flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-1 text-sm'>
              <Link href='/login' className={cn('inline-flex min-h-10 items-center rounded-md px-1 font-medium text-ij-text-muted transition-colors hover:text-ij-text', focusRing)}>
                Connexion
              </Link>
              <Link href='/inscription' className={cn('inline-flex min-h-10 items-center rounded-md px-1 font-semibold text-ij-accent hover:underline hover:underline-offset-4', focusRing)}>
                Commencer gratuitement
              </Link>
            </div>
          )}
        </div>
      </aside>

      {/* ——— En-tête état desktop (série / XP / J-) ——— */}
      <div className='fixed left-60 right-0 top-0 z-40 hidden h-14 items-center gap-2.5 bg-ij-bg/90 px-8 backdrop-blur lg:flex' role='group' aria-label='Votre état de préparation'>
        {pills}
        <div className='ml-auto'>
          {isLoggedIn ? (
            <AccountMenu signOut={signOut} />
          ) : (
            <Link href='/inscription' className={cn('inline-flex min-h-11 items-center rounded-xl bg-ij-accent px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90', focusRing)}>
              Commencer gratuitement
            </Link>
          )}
        </div>
      </div>

      {/* ——— Barre supérieure mobile ——— */}
      <header className='sticky top-0 z-[60] border-b border-ij-border bg-ij-surface/95 backdrop-blur lg:hidden' aria-label='Navigation principale'>
        <div className='flex items-center justify-between gap-3 px-4 pb-2 pt-3'>
          <BrandWordmark href={homeHref} />
          <div className='flex shrink-0 items-center gap-2'>
            {!isPremium ? (
              <Link href='/pricing' className={cn('inline-flex min-h-11 items-center rounded-full bg-ij-accent px-3.5 py-2 text-xs font-semibold text-white', focusRing)}>
                Premium
              </Link>
            ) : null}
            <button
              type='button'
              className={cn('inline-flex h-11 w-11 items-center justify-center rounded-xl text-ij-text-muted transition-colors hover:text-ij-text', focusRing)}
              aria-expanded={mobileOpen}
              aria-controls={mobileMenuId}
              onClick={() => setMobileOpen(true)}
              aria-label='Ouvrir le menu'
            >
              <Menu className='h-6 w-6' aria-hidden />
            </button>
          </div>
        </div>
        <div className='flex gap-2 overflow-x-auto px-4 pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden' role='group' aria-label='Votre état de préparation'>
          {pills}
          {!isLoggedIn ? (
            <Link href='/inscription' className={cn('inline-flex min-h-11 shrink-0 items-center rounded-full border border-ij-border bg-ij-surface px-3.5 py-1.5 text-sm font-semibold text-ij-accent shadow-ij-soft', focusRing)}>
              Essai 7 jours, sans carte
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
        <div className='grid grid-cols-5'>
          {mobileBarItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              aria-current={item.active ? 'page' : undefined}
              className={cn(
                'flex min-h-[3.25rem] flex-col items-center justify-center gap-0.5 rounded-2xl px-0.5 text-[10px] font-medium tracking-tight transition-colors [&>svg]:size-5',
                item.active ? 'bg-ij-accent-soft font-semibold text-ij-accent' : 'text-ij-text-muted hover:text-ij-text',
                focusRing,
              )}
            >
              {item.icon}
              <span className='max-w-full truncate'>{item.label}</span>
            </Link>
          ))}
          <button
            type='button'
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls={mobileMenuId}
            className={cn('flex min-h-[3.25rem] flex-col items-center justify-center gap-0.5 rounded-2xl px-0.5 text-[10px] font-medium tracking-tight text-ij-text-muted transition-colors hover:text-ij-text [&>svg]:size-5', focusRing)}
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
                <form action='/recherche' method='get' role='search' className='pb-3'>
                  <label htmlFor='menu-mobile-recherche' className='sr-only'>
                    Rechercher une infraction ou une fiche fondamentaux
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
                  { href: '/fondamentaux', label: 'Fondamentaux' },
                  { href: '/infractions', label: 'Infractions' },
                  { href: '/enquetes', label: 'Enquêtes' },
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
                <MobileAccordion title='Épreuves'>
                  {SITE_HEADER_EPREUVES_LINKS.map((item) => (
                    <Link key={item.href} href={item.href} className='flex min-h-11 items-center border-b border-ij-border py-2.5 pl-2 text-sm text-ij-text transition-colors hover:bg-ij-surface-2' onClick={() => setMobileOpen(false)}>
                      {item.label}
                    </Link>
                  ))}
                </MobileAccordion>
                <MobileAccordion title="S'entraîner">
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
                  <span className='text-xs font-medium text-ij-text-muted'>Essai 7 jours · 4,99 €/mois</span>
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
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className='border-b border-ij-border'>
      <button
        type='button'
        className='flex w-full items-center justify-between py-3 text-left text-sm font-semibold text-ij-text transition-colors hover:text-ij-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ij-accent/50'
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
