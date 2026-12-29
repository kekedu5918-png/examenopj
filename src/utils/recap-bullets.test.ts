import { describe, expect, it } from 'vitest';

import { splitRecapElements } from './recap-bullets';

describe('splitRecapElements — découpage des éléments constitutifs', () => {
  it('découpe les segments séparés par « / » hors gras', () => {
    expect(splitRecapElements('LA SOUSTRACTION / LA CHOSE / D’AUTRUI')).toEqual([
      'LA SOUSTRACTION',
      'LA CHOSE',
      'D’AUTRUI',
    ]);
  });

  it('ne coupe jamais à l’intérieur d’un segment en gras (ET/OU des Violences)', () => {
    const moral =
      '**CONSCIENCE DE COMMETTRE UN ACTE QUI VA AFFECTER L’INTÉGRITÉ PHYSIQUE ET/OU PSYCHIQUE D’AUTRUI**';
    expect(splitRecapElements(moral)).toEqual([moral]);
  });

  it('deux segments gras séparés par « / » restent entiers et équilibrés', () => {
    const parts = splitRecapElements('**ACTE POSITIF** / **VOLONTÉ DE NUIRE ET/OU DE BLESSER**');
    expect(parts).toEqual(['**ACTE POSITIF**', '**VOLONTÉ DE NUIRE ET/OU DE BLESSER**']);
    for (const part of parts) {
      expect(part.replace(/\*\*[^*]+\*\*/g, '')).not.toContain('**');
    }
  });

  it('gras et texte simple mélangés : le gras reste fermé', () => {
    const parts = splitRecapElements('**UN ACTE** / une précision / **ET/OU AUTRE**');
    expect(parts).toEqual(['**UN ACTE**', 'une précision', '**ET/OU AUTRE**']);
  });

  it('gras orphelin (M1) : ni fusion des segments suivants, ni marqueur affiché', () => {
    // Un `**` sans fermant ne doit pas basculer le scanner pour le
    // reste de la ligne : les « / » redeviennent des séparateurs.
    expect(splitRecapElements('A / **B / C')).toEqual(['A', 'B', 'C']);
    expect(splitRecapElements('**A** / B ** C / D')).toEqual(['**A**', 'B C', 'D']);
    expect(splitRecapElements('**SEUL SANS FERMANT')).toEqual(['SEUL SANS FERMANT']);
    for (const part of splitRecapElements('A / **B / C')) {
      expect(part).not.toContain('**');
    }
  });

  it('sauts de ligne et puces de tête : comportement historique conservé', () => {
    expect(splitRecapElements('- premier\n• second')).toEqual(['premier', 'second']);
    expect(splitRecapElements('—')).toEqual([]);
    expect(splitRecapElements('   ')).toEqual([]);
  });
});
