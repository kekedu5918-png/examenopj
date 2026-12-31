'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

import type { HeaderState } from '@/components/layout/header-state';
import { NEUTRAL_HEADER_STATE, parseHeaderState } from '@/components/layout/header-state';

import { FrequenceBottomNav } from './FrequenceBottomNav';
import { FrequenceBrandLockup, FrequenceSerigraphie } from './FrequenceMark';
import { TrialReminderBanner } from './TrialReminderBanner';

export type FrequenceNavItem = { href: string; label: string };

/**
 * En-tête FRÉQUENCE (Lot 1 de la refonte, 2026-12-30) — monté sur
 * l'accueil et le hub au Lot 3, puis sur TOUTES les routes au Lot 3 bis
 * (cohérence chrome) via `Header.tsx`.
 *
 * Invariants du système : filet sérigraphie en tête, barre 56 px sur
 * N1, mention radio « En service · Canal 01 », et exactement UNE action
 * primaire (gyro, texte encre) par écran — deux primaires = défaut.
 */
export function FrequenceHeader({
  homeHref,
  isLoggedIn,
  primaryHref,
  primaryLabel,
  primaryDisabled = false,
  navItems = [],
}: {
  homeHref: string;
  isLoggedIn: boolean;
  primaryHref: string;
  primaryLabel: string;
  primaryDisabled?: boolean;
  navItems?: FrequenceNavItem[];
}) {
  return (
    <header data-frequence-header data-logged-in={isLoggedIn}>
      <FrequenceSerigraphie />
      <div className='flex h-14 items-center gap-4 border-b border-fq-line/10 bg-fq-n1 px-4 sm:px-6'>
        <FrequenceBrandLockup href={homeHref} />

        <p className='fq-mono ml-2 hidden items-center gap-2 text-[10px] text-fq-text-2 md:flex'>
          <span aria-hidden className='inline-block h-1.5 w-1.5 rounded-full bg-fq-gyro' />
          En service · Canal 01
        </p>

        {navItems.length > 0 ? (
          <nav aria-label='Navigation principale' className='ml-auto hidden items-center gap-1 lg:flex'>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className='flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-fq-text-2'
              >
                {item.label}
              </Link>
            ))}
          </nav>
        ) : null}

        {/* Une seule action primaire par écran. */}
        {primaryDisabled ? (
          <button
            type='button'
            disabled
            className={`fq-btn-primary min-h-11 px-4 text-sm ${navItems.length > 0 ? 'lg:ml-2' : 'ml-auto'}`}
          >
            {primaryLabel}
          </button>
        ) : (
          <Link
            href={primaryHref}
            className={`fq-btn-primary min-h-11 px-4 text-sm ${navItems.length > 0 ? 'lg:ml-2' : 'ml-auto'}`}
          >
            {primaryLabel}
          </Link>
        )}
      </div>
    </header>
  );
}

const FREQUENCE_NAV_ITEMS: FrequenceNavItem[] = [
  { href: '/infractions', label: 'Infractions' },
  { href: '/fondamentaux', label: 'Fondamentaux' },
  { href: '/entrainement/quiz', label: 'Quiz' },
  { href: '/entrainement/flashcards', label: 'Flashcards' },
];

/**
 * Shell client de l'en-tête FRÉQUENCE : même patron de lecture d'état
 * que l'ancien `Header.tsx` — rendu d'abord avec l'état neutre
 * (anonyme, donc cacheable), puis application de l'état personnalisé
 * lu sur `/api/header-state` (`private, no-store`). Primaire anonyme :
 * « Prendre le service » vers le quiz ; connecté : « Reprendre » vers
 * l'accueil du compte.
 *
 * Lot 3 bis (chrome global) : le shell porte aussi les deux autres
 * pièces du chrome que l'ancien en-tête H fournissait — le bandeau de
 * rappel d'essai (même état, mêmes conditions d'affichage) et la
 * navigation basse mobile (`FrequenceBottomNav`). Connecté, la
 * navigation gagne l'entrée « Compte » : la déconnexion vit sur la
 * page compte elle-même (voir `SignOutButton`).
 */
export function FrequenceHeaderShell() {
  const [state, setState] = useState<HeaderState>(NEUTRAL_HEADER_STATE);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/header-state', { cache: 'no-store', credentials: 'same-origin' })
      .then((res) => (res.ok ? res.json() : null))
      .then((json: unknown) => {
        if (cancelled) return;
        const parsed = parseHeaderState(json);
        if (parsed) setState(parsed);
      })
      .catch(() => {
        // Échec de lecture : l'en-tête reste neutre (anonyme), aucun
        // chiffre inventé, la navigation publique reste pleinement utile.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const navItems = state.isLoggedIn
    ? [...FREQUENCE_NAV_ITEMS, { href: '/account', label: 'Compte' }]
    : FREQUENCE_NAV_ITEMS;

  return (
    <>
      {state.trialReminder ? (
        <div data-fq-trial-slot>
          <TrialReminderBanner daysLeft={state.trialReminder.daysLeft} endsAtIso={state.trialReminder.endsAtIso} />
        </div>
      ) : null}
      <FrequenceHeader
        homeHref={state.homeHref}
        isLoggedIn={state.isLoggedIn}
        primaryHref={state.isLoggedIn ? state.homeHref : '/entrainement/quiz'}
        primaryLabel={state.isLoggedIn ? 'Reprendre' : 'Prendre le service'}
        navItems={navItems}
      />
      <FrequenceBottomNav homeHref={state.homeHref} />
    </>
  );
}
