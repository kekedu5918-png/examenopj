/**
 * Date ISO (YYYY-MM-DD) utilisée si `NEXT_PUBLIC_SITE_LAST_UPDATED_ISO` est absent.
 * En CI / Vercel : définir `NEXT_PUBLIC_SITE_LAST_UPDATED_ISO` au moment du build pour refléter la release.
 */
const FALLBACK_SITE_LAST_UPDATED_ISO = '2026-04-08';

export function getSiteLastUpdatedIso(): string {
  const env = process.env.NEXT_PUBLIC_SITE_LAST_UPDATED_ISO?.trim();
  if (env && /^\d{4}-\d{2}-\d{2}$/.test(env)) return env;
  return FALLBACK_SITE_LAST_UPDATED_ISO;
}

/** Libellé français pour le hero / footer (fuseau Europe/Paris). */
export function getSiteLastUpdatedLabel(): string {
  const iso = getSiteLastUpdatedIso();
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Paris',
  }).format(date);
}

/** @deprecated Utiliser `getSiteLastUpdatedIso()` pour les métadonnées dynamiques. */
export const SITE_LAST_UPDATED_ISO = FALLBACK_SITE_LAST_UPDATED_ISO;

/** Identité produit (unique source pour libellés UI / SEO / intégrations). */
export const APP_NAME = 'ExamenOPJ';
export const APP_TAGLINE = "Révisions pour l'examen OPJ";

/**
 * Session OPJ en cours de commercialisation.
 * La date officielle de l'examen 2027 n'est pas publiée : elle est fixée chaque
 * année par la commission compétente. Ne pas inventer de date.
 *
 * Pour réactiver les comptes à rebours quand la date officielle paraîtra,
 * renseigner uniquement `EXAM_OFFICIAL_DATE` ci-dessous (ex. new Date('2027-05-26T08:00:00+02:00')) :
 * tous les affichages J-x en dépendent.
 */
export const EXAM_YEAR = 2027;
export const EXAM_LABEL = 'Session 2027';
export const EXAM_DATE_NOTICE = 'Examen 2027 — date officielle à paraître';
export const EXAM_OFFICIAL_DATE: Date | null = null;
/** Alias historique : null tant que la date officielle 2027 n'est pas publiée. */
export const WRITTEN_EXAM_DATE: Date | null = EXAM_OFFICIAL_DATE;
export const ORAL_FIRST_SLOT_DATE: Date | null = null;
export const EXAM_DATE: Date | null = EXAM_OFFICIAL_DATE;
export const PROGRAM_VERSION = 'Programme officiel en vigueur';

/** Mots-clés SEO (page d’accueil / marque) — à enrichir avec vos requêtes Analytics Search Console. */
export const SEO_KEYWORDS = [
  'examen OPJ',
  'officier de police judiciaire',
  'révision OPJ 2027',
  'cours OPJ',
  'droit pénal police',
  'procédure pénale',
  'quiz OPJ',
  'préparation examen OPJ',
  'guide révision OPJ',
  'méthodologie examen OPJ',
] as const;
