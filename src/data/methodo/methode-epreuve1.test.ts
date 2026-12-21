import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { BAREME_FORMATION_E1, E1_OUVERTURE, PRQC_EXPANSION } from './methode-epreuve1';

const ROOT = process.cwd();

function read(rel: string): string {
  return readFileSync(join(ROOT, rel), 'utf8');
}

const SURFACES_E1 = [
  'src/app/epreuves/page.tsx',
  'src/app/methodologie/epreuve-1/page.tsx',
  'src/app/methodologie/page.tsx',
  'content/epreuves/epreuve-1.md',
  'src/features/methodologie/data.ts',
  'src/data/methodo/exercices-partiels.ts',
  'src/data/methodo/copies-calibration.ts',
  'src/data/examen-blanc.ts',
  'src/data/examen-blanc-jeu2.ts',
  'src/components/epreuves/epreuve-1/phrases-data.ts',
  'src/components/epreuves/epreuve-1/epreuve-1-sections.tsx',
] as const;

describe('Méthode épreuve 1 — définition canonique verrouillée', () => {
  it('la fausse expansion de PRQC ne réapparaît sur aucune surface épreuve 1', () => {
    for (const f of SURFACES_E1) {
      const s = read(f);
      expect(s, f).not.toContain('Problème → Règle');
      expect(s, f).not.toContain('problème, règle');
      expect(s, f).not.toContain('Problème — Règle');
    }
  });

  it('PRQC garde son expansion source : Prévu – Réprimé – Qualification – Classification', () => {
    expect(PRQC_EXPANSION).toBe('Prévu – Réprimé – Qualification – Classification');
    expect(read('src/components/epreuves/epreuve-1/epreuve-1-sections.tsx')).toContain(
      'PRQC → Prévu – Réprimé – Qualification – Classification',
    );
  });

  it('la phrase d’ouverture exacte est la source canonique', () => {
    expect(E1_OUVERTURE).toBe('Dans le thème proposé, il est possible de relever les faits suivants :');
    expect(read('src/components/epreuves/epreuve-1/phrases-data.ts')).toContain(E1_OUVERTURE);
  });

  it('le barème de formation est celui de la grille épreuve 1 (15/1/2/2, malus −5)', () => {
    expect(BAREME_FORMATION_E1.demonstration).toBe(15);
    expect(BAREME_FORMATION_E1.malusMauvaiseInfraction).toBe(-5);
    const data = read('src/features/methodologie/data.ts');
    expect(data).toContain('Démonstration (barème de formation)');
    expect(data).toContain('−5 points par mauvaise infraction');
  });

  it('les consignes des examens blancs prescrivent l’ordre matériel → moral → légal', () => {
    for (const f of ['src/data/examen-blanc.ts', 'src/data/examen-blanc-jeu2.ts']) {
      const s = read(f);
      expect(s, f).toContain('élément matériel, élément moral, élément légal');
      expect(s, f).not.toContain('élément légal (article exact), élément matériel, élément moral');
    }
  });

  it('la phrase type tentative ne fige plus la classification sur « crime »', () => {
    const s = read('src/components/epreuves/epreuve-1/phrases-data.ts');
    expect(s).not.toContain('constituent une tentative de [I°] qui est un crime');
  });

  it('le seuil éliminatoire est « 5/20 ou moins » sur la page détaillée', () => {
    const s = read('src/components/epreuves/epreuve-1/epreuve-1-sections.tsx');
    expect(s).not.toContain('Note inférieure à 5/20 = ÉLIMINATOIRE');
    expect(s).toContain('5/20 ou moins');
  });
});
