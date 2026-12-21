import { describe, expect, it } from 'vitest';

import {
  getTrialStartAt,
  getTrialStatus,
  isUserInSignupTrialPeriod,
} from '@/features/access/trial-window';

/**
 * Lot P0 parcours (2026-12-20) : les 7 jours d’essai démarrent à la
 * confirmation du compte (`email_confirmed_at`), pas à sa création.
 * Un inscrit e-mail qui met 3 jours à cliquer sur le lien de
 * confirmation ne doit perdre aucun jour d’essai.
 */
describe('trial-window — démarrage à la confirmation', () => {
  const now = new Date('2026-12-20T12:00:00Z');

  it('préfère email_confirmed_at à created_at', () => {
    expect(
      getTrialStartAt({
        created_at: '2026-12-10T12:00:00Z',
        email_confirmed_at: '2026-12-19T12:00:00Z',
      }),
    ).toBe('2026-12-19T12:00:00Z');
  });

  it('retombe sur created_at sans confirmation renseignée (Google, confirmation désactivée)', () => {
    expect(getTrialStartAt({ created_at: '2026-12-19T12:00:00Z', email_confirmed_at: null })).toBe(
      '2026-12-19T12:00:00Z',
    );
    expect(getTrialStartAt({ created_at: '2026-12-19T12:00:00Z' })).toBe('2026-12-19T12:00:00Z');
    expect(getTrialStartAt(null)).toBeNull();
    expect(getTrialStartAt(undefined)).toBeNull();
  });

  it('compte créé il y a 10 jours mais confirmé hier : essai toujours actif', () => {
    const start = getTrialStartAt({
      created_at: '2026-12-10T12:00:00Z',
      email_confirmed_at: '2026-12-19T12:00:00Z',
    });
    expect(isUserInSignupTrialPeriod(start, now)).toBe(true);
    const status = getTrialStatus(start, now);
    expect(status?.active).toBe(true);
    expect(status?.daysLeft).toBe(6);
  });

  it('confirmé il y a plus de 7 jours : essai terminé', () => {
    const start = getTrialStartAt({
      created_at: '2026-12-01T12:00:00Z',
      email_confirmed_at: '2026-12-12T12:00:00Z',
    });
    expect(isUserInSignupTrialPeriod(start, now)).toBe(false);
  });
});
