'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { FileStack, GraduationCap, Lock } from 'lucide-react';

import { EnqueteAlphaFormationProgramme } from '@/components/enquetes/EnqueteAlphaFormationProgramme';
import { EnqueteArticulation } from '@/components/enquetes/EnqueteArticulation';
import { EnqueteCompletePanel } from '@/components/enquetes/EnqueteCompletePanel';
import { EnquetePedagoPanel } from '@/components/enquetes/EnquetePedagoPanel';
import { EnquetePV } from '@/components/enquetes/EnquetePV';
import { EnqueteRapport } from '@/components/enquetes/EnqueteRapport';
import { EnqueteSujet } from '@/components/enquetes/EnqueteSujet';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import type { EnqueteComplete } from '@/data/enquetes-premium-a';
import type { EnqueteDocRender, EnqueteDocument, EnqueteMeta } from '@/data/enquetes-types';
import { cn } from '@/utils/cn';

type Props = {
  enquete: EnqueteMeta;
  /**
   * Rendus des documents, calculés côté serveur et transmis uniquement si
   * l’accès est autorisé (Alpha gratuit ou Premium). Aucune donnée
   * d’enquête n’est importée dans ce composant client.
   */
  docRenders?: Record<string, EnqueteDocRender | null>;
  /** Enquête complète Premium, transmise par le serveur si accès autorisé. */
  complete?: EnqueteComplete | null;
};

function CadrePill({ cadre }: { cadre: string }) {
  const c = cadre.toLowerCase();
  const mixed = cadre.includes('→') || c.includes('changement');
  const transversal = c.includes('transversal');
  if (transversal) {
    return (
      <span className='inline-flex rounded-full border border-ij-accent/35 bg-ij-accent-soft px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ij-accent'>
        Transversal
      </span>
    );
  }
  return (
    <span
      className={cn(
        'inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider',
        mixed
          ? 'border-ij-accent/35 bg-ij-accent-soft text-ij-accent'
          : 'border-ij-accent/35 bg-ij-surface text-ij-accent',
      )}
    >
      {mixed ? 'Évolution du cadre' : 'Flagrant / saisine'}
    </span>
  );
}

function renderDoc(
  enquete: EnqueteMeta,
  doc: EnqueteDocument,
  docRenders: Record<string, EnqueteDocRender | null>,
) {
  const data = docRenders[doc.id] ?? null;
  if (!data) {
    return (
      <p className='rounded-lg border border-ij-warning/30 bg-ij-surface p-4 text-sm text-ij-warning'>
        Ce document n’est pas encore en ligne. Il arrivera au fil de la formation.
      </p>
    );
  }

  switch (doc.type) {
    case 'sujet':
      return <EnqueteSujet code={enquete.code} render={data} />;
    case 'articulation':
    case 'articulation-suite':
      return <EnqueteArticulation code={enquete.code} render={data} />;
    case 'pv':
      return <EnquetePV code={enquete.code} render={data} />;
    case 'rapport':
      return <EnqueteRapport code={enquete.code} render={data} />;
    default:
      return null;
  }
}

