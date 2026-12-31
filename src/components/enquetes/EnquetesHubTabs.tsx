'use client';

import { Fragment, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  LayoutGrid,
  Lightbulb,
  Sparkles,
  Table2,
} from 'lucide-react';

import { EnqueteHub } from '@/components/enquetes/EnqueteHub';
import { MethodoRappel } from '@/components/methodo/MethodoRappel';
import { GlassCard } from '@/components/ui/GlassCard';
import type { EnqueteMeta } from '@/data/enquetes-types';
import { cn } from '@/utils/cn';

const PARCOURS_IDS = ['alpha', 'bravo', 'charlie'] as const;

const PARCOURS_STYLE: Record<
  string,
  { bubble: string; ring: string; label: string; step: string }
> = {
  alpha: {
    bubble: 'bg-ij-surface border-ij-danger/40 text-ij-danger',
    ring: 'ring-ij-danger/30',
    label: 'bg-ij-surface text-ij-danger border-ij-danger/30',
    step: 'text-ij-danger',
  },
  bravo: {
    bubble: 'bg-ij-accent-soft border-ij-accent/40 text-ij-accent',
    ring: 'ring-ij-accent/30',
    label: 'bg-ij-accent-soft text-ij-accent border-ij-accent/30',
    step: 'text-ij-accent',
  },
  charlie: {
    bubble: 'bg-ij-surface border-ij-warning/35 text-ij-warning',
    ring: 'ring-ij-warning/30',
    label: 'bg-ij-surface text-ij-warning border-ij-warning/30',
    step: 'text-ij-warning',
  },
};

type HubTab = 'parcours' | 'catalogue' | 'memos';

const TAB_DEF: { id: HubTab; label: string; short: string; icon: typeof Sparkles }[] = [
  { id: 'parcours', label: 'Parcours formation', short: 'A → B → C', icon: GraduationCap },
  { id: 'catalogue', label: 'Toutes les enquêtes', short: 'Catalogue', icon: LayoutGrid },
  { id: 'memos', label: 'Mémos & méthode', short: 'Flash', icon: Lightbulb },
];

