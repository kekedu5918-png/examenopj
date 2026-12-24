'use client';

import { useEffect } from 'react';

import { HERO_PLAYED_COOKIE } from '@/components/home/hero-intro';

/**
 * Marque l'animation d'ouverture de l'accueil comme jouée pour la session.
 * Le cookie (session, sans Max-Age) est posé après le premier affichage ;
 * les chargements suivants de la même session figent le hero via la
 * classe `home-hero-static` : aucun rejeu, aucun flash.
 * Si les cookies sont bloqués, l'animation rejoue — dégradation douce.
 *
 * Pose différée (setTimeout 0) : les effets des enfants s'exécutent avant
 * ceux du parent ; sans ce différé, `HomePagePersonalized` — qui lit ce
 * cookie dans son propre effet pour décider du hero statique — lirait le
 * cookie posé à l'instant par ce composant et figerait le hero dès la
 * première visite, supprimant l'animation qu'il vient de jouer
 * (régression du lot ISR cap-9, prouvée par sonde Playwright le
 * 2026-12-24 : animationName « none » et classe home-hero-static à
 * +300 ms sur une première visite sans cookie).
 */
export function HomeHeroSessionMark() {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!document.cookie.split('; ').some((c) => c.startsWith(`${HERO_PLAYED_COOKIE}=`))) {
        document.cookie = `${HERO_PLAYED_COOKIE}=1; path=/; SameSite=Lax`;
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  return null;
}
