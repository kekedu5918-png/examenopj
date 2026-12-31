'use client';

import { useState } from 'react';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

import { signOut } from '@/app/(auth)/auth-actions';
import { useExamSession } from '@/components/account/ExamSessionPicker';
import { FrequenceHeaderShell } from '@/components/layout/FrequenceHeader';
import type { HeaderState } from '@/components/layout/header-state';
import { NEUTRAL_HEADER_STATE, parseHeaderState } from '@/components/layout/header-state';
import { examContextForResolved } from '@/lib/exam-session';

import { SiteHeaderClient } from './SiteHeaderClient';

/**
 * Surfaces basculées FRÉQUENCE (refonte, par lots) : l'en-tête
 * FRÉQUENCE du Lot 1 y remplace le chrome H — marque, point
 * « en service · Canal 01 », un seul primaire. Lot 3 : l'accueil et
 * le hub d'entraînement. Les lots surfaces suivants (5, 7)
 * étendront cette liste au fil de leur bascule ; partout ailleurs,
 * le chrome H reste seul maître à bord.
 */
const FREQUENCE_HEADER_ROUTES = new Set(['/', '/entrainement']);

/**
 * Chrome global H : sidebar desktop, barre flottante mobile et en-tête
 * série / XP / J- examen.
 *
 * Depuis le lot « activation du cache » (2026-12-23), ce composant ne lit
 * plus la session côté serveur : le shell (logo, navigation, structure)
 * est rendu avec l'état neutre, identique pour tous les visiteurs, donc
 * présent tel quel dans le HTML public cacheable des pages. Juste après
 * le chargement, l'état personnalisé du visiteur est récupéré depuis
 * `/api/header-state` (`private, no-store`) et appliqué : un utilisateur
 * connecté retrouve exactement les mêmes informations et liens
 * qu'avant (accueil compte, série, XP, Premium, rappel d'essai, menu
 * compte). L'espace de l'en-tête est réservé par la mise en page fixe /
 * sticky existante : l'arrivée de l'état personnalisé ne décale pas le
 * contenu, et aucun chiffre personnel n'est affiché avant son chargement.
 *
 * Le J- examen suit la MÊME règle depuis le chantier « date et phase
 * unifiées » (2026-12-28) : il est calculé côté client depuis la session
 * visée par le candidat (`useExamSession` → `examContextForResolved`,
 * source unique `exam-session.ts`) — jamais depuis la constante janvier.
 * Un candidat de juin voit donc son J-155 et la mention du repère de
 * planification, pas le J-11 de la session de janvier.
 */
export function Header() {
  const pathname = usePathname();
  const isFrequenceRoute = pathname !== null && FREQUENCE_HEADER_ROUTES.has(pathname);
  const [state, setState] = useState<HeaderState>(NEUTRAL_HEADER_STATE);
  const { resolved, loaded } = useExamSession();
  const examContext = examContextForResolved(resolved, new Date());
  // Pilule masquée tant que le choix n'est pas lu (aucun J- janvier
  // « par défaut » affiché à tort) et une fois l'échéance passée.
  const daysUntilExam =
    loaded && examContext.signedDays !== null && examContext.signedDays >= 0
      ? examContext.signedDays
      : null;

  useEffect(() => {
    // Sur les surfaces FRÉQUENCE, c'est le shell FRÉQUENCE qui lit
    // l'état d'en-tête : ne pas doubler la requête.
    if (isFrequenceRoute) return;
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
  }, [isFrequenceRoute]);

  if (isFrequenceRoute) {
    return <FrequenceHeaderShell />;
  }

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
      examSessionLabel={examContext.shortLabel}
      examSessionIsPlanningAnchor={examContext.isPlanningAnchor}
    />
  );
}
