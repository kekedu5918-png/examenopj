import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Verrouillage serveur de la banque quiz/flashcards.
 *
 * Réponses, explications et versos ne doivent jamais entrer dans un
 * bundle client public : la distribution passe par les routes
 * `/api/entrainement/*` (DTO sans réponse, correction après réponse,
 * verso à la révélation). Ce test reconstruit le graphe d'imports
 * depuis chaque fichier `'use client'` et interdit tout import *valeur*
 * des modules de banque depuis un fichier atteignable côté client.
 * Les imports `import type` restent autorisés (effacés à la compilation).
 */

const SRC = resolve(process.cwd(), 'src');

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name !== '_sources' && name !== 'node_modules') out.push(...walk(p));
    } else if (/\.(ts|tsx)$/.test(name) && !name.includes('.test.')) {
      out.push(p);
    }
  }
  return out;
}

/** Modules de banque interdits côté client (quiz, flashcards, diagnostic). */
function forbiddenModules(): Set<string> {
  const dataDir = join(SRC, 'data');
  const bank = readdirSync(dataDir)
    .filter((name) => /^(quiz-questions|flashcards-)/.test(name) && name.endsWith('.ts'))
    .map((name) => join(dataDir, name));
  return new Set([
    ...bank,
    join(SRC, 'features/entrainement/server.ts'),
    join(SRC, 'features/entrainement/token.ts'),
    join(SRC, 'features/entrainement/hardcore-match.ts'),
    join(SRC, 'features/onboarding/diagnostic-questions.ts'),
    join(SRC, 'features/fondamentaux-autotest/banque-serveur.ts'),
    join(SRC, 'features/fondamentaux-autotest/banque-serveur-parties-4-6.ts'),
    join(SRC, 'features/fondamentaux-autotest/server.ts'),
    // P1-C : banque du parcours Cadres d'enquête (mini-QCM) et sujets /
    // modèles Premium des ateliers PV / rapport — même règle : jamais
    // d'import valeur depuis un fichier atteignable côté client.
    join(SRC, 'features/parcours/cadres-quiz-bank.ts'),
    join(SRC, 'features/parcours/cadres-quiz-server.ts'),
    join(dataDir, 'sujets-redaction-pv.ts'),
    join(dataDir, 'sujets-atelier-lot4.ts'),
    join(dataDir, 'sujets-rapport-synthese.ts'),
    join(dataDir, 'modeles-pv/index.ts'),
  ]);
}

type ImportEdge = { specifier: string; isValue: boolean };

function clauseImportsValue(clause: string, typeOnly: boolean): boolean {
  if (typeOnly) return false;
  const trimmed = clause.trim();
  if (trimmed.startsWith('*')) return true;
  const braceStart = trimmed.indexOf('{');
  if (braceStart === -1) return trimmed.length > 0;
  if (trimmed.slice(0, braceStart).replace(/,$/, '').trim().length > 0) return true;
  const named = trimmed.slice(braceStart + 1, trimmed.lastIndexOf('}'));
  return named
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .some((s) => !s.startsWith('type '));
}

function parseImports(source: string): ImportEdge[] {
  const edges: ImportEdge[] = [];
  const fromRe = /\b(?:import|export)\s+(type\s+)?([\s\S]*?)\s+from\s+['"]([^'"]+)['"]/g;
  for (const m of source.matchAll(fromRe)) {
    edges.push({ specifier: m[3]!, isValue: clauseImportsValue(m[2]!, Boolean(m[1])) });
  }
  const sideEffectRe = /\bimport\s+['"]([^'"]+)['"]/g;
  for (const m of source.matchAll(sideEffectRe)) {
    edges.push({ specifier: m[1]!, isValue: true });
  }
  const dynamicRe = /\bimport\s*\(\s*['"]([^'"]+)['"]\s*\)/g;
  for (const m of source.matchAll(dynamicRe)) {
    edges.push({ specifier: m[1]!, isValue: true });
  }
  return edges;
}

const EXTENSIONS = ['.ts', '.tsx'];

function resolveSpecifier(fromFile: string, specifier: string): string | null {
  let base: string;
  if (specifier.startsWith('@/')) base = join(SRC, specifier.slice(2));
  else if (specifier.startsWith('.')) base = resolve(dirname(fromFile), specifier);
  else return null;
  const candidates = [
    ...EXTENSIONS.map((e) => base + e),
    ...EXTENSIONS.map((e) => join(base, `index${e}`)),
    base,
  ];
  return candidates.find((c) => existsSync(c) && statSync(c).isFile()) ?? null;
}

function isClientEntry(source: string): boolean {
  return /^\s*(?:\/\/[^\n]*\n|\/\*[\s\S]*?\*\/\s*)*['"]use client['"]/.test(source);
}

function isServerActionFile(source: string): boolean {
  // Frontière Next : un fichier 'use server' importé par un composant
  // client ne met que des références d'actions dans le bundle, jamais
  // ses imports serveur.
  return /^\s*(?:\/\/[^\n]*\n|\/\*[\s\S]*?\*\/\s*)*['"]use server['"]/.test(source);
}

function clientReachableFiles(): Set<string> {
  const all = walk(SRC);
  const sources = new Map(all.map((f) => [f, readFileSync(f, 'utf8')]));
  const reachable = new Set<string>();
  const queue = all.filter((f) => isClientEntry(sources.get(f) ?? ''));
  while (queue.length > 0) {
    const file = queue.pop() as string;
    if (reachable.has(file)) continue;
    reachable.add(file);
    for (const edge of parseImports(sources.get(file) ?? '')) {
      if (!edge.isValue) continue;
      const target = resolveSpecifier(file, edge.specifier);
      if (!target || reachable.has(target)) continue;
      if (isServerActionFile(sources.get(target) ?? '')) continue;
      queue.push(target);
    }
  }
  return reachable;
}

describe('banque quiz/flashcards serveur uniquement', () => {
  it('aucun import valeur de la banque depuis le graphe client', () => {
    const forbidden = forbiddenModules();
    const offences: string[] = [];
    for (const file of clientReachableFiles()) {
      const source = readFileSync(file, 'utf8');
      for (const edge of parseImports(source)) {
        if (!edge.isValue) continue;
        const target = resolveSpecifier(file, edge.specifier);
        if (target && forbidden.has(target)) {
          offences.push(`${relative(process.cwd(), file)} → ${edge.specifier}`);
        }
      }
    }
    expect(offences).toEqual([]);
  });

  it('les agrégateurs de banque sont protégés par server-only', () => {
    for (const file of ['src/data/quiz-questions.ts', 'src/data/flashcards-data.ts']) {
      const source = readFileSync(resolve(process.cwd(), file), 'utf8');
      expect(source, file).toContain("import 'server-only'");
    }
  });

  it('les écrans quiz et flashcards passent par les routes serveur', () => {
    const quizClient = readFileSync(
      resolve(process.cwd(), 'src/components/quiz/quiz-page-client.tsx'),
      'utf8',
    );
    const flashcardsClient = readFileSync(
      resolve(process.cwd(), 'src/components/flashcards/FlashcardsPageClient.tsx'),
      'utf8',
    );
    expect(quizClient).toContain('startQuizSession');
    expect(flashcardsClient).toContain('startFlashcardsSession');
    expect(quizClient).not.toContain('localStorage.getItem(PREFIX');
    expect(flashcardsClient).not.toContain('getDailyFlashcardReviewCount');
  });
});
