/**
 * Navigation principale — source unique des libellés (chantier 3, revue
 * générale 2026-12-23).
 *
 * Vocabulaire tranché : la destination `/fondamentaux` s'appelle
 * « Fondamentaux » partout (barre basse, sidebar, menu mobile, footer).
 * « Fiches » est écarté pour cette destination : les infractions sont
 * aussi des fiches (168), donc « Fiches » seul ne permettait pas de
 * distinguer les deux rubriques. « Fondamentaux » est en plus le titre
 * (H1) et l'URL de la page.
 *
 * Les anciennes listes parallèles (NAV_PREPARER_CHILDREN,
 * NAV_REFERENCES_CHILDREN, NAV_ENTRAINER_CHILDREN, NAV_COURS_CHILDREN,
 * NAV_EPREUVES_CHILDREN, NAV_ENTRAINEMENT_CHILDREN,
 * SITE_HEADER_INFRACTIONS_LINKS, SITE_HEADER_COURS_LINKS…) ont été
 * supprimées : elles n'étaient importées nulle part et portaient des
 * libellés divergents pour les mêmes destinations (« Fiches
 * fondamentaux », « Référentiel complet »…).
 */

export type NavDropdownItem = { readonly href: string; readonly label: string };

/** Destination fiches de cours : un seul libellé, « Fondamentaux ». */
export const NAV_FONDAMENTAUX_LINK: NavDropdownItem = { href: '/fondamentaux', label: 'Fondamentaux' } as const;

export const NAV_INFRACTIONS_LINK: NavDropdownItem = { href: '/infractions', label: 'Infractions' } as const;

export const NAV_PRIMARY_LINKS = [
  NAV_FONDAMENTAUX_LINK,
  NAV_INFRACTIONS_LINK,
  { href: '/enquetes', label: 'Enquêtes' },
  { href: '/epreuves', label: 'Épreuves' },
  { href: '/methodologie', label: 'Méthodologie' },
  { href: '/entrainement', label: 'Entraînement' },
] as const;

/**
 * Entrées principales du tiroir mobile, dans le même ordre que la
 * sidebar desktop. Les groupes Épreuves / S'entraîner et Tarifs
 * s'ajoutent dans le composant. Aucun doublon avec la barre basse :
 * le Quiz n'y figure pas (il vit dans « S'entraîner »), la barre basse
 * ne le répète plus.
 */
export const MOBILE_DRAWER_PRIMARY_LINKS: readonly NavDropdownItem[] = [
  NAV_FONDAMENTAUX_LINK,
  NAV_INFRACTIONS_LINK,
  { href: '/enquetes', label: 'Enquêtes' },
  { href: '/methodologie', label: 'Méthodologie' },
] as const;

export const SITE_HEADER_EPREUVES_LINKS: readonly NavDropdownItem[] = [
  { href: '/epreuves', label: "Vue d'ensemble" },
  { href: '/epreuves/epreuve-1', label: 'Épreuve 1' },
  { href: '/epreuves/epreuve-2', label: 'Épreuve 2' },
  { href: '/epreuves/epreuve-3', label: 'Épreuve 3' },
] as const;

export const SITE_HEADER_ENTRAINER_LINKS: readonly NavDropdownItem[] = [
  { href: '/entrainement', label: "Vue d'ensemble" },
  { href: '/entrainement/parcours/cadres-enquetes', label: 'Parcours cadres' },
  { href: '/entrainement/quiz', label: 'Quiz' },
  { href: '/entrainement/flashcards', label: 'Flashcards' },
  { href: '/entrainement/articulation', label: 'Articulation' },
  { href: '/entrainement/redaction-pv', label: 'Atelier PV' },
  { href: '/entrainement/examen-blanc', label: 'Examen blanc' },
  { href: '/entrainement/rapport-synthese', label: 'Rapport de synthèse' },
] as const;
