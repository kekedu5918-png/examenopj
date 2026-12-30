'use client';

import { useEffect, useState } from 'react';

import { HERO_PLAYED_COOKIE } from '@/components/home/hero-intro';
import { HomePageClient, type HomePageClientProps, type HomeResume } from '@/components/home/home-page-client';
import { parseHomeResume } from '@/lib/home-resume-parse';

type StaticHomeProps = Omit<HomePageClientProps, 'resume' | 'heroIntroPlayed'>;

// Le parseur de l'état de reprise vit dans `@/lib/home-resume-parse`
// (extrait au lot « hub en récit d'usage », 2026-12-29) : il est
// partagé avec le hub /entrainement. Réexporté ici pour les imports
// existants.
export { parseHomeResume };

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