function ParcoursFormation({ enquetes }: { enquetes: EnqueteMeta[] }) {
  const trio = PARCOURS_IDS.map((id) => enquetes.find((e) => e.id === id)).filter(Boolean) as EnqueteMeta[];

  return (
    <div className='space-y-10'>
      {/* Bulles fil conducteur */}
      <div className='rounded-3xl border border-ij-border bg-ij-surface p-6 md:p-8'>
        <p className='text-center text-[11px] font-bold uppercase tracking-[0.28em] text-ij-accent/90'>Parcours de formation — dans l’ordre</p>
        <p className='mx-auto mt-2 max-w-xl text-center text-sm text-ij-text'>
          Fais-les dans l’ordre, comme en formation : <strong className='text-ij-text'>Alpha</strong>, puis{' '}
          <strong className='text-ij-text'>Bravo</strong>, puis <strong className='text-ij-text'>Charly</strong>. Tu exploreras
          le reste du catalogue après.
        </p>

        <div className='mt-8 flex flex-col items-center gap-6 md:flex-row md:flex-wrap md:justify-center md:gap-4'>
          {trio.map((e, i) => {
            const st = PARCOURS_STYLE[e.id] ?? PARCOURS_STYLE.alpha;
            return (
              <Fragment key={e.id}>
                {i > 0 ? (
                  <ArrowRight
                    className='hidden h-7 w-7 shrink-0 rotate-90 text-ij-text-subtle md:block md:rotate-0'
                    aria-hidden
                  />
                ) : null}
                <div className='flex w-full max-w-[240px] flex-col items-center'>
                  <div
                    className={cn(
                      // Largeur fluide : « CHARLY » (7 lettres) débordait du cadre fixe de 7rem en desktop.
                      'flex h-24 w-full max-w-[11rem] flex-col items-center justify-center rounded-2xl border-2 px-3 shadow-ij-card ring-2 md:h-28',
                      st.bubble,
                      st.ring,
                    )}
                  >
                    <span className={cn('max-w-full whitespace-nowrap text-2xl font-black tracking-tight md:text-[1.65rem]', st.step)}>{e.code}</span>
                    <span className='mt-1 text-[10px] font-semibold uppercase tracking-wider'>
                      {i + 1} / 3
                    </span>
                  </div>
                  <Link
                    href={`/enquetes/${e.id}`}
                    className='mt-2 inline-flex min-h-11 items-center text-center text-sm font-bold text-ij-text underline-offset-4 transition hover:text-ij-accent hover:underline'
                  >
                    {e.titre.replace(/^Enquête \w+ — /, '')}
                  </Link>
                  <span
                    className={cn(
                      'mt-2 inline-flex max-w-full rounded-full border px-2.5 py-0.5 text-center text-[10px] font-bold uppercase tracking-wide',
                      st.label,
                    )}
                    title={e.cadre}
                  >
                    {e.cadre.length > 40 ? `${e.cadre.slice(0, 38)}…` : e.cadre}
                  </span>
                </div>
              </Fragment>
            );
          })}
        </div>
      </div>

      {/* Tableau comparatif */}
      <div className='overflow-x-auto rounded-2xl border border-ij-border bg-ij-surface'>
        <table className='w-full min-w-[520px] border-collapse text-left text-sm'>
          <caption className='border-b border-ij-border bg-ij-accent-soft px-4 py-3 text-left text-xs font-bold uppercase tracking-widest text-ij-accent'>
            Synthèse rapide — les trois du parcours
          </caption>
          <thead>
            <tr className='border-b border-ij-border text-xs uppercase tracking-wide text-ij-text'>
              <th className='px-4 py-3 font-semibold'>Enquête</th>
              <th className='px-4 py-3 font-semibold'>Thème</th>
              <th className='px-4 py-3 font-semibold'>Cadre procédural</th>
              <th className='px-4 py-3 font-semibold'>Accès</th>
              <th className='px-4 py-3 font-semibold'>Action</th>
            </tr>
          </thead>
          <tbody>
            {trio.map((e) => {
              const st = PARCOURS_STYLE[e.id] ?? PARCOURS_STYLE.alpha;
              return (
                <tr key={e.id} className='border-b border-ij-border last:border-0'>
                  <td className='px-4 py-3'>
                    <span
                      className={cn(
                        'inline-flex rounded-lg border px-2 py-1 text-xs font-black',
                        st.label,
                      )}
                    >
                      {e.code}
                    </span>
                  </td>
                  <td className='max-w-[200px] px-4 py-3 text-ij-text'>{e.themeCourt ?? '—'}</td>
                  <td className='px-4 py-3 text-ij-text'>{e.cadre}</td>
                  <td className='px-4 py-3'>
                    {e.premium ? (
                      <span className='rounded-full border border-ij-warning/40 bg-ij-surface px-2 py-0.5 text-[11px] font-bold text-ij-warning'>
                        Premium
                      </span>
                    ) : (
                      <span className='rounded-full border border-ij-accent/40 bg-ij-surface px-2 py-0.5 text-[11px] font-bold text-ij-accent'>
                        Gratuit
                      </span>
                    )}
                  </td>
                  <td className='px-4 py-3'>
                    <Link
                      href={`/enquetes/${e.id}`}
                      className='inline-flex min-h-10 items-center px-1 font-semibold text-ij-accent underline-offset-2 hover:text-ij-accent hover:underline'
                    >
                      Ouvrir
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className='flex flex-wrap justify-center gap-3 text-sm'>
        <Link
          href='/enquetes/alpha'
          className='inline-flex min-h-11 items-center gap-2 rounded-xl border border-ij-danger/35 bg-ij-surface px-4 py-2.5 font-semibold text-ij-danger transition hover:bg-ij-surface'
        >
          <BookOpen className='h-4 w-4' aria-hidden />
          Commencer par Alpha
        </Link>
        <Link
          href='/epreuves/epreuve-2'
          className='inline-flex min-h-11 items-center gap-2 rounded-xl border border-ij-border bg-ij-surface px-4 py-2.5 font-semibold text-ij-text transition hover:bg-ij-surface-3'
        >
          <ClipboardCheck className='h-4 w-4' aria-hidden />
          Fiche Épreuve 2
        </Link>
      </div>
    </div>
  );
}

function MemosPanel() {
  const memos = [
    {
      title: 'Cartouche Épreuve 2',
      color: 'border-ij-accent/35 bg-ij-surface',
      accent: 'text-ij-accent',
      body: 'Dans chaque cartouche, tu écris qui agit, quand, sous quel titre et pour quoi — en faits télégraphiques.',
      href: '/epreuves/epreuve-2',
      cta: 'Voir la méthode',
    },
    {
      title: 'PRQC — Épreuve 1',
      color: 'border-ij-accent/35 bg-ij-accent-soft',
      accent: 'text-ij-accent',
      body: 'Pour qualifier, cite les éléments mot pour mot, depuis le référentiel infractions.',
      href: '/infractions',
      cta: 'Référentiel',
    },
    {
      title: 'Articulation guidée',
      color: 'border-ij-accent/35 bg-ij-accent-soft',
      accent: 'text-ij-accent',
      body: 'Les modèles d’Alpha et de Bravo, débloqués après validation — puis à toi de jouer en chronométré.',
      href: '/entrainement/articulation',
      cta: 'Lancer',
    },
    {
      title: 'Tableau récap entraînement',
      color: 'border-ij-warning/35 bg-ij-surface',
      accent: 'text-ij-warning',
      body: 'Filtre par thème du programme et révise en mode flash.',
      href: '/entrainement/recapitulatif',
      cta: 'Ouvrir',
    },
  ];

  return (
    <div className='space-y-8'>
      <div className='grid gap-4 sm:grid-cols-2'>
        {memos.map((m) => (
          <GlassCard
            key={m.title}
            hover
            padding='p-5'
            className={cn(
              'border bg-ij-surface',
              m.color,
            )}
          >
            <div className='flex items-start gap-3'>
              <span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ij-border bg-ij-text/20'>
                <Table2 className={cn('h-5 w-5', m.accent)} aria-hidden />
              </span>
              <div className='min-w-0'>
                <h3 className={cn('font-display text-lg font-bold', m.accent)}>{m.title}</h3>
                <p className='mt-2 text-sm leading-relaxed text-ij-text'>{m.body}</p>
                <Link
                  href={m.href}
                  className='mt-3 inline-flex min-h-11 items-center gap-1 px-1 text-sm font-semibold text-ij-text underline-offset-2 hover:underline'
                >
                  {m.cta}
                  <ArrowRight className='h-4 w-4' aria-hidden />
                </Link>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      <div className='grid gap-4 md:grid-cols-2'>
        <MethodoRappel title='Épreuve 2' variant='accent'>
          <p>
            Une cartouche = <strong>qui</strong> agit, <strong>quand</strong>, <strong>sous quel titre</strong>, pour{' '}
            <strong>quoi</strong> (faits télégraphiques).
          </p>
          <p>
            Méthode détaillée :{' '}
            <Link href='/epreuves/epreuve-2' className='inline-flex min-h-10 items-center px-1 font-semibold text-ij-accent underline'>
              page épreuve 2
            </Link>
            .
          </p>
        </MethodoRappel>
        <MethodoRappel title='Qualification (épreuve 1)' id='methodo-ep1'>
          <p>
            Garde la <strong>PRQC</strong> et cite les éléments <strong>mot pour mot</strong> depuis ton référentiel — pas
            depuis ton cahier de brouillon.
          </p>
          <p>
            <Link href='/entrainement/recapitulatif' className='inline-flex min-h-10 items-center px-1 font-semibold text-ij-text underline'>
              Tableau récap
            </Link>{' '}
            pour l’entraînement flash.
          </p>
        </MethodoRappel>
      </div>

      <p className='text-center text-xs text-ij-text-subtle'>
        Rappels de méthode :{' '}
        <Link href='/entrainement' className='inline-flex min-h-10 items-center px-1 text-ij-accent underline-offset-2 hover:underline'>
          hub Entraînement
        </Link>
        .
      </p>
    </div>
  );
}

export function EnquetesHubTabs({ enquetes }: { enquetes: EnqueteMeta[] }) {
  const [tab, setTab] = useState<HubTab>('parcours');

  return (
    <div className='space-y-8'>
      {/* Onglets style bulles */}
      <div
        role='tablist'
        aria-label='Sections du hub enquêtes'
        className='flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-stretch'
      >
        {TAB_DEF.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type='button'
              role='tab'
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className={cn(
                'flex flex-1 items-center gap-3 rounded-2xl border px-4 py-3 text-left transition sm:min-w-[160px] sm:flex-initial',
                active
                  ? 'border-ij-accent/50 bg-ij-accent-soft shadow-ij-card shadow-ij-text/10 ring-1 ring-ij-accent/30'
                  : 'border-ij-border bg-ij-surface hover:border-ij-border-medium hover:bg-ij-surface-3',
              )}
            >
              <span
                className={cn(
                  'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border',
                  active ? 'border-ij-accent/40 bg-ij-accent-soft text-ij-accent' : 'border-ij-border bg-ij-text/20 text-ij-text',
                )}
              >
                <Icon className='h-5 w-5' aria-hidden />
              </span>
              <span className='min-w-0'>
                <span className='block text-sm font-bold text-ij-text'>{t.label}</span>
                <span className='text-xs text-ij-text'>{t.short}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div role='tabpanel' className='min-h-[200px]'>
        {tab === 'parcours' ? <ParcoursFormation enquetes={enquetes} /> : null}
        {tab === 'catalogue' ? (
          <div className='space-y-6'>
            <div>
              <h2 className='[font-family:Georgia,serif] text-xl font-bold text-ij-text md:text-2xl'>Toutes les enquêtes</h2>
              <p className='mt-2 max-w-2xl text-sm text-ij-text'>
                Toutes les planches et les fiches pédagogiques. Utilise les filtres si tu veux ne travailler que la
                flagrance, le préliminaire ou un changement de cadre.
              </p>
            </div>
            <EnqueteHub enquetes={enquetes} />
          </div>
        ) : null}
        {tab === 'memos' ? <MemosPanel /> : null}
      </div>
    </div>
  );
}
