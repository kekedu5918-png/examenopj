/**
 * Date ISO (YYYY-MM-DD) utilisée si `NEXT_PUBLIC_SITE_LAST_UPDATED_ISO` est absent.
 * En CI / Vercel : définir `NEXT_PUBLIC_SITE_LAST_UPDATED_ISO` au moment du build pour refléter la release.
 * À défaut, date de la dernière release connue (lot cache + revue générale du
 * 2026-12-23) — à avancer à chaque release si la variable n'est pas définie.
 * (Le « © » du pied de page, lui, est déjà dynamique : année courante calculée.)
 */
const FALLBACK_SITE_LAST_UPDATED_ISO = '2026-12-23';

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
 * Sessions OPJ 2027 confirmées par Kevin : examen le 8 janvier 2027,
 * puis un second examen en juin 2027 (jour précis non communiqué).
 * Le compte à rebours vise la prochaine échéance datée, le 8 janvier 2027.
 */
export const EXAM_YEAR = 2027;
export const EXAM_LABEL = 'Session 2027';
export const EXAM_DATE_NOTICE = 'Examens 2027 — 8 janvier et juin';
export const EXAM_OFFICIAL_DATE: Date | null = new Date('2027-01-08T08:00:00+01:00');
export const EXAM_SECOND_SESSION_LABEL = 'juin 2027';

/**
 * Pass annuel : 12 mois glissants à partir de l'achat, renouvelable par
 * nouvel achat. Couvre les deux examens 2027 pour un achat dès maintenant.
 */
export function getPremiumPassAccessUntil(purchasedAt: Date = new Date()): Date {
  const until = new Date(purchasedAt);
  until.setFullYear(until.getFullYear() + 1);
  return until;
}

/** Alias historiques : prochaine échéance datée, le 8 janvier 2027. */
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
