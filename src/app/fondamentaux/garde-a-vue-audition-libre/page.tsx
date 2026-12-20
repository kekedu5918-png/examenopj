import type { Metadata } from 'next';
import Link from 'next/link';

import { Me2AutoTest } from '@/components/fondamentaux/me2/Me2AutoTest';
import { ReadingProgressTracker } from '@/components/fondamentaux/ReadingProgress';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import {
  ME2_AUDITION_LIBRE,
  ME2_COMPARATIF_GAV_AL,
  ME2_CONTROLE,
  ME2_DROITS,
  ME2_DUREES,
  ME2_FAITS_DISTINCTS,
  ME2_FOUILLE,
  ME2_LIENS,
  ME2_LIMITES_FASCICULE,
  ME2_MAJEUR_PROTEGE,
  ME2_MINEURS,
  ME2_MINEURS_DETAIL,
  ME2_OBJECTIFS_62_2,
  ME2_PIEGES,
  ME2_PLACEMENT,
  ME2_SOURCE,
  ME2_STATS,
  ME2_TIMELINE,
} from '@/data/me2-garde-a-vue-audition-libre';
import { openGraphForPage } from '@/utils/seo-metadata';

const TITLE = 'Garde à vue et audition libre — synthèse';
const DESCRIPTION =
  'Synthèse : placement, durées par régime, droits avec délais et autorités, mineurs, audition libre et auto-test pour l’oral OPJ.';

export const metadata: Metadata = {
  title: `${TITLE} | Fondamentaux | Examen OPJ`,
  description: DESCRIPTION,
  alternates: { canonical: '/fondamentaux/garde-a-vue-audition-libre' },
  ...openGraphForPage('/fondamentaux/garde-a-vue-audition-libre', TITLE, DESCRIPTION),
};

function Module({
  id,
  titre,
  children,
}: {
  id: string;
  titre: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className='scroll-mt-24 space-y-4'>
      <h2 className='font-ij-display text-2xl font-semibold tracking-tight text-ij-text'>
        {titre}
      </h2>
      {children}
    </section>
  );
}

