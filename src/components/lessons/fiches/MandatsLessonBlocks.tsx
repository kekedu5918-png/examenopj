'use client';

import { Gavel } from 'lucide-react';

import { ConceptCard } from '@/components/lessons/ConceptCard';
import { DefinitionCard } from '@/components/lessons/DefinitionCard';
import { KeyNumber } from '@/components/lessons/KeyNumber';
import { RuleCard } from '@/components/lessons/RuleCard';

export function MandatsLessonBlocks() {
  return (
    <section aria-label='Repères visuels — mandats' className='space-y-6'>
      <div className='flex flex-wrap items-center gap-2'>
        <span className='text-[10px] font-bold uppercase tracking-[0.22em] text-ij-warning/90'>
          Repères visuels
        </span>
        <span className='rounded-md border border-ij-border bg-ij-surface px-2 py-0.5 text-[10px] text-ij-text-muted'>
          Mandats de justice
        </span>
      </div>

      <div className='grid gap-6 lg:grid-cols-2 lg:items-stretch'>
        <KeyNumber
          number='5'
          label='mandats définis à l’article 122 CPP'
          sublabel='Recherche, comparution, amener, dépôt, arrêt — à ne pas confondre'
          color='amber'
        />
        <ConceptCard
          icon={Gavel}
          title='Le juge décide, l’OPJ exécute'
          description='Recherche (al. 2), comparution (al. 4), amener (al. 5), arrêt (al. 6) : juge d’instruction, recherche aussi par le PR (art. 70 / 77-4). Dépôt (al. 8) : JLD. L’OPJ ne « délivre » pas de mandat.'
          article='Art. 122 CPP'
          color='amber'
        />
      </div>

      <div className='grid gap-4 md:grid-cols-2'>
        <RuleCard
          type='allowed'
          title='Mandat de comparution'
          description='Mise en demeure de se présenter à la date et l’heure fixées : aucune coercition pour son exécution.'
          article='Art. 122 al. 4 CPP'
        />
        <RuleCard
          type='conditional'
          title='Mandat de recherche'
          description='Rechercher la personne et la placer en garde à vue dès qu’elle est trouvée. JI, ou PR en flagrance (art. 70) et en préliminaire (art. 77-4).'
          article='Art. 122 al. 2 CPP'
        />
      </div>

      <div className='grid gap-4 md:grid-cols-2'>
        <RuleCard
          type='conditional'
          title='Mandat d’amener'
          description='La force publique conduit immédiatement la personne devant le juge. Pas un titre de détention.'
          article='Art. 122 al. 5 CPP'
        />
        <RuleCard
          type='forbidden'
          title='Confusion fréquente'
          description='Ne pas confondre convocation simple et mandat d’amener : le niveau de contrainte diffère.'
        />
      </div>

      <DefinitionCard
        term='Mandat de dépôt'
        definition='Ordre du JLD (art. 122 al. 8) au chef d’établissement pénitentiaire de recevoir et détenir la personne mise en examen placée en détention provisoire par ordonnance (art. 145).'
        example='Le JI demande le placement en détention provisoire, le JLD décide et décerne le mandat de dépôt.'
        relatedTerms={['Contrôle judiciaire', 'Détention provisoire']}
      />
    </section>
  );
}
