/** @vitest-environment jsdom */

import fs from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

import { cleanup, render } from '@testing-library/react';

import { headingAnchorId, MarkdownArticle } from './MarkdownArticle';

/** Les 5 fiches fondamentaux dont le corps contient des tableaux markdown. */
const FICHES_TABLEAUX = [
  'causes-irresponsabilite-attenuation',
  'enlevement-sequestration',
  'enquete-flagrance',
  'perquisition',
  'viol-agressions-sexuelles',
];

describe('MarkdownArticle — tableaux sur le pattern cartes mobile', () => {
  afterEach(() => cleanup());

  it('rend un tableau markdown en cartes critère/valeurs + tableau desktop', () => {
    const md = [
      '| Situation de nuit (21 h – 6 h) | Base | Conditions |',
      '|---|---|---|',
      '| Criminalité organisée, enquête préliminaire | Art. 706-90 C.P.P. | Hors habitation uniquement |',
      '|  | Art. 59 C.P.P. | Réclamation de l’intérieur |',
    ].join('\n');
    const { container } = render(<MarkdownArticle markdown={md} />);
    expect(container.querySelector('.sm\\:hidden')).toBeTruthy();
    expect(container.querySelector('table')).toBeTruthy();
    expect(container.textContent).toContain('706-90');
    // Ligne de continuation : le critère précédent est repris, pas un vide.
    const cartes = container.querySelectorAll('.sm\\:hidden article');
    expect(cartes).toHaveLength(2);
    expect(cartes[1].textContent).toContain('Criminalité organisée, enquête préliminaire');
  });

  it('les 5 fiches à tableaux markdown existent et leurs tableaux sont parsables', () => {
    for (const slug of FICHES_TABLEAUX) {
      const raw = fs.readFileSync(path.join(process.cwd(), 'content/cours', `${slug}.md`), 'utf8');
      const tables = raw.split('\n').filter((l) => /^\|[\s:|-]+\|$/.test(l.trim()));
      expect(tables.length, slug).toBeGreaterThan(0);
      const { container } = render(<MarkdownArticle markdown={raw.split('---').slice(2).join('---')} />);
      // Chaque tableau markdown devient un pattern cartes (article mobile).
      expect(container.querySelectorAll('.sm\\:hidden article').length, slug).toBeGreaterThan(0);
      expect(container.querySelector('table'), slug).toBeTruthy();
      cleanup();
    }
  });

  it('tableau nuit perquisition : les 7 situations et leurs bases sont lisibles', () => {
    const raw = fs.readFileSync(path.join(process.cwd(), 'content/cours/perquisition.md'), 'utf8');
    const { container } = render(<MarkdownArticle markdown={raw.split('---').slice(2).join('---')} />);
    for (const ref of ['59-1', '706-89', '706-90', '706-91', '706-28', '706-35']) {
      expect(container.textContent).toContain(ref);
    }
    expect(container.textContent).toContain("Réclamation faite de l'intérieur de la maison");
  });
});

describe('MarkdownArticle — ancres de titres h2/h3 (lien « Revoir la fiche » du quiz)', () => {
  afterEach(() => cleanup());

  it('slugification exacte : minuscules, sans diacritiques, suites non [a-z0-9] → un seul tiret', () => {
    expect(headingAnchorId('16.1 Finalité et distinction')).toBe('16-1-finalite-et-distinction');
    expect(headingAnchorId('L’élément matériel : définition !')).toBe('l-element-materiel-definition');
    expect(headingAnchorId('  -- Déjà--vu -- ')).toBe('deja-vu');
    expect(headingAnchorId('Garde à vue (art. 63)')).toBe('garde-a-vue-art-63');
  });

  it('les titres h2 et h3 rendus portent l’id attendu, le texte est inchangé', () => {
    const md = ['## 16.1 Finalité et distinction', '', 'Texte.', '', '### Nullité textuelle'].join('\n');
    const { container } = render(<MarkdownArticle markdown={md} />);
    expect(container.querySelector('h2')?.id).toBe('16-1-finalite-et-distinction');
    expect(container.querySelector('h2')?.textContent).toBe('16.1 Finalité et distinction');
    expect(container.querySelector('h3')?.id).toBe('nullite-textuelle');
  });
});
