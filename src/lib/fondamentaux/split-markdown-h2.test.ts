import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import { splitMarkdownByH2, stripLeadingH1 } from './split-markdown-h2';

const COURS = path.join(process.cwd(), 'content/cours');
const INTERDIT = /fascicule|\bF\d{2}\b|\bME[12]\b|\bCH\d{2}\b|DOCPRO|\bp\. \d|tableau-p\d|schema-p\d/i;

describe('splitMarkdownByH2 — intro sans titre dupliqué ni code page', () => {
  it('retire scans p. xx et H1 même précédé d’images', () => {
    const md = [
      '![p. 8](/fondamentaux/enquete-preliminaire-tableau-p8.jpg)',
      '',
      "# L'enquête préliminaire",
      '',
      '*Articles 75 à 78 CPP*',
      '',
      '## 2.1 Définition',
      '',
      'Corps.',
    ].join('\n');
    const sections = splitMarkdownByH2(md);
    expect(sections[0].id).toBe('intro');
    expect(sections[0].bodyMd).toContain('Articles 75 à 78');
    expect(sections[0].bodyMd).not.toContain("L'enquête préliminaire");
    expect(JSON.stringify(sections)).not.toMatch(INTERDIT);
    expect(stripLeadingH1(md)).not.toContain("L'enquête préliminaire");
  });

  it('scan des 46 fiches : aucun code fascicule/page, aucun H1 en intro', () => {
    const fichiers = fs.readdirSync(COURS).filter((f) => f.endsWith('.md'));
    expect(fichiers).toHaveLength(46);
    for (const fichier of fichiers) {
      const raw = fs.readFileSync(path.join(COURS, fichier), 'utf8');
      const body = raw.split('---').slice(2).join('---');
      expect(body, fichier).not.toMatch(INTERDIT);
      const sections = splitMarkdownByH2(stripLeadingH1(body));
      const intro = sections.find((s) => s.id === 'intro');
      if (intro) {
        expect(intro.bodyMd, fichier).not.toMatch(/^#\s/m);
        expect(intro.bodyMd, fichier).not.toMatch(INTERDIT);
      }
      // Le frontmatter (schéma mémo visible) est propre aussi.
      const frontmatter = raw.split('---')[1] ?? '';
      expect(frontmatter, fichier).not.toMatch(/\bCH\d{2}\b|DOCPRO|\bp\. \d/i);
    }
  });
});
