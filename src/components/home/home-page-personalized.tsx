'use client';

import { useEffect, useState } from 'react';

import { HERO_PLAYED_COOKIE } from '@/components/home/hero-intro';
import { HomePageClient, type HomePageClientProps, type HomeResume } from '@/components/home/home-page-client';

type StaticHomeProps = Omit<HomePageClientProps, 'resume' | 'heroIntroPlayed'>;

/**
 * Valide la réponse de `/api/home-state` avant de l'appliquer.
 * Toute réponse malformée est rejetée : l'accueil reste sur la vitrine
 * anonyme plutôt que d'afficher des données incohérentes (même
 * discipline que `parseHeaderState`).
 */
export function parseHomeResume(value: unknown): HomeResume | null {
  if (typeof value !== 'object' || value === null) return null;
  const resume = (value as { resume?: unknown }).resume;
  if (resume === null || resume === undefined) return null;
  if (typeof resume !== 'object') return null;
  const r = resume as Record<string, unknown>;
  const next = r.nextAction as Record<string, unknown> | null;
  if (!next || typeof next !== 'object') return null;
  if (
    typeof next.label !== 'string' ||
    typeof next.detail !== 'string' ||
    typeof next.href !== 'string' ||
    typeof next.ctaLabel !== 'string' ||
    typeof r.questsDone !== 'number' ||
    typeof r.questsTotal !== 'number' ||
    typeof r.dueToday !== 'number'
  ) {
    return null;
  }
  const weakest = r.weakestTheme as Record<string, unknown> | null;
  return {
    displayName: typeof r.displayName === 'string' ? r.displayName : null,
    // Boussole du jour J (Lot 1) : champs optionnels — une réponse
    // antérieure au lot (ou malformée sur ces seuls champs) retombe
    // sur `null`, jamais sur un rejet de tout l'état de reprise.
    compassLine: typeof r.compassLine === 'string' ? r.compassLine : null,
    missionDurationLabel:
      typeof r.missionDurationLabel === 'string' ? r.missionDurationLabel : null,
    nextAction: {
      label: next.label,
      detail: next.detail,
      href: next.href,
      ctaLabel: next.ctaLabel,
    },
    questsDone: r.questsDone,
    questsTotal: r.questsTotal,
    dueToday: r.dueToday,
    weakestTheme:
      weakest && typeof weakest.titre === 'string' && typeof weakest.bestPercent === 'number' && typeof weakest.href === 'string'
        ? { titre: weakest.titre, bestPercent: weakest.bestPercent, href: weakest.href }
        : null,
  };
}

/**
 * Accueil public (ISR) + personnalisation cliente (lot cap-9-2).
 *
 * Le HTML servi est la vitrine anonyme, identique pour tous et donc
 * cacheable. Après montage :
 * - le cookie `opj-hero-played` (posé côté client par
 *   `HomeHeroSessionMark`, aucun rapport avec la session) est lu dans
 *   le navigateur pour figer le hero déjà vu — il n'est plus lu par le
 *   serveur, ce qui forçait `cookies()` dans le rendu de `/` ;
 * - le bloc « Reprendre » du visiteur connecté arrive via
 *   `/api/home-state` (`private, no-store`), comme l'état de l'en-tête
 *   depuis le lot cache. Aucune donnée de session dans le HTML public.
 */
export function HomePagePersonalized(props: StaticHomeProps) {
  const [resume, setResume] = useState<HomeResume | null>(null);
  const [heroIntroPlayed, setHeroIntroPlayed] = useState(false);

  useEffect(() => {
    try {
      if (document.cookie.split('; ').some((c) => c.startsWith(`${HERO_PLAYED_COOKIE}=1`))) {
        setHeroIntroPlayed(true);
      }
    } catch {
      /* cookies illisibles : le hero rejoue son animation, sans casse */
    }

    let cancelled = false;
    fetch('/api/home-state', { cache: 'no-store', credentials: 'same-origin' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled) return;
        const parsed = parseHomeResume(data);
        if (parsed) setResume(parsed);
      })
      .catch(() => {
        /* état personnalisé indisponible : la vitrine anonyme reste */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return <HomePageClient {...props} resume={resume} heroIntroPlayed={heroIntroPlayed} />;
}
