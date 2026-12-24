import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Verrouillage serveur Premium des méthodologies épreuves 1, 2 et 3.
 *
 * Le contenu méthodologie ne doit exister que dans des composants serveur :
 * tout fichier `'use client'` sous `src/components/epreuves` part dans les
 * bundles JS publics, téléchargeables sans payer. Les seuls composants
 * clients autorisés sont des primitives interactives sans texte pédagogique,
 * qui reçoivent leur contenu en props / children depuis le serveur.
 */

const EPREUVES_DIR = path.join(process.cwd(), 'src/components/epreuves');

/** Seuls fichiers clients autorisés (primitives interactives, aucun contenu). */
const ALLOWED_CLIENT_FILES = [
  'epreuve-1/copy-phrase-card.tsx',
  'epreuve-1/sticky-toc.tsx',
  'epreuve-2/pv-cartouches-tabs.tsx',
  'epreuve-2/sticky-toc.tsx',
  'epreuve-3/sticky-toc.tsx',
  'epreuve-interactive.tsx',
  'CopieAnnoteeExercices.tsx',
];

/** Fichiers de contenu qui doivent rester serveur. */
const SERVER_CONTENT_FILES = [
  'CopiesAnnoteesSection.tsx',
  'copies-annotees-data.ts',
  'copies-annotees-types.ts',
  'EpreuveTabs.tsx',
  'epreuve-1/bareme-bars.tsx',
  'epreuve-1/epreuve-1-header.tsx',
  'epreuve-1/epreuve-1-layout.tsx',
  'epreuve-1/epreuve-1-sections.tsx',
  'epreuve-2/articulation-definition-forme.tsx',
  'epreuve-2/articulation-table-example.tsx',
  'epreuve-2/epreuve-2-header.tsx',
  'epreuve-2/qualification-faits-block.tsx',
  'epreuve-2/epreuve-2-layout.tsx',
  'epreuve-2/epreuve-2-methodology.tsx',
  'epreuve-2/epreuve-2-sections.tsx',
  'epreuve-2/pv-card.tsx',
  'epreuve-2/pv-cartouches-panels-extra.tsx',
  'epreuve-2/pv-cartouches-section.tsx',
  'epreuve-2/rapport-synthese-blocks.tsx',
  'epreuve-3/epreuve-3-header.tsx',
  'epreuve-3/epreuve-3-layout.tsx',
  'epreuve-3/epreuve-3-sections.tsx',
];

/** Extraits distinctifs de méthodologie : présents côté serveur, interdits côté client. */
const METHODOLOGY_SENTINELS = [
  'Dans le thème proposé, il est possible de relever',
  'LES CIRCONSTANCES AGGRAVANTES',
  'Démonstration (corps du devoir)',
  'Le modèle de PV doit être su par cœur',
  'liste chronologique des divers procès-verbaux',
  'Notification de placement en GAV — Mineur 13-16 ans',
  'Exemple rédigé pour ce sujet — chaque ligne du tableau',
  'Les phrases types, mot pour mot',
  'suis-je bien en relation avec la permanence du parquet',
  'huit points du chapeau introductif',
  'Frontière escroquerie / abus de confiance manquée',
  'Perquisition préliminaire sans assentiment ni autorisation mentionnés',
  'Questions après la bascule, avant les droits',
];

function listSourceFiles(dir: string, prefix = ''): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const full = path.join(dir, entry);
    const rel = prefix ? `${prefix}/${entry}` : entry;
    if (statSync(full).isDirectory()) return listSourceFiles(full, rel);
    return /\.(ts|tsx)$/.test(entry) && !entry.endsWith('.test.ts') ? [rel] : [];
  });
}

const files = listSourceFiles(EPREUVES_DIR);
const contents = new Map(files.map((rel) => [rel, readFileSync(path.join(EPREUVES_DIR, rel), 'utf8')]));
const isClient = (rel: string) => (contents.get(rel) ?? '').startsWith("'use client'");
const clientFiles = files.filter(isClient);
const serverFiles = files.filter((rel) => !isClient(rel));

describe('méthodologies épreuves — verrouillage serveur Premium', () => {
  it('seules les primitives interactives sans contenu sont des composants clients', () => {
    expect([...clientFiles].sort()).toEqual([...ALLOWED_CLIENT_FILES].sort());
  });

  it('layouts, headers, sections et methodology sont des composants serveur', () => {
    for (const rel of SERVER_CONTENT_FILES) {
      expect(contents.has(rel), rel).toBe(true);
      expect(isClient(rel), rel).toBe(false);
    }
  });

  it('aucun extrait de méthodologie dans un fichier client', () => {
    for (const sentinel of METHODOLOGY_SENTINELS) {
      // La sentinelle existe bien côté serveur (sinon le test ne prouve rien).
      expect(
        serverFiles.some((rel) => contents.get(rel)?.includes(sentinel)),
        `sentinelle absente du serveur : ${sentinel}`
      ).toBe(true);
      for (const rel of clientFiles) {
        expect(contents.get(rel)?.includes(sentinel), `${rel} contient « ${sentinel} »`).toBe(false);
      }
    }
  });

  it("aucun fichier client n'importe de données de contenu ni un composant épreuve serveur", () => {
    for (const rel of clientFiles) {
      const source = contents.get(rel) ?? '';
      expect(source, rel).not.toMatch(/from\s+['"]@\/data\//);
      expect(source, rel).not.toMatch(/from\s+['"][^'"]*(phrases-data|cartouches-data|enquetes-data)/);
      expect(source, rel).not.toMatch(/from\s+['"]@\/components\/epreuves\//);
      expect(source, rel).not.toMatch(/from\s+['"]\.\/pv-/);
    }
  });

  it('phrases-data est protégé par server-only', () => {
    expect(contents.get('epreuve-1/phrases-data.ts')).toContain("import 'server-only'");
  });

  it('copies-annotees-data est protégé par server-only', () => {
    expect(contents.get('copies-annotees-data.ts')).toContain("import 'server-only'");
  });

  it('la page épreuves ne rend les layouts qu’après le contrôle getContentAccess', () => {
    const page = readFileSync(path.join(process.cwd(), 'src/app/epreuves/[slug]/page.tsx'), 'utf8');
    expect(page).toContain('getContentAccess()');
    // Un garde freemium par épreuve (1, 2 et détail 3).
    expect(page.match(/access\.tier === 'freemium'/g)).toHaveLength(3);
    for (const layout of ['Epreuve1Layout', 'Epreuve2Layout', 'Epreuve3Layout']) {
      expect(page).toContain(`<${layout}`);
    }
  });
});
