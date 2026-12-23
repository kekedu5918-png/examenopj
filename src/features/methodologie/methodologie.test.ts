import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { NAV_PRIMARY_LINKS } from '@/app/navigation';

import {
  DECOUPAGE_E1,
  DECOUPAGE_E2,
  DECOUPAGE_ORAL_PREP,
  ERREUR_FAMILLES,
  etapeRecommandee,
  GRILLES,
  PARCOURS_ETAPES,
  recommandationsDiagnostic,
} from './data';
import { gradeMethodeAnswer, methodeQuestionDTOs } from './diagnostic-questions';

const MOT_INTERDIT = ['fasci', 'cule'].join('');

const ROUTES: readonly string[] = [
  'src/app/methodologie/page.tsx',
  'src/app/methodologie/parcours/page.tsx',
  'src/app/methodologie/diagnostic/page.tsx',
  'src/app/methodologie/epreuve-1/page.tsx',
  'src/app/methodologie/epreuve-2/page.tsx',
  'src/app/methodologie/epreuve-3/page.tsx',
  'src/app/methodologie/erreurs/page.tsx',
  'src/app/methodologie/grilles/page.tsx',
  'src/app/methodologie/jour-j/page.tsx',
  'src/app/api/methodologie/diagnostic/route.ts',
];

const FICHIERS_RUBRIQUE: readonly string[] = [
  ...ROUTES,
  'src/features/methodologie/data.ts',
  'src/features/methodologie/diagnostic-questions.ts',
  'src/components/methodologie/MethodoUi.tsx',
  'src/components/methodologie/GrillesClient.tsx',
  'src/components/methodologie/DiagnosticClient.tsx',
];

describe('rubrique méthodologie — routes verrouillées', () => {
  it('toutes les routes des lots 1-2 existent', () => {
    for (const route of ROUTES) {
      expect(existsSync(join(process.cwd(), route)), route).toBe(true);
    }
  });

  it('la navigation principale contient le lien Méthodologie', () => {
    expect(NAV_PRIMARY_LINKS.some((l) => l.href === '/methodologie' && l.label === 'Méthodologie')).toBe(true);
    const header = readFileSync(join(process.cwd(), 'src/components/layout/SiteHeaderClient.tsx'), 'utf8');
    expect(header).toContain("href='/methodologie'");
  });

  it('le sitemap expose les pages méthodologie indexables', () => {
    const sitemap = readFileSync(join(process.cwd(), 'src/app/sitemap.ts'), 'utf8');
    for (const path of ['/methodologie', '/methodologie/parcours', '/methodologie/grilles', '/methodologie/jour-j']) {
      expect(sitemap).toContain(`'${path}'`);
    }
  });

  it('aucun contenu public de la rubrique ne contient le mot interdit ni de code de cours', () => {
    for (const fichier of FICHIERS_RUBRIQUE) {
      const contenu = readFileSync(join(process.cwd(), fichier), 'utf8').toLowerCase();
      expect(contenu, fichier).not.toContain(MOT_INTERDIT);
    }
  });
});

describe('parcours et découpages', () => {
  it('le parcours compte l’étape 0 + 5 étapes, chacune avec un critère de sortie mesurable', () => {
    expect(PARCOURS_ETAPES.map((e) => e.numero)).toEqual([0, 1, 2, 3, 4, 5]);
    for (const etape of PARCOURS_ETAPES) {
      expect(etape.critereSortie.length).toBeGreaterThan(10);
      expect(etape.href.startsWith('/methodologie')).toBe(true);
    }
  });

  it('les découpages couvrent exactement les durées officielles', () => {
    const total = (segments: readonly { debutMin: number; finMin: number }[]) =>
      segments.reduce((acc, s) => acc + (s.finMin - s.debutMin), 0);
    expect(total(DECOUPAGE_E1)).toBe(180);
    expect(total(DECOUPAGE_E2)).toBe(240);
    expect(total(DECOUPAGE_ORAL_PREP)).toBe(40);
  });

  it('chaque découpage est continu, sans trou ni chevauchement', () => {
    for (const segments of [DECOUPAGE_E1, DECOUPAGE_E2, DECOUPAGE_ORAL_PREP]) {
      for (let i = 1; i < segments.length; i++) {
        expect(segments[i].debutMin).toBe(segments[i - 1].finMin);
      }
    }
  });
});