export function EnqueteDetailClient({ enquete, docRenders = {}, complete = null }: Props) {
  const isPedago = enquete.contenuMode === 'pedago';
  const [tab, setTab] = useState(enquete.documents[0]?.id ?? '');
  const [alphaView, setAlphaView] = useState<'formation' | 'planches'>('formation');

  const tabs = useMemo(() => enquete.documents.map((d) => ({ id: d.id, label: d.label })), [enquete.documents]);

  const docTabsBlock = (
    <Tabs value={tab} onValueChange={setTab} className='w-full'>
      <TabsList className='mb-6 hidden h-auto w-full min-w-0 flex-wrap justify-start gap-1 rounded-xl border border-ij-border bg-ij-surface p-1.5 md:flex'>
        {tabs.map((t) => (
          <TabsTrigger
            key={t.id}
            value={t.id}
            className='rounded-lg px-3 py-2 text-xs font-semibold data-[state=active]:bg-ij-accent-soft data-[state=active]:text-ij-text md:text-sm'
          >
            {t.label}
          </TabsTrigger>
        ))}
      </TabsList>

      <div className='mb-4 md:hidden'>
        <label htmlFor='enquete-doc-select' className='sr-only'>
          Document
        </label>
        <select
          id='enquete-doc-select'
          value={tab}
          onChange={(e) => setTab(e.target.value)}
          className='w-full rounded-xl border border-ij-border bg-ij-surface px-3 py-2.5 text-sm text-ij-text'
        >
          {tabs.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      {enquete.documents.map((doc) => (
        <TabsContent key={doc.id} value={doc.id} className='mt-0 outline-none'>
          {renderDoc(enquete, doc, docRenders)}
        </TabsContent>
      ))}
    </Tabs>
  );

  if (isPedago) {
    return (
      <InteriorPageShell maxWidth='5xl' glow={SHELL_GLOW.coursHub} pad='default'>
          <nav className='mb-8 text-sm text-ij-text-subtle'>
            <Link href='/fondamentaux' className='text-ij-accent hover:text-ij-accent'>
              Cours
            </Link>
            <span className='mx-2'>/</span>
            <Link href='/enquetes' className='text-ij-accent hover:text-ij-accent'>
              Enquêtes
            </Link>
            <span className='mx-2'>/</span>
            <span className='text-ij-text-subtle'>{enquete.code}</span>
          </nav>

          <header className='mb-8 border-b border-ij-border pb-8'>
            <p className='text-xs font-bold uppercase tracking-[0.2em] text-ij-accent'>Parcours enquête — {enquete.themeCourt}</p>
            <h1 className='[font-family:Georgia,serif] mt-2 text-3xl font-bold text-ij-text md:text-4xl'>{enquete.titre}</h1>
            <p className='mt-2 text-lg text-ij-text'>
              {enquete.cadre}
            </p>
            <div className='mt-4 flex flex-wrap items-center gap-2'>
              <CadrePill cadre={enquete.cadre} />
              {enquete.premium ? (
                <span className='inline-flex items-center gap-1 rounded-full border border-ij-warning/40 bg-ij-surface px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ij-warning'>
                  <Lock className='size-3' aria-hidden />
                  Premium
                </span>
              ) : null}
              <span className='inline-flex rounded-full border border-ij-accent/35 bg-ij-accent-soft px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ij-accent'>
                Enquête complète corrigée
              </span>
            </div>
          </header>

          <EnquetePedagoPanel enquete={enquete} complete={complete} />
      </InteriorPageShell>
    );
  }

  return (
    <InteriorPageShell maxWidth='5xl' glow={SHELL_GLOW.coursHub} pad='default'>
        <nav className='mb-8 text-sm text-ij-text-subtle'>
          <Link href='/fondamentaux' className='text-ij-accent hover:text-ij-accent'>
            Cours
          </Link>
          <span className='mx-2'>/</span>
          <Link href='/enquetes' className='text-ij-accent hover:text-ij-accent'>
            Enquêtes
          </Link>
          <span className='mx-2'>/</span>
          <span className='text-ij-text-subtle'>{enquete.code}</span>
        </nav>

        <header className='mb-8 border-b border-ij-border pb-8'>
          <p className='text-xs font-bold uppercase tracking-[0.2em] text-ij-accent'>
            {enquete.id === 'alpha' ? 'Référentiel + planches — Alpha' : 'Planches d’entraînement'}
          </p>
          <h1 className='[font-family:Georgia,serif] mt-2 text-3xl font-bold text-ij-text md:text-4xl'>
            Enquête {enquete.code}
          </h1>
          <p className='mt-2 text-lg text-ij-text'>
            {enquete.qualification}
            <span className='text-ij-text-subtle'> — </span>
            <span className='text-ij-text-subtle'>{enquete.cadre}</span>
          </p>
          <div className='mt-4 flex flex-wrap items-center gap-2'>
            <CadrePill cadre={enquete.cadre} />
            {enquete.premium ? (
              <span className='inline-flex items-center gap-1 rounded-full border border-ij-warning/40 bg-ij-surface px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ij-warning'>
                <Lock className='size-3' aria-hidden />
                Premium
              </span>
            ) : null}
          </div>
          <dl className='mt-6 grid gap-3 text-sm text-ij-text-subtle sm:grid-cols-2'>
            <div>
              <dt className='text-xs uppercase tracking-wide text-ij-text-subtle'>OPJ</dt>
              <dd className='text-ij-text'>{enquete.personnages.opj}</dd>
            </div>
            <div>
              <dt className='text-xs uppercase tracking-wide text-ij-text-subtle'>Procédure</dt>
              <dd className='text-ij-text'>{enquete.procedure}</dd>
            </div>
            <div>
              <dt className='text-xs uppercase tracking-wide text-ij-text-subtle'>Date</dt>
              <dd className='text-ij-text'>{enquete.date}</dd>
            </div>
            <div>
              <dt className='text-xs uppercase tracking-wide text-ij-text-subtle'>Lieu</dt>
              <dd className='text-ij-text'>{enquete.lieu}</dd>
            </div>
          </dl>
        </header>

        {enquete.id === 'alpha' ? (
          <Tabs
            value={alphaView}
            onValueChange={(v) => setAlphaView(v as 'formation' | 'planches')}
            className='w-full'
          >
            <TabsList className='mb-8 grid w-full grid-cols-1 gap-2 rounded-2xl border border-ij-border bg-ij-surface p-2 sm:grid-cols-2'>
              <TabsTrigger
                value='formation'
                className='flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold data-[state=active]:bg-ij-surface data-[state=active]:text-ij-danger data-[state=active]:shadow-lg data-[state=active]:shadow-ij-text/10'
              >
                <GraduationCap className='h-5 w-5 shrink-0 opacity-90' aria-hidden />
                Programme de formation
              </TabsTrigger>
              <TabsTrigger
                value='planches'
                className='flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold data-[state=active]:bg-ij-accent-soft data-[state=active]:text-ij-text data-[state=active]:shadow-lg data-[state=active]:shadow-ij-text/10'
              >
                <FileStack className='h-5 w-5 shrink-0 opacity-90' aria-hidden />
                Planches PDF — sujet & corrigés
              </TabsTrigger>
            </TabsList>

            <TabsContent value='formation' className='mt-0 outline-none'>
              <EnqueteAlphaFormationProgramme />
            </TabsContent>

            <TabsContent value='planches' className='mt-0 outline-none'>
              <p className='mb-4 rounded-xl border border-ij-border bg-ij-surface px-4 py-3 text-sm text-ij-text-subtle'>
                Sujet, articulation, PV et rapport : entraîne-toi planche par planche. Pense à chronométrer comme à
                l’examen.
              </p>
              {docTabsBlock}
            </TabsContent>
          </Tabs>
        ) : (
          docTabsBlock
        )}

        {complete ? (
          <section aria-labelledby='couche-pedagogique' className='mt-12 border-t border-ij-border pt-10'>
            <h2 id='couche-pedagogique' className='[font-family:Georgia,serif] mb-6 text-2xl font-bold text-ij-text'>
              Travailler cette enquête
            </h2>
            <EnqueteCompletePanel enquete={enquete} complete={complete} sujetLabel='Sujet du dossier, relu acte par acte' />
          </section>
        ) : null}
    </InteriorPageShell>
  );
}
