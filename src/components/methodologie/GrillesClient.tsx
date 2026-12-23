'use client';

import { useMemo, useState } from 'react';
import { Printer } from 'lucide-react';

import { GlassCard } from '@/components/ui/GlassCard';
import { type Grille,GRILLE_SEUILS, GRILLES, REGLES_AUTO_NOTATION } from '@/features/methodologie/data';
import { cn } from '@/utils/cn';

function seuilLabel(note: number): string {
  return GRILLE_SEUILS.find((s) => note >= s.min)?.label ?? '';
}

function GrilleInteractive({ grille }: { grille: Grille }) {
  const [notes, setNotes] = useState<Record<string, number>>({});
  const [plafondApplique, setPlafondApplique] = useState(false);

  const totalBrut = useMemo(
    () => grille.criteres.reduce((acc, c) => acc + (notes[c.label] ?? 0), 0),
    [grille, notes],
  );
  const total = plafondApplique ? Math.min(totalBrut, 9) : totalBrut;

  return (
    <div>
      <div className='space-y-3 print:hidden'>
        {grille.criteres.map((c) => {
          const value = notes[c.label] ?? 0;
          return (
            <GlassCard key={c.label} className='p-4' padding='p-0'>
              <div className='flex flex-wrap items-baseline justify-between gap-2'>
                <label htmlFor={`grille-${grille.id}-${c.label}`} className='font-semibold text-ij-text'>
                  {c.label}
                  <span className='ml-2 text-sm font-medium text-ij-text-muted'>/ {c.max}</span>
                </label>
                <span className='font-ij-mono text-lg font-bold text-ij-accent'>{value.toFixed(1).replace('.', ',')}</span>
              </div>
              <p className='mt-1 text-sm text-ij-text-muted'>{c.aide}</p>
              <input
                id={`grille-${grille.id}-${c.label}`}
                type='range'
                min={0}
                max={c.max}
                step={0.5}
                value={value}
                onChange={(e) => setNotes((prev) => ({ ...prev, [c.label]: Number(e.target.value) }))}
                className='mt-3 w-full accent-[#1b4d3e]'
                aria-describedby={`grille-${grille.id}-${c.label}-aide`}
              />
            </GlassCard>
          );
        })}
      </div>

      <GlassCard className='mt-5 border-ij-accent/30 p-5 print:hidden' padding='p-0'>
        <label className='flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ij-text'>
          <input
            type='checkbox'
            checked={plafondApplique}
            onChange={(e) => setPlafondApplique(e.target.checked)}
            className='mt-1 size-4 accent-[#1b4d3e]'
          />
          <span>
            <strong>Plafond :</strong> {grille.plafond}
          </span>
        </label>
        <p className='mt-4 font-display text-3xl font-bold text-ij-text'>
          {total.toFixed(1).replace('.', ',')} <span className='text-lg font-medium text-ij-text-muted'>/ 20</span>
          {plafondApplique && totalBrut > 9 ? (
            <span className='ml-3 align-middle text-sm font-semibold text-ij-warning'>
              (brut : {totalBrut.toFixed(1).replace('.', ',')} — plafonné)
            </span>
          ) : null}
        </p>
        <p className='mt-1 text-sm text-ij-text-muted'>{seuilLabel(total)}</p>
        <p className='mt-2 text-xs text-ij-text-muted'>
          Seuils et pondérations : c’est une reconstruction pédagogique, indiquée comme telle — le jury ne publie pas son barème.
        </p>
      </GlassCard>

      {/* Version imprimable : critères et cases vides, à remplir au stylo. */}
      <div className='hidden print:block'>
        <h3 className='font-display text-lg font-bold'>
          {grille.titre} — {grille.duree}
        </h3>
        <table className='mt-3 w-full border-collapse text-sm'>
          <thead>
            <tr>
              <th className='border border-black/40 px-2 py-1 text-left'>Critère</th>
              <th className='border border-black/40 px-2 py-1 text-left'>Max</th>
              <th className='border border-black/40 px-2 py-1 text-left'>Ma note</th>
            </tr>
          </thead>
          <tbody>
            {grille.criteres.map((c) => (
              <tr key={c.label}>
                <td className='border border-black/40 px-2 py-1.5'>
                  {c.label} — <span className='text-black/60'>{c.aide}</span>
                </td>
                <td className='border border-black/40 px-2 py-1.5'>{c.max}</td>
                <td className='border border-black/40 px-2 py-1.5'>&nbsp;</td>
              </tr>
            ))}
            <tr>
              <td className='border border-black/40 px-2 py-1.5 font-bold'>Total (plafond éventuel appliqué)</td>
              <td className='border border-black/40 px-2 py-1.5 font-bold'>20</td>
              <td className='border border-black/40 px-2 py-1.5'>&nbsp;</td>
            </tr>
          </tbody>
        </table>
        <p className='mt-2 text-xs text-black/60'>{grille.plafond}</p>
      </div>
    </div>
  );
}

export function GrillesClient() {
  const [active, setActive] = useState<Grille['id']>('e1');
  const grille = GRILLES.find((g) => g.id === active) ?? GRILLES[0];

  return (
    <div>
      <div className='mb-6 flex flex-wrap items-center gap-3 print:hidden'>
        <div role='tablist' aria-label='Choisir une grille' className='flex flex-wrap gap-2'>
          {GRILLES.map((g) => (
            <button
              key={g.id}
              role='tab'
              aria-selected={g.id === active}
              onClick={() => setActive(g.id)}
              className={cn(
                'inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-semibold transition-colors',
                g.id === active
                  ? 'border-ij-accent bg-ij-accent text-white'
                  : 'border-ij-border bg-ij-surface text-ij-text-muted hover:text-ij-text',
              )}
            >
              {g.id === 'oral' ? 'Oral' : g.id === 'e1' ? 'Épreuve 1' : 'Épreuve 2'}
            </button>
          ))}
        </div>
        <button
          type='button'
          onClick={() => window.print()}
          className='inline-flex min-h-11 items-center gap-2 rounded-full border border-ij-border bg-ij-surface px-4 py-2 text-sm font-semibold text-ij-text transition-colors hover:border-ij-accent/50'
        >
          <Printer className='size-4' aria-hidden /> Imprimer la grille
        </button>
      </div>

      <h2 className='font-display text-2xl font-bold text-ij-text print:hidden'>
        {grille.titre} <span className='text-base font-medium text-ij-text-muted'>— {grille.duree}</span>
      </h2>
      <div className='mt-5'>
        <GrilleInteractive key={grille.id} grille={grille} />
      </div>

      <GlassCard className='mt-10 p-5 md:p-6 print:hidden' padding='p-0'>
        <h2 className='font-display text-xl font-bold text-ij-text'>Les règles pour te noter honnêtement</h2>
        <p className='mt-1 text-sm text-ij-text-muted'>Une grille ne vaut que si tu notes honnêtement. Cinq règles :</p>
        <ol className='mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ij-text-muted'>
          {REGLES_AUTO_NOTATION.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ol>
        <p className='mt-4 text-sm text-ij-text-muted'>
          Rappel officiel : chaque épreuve sur 20, note ≤ 5 éliminatoire, réussite à 60/120. La grille épreuve 1 reprend le barème
          de formation ; les deux autres sont reconstruites. Le barème du jury n’est pas publié.
        </p>
      </GlassCard>
    </div>
  );
}
