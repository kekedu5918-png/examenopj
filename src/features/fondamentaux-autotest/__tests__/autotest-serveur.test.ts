import matter from 'gray-matter';
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import { AUTOTEST_BANQUE, AUTOTEST_SLUGS } from '../banque-serveur';
import {
  type AutotestDeps,
  AutotestError,
  createAutotestSession,
  gradeAutotestAnswer,
} from '../server';

const deps: AutotestDeps = {
  secret: 'secret-de-test',
  now: new Date('2026-12-20T12:00:00Z'),
  rng: () => 0.42,
  banque: AUTOTEST_BANQUE,
};

const COURS_DIR = path.join(process.cwd(), 'content/cours');
const INTERDIT = /fascicule|\bF\d{2}\b|\bME[12]\b|TODO/i;

function fichesParPartie(min: number, max: number): string[] {
  return fs
    .readdirSync(COURS_DIR)
    .filter((f) => f.endsWith('.md'))
    .filter((f) => {
      const { data } = matter(fs.readFileSync(path.join(COURS_DIR, f), 'utf8'));
      return typeof data.partie === 'number' && data.partie >= min && data.partie <= max;
    })
    .map((f) => f.replace(/\.md$/, ''))
    .sort();
}

function fichesProcedure(): string[] {
  return fichesParPartie(1, 3);
}

describe('Auto-test fondamentaux — couverture parties 1 à 6', () => {
  it('couvre exactement les 46 fiches (parties 1 à 6), 4 questions chacune', () => {
    expect([...AUTOTEST_SLUGS].sort()).toEqual(fichesParPartie(1, 6));
    expect(AUTOTEST_SLUGS).toHaveLength(46);
    expect(fichesParPartie(4, 6)).toHaveLength(30);
    for (const slug of AUTOTEST_SLUGS) {
      expect(AUTOTEST_BANQUE.get(slug)).toHaveLength(4);
    }
  });

  it('questions saines : 4 propositions uniques, explication et article, aucun code interne', () => {
    const ids = new Set<string>();
    for (const questions of AUTOTEST_BANQUE.values()) {
      for (const q of questions) {
        expect(ids.has(q.id)).toBe(false);
        ids.add(q.id);
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(4);
        expect(q.explication.length).toBeGreaterThan(40);
        expect(q.article).toMatch(/C\.P\.P\.|C\.P\.|C\.S\.I\.|C\.R\.|C\.S\.P\.|C\.J\.P\.M\./);
        expect([q.question, ...q.options, q.explication, q.article].join(' ')).not.toMatch(INTERDIT);
      }
    }
    expect(ids.size).toBe(184);
  });

  it('chaque fiche procédure porte la section rédaction épreuve 2, synthétique et propre', () => {
    for (const slug of fichesProcedure()) {
      const raw = fs.readFileSync(path.join(COURS_DIR, `${slug}.md`), 'utf8');
      const section = raw.split('## Rédiger en épreuve 2')[1];
      expect(section, slug).toBeTruthy();
      const mots = section.split(/\s+/).filter(Boolean).length;
      expect(mots, slug).toBeGreaterThanOrEqual(150);
      expect(mots, slug).toBeLessThanOrEqual(320);
      expect(section).toContain('**Articulation.**');
      expect(section).toContain('**Mentions qui protègent l’acte.**');
      expect(section).toContain('**Piège de rédaction.**');
      expect(section).not.toMatch(INTERDIT);
    }
  });
});

