'use client';

import { useEffect, useState } from 'react';

import { cn } from '@/utils/cn';

type StickyTocLink = { id: string; label: string };

/** Sommaire interactif : libellés fournis par le serveur, aucun contenu en dur. */
export function Epreuve2StickyToc({ links }: { links: readonly StickyTocLink[] }) {
  const [active, setActive] = useState<string>(links[0]?.id ?? '');

  useEffect(() => {
    const els = links.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    if (els.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActive(visible[0].target.id);
      },
      { rootMargin: '-12% 0px -55% 0px', threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] }
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [links]);

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <aside className='hidden w-56 shrink-0 lg:block xl:w-60'>
      <nav
        className='sticky top-28 max-h-[calc(100vh-8rem)] space-y-1 overflow-y-auto rounded-xl border border-ij-border bg-ij-surface p-4 text-sm backdrop-blur-md'
        aria-label='Sommaire de la page'
      >
        <p className='mb-3 text-xs font-semibold uppercase tracking-wider text-ij-text-muted'>Sur cette page</p>
        <ul className='space-y-1'>
          {links.map((l) => (
            <li key={l.id}>
              <button
                type='button'
                onClick={() => scrollTo(l.id)}
                className={cn(
                  'w-full rounded-lg px-3 py-2 text-left transition-colors',
                  active === l.id
                    ? 'bg-ij-accent-soft font-medium text-ij-accent'
                    : 'text-ij-text-muted hover:bg-ij-surface-2 hover:text-ij-text'
                )}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
