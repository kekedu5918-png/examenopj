'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/**
 * Progression de lecture des fondamentaux, honnête et locale : aucune table
 * serveur ne suit la lecture des fiches/synthèses, donc l'avancement est
 * conservé dans le navigateur (localStorage) et présenté comme tel.
 */
const STORAGE_KEY = 'opj-lecture-fondamentaux-v1';

export type ReadingEntry = {
  slug: string;
  title: string;
  kind: 'Fiche' | 'Synthèse';
  href: string;
  pct: number;
  updatedAt: number;
};

function readEntries(): Record<string, ReadingEntry> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, ReadingEntry>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveEntry(entry: ReadingEntry) {
  try {
    const entries = readEntries();
    entries[entry.slug] = entry;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    /* stockage indisponible : la lecture reste possible sans reprise */
  }
}

/**
 * Barre de progression de lecture + reprise de position sur une fiche ou une
 * synthèse. La position n'est restaurée qu'une fois, sans ancre dans l'URL.
 */
export function ReadingProgressTracker({
  slug,
  title,
  kind,
}: {
  slug: string;
  title: string;
  kind: 'Fiche' | 'Synthèse';
}) {
  const [pct, setPct] = useState(0);
  const restored = useRef(false);

  useEffect(() => {
    const href = window.location.pathname;
    const compute = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const value = max > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))) : 100;
      setPct(value);
      return value;
    };

    if (!restored.current) {
      restored.current = true;
      const saved = readEntries()[slug];
      if (saved && saved.pct >= 5 && saved.pct < 95 && !window.location.hash) {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        if (max > 0) window.scrollTo({ top: (saved.pct / 100) * max, behavior: 'auto' });
      }
    }

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        const value = compute();
        saveEntry({ slug, title, kind, href, pct: value, updatedAt: Date.now() });
      });
    };
    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug, title, kind]);

  return (
    <div
      className='fixed inset-x-0 top-0 z-[70] h-1 bg-ij-accent-soft lg:left-60'
      role='progressbar'
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Progression de lecture : ${pct} %`}
    >
      <div
        className='h-full origin-left bg-ij-accent transition-transform duration-150 ease-out motion-reduce:transition-none'
        style={{ transform: `scaleX(${pct / 100})` }}
      />
    </div>
  );
}

/** Carte « Reprendre où vous en étiez » du hub, alimentée par la lecture locale. */
export function ResumeReadingCard() {
  const [entry, setEntry] = useState<ReadingEntry | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const entries = Object.values(readEntries())
      .filter((e) => e.pct >= 3 && e.pct < 100)
      .sort((a, b) => b.updatedAt - a.updatedAt);
    setEntry(entries[0] ?? null);
    setLoaded(true);
  }, []);

  if (!loaded) return null;

  if (!entry) {
    return (
      <section className='h-card mb-8 p-5' aria-label='Reprise de lecture'>
        <p className='h-eyebrow'>Reprendre où vous en étiez</p>
        <p className='mt-2 text-sm leading-relaxed text-ij-text-muted'>
          Votre reprise apparaîtra ici après une première fiche ou synthèse lue sur cet appareil.
        </p>
      </section>
    );
  }

  return (
    <section className='h-card mb-8 p-5 sm:p-6' aria-labelledby='fondamentaux-reprise-title'>
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <div className='min-w-0'>
          <p className='h-eyebrow'>Reprendre où vous en étiez</p>
          <h2 id='fondamentaux-reprise-title' className='mt-1.5 text-xl font-bold tracking-tight text-ij-text'>
            {entry.title}
          </h2>
          <p className='mt-1 text-sm text-ij-text-muted'>
            {entry.kind} · lecture à {entry.pct} % sur cet appareil
          </p>
        </div>
        <Link
          href={entry.href}
          className='inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl border border-ij-border bg-ij-surface px-4 py-2.5 text-sm font-semibold text-ij-text transition-colors hover:border-ij-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
        >
          Reprendre
          <ArrowRight className='size-4' aria-hidden />
        </Link>
      </div>
      <div
        className='mt-4 h-2 overflow-hidden rounded-full bg-ij-accent-soft'
        role='progressbar'
        aria-valuenow={entry.pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Lecture de ${entry.title} : ${entry.pct} %`}
      >
        <div className='h-full origin-left rounded-full bg-ij-accent' style={{ transform: `scaleX(${entry.pct / 100})` }} />
      </div>
    </section>
  );
}
