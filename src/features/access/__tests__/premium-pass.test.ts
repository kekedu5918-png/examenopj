import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { EXAM_OFFICIAL_DATE, getPremiumPassAccessUntil } from '@/constants/site';
import { isFullyRefunded, isPremiumPassActive } from '@/features/access/premium-pass';

const now = new Date('2026-12-19T12:00:00Z');

describe('Pass annuel premium', () => {
  it('actif et non expiré donne accès', () => {
    expect(
      isPremiumPassActive({ status: 'active', access_until: '2027-12-31T23:59:59+01:00' }, now),
    ).toBe(true);
  });

  it('expiré ne donne plus accès', () => {
    expect(isPremiumPassActive({ status: 'active', access_until: '2026-01-01T00:00:00Z' }, now)).toBe(false);
  });

  it('remboursé ne donne plus accès', () => {
    expect(
      isPremiumPassActive(
        { status: 'refunded', access_until: '2027-12-31T23:59:59+01:00', refunded_at: now.toISOString() },
        now,
      ),
    ).toBe(false);
    expect(
      isPremiumPassActive(
        { status: 'active', access_until: '2027-12-31T23:59:59+01:00', refunded_at: now.toISOString() },
        now,
      ),
    ).toBe(false);
  });

  it('12 mois glissants à partir de l’achat', () => {
    const bought = new Date('2026-12-19T12:00:00+01:00');
    const until = getPremiumPassAccessUntil(bought);
    expect(until.getFullYear()).toBe(2027);
    expect(until.getMonth()).toBe(11);
    expect(until.getDate()).toBe(19);
    expect(isPremiumPassActive({ status: 'active', access_until: until.toISOString() }, new Date('2027-12-18T12:00:00+01:00'))).toBe(true);
    expect(isPremiumPassActive({ status: 'active', access_until: until.toISOString() }, new Date('2027-12-20T12:00:00+01:00'))).toBe(false);
  });

  it('prochain examen daté le 8 janvier 2027', () => {
    expect(EXAM_OFFICIAL_DATE?.getFullYear()).toBe(2027);
    expect(EXAM_OFFICIAL_DATE?.getMonth()).toBe(0);
    expect(EXAM_OFFICIAL_DATE?.getDate()).toBe(8);
  });

  it('seul le remboursement intégral retire le droit', () => {
    expect(isFullyRefunded(4900, 4900)).toBe(true);
    expect(isFullyRefunded(4900, 1000)).toBe(false);
    expect(isFullyRefunded(0, 0)).toBe(false);
  });
});

describe('branchements webhook et mot de passe oublié', () => {
  const read = (path: string) => readFileSync(join(process.cwd(), path), 'utf8');

  it('le webhook traite paiement unique, remboursement et expiration', () => {
    const route = read('src/app/api/webhooks/route.ts');
    expect(route).toContain("'charge.refunded'");
    expect(route).toContain("'checkout.session.expired'");
    expect(route).toContain("checkoutSession.mode === 'payment'");
    expect(route).toContain('recordPremiumPassFromCheckout');
    expect(route).toContain('handleChargeRefunded');
  });

  it('le contrôle d’accès inclut le Pass', () => {
    expect(read('src/features/account/controllers/has-premium-access.ts')).toContain('getPremiumPass');
    expect(read('src/features/access/get-content-access.ts')).toContain('getPremiumPass');
  });

  it('le flux mot de passe oublié passe par le callback existant', () => {
    const form = read('src/app/(auth)/mot-de-passe-oublie/forgot-password-form.tsx');
    expect(form).toContain('resetPasswordForEmail');
    expect(form).toContain('/auth/callback?next=/reinitialiser-mot-de-passe');
    expect(form).toContain('Si un compte existe');
    expect(read('src/app/(auth)/login/login-form.tsx')).toContain('/mot-de-passe-oublie');
  });
});
