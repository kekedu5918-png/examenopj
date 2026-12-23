'use client';

import { useEffect, useState } from 'react';

import { signOut } from '@/app/(auth)/auth-actions';
import type { HeaderState } from '@/components/layout/header-state';
import { NEUTRAL_HEADER_STATE, parseHeaderState } from '@/components/layout/header-state';
import { getDaysUntilExam } from '@/lib/exam-countdown';

import { SiteHeaderClient } from './SiteHeaderClient';

/**
 * Chrome global H : sidebar desktop, barre flottante mobile et en-tête
 * série / XP / J- examen.
 *
 * Depuis le lot « activation du cache » (2026-12-23), ce composant ne lit
 * plus la session côté serveur : le shell (logo, navigation, structure,
 * J- examen — donnée publique calculée depuis la date officielle) est
 * rendu avec l'état neutre, identique pour tous les visiteurs, donc
 * présent tel quel dans le HTML public cacheable des pages. Juste après
 * le chargement, l'état personnalisé du visiteur est récupéré depuis
 * `/api/header-state` (`private, no-store`) et appliqué : un utilisateur
 * connecté retrouve exactement les mêmes informations et liens
 * qu'avant (accueil compte, série, XP, Premium, rappel d'essai, menu
 * compte). L'espace de l'en-tête est réservé par la mise en page fixe /
 * sticky existante : l'arrivée de l'état personnalisé ne décale pas le
 * contenu, et aucun chiffre personnel n'est affiché avant son chargement.
 */
export function Header() {
  const [state, setState] = useState<HeaderState>(NEUTRAL_HEADER_STATE);
  const [daysUntilExam] = useState<number | null>(() => getDaysUntilExam());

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

  return (
    <SiteHeaderClient
      homeHref={state.homeHref}
      isLoggedIn={state.isLoggedIn}
      isPremium={state.isPremium}
      signOut={signOut}
      trialReminder={state.trialReminder}
      initialStreak={state.streak}
      initialXp={state.xp}
      daysUntilExam={daysUntilExam}
    />
  );
}
