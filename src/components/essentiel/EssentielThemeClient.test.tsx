/** @vitest-environment jsdom */

import { describe, expect, it } from 'vitest';

import { INFRACTIONS_ESSENTIEL } from '@/data/infractions-essentiel';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { buildInfractionsThemeSections } from '@/lib/essentiel-theme';
import { buildInfractionSlugMap } from '@/utils/infraction-slug';
import { fireEvent, render, screen } from '@testing-library/react';

import { EssentielThemeClient } from './EssentielThemeClient';

function sectionsFromRealData() {
  const catalog = getInfractionsCatalog().slice(0, 3);
  return buildInfractionsThemeSections(catalog, INFRACTIONS_ESSENTIEL, buildInfractionSlugMap(getInfractionsCatalog()));
}

describe('EssentielThemeClient (R1 : résumé d’abord, détail au tap)', () => {
  it('carte fermée : titre + première ligne seulement, pas les 5 lignes', () => {
    const sections = sectionsFromRealData();
    const first = sections[0]!.entries[0]!;
    render(<EssentielThemeClient sections={sections} />);
    expect(screen.getByText(first.titre)).toBeTruthy();
    expect(document.body.textContent).toContain(first.essentiel.quoi);
    expect(document.body.textContent).not.toContain(first.essentiel.piege);
  });

  it('au tap : les 5 lignes s’ouvrent sur place et le renvoi vers la fiche apparaît', () => {
    const sections = sectionsFromRealData();
    const first = sections[0]!.entries[0]!;
    render(<EssentielThemeClient sections={sections} />);
    const bouton = [...document.querySelectorAll('button')].find((b) => b.textContent?.includes(first.titre));
    expect(bouton).toBeTruthy();
    fireEvent.click(bouton!);
    expect(document.body.textContent).toContain(first.essentiel.piege);
    expect(document.body.textContent).toContain(first.essentiel.delai);
    const lien = screen.getByRole('link', { name: /Voir la fiche complète/ });
    expect(lien.getAttribute('href')).toBe(first.href);
  });
});
