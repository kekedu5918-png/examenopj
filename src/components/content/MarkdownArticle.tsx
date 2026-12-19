'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

type Props = {
  markdown: string;
  className?: string;
};

export function MarkdownArticle({ markdown, className }: Props) {
  return (
    <article
      className={
        className ??
        'prose  max-w-none prose-headings:font-sans prose-a:text-ij-accent prose-strong:text-ij-text prose-li:marker:text-ij-accent'
      }
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
    </article>
  );
}
