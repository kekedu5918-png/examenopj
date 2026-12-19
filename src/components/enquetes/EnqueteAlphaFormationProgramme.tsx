'use client';

import { BookOpen, ClipboardList, GraduationCap } from 'lucide-react';

import { AlphaCadresFlagranceFiche } from '@/components/cours/formation/AlphaCadresFlagranceFiche';
import { AlphaPvFormalismFiche } from '@/components/cours/formation/AlphaPvFormalismFiche';
import {
  ALPHA_FORMATION_PLACEHOLDER,
  ALPHA_FORMATION_SCENARIO,
  ALPHA_FORMATION_SECTIONS,
  ALPHA_FORMATION_TITRE,
} from '@/data/enquetes/alpha-formation-programme';
import { cn } from '@/utils/cn';

/**
 * Programme de formation (document centre) pour l’enquête Alpha.
 * Les onglets Sujet / Articulation / PV / Rapport restent inchangés en dessous.
 */
export function EnqueteAlphaFormationProgramme() {
  return (
    <section
      className='relative mb-10 overflow-hidden rounded-3xl border border-[#1b4d3e]/30 bg-white p-5 shadow-ij-card shadow-[#111113]/10 md:p-8'
      aria-labelledby='alpha-formation-title'
    >
      <div
        className='pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-[#e8efe9] blur-3xl'
        aria-hidden
      />
      <div className='relative flex flex-wrap items-start gap-3'>
        <span className='inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#1b4d3e]/40 bg-[#e8efe9] text-[#1b4d3e] shadow-lg shadow-[#111113]/10'>
          <GraduationCap className='h-6 w-6' aria-hidden />
        </span>
        <div className='min-w-0 flex-1'>
          <p className='text-[11px] font-bold uppercase tracking-[0.2em] text-[#1b4d3e]/90'>Programme — formation</p>
          <h2 id='alpha-formation-title' className='[font-family:Georgia,serif] mt-1 text-xl font-bold text-[#111113] md:text-2xl'>
            {ALPHA_FORMATION_TITRE}
          </h2>
          <p className='mt-2 text-sm text-[#111113]'>({ALPHA_FORMATION_SCENARIO})</p>
          <div className='mt-4 flex flex-wrap gap-2'>
            <span className='rounded-full border border-[#1b4d3e]/35 bg-[#e8efe9] px-3 py-1 text-[11px] font-semibold text-[#1b4d3e]'>
              DPS / thèmes procédure
            </span>
            <span className='rounded-full border border-[#9a6b12]/35 bg-white px-3 py-1 text-[11px] font-semibold text-[#9a6b12]'>
              Mémo examen
            </span>
          </div>
          <p className='mt-3 text-xs leading-relaxed text-[#5f5f64]'>
            Fiches enrichissables — bascule vers l’onglet <strong className='text-[#5f5f64]'>Planches PDF</strong> pour le
            sujet et les corrigés.
          </p>
        </div>
      </div>

      <div className='mt-8 space-y-10'>
        {ALPHA_FORMATION_SECTIONS.map((section) => (
          <div key={section.id}>
            <h3 className='mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#5f5f64]'>
              {section.id === 'dps' ? (
                <BookOpen className='h-4 w-4 text-[#9a6b12]' aria-hidden />
              ) : (
                <ClipboardList className='h-4 w-4 text-[#1b4d3e]/90' aria-hidden />
              )}
              {section.titre}
            </h3>
            {section.id === 'dps' ? (
              <ul className='space-y-4'>
                {section.items.map((item) => (
                  <li key={item.id} className='list-none'>
                    <div className='rounded-xl border border-[#e6e6e1] bg-[#111113]/25 p-4'>
                      <p className='text-sm font-semibold leading-snug text-[#111113]'>{item.titre}</p>
                      <div className='mt-3 border-l-2 border-[#1b4d3e]/40 pl-3 text-sm leading-relaxed text-[#5f5f64]'>
                        {item.corps === ALPHA_FORMATION_PLACEHOLDER ? (
                          <span className='font-mono text-[#9a6b12]'>{ALPHA_FORMATION_PLACEHOLDER}</span>
                        ) : (
                          item.corps
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <ol className='list-decimal space-y-4 pl-5 marker:font-medium marker:text-[#5f5f64]'>
                {section.items.map((item) => (
                  <li key={item.id} className='pl-2'>
                    <div className='rounded-xl border border-[#e6e6e1] bg-[#111113]/25 p-3 md:p-4'>
                      <p className='text-sm font-semibold leading-snug text-[#111113]'>{item.titre}</p>
                      <div className='mt-3 text-sm leading-relaxed text-[#5f5f64]'>
                        {item.richModuleId === 'cadres-flagrance' ? (
                          <AlphaCadresFlagranceFiche />
                        ) : item.richModuleId === 'pv-formalisme-probant' ? (
                          <AlphaPvFormalismFiche />
                        ) : item.corps === ALPHA_FORMATION_PLACEHOLDER ? (
                          <div className='border-l-2 border-[#1b4d3e]/40 pl-3'>
                            <span className='font-mono text-[#9a6b12]'>{ALPHA_FORMATION_PLACEHOLDER}</span>
                          </div>
                        ) : (
                          <div className='border-l-2 border-[#1b4d3e]/40 pl-3'>{item.corps}</div>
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
