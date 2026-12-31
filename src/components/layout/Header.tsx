'use client';

import { FrequenceHeaderShell } from '@/components/layout/FrequenceHeader';

/**
 * Chrome global — Lot 3 bis « cohérence chrome » (2026-12-31).
 *
 * Kevin, après le Lot 3 : « il n'y a que la première page qui est noir.
 * Tout le reste ne suit pas. » L'en-tête FRÉQUENCE, monté au Lot 3 sur
 * l'accueil et le hub seuls, devient l'en-tête de TOUTES les routes :
 * marque, filet sérigraphie, « En service · Canal 01 », primaire gyro
 * unique — plus la navigation basse mobile et le bandeau de rappel
 * d'essai, portés par le même shell (`FrequenceHeaderShell`, qui lit
 * `/api/header-state` comme le faisait l'ancien chrome).
 *
 * L'ancien chrome H (`SiteHeaderClient` : sidebar bureau, barre
 * d'état série/XP/J-, tiroir mobile) n'est plus monté par le layout.
 * Le composant et ses tests restent dans l'arbre — ils documentent le
 * comportement historique et la parité des destinations ; les
 * réserves d'espace du body qui lui appartenaient sont cadrées par
 * `body:has([data-site-header])` dans globals.css.
 *
 * Le HTML public reste cacheable : le shell est rendu avec l'état
 * neutre (anonyme, identique pour tous), l'état personnalisé arrive
 * après chargement, sans décalage de mise en page (en-tête dans le
 * flux, barre basse fixe sur espace déjà réservé).
 */
export function Header() {
  return <FrequenceHeaderShell />;
}
