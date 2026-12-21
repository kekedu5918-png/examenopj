import { describe, expect, it } from 'vitest';

import {
  appendDiagnosticEntry,
  DIAGNOSTIC_HISTORY_MAX,
  diagnosticEvolution,
  type DiagnosticHistoryEntry,
  parseDiagnosticHistoryPayload,
  sanitizeDiagnosticHistory,
} from './diagnostic-history';

const entry = (day: string, c: number, m: number, t: number): DiagnosticHistoryEntry => ({
  completedAt: `${day}T10:00:00.000Z`,
  parisDay: day,
  profil: { connaissances: c, methode: m, temps: t },
  etapeRecommandee: 2,
});

describe('historique du diagnostic (local, sur cet appareil)', () => {
  it('parse un payload valide et rejette les entrées corrompues sans rien inventer', () => {
    const raw = JSON.stringify({
      v: 1,
      entries: [entry('2026-12-01', 0.5, 0.4, 0.6), { completedAt: 'x' }, entry('2026-12-10', 0.7, 0.6, 0.8)],
    });
    const parsed = parseDiagnosticHistoryPayload(raw);
    expect(parsed.entries).toHaveLength(2);
    expect(parsed.entries[0].parisDay).toBe('2026-12-01');
    expect(parseDiagnosticHistoryPayload('pas du json')).toEqual({ v: 1, entries: [] });
    expect(parseDiagnosticHistoryPayload(null)).toEqual({ v: 1, entries: [] });
    expect(sanitizeDiagnosticHistory([{ profil: { connaissances: 2, methode: 0, temps: 0 } }])).toEqual([]);
  });

  it('append trie chronologiquement et plafonne au maximum conservé', () => {
    let entries: DiagnosticHistoryEntry[] = [];
    for (let i = 0; i < DIAGNOSTIC_HISTORY_MAX + 5; i += 1) {
      const day = `2026-11-${String(i + 1).padStart(2, '0')}`;
      entries = appendDiagnosticEntry(entries, entry(day, 0.5, 0.5, 0.5));
    }
    expect(entries).toHaveLength(DIAGNOSTIC_HISTORY_MAX);
    expect(entries[0].parisDay).toBe('2026-11-06');
  });

  it('évolution : null avec moins de deux entrées réelles, deltas signés sinon', () => {
    expect(diagnosticEvolution([])).toBeNull();
    expect(diagnosticEvolution([entry('2026-12-01', 0.5, 0.5, 0.5)])).toBeNull();
    const evo = diagnosticEvolution([
      entry('2026-12-01', 0.4, 0.6, 0.5),
      entry('2026-12-15', 0.7, 0.5, 0.9),
    ]);
    expect(evo?.count).toBe(2);
    expect(evo?.delta.connaissances).toBeCloseTo(0.3);
    expect(evo?.delta.methode).toBeCloseTo(-0.1);
    expect(evo?.delta.temps).toBeCloseTo(0.4);
  });
});
