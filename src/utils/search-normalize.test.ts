import { describe, expect, it } from 'vitest';

import { normalizeForSearch } from '@/utils/search-normalize';

describe('normalizeForSearch', () => {
  it('trouve « séquestration » avec une requête sans accent', () => {
    expect(normalizeForSearch('L’enlèvement et la séquestration')).toContain(
      normalizeForSearch('sequestration'),
    );
  });

  it('trouve « stupéfiants » avec une requête sans accent', () => {
    expect(normalizeForSearch('Usage et trafic de stupéfiants')).toContain(
      normalizeForSearch('stupefiants'),
    );
  });

  it('conserve la recherche par article', () => {
    expect(normalizeForSearch('Art. 433-3 C.P.')).toContain(normalizeForSearch('433-3'));
    expect(normalizeForSearch('Art. 433-3-1 C.P.')).toContain(normalizeForSearch('433-3-1'));
  });

  it('réduit les espaces et ignore la casse', () => {
    expect(normalizeForSearch('  Menaces   de CRIME ')).toBe('menaces de crime');
  });
});
