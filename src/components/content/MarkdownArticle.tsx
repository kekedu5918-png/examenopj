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
