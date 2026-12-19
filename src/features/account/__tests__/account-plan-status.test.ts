import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { buildAccountPlanStatus, PREMIUM_UNLOCKED_ITEMS } from '@/features/account/account-plan-status';

const now = new Date('2026-12-19T12:00:00+01:00');
const oldAccount = '2026-01-01T00:00:00Z'; // essai terminé depuis longtemps

describe('page compte — états de formule', () => {
  it('acheteur Pass : Pass actif avec date de fin, jamais « pas d’abonnement »', () => {
    const plan = buildAccountPlanStatus({
      pass: { access_until: '2027-12-19T12:00:00+01:00' },
      subscription: null,
      accountCreatedAt: oldAccount,
      now,
    });
    expect(plan.passActive).toBe(true);
    expect(plan.hasPaidAccess).toBe(true);
    expect(plan.lines).toHaveLength(1);
    expect(plan.lines[0].kind).toBe('pass');
    expect(plan.lines[0].title).toContain('Pass annuel actif');
    expect(plan.lines[0].detail).toContain('19 décembre 2027');
  });

  it('essai 7 jours : jours restants et date de fin', () => {
    const plan = buildAccountPlanStatus({
      pass: null,
      subscription: null,
      accountCreatedAt: '2026-12-17T12:00:00+01:00', // inscrit il y a 2 jours
      now,
    });
    expect(plan.trialActive).toBe(true);
    expect(plan.hasPaidAccess).toBe(false);
    expect(plan.lines).toHaveLength(1);
    expect(plan.lines[0].kind).toBe('trial');
    if (plan.lines[0].kind === 'trial') expect(plan.lines[0].daysLeft).toBe(5);
    expect(plan.lines[0].detail).toContain('5 jours');
  });

  it('abonnement mensuel actif avec prochaine échéance', () => {
    const plan = buildAccountPlanStatus({
      pass: null,
      subscription: {
        status: 'active',
        current_period_end: '2027-01-19T12:00:00+01:00',
        cancel_at_period_end: false,
      },
      accountCreatedAt: oldAccount,
      now,
    });
    expect(plan.subscriptionActive).toBe(true);
    expect(plan.lines[0].kind).toBe('subscription');
    expect(plan.lines[0].detail).toContain('4,99 €/mois');
    expect(plan.lines[0].detail).toContain('19 janvier 2027');
  });

  it('état combiné Pass + abonnement : les deux droits sont affichés', () => {
    const plan = buildAccountPlanStatus({
      pass: { access_until: '2027-12-19T12:00:00+01:00' },
      subscription: {
        status: 'active',
        current_period_end: '2027-01-19T12:00:00+01:00',
        cancel_at_period_end: true,
      },
      accountCreatedAt: '2026-12-18T12:00:00+01:00', // essai aussi en cours : masqué, déjà couvert
      now,
    });
    expect(plan.lines.map((l) => l.kind)).toEqual(['pass', 'subscription']);
    expect(plan.trialActive).toBe(false);
    expect(plan.lines[1].detail).toContain('résilié');
  });

  it('Pass expiré ou abonnement annulé : plan gratuit, aucune ligne', () => {
    const plan = buildAccountPlanStatus({
      pass: { access_until: '2026-06-01T00:00:00Z' },
      subscription: { status: 'canceled', current_period_end: null, cancel_at_period_end: false },
      accountCreatedAt: oldAccount,
      now,
    });
    expect(plan.lines).toEqual([]);
    expect(plan.hasPaidAccess).toBe(false);
  });

  it('confirmation après checkout : contenu débloqué listé sur la page compte', () => {
    expect(PREMIUM_UNLOCKED_ITEMS.length).toBeGreaterThanOrEqual(5);
    const page = readFileSync(join(process.cwd(), 'src/app/(account)/account/page.tsx'), 'utf8');
    expect(page).toContain("searchParams.checkout === 'success'");
    expect(page).toContain('Paiement confirmé');
    expect(page).toContain('PREMIUM_UNLOCKED_ITEMS');
    expect(page).toContain('getPremiumPass');
    expect(page).not.toContain('Vous n&apos;avez pas d&apos;abonnement actif');
  });
});