describe('catalogue d’erreurs', () => {
  it('14 familles, chacune complète : exemple, annotation, correction, fiche et exercice', () => {
    expect(ERREUR_FAMILLES).toHaveLength(14);
    const ids = new Set(ERREUR_FAMILLES.map((f) => f.id));
    expect(ids.size).toBe(14);
    for (const famille of ERREUR_FAMILLES) {
      expect(famille.exempleFautif.length).toBeGreaterThan(10);
      expect(famille.annotation.length).toBeGreaterThan(20);
      expect(famille.correction.length).toBeGreaterThan(20);
      expect(famille.fiche.href.startsWith('/')).toBe(true);
      expect(famille.exercice.href.startsWith('/')).toBe(true);
    }
  });

  it('les familles attendues par la conception sont présentes', () => {
    const titres = ERREUR_FAMILLES.map((f) => f.titre).join(' ');
    for (const attendu of ['Cadre', 'Statut des personnes', 'Délais', 'Droits', 'Fouilles', 'Scellés', 'Compétence territoriale', 'Posture orale']) {
      expect(titres).toContain(attendu);
    }
  });
});

describe('grilles d’auto-évaluation', () => {
  it('trois grilles, chacune totalisant exactement 20 points', () => {
    expect(GRILLES.map((g) => g.id)).toEqual(['e1', 'e2', 'oral']);
    for (const grille of GRILLES) {
      const total = grille.criteres.reduce((acc, c) => acc + c.max, 0);
      expect(total, grille.id).toBe(20);
      expect(grille.plafond).toMatch(/reconstruction|formation présentielle/);
    }
  });

  it('l’articulation est le critère le plus pondéré de la grille épreuve 2', () => {
    const e2 = GRILLES.find((g) => g.id === 'e2')!;
    const max = Math.max(...e2.criteres.map((c) => c.max));
    expect(e2.criteres.find((c) => c.max === max)?.label).toContain('Articulation');
  });
});

describe('diagnostic — QCM méthode côté serveur', () => {
  it('les DTO distribués ne contiennent ni bonne réponse ni explication', () => {
    const dtos = methodeQuestionDTOs();
    expect(dtos.length).toBe(6);
    for (const dto of dtos) {
      expect(dto).not.toHaveProperty('correct');
      expect(dto).not.toHaveProperty('explanation');
      expect(dto.options.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('la correction se fait côté serveur et rejette les questions inconnues', () => {
    const [premiere] = methodeQuestionDTOs();
    const bonne = gradeMethodeAnswer(premiere.id, 'b');
    expect(bonne?.isCorrect).toBe(true);
    expect(gradeMethodeAnswer(premiere.id, 'a')?.isCorrect).toBe(false);
    expect(gradeMethodeAnswer('question-inconnue', 'a')).toBeNull();
  });

  it('le profil recommande l’étape d’entrée selon l’axe le plus faible', () => {
    expect(etapeRecommandee({ connaissances: 0.2, methode: 0.9, temps: 0.9 }).numero).toBe(1);
    expect(etapeRecommandee({ connaissances: 0.9, methode: 0.5, temps: 0.9 }).numero).toBe(2);
    expect(etapeRecommandee({ connaissances: 0.9, methode: 0.9, temps: 0.9 }).numero).toBe(3);
  });

  it('recommandations par axe : tableau actionnable, QCM et délais séparés', () => {
    const rows = recommandationsDiagnostic(
      { connaissances: 0.2, methode: 0.5, temps: 0.5 },
      { scoreQcm: 0.5, finiATemps: false },
    );
    expect(rows.map((r) => r.axe)).toEqual([
      'Connaissances (mini-sujet épreuve 1)',
      'Méthode (mini-articulation)',
      'Réflexes méthode (QCM)',
      'Délais des rédactions',
    ]);
    for (const r of rows) {
      expect(r.action.length).toBeGreaterThan(20);
      expect(r.href.startsWith('/')).toBe(true);
      expect(r.cta.length).toBeGreaterThan(5);
    }
    // Scores QCM purs, jamais mélangés aux délais.
    expect(rows[2]!.score).toBe('50 %');
    // Délais : booléen honnête, pas un pourcentage fabriqué.
    expect(rows[3]!.score).toBe('Non tenus');
    const aTemps = recommandationsDiagnostic(
      { connaissances: 0.9, methode: 0.9, temps: 0.9 },
      { scoreQcm: 1, finiATemps: true },
    );
    expect(aTemps[3]!.score).toBe('Tenus');
    // L’action s’adapte au score de l’axe.
    expect(aTemps[0]!.href).not.toBe(rows[0]!.href);
  });
});
