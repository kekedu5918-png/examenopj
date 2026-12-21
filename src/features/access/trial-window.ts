/** Durée d’accès « tout débloqué » après inscription (sans abonnement Stripe). */
export const TRIAL_DAYS = 7;

/**
 * Affiche le bandeau de rappel quand il reste au plus ce nombre de jours (inclus)
 * avant la fin de l’essai (ex. 2 → rappel à J-2 et J-1).
 */
export const TRIAL_REMINDER_WITHIN_DAYS = 2;

const MS_PER_DAY = 86400000;

function msDays(d: number) {
  return d * MS_PER_DAY;
}

/** Fin de la période d’essai (7 jours après le démarrage de l’essai). */
export function getTrialEndsAt(createdAt: string): Date | null {
  const created = new Date(createdAt);
  if (Number.isNaN(created.getTime())) return null;
  return new Date(created.getTime() + msDays(TRIAL_DAYS));
}

/**
 * Début de l’essai d’inscription : la confirmation du compte, pas sa
 * création. Pour l’inscription e-mail, Supabase renseigne
 * `email_confirmed_at` au clic sur le lien de confirmation — l’horloge
 * des 7 jours démarre donc à ce moment-là, jamais pendant l’attente de
 * l’e-mail. Pour Google (compte confirmé dès l’inscription) et les
 * comptes sans confirmation e-mail, `email_confirmed_at` coïncide avec
 * la création ou reste absent : on retombe alors sur `created_at`.
 * Un compte e-mail non confirmé n’a de toute façon aucune session,
 * donc aucun accès d’essai avant confirmation.
 */
export function getTrialStartAt(
  user:
    | { email_confirmed_at?: string | null; created_at?: string | null }
    | null
    | undefined,
): string | null {
  if (!user) return null;
  return user.email_confirmed_at ?? user.created_at ?? null;
}

/** L’utilisateur est encore dans les 7 jours gratuits complets (hors abonnement). */
export function isUserInSignupTrialPeriod(
  createdAt: string | null | undefined,
  now: Date = new Date(),
): boolean {
  if (!createdAt) return false;
  const ends = getTrialEndsAt(createdAt);
  if (!ends) return false;
  return now.getTime() < ends.getTime();
}

/** État de l'essai d'inscription pour la page compte : actif, jours restants, date de fin. */
export function getTrialStatus(
  createdAt: string | null | undefined,
  now: Date = new Date(),
): { active: boolean; daysLeft: number; endsAt: Date } | null {
  if (!createdAt) return null;
  const endsAt = getTrialEndsAt(createdAt);
  if (!endsAt) return null;
  const msLeft = endsAt.getTime() - now.getTime();
  if (msLeft <= 0) return { active: false, daysLeft: 0, endsAt };
  return { active: true, daysLeft: Math.ceil(msLeft / MS_PER_DAY), endsAt };
}

/**
 * Données pour le rappel « fin d’essai proche » (premium Stripe exclu : géré par l’appelant).
 * `null` si pas dans la fenêtre de rappel ou essai déjà terminé.
 */
export function getTrialEndingReminder(
  createdAt: string | null | undefined
): { daysLeft: number; endsAtIso: string } | null {
  if (!createdAt) return null;
  const ends = getTrialEndsAt(createdAt);
  if (!ends) return null;
  const msLeft = ends.getTime() - Date.now();
  if (msLeft <= 0) return null;
  const daysLeft = Math.ceil(msLeft / MS_PER_DAY);
  if (daysLeft > TRIAL_REMINDER_WITHIN_DAYS) return null;
  return { daysLeft, endsAtIso: ends.toISOString() };
}
