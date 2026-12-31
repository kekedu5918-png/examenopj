'use client';

import { BookOpen, ClipboardList, GraduationCap } from 'lucide-react';

import { AlphaCadresFlagranceFiche } from '@/components/cours/formation/AlphaCadresFlagranceFiche';
import { AlphaPvFormalismFiche } from '@/components/cours/formation/AlphaPvFormalismFiche';
import {
  ALPHA_FORMATION_SCENARIO,
  ALPHA_FORMATION_SECTIONS,
  ALPHA_FORMATION_TITRE,
} from '@/data/enquetes/alpha-formation-programme';
import { cn } from '@/utils/cn';

/**
 * Programme de formation pour l’enquête Alpha : synthèse candidat de chaque
 * thème, fiches riches pour les deux thèmes procédure déjà détaillés.
 */
export function EnqueteAlphaFormationProgramme() {
  return (
    <section
      className='relative mb-10 overflow-hidden rounded-3xl border border-ij-accent/30 bg-ij-surface p-5 shadow-ij-card shadow-ij-text/10 md:p-8'
      aria-labelledby='alpha-formation-title'
    >
      <div
        className='pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-ij-accent-soft blur-3xl'
        aria-hidden
      />
      <div className='relative flex flex-wrap items-start gap-3'>
        <span className='inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-ij-accent/40 bg-ij-accent-soft text-ij-accent shadow-lg shadow-ij-text/10'>
          <GraduationCap className='h-6 w-6' aria-hidden />
        </span>
        <div className='min-w-0 flex-1'>
          <p className='text-[11px] font-bold uppercase tracking-[0.2em] text-ij-accent/90'>Programme — formation</p>
          <h2 id='alpha-formation-title' className='[font-family:Georgia,serif] mt-1 text-xl font-bold text-ij-text md:text-2xl'>
            {ALPHA_FORMATION_TITRE}
          </h2>
          <p className='mt-2 text-sm text-ij-text'>({ALPHA_FORMATION_SCENARIO})</p>
          <div className='mt-4 flex flex-wrap gap-2'>
            <span className='rounded-full border border-ij-accent/35 bg-ij-accent-soft px-3 py-1 text-[11px] font-semibold text-ij-accent'>
              DPS / thèmes procédure
            </span>
            <span className='rounded-full border border-ij-warning/35 bg-ij-surface px-3 py-1 text-[11px] font-semibold text-ij-warning'>
              Mémo examen
            </span>
          </div>
          <p className='mt-3 text-xs leading-relaxed text-ij-text-subtle'>
            Synthèse de chaque thème du programme — bascule vers l’onglet <strong className='text-ij-text-subtle'>Planches PDF</strong> pour le
            sujet et les corrigés.
          </p>
        </div>
      </div>

      <div className='mt-8 space-y-10'>
        {ALPHA_FORMATION_SECTIONS.map((section) => (
          <div key={section.id}>
            <h3 className='mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-ij-text-subtle'>
              {section.id === 'dps' ? (
                <BookOpen className='h-4 w-4 text-ij-warning' aria-hidden />
              ) : (
                <ClipboardList className='h-4 w-4 text-ij-accent/90' aria-hidden />
              )}
              {section.titre}
            </h3>
            {section.id === 'dps' ? (
              <ul className='space-y-4'>
                {section.items.map((item) => (
                  <li key={item.id} className='list-none'>
                    <div className='rounded-xl border border-ij-border bg-ij-text/25 p-4'>
                      <p className='text-sm font-semibold leading-snug text-ij-text'>{item.titre}</p>
                      <div className='mt-3 border-l-2 border-ij-accent/40 pl-3 text-sm leading-relaxed text-ij-text-subtle'>
                        {item.corps}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <ol className='list-decimal space-y-4 pl-5 marker:font-medium marker:text-ij-text-subtle'>
                {section.items.map((item) => (
                  <li key={item.id} className='pl-2'>
                    <div className='rounded-xl border border-ij-border bg-ij-text/25 p-3 md:p-4'>
                      <p className='text-sm font-semibold leading-snug text-ij-text'>{item.titre}</p>
                      <div className='mt-3 text-sm leading-relaxed text-ij-text-subtle'>
                        {item.richModuleId === 'cadres-flagrance' ? (
                          <AlphaCadresFlagranceFiche />
                        ) : item.richModuleId === 'pv-formalisme-probant' ? (
                          <AlphaPvFormalismFiche />
                        ) : (
                          <div className='border-l-2 border-ij-accent/40 pl-3'>{item.corps}</div>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