function Table({ titre, rows }: { titre: string; rows: Array<Record<string, string>> }) {
  const keys = rows[0] ? Object.keys(rows[0]) : [];
  return (
    <div className='rounded-xl border border-ij-border/50 bg-ij-surface'>
      <h3 className='border-b border-ij-border/40 px-4 py-3 font-semibold text-ij-text'>
        {titre}
      </h3>
      <div className='space-y-3 p-4 sm:hidden'>
        {rows.map((row, i) => (
          <div key={i} className='rounded-lg border border-ij-border/40 p-3'>
            {keys.map((k) => (
              <p key={k} className='text-sm leading-relaxed text-ij-text'>
                <span className='font-semibold text-ij-text-muted'>{k} : </span>
                {row[k] ?? '—'}
              </p>
            ))}
          </div>
        ))}
      </div>
      <table className='hidden w-full text-left text-sm sm:table'>
        <thead>
          <tr className='border-b border-ij-border/35'>
            {keys.map((k) => (
              <th key={k} scope='col' className='px-4 py-3 font-semibold text-ij-text-muted'>
                {k}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className='border-b border-ij-border/25 last:border-0'>
              {keys.map((k) => (
                <td key={k} className='px-4 py-3 align-top text-ij-text'>
                  {row[k] ?? '—'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className='inline-flex rounded-full bg-ij-accent-soft px-3 py-1 text-xs font-semibold text-ij-accent'>
      {children}
    </span>
  );
}

export default function Me2SynthesePage() {
  return (
    <InteriorPageShell maxWidth='4xl' glow={SHELL_GLOW.fondamentaux} pad='default'>
      <ReadingProgressTracker slug='garde-a-vue-audition-libre' title='Garde à vue et audition libre' kind='Synthèse' />
      <nav className='mb-6 text-sm text-ij-text-muted'>
        <Link href='/fondamentaux' className='text-ij-accent'>
          Fondamentaux
        </Link>
        <span className='mx-2' aria-hidden>
          /
        </span>
        <span>Synthèse</span>
      </nav>

      <SectionTitle
        badge='Oral et procédure'
        title='Garde à vue et audition libre'
        subtitle='L’essentiel en modules courts : délais, autorités et pièges d’abord, détail repliable ensuite.'
        titleAs='h1'
      />
      <p className='mt-3 text-xs text-ij-text-subtle'>Source : {ME2_SOURCE}.</p>

      <div className='mt-8 grid grid-cols-2 gap-3 md:grid-cols-4'>
        {ME2_STATS.map((s) => (
          <div key={s.label} className='rounded-xl border border-ij-border/50 bg-ij-surface p-4'>
            <p className='font-ij-display text-2xl font-semibold text-ij-text'>{s.valeur}</p>
            <p className='mt-1 text-xs leading-snug text-ij-text-muted'>{s.label}</p>
          </div>
        ))}
      </div>

      <nav aria-label='Sommaire de la synthèse' className='mt-6 flex flex-wrap gap-2'>
        {[
          ['#placement', 'Placement'],
          ['#durees', 'Durées'],
          ['#droits', 'Droits'],
          ['#mineurs', 'Mineurs'],
          ['#audition-libre', 'Audition libre'],
          ['#auto-test', 'Auto-test'],
        ].map(([href, label]) => (
          <a
            key={href}
            href={href}
            className='inline-flex min-h-[44px] items-center rounded-full border border-ij-border bg-ij-surface px-4 text-sm font-semibold text-ij-text'
          >
            {label}
          </a>
        ))}
      </nav>

      <div className='mt-12 space-y-14'>
        <Module id='placement' titre='1. Placement : les conditions qui font tout'>
          <p className='leading-relaxed text-ij-text'>{ME2_PLACEMENT.essentiel}</p>
          <ul className='list-disc space-y-2 pl-5 text-ij-text-muted'>
            {ME2_PLACEMENT.conditions.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <div className='rounded-xl border border-ij-border/50 bg-ij-surface p-4'>
            <h3 className='font-semibold text-ij-text'>Les 6 objectifs de l’art. 62-2 — un seul suffit</h3>
            <ol className='mt-3 list-decimal space-y-2 pl-5 text-sm text-ij-text-muted'>
              {ME2_OBJECTIFS_62_2.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ol>
          </div>
          <details className='rounded-xl border border-ij-border/50 bg-ij-surface p-4'>
            <summary className='min-h-[44px] cursor-pointer font-semibold text-ij-text'>
              Avis au magistrat, point de départ, cas limites
            </summary>
            <div className='mt-3 space-y-3 text-sm leading-relaxed text-ij-text-muted'>
              <p>{ME2_PLACEMENT.avisMagistrat}</p>
              <p>{ME2_PLACEMENT.pointDepart}</p>
              <ul className='list-disc space-y-2 pl-5'>
                {ME2_PLACEMENT.casLimites.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </details>
          <Table titre='Garde à vue contre audition libre' rows={ME2_COMPARATIF_GAV_AL} />
        </Module>

        <Module id='durees' titre='2. Durées et prolongations par régime'>
          <ol className='space-y-3'>
            {ME2_TIMELINE.map((t) => (
              <li
                key={t.moment}
                className='flex gap-3 rounded-xl border border-ij-border/50 bg-ij-surface p-4'
              >
                <span className='shrink-0 font-ij-display font-semibold text-ij-accent'>
                  {t.moment}
                </span>
                <span className='text-sm leading-relaxed text-ij-text-muted'>{t.texte}</span>
              </li>
            ))}
          </ol>
          <Table titre='Plafond, autorité, condition' rows={ME2_DUREES} />
        </Module>

        <Module id='droits' titre='3. Les droits, un par un'>
          <div className='space-y-3'>
            {ME2_DROITS.map((d) => (
              <article
                key={d.droit}
                className='rounded-xl border border-ij-border/50 bg-ij-surface p-4'
              >
                <div className='flex flex-wrap items-center gap-2'>
                  <h3 className='font-semibold text-ij-text'>{d.droit}</h3>
                  <Badge>Art. {d.article}</Badge>
                </div>
                <p className='mt-2 text-sm leading-relaxed text-ij-text'>{d.essentiel}</p>
                <div className='mt-3 flex flex-wrap gap-2'>
                  <Badge>Délai : {d.delai}</Badge>
                  <Badge>Autorité : {d.autorite}</Badge>
                  {d.sanction !== '—' ? <Badge>Sanction : {d.sanction}</Badge> : null}
                </div>
                <details className='mt-2'>
                  <summary className='flex min-h-[44px] cursor-pointer items-center text-sm font-semibold text-ij-accent'>
                    Détail et exceptions
                  </summary>
                  <p className='pb-2 text-sm leading-relaxed text-ij-text-muted'>{d.detail}</p>
                </details>
              </article>
            ))}
          </div>
          <div className='rounded-xl border border-ij-border/50 bg-ij-surface p-4'>
            <h3 className='font-semibold text-ij-text'>Contrôle, fin de mesure, fouille</h3>
            <ul className='mt-3 list-disc space-y-2 pl-5 text-sm text-ij-text-muted'>
              {ME2_CONTROLE.map((c) => (
                <li key={c}>{c}</li>
              ))}
              {ME2_FOUILLE.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <p className='mt-3 text-sm leading-relaxed text-ij-text-muted'>{ME2_FAITS_DISTINCTS}</p>
            <p className='mt-2 text-sm leading-relaxed text-ij-text-muted'>{ME2_MAJEUR_PROTEGE}</p>
          </div>
        </Module>

        <Module id='mineurs' titre='4. Mineurs : trois tranches, trois régimes'>
          <Table titre='Retenue et garde à vue du mineur' rows={ME2_MINEURS} />
          <ul className='list-disc space-y-2 pl-5 text-sm text-ij-text-muted'>
            {ME2_MINEURS_DETAIL.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Module>

        <Module id='audition-libre' titre='5. Audition libre : libre, donc sans contrainte'>
          <p className='leading-relaxed text-ij-text'>{ME2_AUDITION_LIBRE.essentiel}</p>
          <div className='rounded-xl border border-ij-border/50 bg-ij-surface p-4'>
            <h3 className='font-semibold text-ij-text'>Droits notifiés avant l’audition (art. 61-1)</h3>
            <ol className='mt-3 list-decimal space-y-2 pl-5 text-sm text-ij-text-muted'>
              {ME2_AUDITION_LIBRE.droits.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ol>
          </div>
          <p className='text-sm leading-relaxed text-ij-text-muted'>{ME2_AUDITION_LIBRE.avocat}</p>
          <p className='text-sm leading-relaxed text-ij-text-muted'>{ME2_AUDITION_LIBRE.bascule}</p>
        </Module>

        <Module id='pieges' titre='6. Pièges d’oral'>
          <ul className='space-y-2'>
            {ME2_PIEGES.map((p) => (
              <li
                key={p}
                className='rounded-xl border border-ij-warning/40 bg-ij-surface p-4 text-sm leading-relaxed text-ij-text'
              >
                {p}
              </li>
            ))}
          </ul>
        </Module>

        <Module id='auto-test' titre='7. Auto-test : délais et seuils par cœur'>
          <Me2AutoTest />
        </Module>

        <section className='space-y-4'>
          <h2 className='font-ij-display text-2xl font-semibold tracking-tight text-ij-text'>
            Continuer
          </h2>
          <div className='grid gap-3 sm:grid-cols-2'>
            {ME2_LIENS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className='flex min-h-[44px] items-center rounded-xl border border-ij-border/50 bg-ij-surface px-4 py-3 font-semibold text-ij-text'
              >
                {l.label}
              </Link>
            ))}
          </div>
          <details className='rounded-xl border border-ij-border/50 bg-ij-surface p-4'>
            <summary className='min-h-[44px] cursor-pointer text-sm font-semibold text-ij-text-muted'>
              Ce que cette synthèse ne couvre pas
            </summary>
            <ul className='mt-2 list-disc space-y-1 pl-5 text-sm text-ij-text-muted'>
              {ME2_LIMITES_FASCICULE.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </details>
        </section>
      </div>
    </InteriorPageShell>
  );
}
