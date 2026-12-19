'use client';

import { useEffect, useState } from 'react';

import { PVBlancMe1Exercise } from '@/components/pv/pv-blanc-me1-exercise';
import { PVCoursPhaseAExercises } from '@/components/pv/pv-cours-phase-a-exercises';
import { PVExamModeBar } from '@/components/pv/pv-exam-mode-bar';
import { PVMe1FasciculeExtraits } from '@/components/pv/pv-me1-fascicule-extraits';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/utils/cn';

import { PVMe1VerbatimPlainte } from './pv-me1-verbatim-plainte';
import { PVRedactionPlainteExercise } from './pv-redaction-plainte-exercise';

const tabClass =
  'rounded-lg px-3 py-2 text-xs data-[state=active]:bg-ij-success data-[state=active]:text-ij-text data-[state=inactive]:text-ij-text-muted sm:text-sm';

export function PVCoursMe1Section() {
  const [examMode, setExamMode] = useState(false);
  const [me1Tab, setMe1Tab] = useState('blanc');

  useEffect(() => {
    if (examMode) setMe1Tab('blanc');
  }, [examMode]);

  return (
    <div id='me1-pv' className='mt-14 scroll-mt-24'>
      <h2 className='font-display text-xl font-bold text-ij-text sm:text-2xl'>
        Procédure pénale policière — procès-verbaux (épreuve 2)
      </h2>
      <p className='mt-2 max-w-3xl text-sm text-ij-text-muted'>
        Modèle officiel « La procédure pénale policière » : <strong className='text-ij-text'>deux colonnes</strong> (marge / bloc principal),
        <strong className='text-ij-text'> N° / AFFAIRE / OBJET</strong>. Par défaut :{' '}
        <strong className='text-ij-text'>PV blanc</strong> (entête et marge type officiel, corps libre — pour tout type de rédaction). Les exemples
        de référence et plainte Ex. 4 / 5 restent en onglets ; les squelettes GAV / voisinage sont regroupés en bloc optionnel plus bas.
      </p>

      <PVExamModeBar onActiveChange={setExamMode} />

      {examMode ? (
        <p className='mb-4 rounded-lg border border-ij-danger/20 bg-ij-danger/10 px-3 py-2 text-xs text-ij-danger/95'>
          <strong className='text-ij-danger'>Mode examen actif</strong> — les modèles « aide » sont atténués ; concentrez-vous sur le{' '}
          <strong>PV blanc</strong> (et, au besoin, le corrigé type plainte).
        </p>
      ) : null}

      <Tabs value={me1Tab} onValueChange={setMe1Tab} className='mt-6 w-full'>
        <TabsList className='mb-6 flex h-auto min-h-0 w-full flex-wrap justify-start gap-1 rounded-xl border border-ij-border bg-ij-surface p-1.5'>
          <TabsTrigger value='blanc' className={tabClass}>
            PV blanc (entraînement)
          </TabsTrigger>
          <TabsTrigger value='verbatim' className={tabClass} disabled={examMode}>
            Modèles de procès-verbaux
          </TabsTrigger>
          <TabsTrigger value='plainte' className={tabClass}>
            Plainte Ex. 4 / 5
          </TabsTrigger>
        </TabsList>
        <TabsContent value='blanc' className='focus-visible:outline-none'>
          <PVBlancMe1Exercise />
        </TabsContent>
        <TabsContent
          value='verbatim'
          className={cn(
            'focus-visible:outline-none',
            examMode && 'pointer-events-none select-none opacity-[0.28] blur-[0.8px]',
          )}
          aria-hidden={examMode}
        >
          <PVMe1VerbatimPlainte />
        </TabsContent>
        <TabsContent
          value='plainte'
          className={cn(
            'focus-visible:outline-none',
            examMode && 'pointer-events-none select-none opacity-[0.35] blur-[0.6px]',
          )}
        >
          <PVRedactionPlainteExercise />
        </TabsContent>
      </Tabs>

      <div className={cn('transition-opacity duration-300', examMode && 'pointer-events-none opacity-30')}>
        <PVMe1FasciculeExtraits />
      </div>

      <div className={cn(examMode && '[&_details]:pointer-events-none [&_details]:opacity-40')}>
        <PVCoursPhaseAExercises />
      </div>
    </div>
  );
}
