import { getTrialStatus } from '@/features/access/trial-window';

/**
 * État « Votre formule » de la page compte, calculé à partir des trois droits
 * possibles : Pass annuel (achat unique), abonnement mensuel Stripe, essai
 * gratuit de 7 jours à l'inscription. Fonction pure et testée : un acheteur
 * Pass ne doit jamais lire « Vous n'avez pas d'abonnement actif ».
 */

export type AccountPlanLine =
  | { kind: 'pass'; title: string; detail: string; accessUntilIso: string }
  | { kind: 'subscription'; title: string; detail: string; currentPeriodEndIso: string | null }
  | { kind: 'trial'; title: string; detail: string; daysLeft: number; endsAtIso: string };

export type AccountPlanStatus = {
  lines: AccountPlanLine[];
  hasPaidAccess: boolean;
  passActive: boolean;
  subscriptionActive: boolean;
  trialActive: boolean;
};

export type AccountPlanInput = {
  pass: { access_until: string } | null | undefined;
  subscription:
    | {
        status: string | null;
        current_period_end: string | null;
        cancel_at_period_end: boolean | null;
      }
    | null
    | undefined;
  accountCreatedAt: string | null | undefined;
  now?: Date;
};

export function formatFrDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Paris',
  }).format(d);
}

export function buildAccountPlanStatus(input: AccountPlanInput): AccountPlanStatus {
  const now = input.now ?? new Date();
  const lines: AccountPlanLine[] = [];

  const passActive = !!input.pass && new Date(input.pass.access_until).getTime() > now.getTime();
  if (passActive && input.pass) {
    lines.push({
      kind: 'pass',
      title: 'Pass annuel actif',
      detail: `Accès Premium complet jusqu’au ${formatFrDate(input.pass.access_until)} (12 mois à partir de l’achat, sans renouvellement automatique).`,
      accessUntilIso: input.pass.access_until,
    });
  }

  const subscriptionActive =
    !!input.subscription && ['trialing', 'active'].includes(input.subscription.status ?? '');
  if (subscriptionActive && input.subscription) {
    const end = input.subscription.current_period_end;
    const detail = input.subscription.cancel_at_period_end
      ? `Abonnement mensuel 4,99 €/mois, résilié : accès conservé jusqu’au ${end ? formatFrDate(end) : 'terme de la période en cours'}.`
      : `Abonnement mensuel 4,99 €/mois, sans engagement${end ? `, prochaine échéance le ${formatFrDate(end)}` : ''}.`;
    lines.push({
      kind: 'subscription',
      title: 'Abonnement Premium mensuel actif',
      detail,
      currentPeriodEndIso: end,
    });
  }

  // L'essai n'est affiché que s'il est le seul droit : avec un Pass ou un
  // abonnement, l'accès est déjà couvert au-delà des 7 jours.
  const trial = getTrialStatus(input.accountCreatedAt, now);
  const trialActive = !!trial?.active && !passActive && !subscriptionActive;
  if (trialActive && trial) {
    lines.push({
      kind: 'trial',
      title: 'Essai gratuit en cours',
      detail: `Accès Premium complet offert à l’inscription : plus que ${trial.daysLeft} jour${trial.daysLeft > 1 ? 's' : ''} (jusqu’au ${formatFrDate(trial.endsAt.toISOString())}), puis plan gratuit sauf souscription.`,
      daysLeft: trial.daysLeft,
      endsAtIso: trial.endsAt.toISOString(),
    });
  }

  return {
    lines,
    hasPaidAccess: passActive || subscriptionActive,
    passActive,
    subscriptionActive,
    trialActive,
  };
}

/** Contenu débloqué par le Premium, affiché dans la confirmation après checkout. */
export const PREMIUM_UNLOCKED_ITEMS = [
  'Référentiel complet des 164 infractions, mode Par cœur mot pour mot',
  '9 enquêtes Premium d’entraînement (Bravo corrigée, 8 scénarios guidés) + examen blanc chronométré',
  'Quiz illimité + statistiques de progression',
  'Flashcards avec répétition espacée',
  'Modèles de PV et sujets d’entraînement corrigés',
  'Articulation interactive et rapport de synthèse type examen',
] as const;
