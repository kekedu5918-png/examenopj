'use client';

import { useEffect } from 'react';

import { HERO_PLAYED_COOKIE } from '@/components/home/hero-intro';

/**
 * Marque l'animation d'ouverture de l'accueil comme jouée pour la session.
 * Le cookie (session, sans Max-Age) est posé après le premier affichage ;
 * les chargements suivants de la même session sont rendus côté serveur
 * avec la classe `home-hero-static` : aucun rejeu, aucun flash.
 * Si les cookies sont bloqués, l'animation rejoue — dégradation douce.
 */
export function HomeHeroSessionMark() {
  useEffect(() => {
    if (!document.cookie.split('; ').some((c) => c.startsWith(`${HERO_PLAYED_COOKIE}=`))) {
      document.cookie = `${HERO_PLAYED_COOKIE}=1; path=/; SameSite=Lax`;
    }
  }, []);
  return null;
}
