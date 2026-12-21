import { describe, expect, it } from 'vitest';

import { genererPlanJournalier } from './plan-journalier';

describe('plan journalier daté (Europe/Paris)', () => {
  it('déroule la rotation jour/repos sur des dates réelles : micro en vacation, partiel au repos, sujet entier au grand repos en phase proche', () => {
    const plan = genererPlanJournalier({
      startDay: '2026-12-21', // lundi
      nombreJours: 4,
      cycle: 'jour-repos',
      phase: 'proche',
      plafondMinutes: 480,
    });
    expect(plan.jours.map((j) => j.date)).toEqual(['2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24']);
    expect(plan.jours.map((j) => j.format)).toEqual(['micro', 'micro', 'partiel', 'sujet-entier']);
    expect(plan.jours[0].label).toContain('lundi');
    expect(plan.jours.every((j) => j.dureeMinutes <= 240)).toBe(true);
  });

  it('phase lointaine : aucun sujet entier, partiel long au grand repos', () => {
    const plan = genererPlanJournalier({
      startDay: '2026-12-21',
      nombreJours: 8,
      cycle: 'jour-repos',
      phase: 'lointaine',
      plafondMinutes: 240,
    });
    expect(plan.jours.some((j) => j.format === 'sujet-entier')).toBe(false);
  });

  it('plafond hebdomadaire respecté par semaine calendaire, rétrogradation signalée', () => {
    const plan = genererPlanJournalier({
      startDay: '2026-12-21',
      nombreJours: 14,
      cycle: 'jour-repos',
      phase: 'proche',
      plafondMinutes: 300,
    });
    for (const s of plan.semaines) {
      expect(s.totalMinutes).toBeLessThanOrEqual(s.plafondMinutes);
    }
    expect(plan.jours.some((j) => j.plafonnee)).toBe(true);
    // Le repos protégé et les micros ne sont jamais supprimés.
    expect(plan.jours.filter((j) => j.type === 'vacation').every((j) => j.format === 'micro')).toBe(true);
  });

  it('cycle de nuit : la 3e vacation consécutive devient un repos protégé à 0 min', () => {
    const plan = genererPlanJournalier({
      startDay: '2026-12-21',
      nombreJours: 6,
      cycle: 'nuit',
      phase: 'intermediaire',
      plafondMinutes: 360,
    });
    expect(plan.jours[2]).toMatchObject({ type: 'repos-protege', format: 'repos', dureeMinutes: 0 });
    expect(plan.jours[0].dureeMinutes).toBe(10);
  });

  it('cycle administratif : semaine du lundi au vendredi, partiel le samedi, grand repos le dimanche', () => {
    const plan = genererPlanJournalier({
      startDay: '2026-12-21', // lundi
      nombreJours: 7,
      cycle: 'administratif',
      phase: 'proche',
      plafondMinutes: 480,
    });
    expect(plan.jours.map((j) => j.type)).toEqual([
      'vacation',
      'vacation',
      'vacation',
      'vacation',
      'vacation',
      'repos-1',
      'grand-repos',
    ]);
    expect(plan.semaines).toHaveLength(1);
    expect(plan.semaines[0].semaineDebut).toBe('2026-12-21');
  });
});
