export type PremiumPassStatus = 'active' | 'refunded' | 'expired';

export type PremiumPassLike = {
  status: string | null;
  access_until: string;
  refunded_at?: string | null;
};

/** Un Pass donne accès s'il est actif, non remboursé et non expiré. */
export function isPremiumPassActive(
  pass: PremiumPassLike | null | undefined,
  now: Date = new Date(),
): boolean {
  if (!pass || pass.status !== 'active' || pass.refunded_at) return false;
  const until = new Date(pass.access_until).getTime();
  return Number.isFinite(until) && until > now.getTime();
}

/** Remboursement intégral Stripe : seul cas qui retire le droit. */
export function isFullyRefunded(amount: number, amountRefunded: number): boolean {
  return amount > 0 && amountRefunded >= amount;
}
