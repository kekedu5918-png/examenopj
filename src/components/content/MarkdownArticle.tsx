'use client';

import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';

import { ComparatifTable } from './ComparatifTable';

type Props = {
  markdown: string;
  className?: string;
};

/** Nœud hast minimal (react-markdown ne réexporte pas ses types internes ici). */
type HastNode = {
  type: string;
  tagName?: string;
  value?: string;
  children?: HastNode[];
};

/**
 * Ancre de section d'un titre de fiche (lot exceptionnel 2026-12-30) :
 * minuscules, décomposition NFD sans diacritiques, toute suite de
 * caractères hors [a-z0-9] devient un seul '-', '-' de bord retirés.
 * C'est le format que la banque quiz Fondamentaux référence dans
 * `ficheSection` (lien « Revoir la fiche » après réponse).
 */
export function headingAnchorId(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function nodeText(node: HastNode | undefined): string {
  if (!node) return '';
  if (node.type === 'text') return node.value ?? '';
  return (node.children ?? []).map(nodeText).join('');
}

function rowsOf(section: HastNode | undefined): string[][] {
  if (!section) return [];
  return (section.children ?? [])
    .filter((n) => n.tagName === 'tr')
    .map((tr) =>
      (tr.children ?? [])
        .filter((n) => n.tagName === 'th' || n.tagName === 'td')
        .map((cell) => nodeText(cell).trim()),
    );
}

/**
 * Tableaux markdown (5 fiches : causes d'irresponsabilité, enlèvement,
 * flagrance, perquisition — dont le tableau nuit —, viol) rendus sur le
 * pattern unique ComparatifTable : cartes critère/valeurs en mobile,
 * tableau à critère figé en desktop. Le critère vide d'une ligne de
 * continuation reprend celui de la ligne précédente.
 */
function markdownTable(node: HastNode | undefined) {
  const sections = node?.children ?? [];
  const head = rowsOf(sections.find((n) => n.tagName === 'thead'));
  const body = rowsOf(sections.find((n) => n.tagName === 'tbody'));
  const colonnes = head[0] ?? [];
  if (colonnes.length === 0 || body.length === 0) return null;
  let lastCritere = '';
  const lignes = body.map((row) => {
    const cells = colonnes.map((_, i) => row[i] ?? '');
    if (cells[0].trim()) lastCritere = cells[0];
    else cells[0] = lastCritere;
    return cells;
  });
  return (
    <div className='not-prose my-4'>
      <ComparatifTable colonnes={colonnes} lignes={lignes} />
    </div>
  );
}

const components: Components = {
  table: ({ node }) => markdownTable(node as HastNode | undefined),
  // Ancres de section pour le lien « Revoir la fiche » du quiz
  // Fondamentaux : seul l'attribut `id` est ajouté, aucun changement
  // de rendu (les styles prose ciblent les éléments h2/h3 eux-mêmes).
  // h1 inclus : deux fiches (infractions numériques, session 2026) n'ont
  // que leur titre H1 comme section adressable.
  h1: ({ node, children }) => (
    <h1 id={headingAnchorId(nodeText(node as HastNode | undefined))}>{children}</h1>
  ),
  h2: ({ node, children }) => (
    <h2 id={headingAnchorId(nodeText(node as HastNode | undefined))}>{children}</h2>
  ),
  h3: ({ node, children }) => (
    <h3 id={headingAnchorId(nodeText(node as HastNode | undefined))}>{children}</h3>
  ),
};

export function MarkdownArticle({ markdown, className }: Props) {
  return (
    <article
      className={
        className ??
        'prose max-w-none text-base leading-[1.75] prose-headings:font-sans prose-a:text-ij-accent prose-strong:text-ij-text prose-li:marker:text-ij-accent'
      }
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {markdown}
      </ReactMarkdown>
    </article>
  );
}
