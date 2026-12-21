/** @vitest-environment jsdom */

import { afterEach, describe, expect, it } from 'vitest';

import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { cleanup, render } from '@testing-library/react';

import { PeinesAggravantesList } from './PeinesAggravantesList';

/**
 * P0 ré-audit 2026-12-20 : peines tronquées mobile (span `shrink-0` de
 * 427-594 px dans une carte de 358 px). Scan des 168 fiches : 447 peines,
 * 164 de plus de 49 caractères (largeur utile mobile en mono 12 px).
 * Le rendu doit replier toutes les peines, sans exception.
 */
describe('PeinesAggravantesList — aucune peine tronquée mobile', () => {
  afterEach(() => cleanup());

  it('scan 168 fiches : les peines longues existent et sont toutes rendues repliables', () => {
    const catalog = getInfractionsCatalog();
    expect(catalog).toHaveLength(168);
    const toutes = catalog.flatMap((item) => [
      ...(item.peines?.peineSimple ? [item.peines.peineSimple] : []),
      ...(item.peines?.aggravantes.map((a) => a.peine) ?? []),
    ]);
    expect(toutes.length).toBeGreaterThan(400);
    expect(toutes.filter((p) => p.length > 49).length).toBeGreaterThan(100);
    // Aucune note interne de support dans le texte candidat.
    for (const peine of toutes) {
      expect(peine).not.toMatch(/fascicule|tableau [IVX]\b|imprimé|\bp\. \d/i);
    }
  });

  it('rend la peine la plus longue en colonne mobile, sans shrink-0 ni nowrap', () => {
    const catalog = getInfractionsCatalog();
    const aggravantes = catalog.flatMap((item) => item.peines?.aggravantes ?? []);
    const plusLongue = [...aggravantes].sort((a, b) => b.peine.length - a.peine.length)[0];
    expect(plusLongue.peine.length).toBeGreaterThan(150);

    const { container } = render(<PeinesAggravantesList aggravantes={[plusLongue]} />);
    const li = container.querySelector('li');
    expect(li?.className).toContain('flex-col');
    expect(li?.className).toContain('min-w-0');
    for (const el of container.querySelectorAll('*')) {
      expect(el.className).not.toContain('shrink-0');
      expect(el.className).not.toContain('whitespace-nowrap');
      expect(el.className).not.toContain('truncate');
    }
    expect(container.textContent).toContain(plusLongue.peine);
    expect(container.textContent).toContain(plusLongue.circonstance);
  });
});
