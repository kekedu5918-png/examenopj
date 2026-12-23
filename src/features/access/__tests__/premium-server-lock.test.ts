import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Verrouillage serveur Premium — enquêtes et examen blanc.
 *
 * Les données Premium (enquêtes complètes, planches Bravo, sujets d’examen
 * blanc) ne doivent jamais entrer dans un bundle client public : elles sont
 * calculées par les pages serveur et transmises en props uniquement si
 * `getContentAccess()` autorise l’accès. Ce test statique reconstruit le
 * graphe d’imports depuis chaque fichier `'use client'` (hub enquêtes
 * inclus, via la transitivité) et interdit tout import *valeur* des modules
 * de données Premium depuis un fichier atteignable côté client. Les imports
 * `import type` restent autorisés : ils sont effacés à la compilation.
 */

const SRC = resolve(process.cwd(), 'src');

const FORBIDDEN_DATA_MODULES = [
  'src/data/enquetes-premium.ts',
  'src/data/enquetes-premium-a.ts',
  'src/data/enquetes-premium-b.ts',
  'src/data/enquete-content.ts',
  'src/data/enquete-alpha.ts',
  'src/data/enquete-bravo.ts',
  'src/data/examen-blanc.ts',
  'src/data/examen-blanc-jeu2.ts',
  'src/components/epreuves/copies-annotees-data.ts',
].map((p) => resolve(process.cwd(), p));

const EXTENSIONS = ['.ts', '.tsx', '.js', '.jsx'];

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name !== '_sources' && name !== 'node_modules') out.push(...walk(p));
    } else if (EXTENSIONS.some((e) => name.endsWith(e)) && !name.includes('.test.')) {
      out.push(p);
    }
  }
  return out;
}

type ImportEdge = { specifier: string; isValue: boolean };

/** Vrai si la clause d’import importe au moins une valeur (pas que des types). */
function clauseImportsValue(clause: string, typeOnly: boolean): boolean {
  if (typeOnly) return false;
  const trimmed = clause.trim();
  if (trimmed.startsWith('*')) return true; // import * as ns
  const braceStart = trimmed.indexOf('{');
  if (braceStart === -1) return trimmed.length > 0; // import Default from …
  if (trimmed.slice(0, braceStart).replace(/,$/, '').trim().length > 0) return true; // Default, { … }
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
    edges.push({ specifier: m[3], isValue: clauseImportsValue(m[2], Boolean(m[1])) });
  }
  const sideEffectRe = /\bimport\s+['"]([^'"]+)['"]/g;
  for (const m of source.matchAll(sideEffectRe)) {
    edges.push({ specifier: m[1], isValue: true });
  }
  const dynamicRe = /\bimport\s*\(\s*['"]([^'"]+)['"]\s*\)/g;
  for (const m of source.matchAll(dynamicRe)) {
    edges.push({ specifier: m[1], isValue: true });
  }
  return edges;
}

function resolveSpecifier(fromFile: string, specifier: string): string | null {
  let base: string;
  if (specifier.startsWith('@/')) base = join(SRC, specifier.slice(2));
  else if (specifier.startsWith('.')) base = resolve(dirname(fromFile), specifier);
  else return null; // paquet externe
  const candidates = [...EXTENSIONS.map((e) => base + e), ...EXTENSIONS.map((e) => join(base, `index${e}`)), base];
  return candidates.find((c) => existsSync(c) && statSync(c).isFile()) ?? null;
}

function isClientEntry(source: string): boolean {
  return /^\s*(?:\/\/[^\n]*\n|\/\*[\s\S]*?\*\/\s*)*['"]use client['"]/.test(source);
}

let cachedReachable: Set<string> | null = null;

/** Fichiers atteignables depuis un composant client, transitivement. Mémoïsé : le balayage complet de src/ est coûteux et identique entre les tests du fichier. */
function clientReachableFiles(): Set<string> {
  if (cachedReachable) return cachedReachable;
  const all = walk(SRC);
  const sources = new Map(all.map((f) => [f, readFileSync(f, 'utf8')]));
  const reachable = new Set<string>();
  const queue = all.filter((f) => isClientEntry(sources.get(f) ?? ''));
  while (queue.length > 0) {
    const file = queue.pop() as string;
    if (reachable.has(file)) continue;
    reachable.add(file);
    for (const edge of parseImports(sources.get(file) ?? '')) {
      const target = resolveSpecifier(file, edge.specifier);
      if (target && !reachable.has(target)) queue.push(target);
    }
  }
  cachedReachable = reachable;
  return reachable;
}

describe('verrouillage serveur Premium (enquêtes, examen blanc)', () => {
  // Timeout explicite : ce test reconstruit tout le graphe d'imports de src/
  // (propriété structurelle, pas une mesure de performance). Le défaut
  // Vitest de 5 000 ms est inadapté à un balayage complet du dépôt sous charge.
  it('aucun import valeur des données Premium depuis le graphe client', { timeout: 30_000 }, () => {
    const offences: string[] = [];
    for (const file of clientReachableFiles()) {
      const source = readFileSync(file, 'utf8');
      for (const edge of parseImports(source)) {
        if (!edge.isValue) continue;
        const target = resolveSpecifier(file, edge.specifier);
        if (target && FORBIDDEN_DATA_MODULES.includes(target)) {
          offences.push(`${relative(process.cwd(), file)} → ${edge.specifier}`);
        }
      }
    }
    expect(offences).toEqual([]);
  });

  it('les pages enquêtes et examen blanc ne montent plus le contenu derrière un overlay', () => {
    // Examen blanc : le gate reste dans la page serveur.
    const examenBlanc = readFileSync(resolve(process.cwd(), 'src/app/entrainement/examen-blanc/page.tsx'), 'utf8');
    expect(examenBlanc).not.toContain('ContentPremiumOverlay');
    expect(examenBlanc).toContain('getContentAccess');
    expect(examenBlanc).toContain('/pricing');

    // Enquêtes (lot cap-9-2, page en ISR) : la page ne rend plus que le
    // teaser des enquêtes Premium ; le gate a déménagé dans la route
    // serveur `/api/premium/enquetes/[slug]`, qui revérifie
    // `getContentAccess` avant de calculer le moindre contenu. La
    // propriété verrouillée est inchangée : aucun contenu Premium
    // n'est calculé ni transmis sans contrôle d'accès côté serveur.
    const enquetePage = readFileSync(resolve(process.cwd(), 'src/app/enquetes/[slug]/page.tsx'), 'utf8');
    expect(enquetePage).not.toContain('ContentPremiumOverlay');
    expect(enquetePage).toContain('/pricing');
    const enqueteApi = readFileSync(resolve(process.cwd(), 'src/app/api/premium/enquetes/[slug]/route.ts'), 'utf8');
    expect(enqueteApi).toContain('getContentAccess');
    expect(enqueteApi).toContain('getEnqueteComplete');
    expect(enqueteApi).toContain('status: 403');
  });

  it('le hub enquêtes ne tire aucune donnée Premium', () => {
    const reachable = clientReachableFiles();
    for (const hubFile of ['src/components/enquetes/EnquetesHubTabs.tsx', 'src/components/enquetes/EnqueteHub.tsx']) {
      const file = resolve(process.cwd(), hubFile);
      expect(reachable.has(file), hubFile).toBe(true);
      for (const edge of parseImports(readFileSync(file, 'utf8'))) {
        const target = resolveSpecifier(file, edge.specifier);
        expect(target && FORBIDDEN_DATA_MODULES.includes(target), `${hubFile} → ${edge.specifier}`).toBeFalsy();
      }
    }
  });
});
