import { describe, expect, it } from 'vitest';

import { getExamContext } from './exam-session';

/**
 * Chantier « date et phase unifiées » (audit du 2026-12-28, rubrique 5).
 *
 * Invariant verrouillé : TOUTES les surfaces (header, accueil, plan
 * hebdomadaire, dashboard, mission, écran de sortie) consomment ce
 * contexte unique. Une session juin choisie donne partout juin, le
 * même J-x et la même phase ; l'intensité « affutage » du plan
 * hebdomadaire (« aucune notion nouvelle ») ne coïncide JAMAIS avec
 * une phase Consolider de la mission.
 */

/** Midi UTC : même jour calendaire Europe/Paris que la date ISO donnée. */
const day = (isoDay: string) => new Date(`${isoDay}T12:00:00Z`);

describe('getExamContext — session de juin choisie', () => {
  it('au 28/12/2026 : J-155, phase Consolider, repère étiqueté partout', () => {
    const ctx = getExamContext('juin-2027', day('2026-12-28'));
    expect(ctx.id).toBe('juin-2027');
    expect(ctx.isPlanningAnchor).toBe(true);
    // Le défaut corrigé : le header affichait J-11 (janvier) à ce candidat.
    expect(ctx.signedDays).toBe(155);
    expect(ctx.phase).toBe('consolider');
    expect(ctx.phaseLabel).toBe('Consolider');
    expect(ctx.planPhase).toBe('lointaine');
    expect(ctx.shortLabel).toContain('Juin 2027');
    expect(ctx.shortLabel).toContain('repère');
    expect(ctx.displayLabel).toContain('jour officiel non communiqué');
    expect(ctx.displayLabel).toContain('repère de planification');
  });

  it('dernière semaine avant le repère : phase Simulations + affûtage, toujours étiqueté repère', () => {
    const ctx = getExamContext('juin-2027', day('2027-05-27'));
    expect(ctx.signedDays).toBe(5);
    expect(ctx.phase).toBe('simulations');
    expect(ctx.phaseLabel).toBe('Simulations');
    expect(ctx.planPhase).toBe('affutage');
    expect(ctx.isPlanningAnchor).toBe(true);
  });
});

describe('getExamContext — session de janvier choisie', () => {
  it('au 28/12/2026 : J-11, phase Consolider, plan en intensité « proche » — PAS d’affûtage', () => {
    const ctx = getExamContext('janvier-2027', day('2026-12-28'));
    expect(ctx.signedDays).toBe(11);
    expect(ctx.phase).toBe('consolider');
    // Le défaut corrigé : le plan hebdomadaire affichait « affutage —
    // aucune notion nouvelle » à J-11 pendant que la mission servait
    // une leçon nouvelle en phase Consolider.
    expect(ctx.planPhase).toBe('proche');
    expect(ctx.planPlafondMinutes).toBe(480);
    expect(ctx.shortLabel).toBe('8 janvier 2027');
  });

  it('à J-3 : phase Simulations et affûtage coïncident', () => {
    const ctx = getExamContext('janvier-2027', day('2027-01-05'));
    expect(ctx.signedDays).toBe(3);
    expect(ctx.phase).toBe('simulations');
    expect(ctx.planPhase).toBe('affutage');
  });

  it('jour J : Simulations, J-0', () => {
    const ctx = getExamContext('janvier-2027', day('2027-01-08'));
    expect(ctx.signedDays).toBe(0);
    expect(ctx.phase).toBe('simulations');
  });

  it('après l’épreuve : plus de phase', () => {
    const ctx = getExamContext('janvier-2027', day('2027-01-09'));
    expect(ctx.signedDays).toBe(-1);
    expect(ctx.phase).toBeNull();
    expect(ctx.phaseLabel).toBeNull();
  });
});

describe('getExamContext — défaut sans choix explicite', () => {
  it('en décembre 2026 : session de janvier (la plus proche non passée)', () => {
    const ctx = getExamContext(null, day('2026-12-28'));
    expect(ctx.id).toBe('janvier-2027');
    expect(ctx.isExplicitChoice).toBe(false);
    expect(ctx.signedDays).toBe(11);
  });

  it('en février 2027 : session de juin par défaut', () => {
    const ctx = getExamContext(null, day('2027-02-01'));
    expect(ctx.id).toBe('juin-2027');
    expect(ctx.phase).toBe('consolider');
    expect(ctx.signedDays).toBe(120);
  });
});

describe('getExamContext — invariant phase ⇔ plan, balayage complet', () => {
  it('affûtage ⟺ Simulations, sur toutes les sessions et une plage de 400 jours', () => {
    const start = day('2026-09-01').getTime();
    for (const choice of ['janvier-2027', 'juin-2027'] as const) {
      for (let i = 0; i < 400; i += 1) {
        const today = new Date(start + i * 86_400_000);
        const ctx = getExamContext(choice, today);
        if (ctx.phase !== null) {
          expect(
            ctx.planPhase === 'affutage',
            `${choice} au ${today.toISOString()} : plan=${ctx.planPhase} phase=${ctx.phase}`,
          ).toBe(ctx.phase === 'simulations');
          expect(['Consolider', 'Simulations']).toContain(ctx.phaseLabel);
        }
        // Le J-x du contexte est l'écart signé vers la date effective
        // de la session résolue — jamais une constante d'une autre session.
        expect(ctx.effectiveDate.getTime()).toBe(ctx.session.effectiveDate.getTime());
      }
    }
  });
});
