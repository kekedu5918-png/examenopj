'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, Pause, Play, RotateCcw, Timer } from 'lucide-react';

import { GlassCard } from '@/components/ui/GlassCard';
import type { ExamenBlancSujet } from '@/data/examen-blanc';
import { cn } from '@/utils/cn';

function formatClock(totalSeconds: number): string {
  const s = Math.max(0, totalSeconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(sec).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

function SujetTimer({ dureeMinutes }: { dureeMinutes: number }) {
  const total = dureeMinutes * 60;
  const [remaining, setRemaining] = useState(total);
  const [running, setRunning] = useState(false);
  const endRef = useRef<number | null>(null);

  useEffect(() => {
    setRemaining(total);
    setRunning(false);
    endRef.current = null;
  }, [total]);

  useEffect(() => {
    if (!running) return;
    endRef.current = Date.now() + remaining * 1000;
    const id = window.setInterval(() => {
      if (endRef.current == null) return;
      const left = Math.round((endRef.current - Date.now()) / 1000);
      setRemaining(Math.max(0, left));
      if (left <= 0) setRunning(false);
    }, 500);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  const done = remaining === 0;

  return (
    <div className='flex flex-wrap items-center gap-3 rounded-xl border border-[#e6e6e1] bg-[#ffffff] px-4 py-3'>
      <span className='inline-flex items-center gap-2 text-sm font-bold text-[#111113]'>
        <Timer className='size-5 text-[#1b4d3e]' aria-hidden />
        <span className='tabular-nums' aria-live='polite'>
          {formatClock(remaining)}
        </span>
      </span>
      <span className='text-xs text-[#5f5f64]'>
        {done ? 'Temps écoulé, pose ton stylo et corrige.' : `Durée d’épreuve : ${formatClock(total)}`}
      </span>
      <span className='ml-auto flex gap-2'>
        <button
          type='button'
          onClick={() => setRunning((r) => !r)}
          disabled={done}
          className='inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-[#1b4d3e] px-3 py-2 text-sm font-semibold text-[#f7f7f5] disabled:opacity-40'
        >
          {running ? <Pause className='size-4' aria-hidden /> : <Play className='size-4' aria-hidden />}
          {running ? 'Pause' : remaining === total ? 'Démarrer' : 'Reprendre'}
        </button>
        <button
          type='button'
          onClick={() => {
            setRunning(false);
            setRemaining(total);
          }}
          className='inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-[#e6e6e1] px-3 py-2 text-sm font-semibold text-[#111113]'
        >
          <RotateCcw className='size-4' aria-hidden />
          Réinitialiser
        </button>
      </span>
    </div>
  );
}

function SujetPanel({ sujet }: { sujet: ExamenBlancSujet }) {
  const [corrigeVisible, setCorrigeVisible] = useState(false);
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const totalPoints = useMemo(() => sujet.grille.reduce((sum, g) => sum + g.points, 0), [sujet.grille]);

  return (
    <div className='space-y-8'>
      <GlassCard padding='p-6' className='border-[#e6e6e1] bg-white'>
        <p className='text-xs font-bold uppercase tracking-wide text-[#1b4d3e]'>
          {sujet.epreuve} · coefficient {sujet.coefficient} · sujet fictif d’entraînement
        </p>
        <h2 className='[font-family:Georgia,serif] mt-2 text-2xl font-bold text-[#111113]'>{sujet.titre}</h2>
        <ul className='mt-4 space-y-1.5 text-sm leading-relaxed text-[#111113]'>
          {sujet.consignes.map((c) => (
            <li key={c.slice(0, 48)} className='flex gap-2'>
              <CheckCircle2 className='mt-0.5 size-4 shrink-0 text-[#1a7f4b]' aria-hidden />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </GlassCard>

      <SujetTimer dureeMinutes={sujet.dureeMinutes} />

      <section aria-labelledby={`sujet-${sujet.id}`}>
        <h3 id={`sujet-${sujet.id}`} className='[font-family:Georgia,serif] text-xl font-bold text-[#111113]'>
          Sujet
        </h3>
        <div className='mt-4 space-y-6'>
          {sujet.sujet.map((bloc) => (
            <div key={bloc.titre}>
              <h4 className='text-sm font-bold uppercase tracking-wide text-[#1b4d3e]'>{bloc.titre}</h4>
              <div className='[font-family:Georgia,serif] mt-2 space-y-3 text-[15.5px] leading-[1.75] text-[#111113]'>
                {bloc.paragraphes.map((p) => (
                  <p key={p.slice(0, 48)}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby={`grille-${sujet.id}`}>
        <h3 id={`grille-${sujet.id}`} className='[font-family:Georgia,serif] text-xl font-bold text-[#111113]'>
          Grille de correction, {totalPoints} points
        </h3>
        <ul className='mt-4 space-y-2'>
          {sujet.grille.map((g) => (
            <li key={g.critere}>
              <GlassCard padding='p-4'>
                <p className='flex items-baseline justify-between gap-3 text-sm font-bold text-[#111113]'>
                  <span>{g.critere}</span>
                  <span className='shrink-0 rounded-full bg-[#e8efe9] px-2.5 py-0.5 text-xs font-bold text-[#1b4d3e]'>
                    {g.points} pt{g.points > 1 ? 's' : ''}
                  </span>
                </p>
                <p className='mt-1 text-sm leading-relaxed text-[#5f5f64]'>{g.attendu}</p>
              </GlassCard>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby={`corrige-${sujet.id}`}>
        <div className='flex flex-wrap items-center justify-between gap-3'>
          <h3 id={`corrige-${sujet.id}`} className='[font-family:Georgia,serif] text-xl font-bold text-[#111113]'>
            Corrigé type
          </h3>
          <button
            type='button'
            onClick={() => setCorrigeVisible((v) => !v)}
            className='inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#1b4d3e] px-4 py-2.5 text-sm font-semibold text-[#f7f7f5] hover:opacity-90'
          >
            {corrigeVisible ? <EyeOff className='size-4' aria-hidden /> : <Eye className='size-4' aria-hidden />}
            {corrigeVisible ? 'Masquer le corrigé' : 'Révéler le corrigé'}
          </button>
        </div>
        {corrigeVisible ? (
          <div className='mt-4 space-y-6'>
            {sujet.corrige.map((bloc) => (
              <div key={bloc.titre}>
                <h4 className='text-sm font-bold uppercase tracking-wide text-[#1a7f4b]'>{bloc.titre}</h4>
                <div className='[font-family:Georgia,serif] mt-2 space-y-3 text-[15.5px] leading-[1.75] text-[#111113]'>
                  {bloc.paragraphes.map((p) => (
                    <p key={p.slice(0, 48)}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className='mt-3 text-sm text-[#5f5f64]'>
            Termine ton épreuve au minuteur, puis révèle le corrigé et note-toi avec la grille.
          </p>
        )}
      </section>

      <section aria-labelledby={`autoeval-${sujet.id}`}>
        <h3 id={`autoeval-${sujet.id}`} className='[font-family:Georgia,serif] text-xl font-bold text-[#111113]'>
          Auto-évaluation guidée
        </h3>
        <ul className='mt-3 space-y-2'>
          {sujet.autoEvaluation.map((q, i) => (
            <li key={q.slice(0, 48)}>
              <label className='flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border border-[#e6e6e1] bg-[#ffffff] px-3 py-2.5 text-sm text-[#111113]'>
                <input
                  type='checkbox'
                  checked={Boolean(checked[i])}
                  onChange={(e) => setChecked((prev) => ({ ...prev, [i]: e.target.checked }))}
                  className='mt-0.5 size-5 shrink-0 accent-[#1b4d3e]'
                />
                <span className={cn(checked[i] && 'text-[#5f5f64] line-through')}>{q}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

type Props = {
  /** Sujets transmis par le serveur uniquement si l’accès Premium est autorisé. */
  sujets: ExamenBlancSujet[];
};

export function ExamenBlancClient({ sujets }: Props) {
  const [activeId, setActiveId] = useState(sujets[0]?.id ?? '');
  const active = sujets.find((s) => s.id === activeId) ?? sujets[0];

  return (
    <div className='space-y-6'>
      <div className='grid gap-2 sm:grid-cols-3' role='tablist' aria-label='Choisir une épreuve'>
        {sujets.map((s) => (
          <button
            key={s.id}
            type='button'
            role='tab'
            aria-selected={s.id === active?.id}
            onClick={() => setActiveId(s.id)}
            className={cn(
              'min-h-11 rounded-xl border px-4 py-3 text-left text-sm font-semibold',
              s.id === active?.id
                ? 'border-[#1b4d3e]/50 bg-[#e8efe9] text-[#111113]'
                : 'border-[#e6e6e1] bg-[#ffffff] text-[#5f5f64]',
            )}
          >
            {s.epreuve}
            <span className='mt-0.5 block text-xs font-normal text-[#5f5f64]'>
              {s.id === 'oral' ? 'Préparation 40 min · entretien 20 min' : `${s.dureeMinutes / 60} h`} · coefficient{' '}
              {s.coefficient}
            </span>
          </button>
        ))}
      </div>
      {active ? <SujetPanel key={active.id} sujet={active} /> : null}
    </div>
  );
}