describe('Auto-test fondamentaux — prescription de l’action publique (références corrigées)', () => {
  it('aucune question ne cite plus « Art. 133-2 C.P.P. » (article du Code pénal, prescription des peines)', () => {
    for (const questions of AUTOTEST_BANQUE.values()) {
      for (const q of questions) {
        expect(q.article).not.toContain('133-2');
      }
    }
  });

  it('classification : délais de droit commun 20/6/1 ans = art. 7 à 9 C.P.P. ; recel (délit continu) = art. 8 C.P.P.', () => {
    const questions = AUTOTEST_BANQUE.get('classification-tripartite-application-loi')!;
    const droitCommun = questions.find((q) => q.question.includes('Prescription de l’action publique de droit commun'))!;
    expect(droitCommun.article).toBe('Art. 7 à 9 C.P.P.');
    const recel = questions.find((q) => q.question.includes('infraction continue comme le recel'))!;
    expect(recel.article).toBe('Art. 8 C.P.P.');
  });

  it('prescription-extinction : imprescriptibilité, mineurs et infraction occulte portent leurs articles C.P.P. propres', () => {
    const questions = AUTOTEST_BANQUE.get('prescription-extinction')!;
    expect(questions.find((q) => q.question.includes('imprescriptibles'))!.article).toBe('Art. 7 C.P.P.');
    expect(questions.find((q) => q.question.includes('commise sur un mineur'))!.article).toBe('Art. 7 et 8 C.P.P.');
    expect(questions.find((q) => q.question.includes('Abus de confiance'))!.article).toBe('Art. 8 et 9-1 C.P.P.');
  });
});

describe('Auto-test fondamentaux procédure — distribution serveur', () => {
  it('la session ne contient ni bonne réponse, ni explication, ni article', () => {
    const session = createAutotestSession('garde-a-vue', deps);
    expect(session.questions).toHaveLength(4);
    const payload = JSON.stringify(session);
    expect(payload).not.toContain('correctIndex');
    expect(payload).not.toContain('explication');
    expect(payload).not.toContain('explanation');
    for (const q of AUTOTEST_BANQUE.get('garde-a-vue')!) {
      expect(payload).not.toContain(q.explication);
      expect(payload).not.toContain(q.id);
    }
    for (const q of session.questions) {
      expect(q.options).toHaveLength(4);
      expect(q.id).toMatch(/^[0-9a-f]{16}$/);
    }
  });

  it('session partie 5 sans réponse ni explication dans le payload', () => {
    const session = createAutotestSession('vols-escroquerie-extorsion', deps);
    expect(session.questions).toHaveLength(4);
    const payload = JSON.stringify(session);
    for (const q of AUTOTEST_BANQUE.get('vols-escroquerie-extorsion')!) {
      expect(payload).not.toContain(q.explication);
      expect(payload).not.toContain(q.id);
    }
  });

  it('corrige juste et faux, explication livrée seulement après réponse', () => {
    const session = createAutotestSession('enquete-flagrance', deps);
    const premiere = session.questions[0];
    // Trouve la bonne proposition via une première correction volontairement fausse ou juste.
    const essai = gradeAutotestAnswer(
      { sessionToken: session.sessionToken, questionId: premiere.id, selectedIndex: 0 },
      deps,
    );
    expect(essai.explanation.length).toBeGreaterThan(40);
    expect(essai.article).toMatch(/C\.P\.P\.|C\.P\./);
    const juste = gradeAutotestAnswer(
      { sessionToken: session.sessionToken, questionId: premiere.id, selectedIndex: essai.correctIndex },
      deps,
    );
    expect(juste.isCorrect).toBe(true);
    const fauxIndex = (essai.correctIndex + 1) % 4;
    const faux = gradeAutotestAnswer(
      { sessionToken: session.sessionToken, questionId: premiere.id, selectedIndex: fauxIndex },
      deps,
    );
    expect(faux.isCorrect).toBe(false);
    expect(faux.correctIndex).toBe(essai.correctIndex);
  });

  it('rejette jeton falsifié, session expirée, question non distribuée et fiche inconnue', () => {
    const session = createAutotestSession('perquisition', deps);
    expect(() =>
      gradeAutotestAnswer(
        { sessionToken: `${session.sessionToken}x`, questionId: session.questions[0].id, selectedIndex: 0 },
        deps,
      ),
    ).toThrow(AutotestError);
    expect(() =>
      gradeAutotestAnswer(
        { sessionToken: session.sessionToken, questionId: session.questions[0].id, selectedIndex: 0 },
        { ...deps, now: new Date(deps.now.getTime() + 3 * 60 * 60 * 1000) },
      ),
    ).toThrow(AutotestError);
    expect(() =>
      gradeAutotestAnswer(
        { sessionToken: session.sessionToken, questionId: '0000000000000000', selectedIndex: 0 },
        deps,
      ),
    ).toThrow(AutotestError);
    expect(() => createAutotestSession('fiche-inexistante', deps)).toThrow(AutotestError);
  });
});
