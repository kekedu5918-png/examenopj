import type { ReactNode } from 'react';

import { GlassCard } from '@/components/ui/GlassCard';

/**
 * « L'articulation de procédure — Définition et forme » : méthode de base de
 * l'épreuve 2, fidèle au document officiel de formation (définition, forme du
 * tableau à deux colonnes, organisation : gras / italique / télégraphique,
 * « PV rédigé intégralement », extension de compétence, changement de cadre).
 *
 * Composant serveur partagé : page Premium /epreuves/epreuve-2 (profondeur)
 * et page gratuite /methodologie/epreuve-2 (méthode de base gratuite, selon
 * le principe « méthode de base gratuite, profondeur Premium »). Le catalogue
 * complet des cartouches modèles reste Premium et n'est pas inclus ici.
 */
export function ArticulationDefinitionForme({ exemple }: { exemple?: ReactNode }) {
  return (
    <div className='space-y-6'>
      <div>
        <h3 className='mb-3 text-sm font-semibold uppercase tracking-wider text-ij-text-muted'>Définition</h3>
        <GlassCard padding='p-6' className='space-y-4'>
          <p className='leading-relaxed text-ij-text'>
            L&apos;articulation de procédure correspond à une liste chronologique des divers procès-verbaux pouvant
            être établis lors du déroulement d&apos;une enquête. Elle permet de visualiser tous les actes
            d&apos;investigation devant être réalisés à partir d&apos;un thème donné.
          </p>
          <p className='leading-relaxed text-ij-text'>
            Par cet exercice, le candidat doit montrer qu&apos;il a compris le cheminement d&apos;une procédure. Il
            doit également présenter une logique d&apos;enquête en lien avec le thème en identifiant les éléments
            importants.
          </p>
        </GlassCard>
      </div>

      <div>
        <h3 className='mb-3 text-sm font-semibold uppercase tracking-wider text-ij-text-muted'>Forme</h3>
        <GlassCard padding='p-6' className='space-y-4'>
          <p className='leading-relaxed text-ij-text'>
            Elle se présente sous la forme d&apos;un tableau à deux colonnes. Un procès-verbal correspond aux
            éléments contenus dans les deux colonnes. Il est séparé du prochain PV par un trait horizontal.
          </p>
          <p className='leading-relaxed text-ij-text'>
            En tête du tableau : le numéro de procédure N°20**/***. Dans la colonne de gauche, pour chaque
            procès-verbal : la côte (01, 02, 03…), la date et l’heure de début, la qualité du rédacteur (OPJ, OPJ2
            ou APJ sur instructions O.P.J.). Dans la colonne de droite : l’objet du procès-verbal, l’identité de la
            ou des personnes concernées et le lieu de l’opération. Chaque cartouche fait figurer les éléments
            nécessaires à la compréhension de l’enquête et ceux nécessaires à la légalité de l’opération.
          </p>
          <p className='leading-relaxed text-ij-text'>
            L&apos;articulation de procédure débute au premier procès-verbal et se termine au dernier.
          </p>
          <div className='rounded-xl border border-ij-warning/20 bg-ij-warning/5 p-4'>
            <p className='text-sm font-semibold text-ij-warning'>
              Tous les procès-verbaux importants doivent être répertoriés.
            </p>
          </div>
        </GlassCard>
      </div>

      {exemple ? (
        <div>
          <h3 className='mb-3 text-sm font-semibold uppercase tracking-wider text-ij-text-muted'>Exemple visuel</h3>
          {exemple}
        </div>
      ) : null}

      <div>
        <h3 className='mb-3 text-sm font-semibold uppercase tracking-wider text-ij-text-muted'>Organisation</h3>
        <div className='grid gap-4 md:grid-cols-3'>
          <GlassCard padding='p-5'>
            <p className='mb-2 text-xs font-bold uppercase tracking-wide text-ij-text'>En gras</p>
            <p className='text-sm text-ij-text-muted'>Les mentions devant apparaître en l&apos;état dans les cartouches.</p>
          </GlassCard>
          <GlassCard padding='p-5'>
            <p className='mb-2 text-xs font-bold uppercase italic text-ij-accent'>En italique</p>
            <p className='text-sm text-ij-text-muted'>Les éléments devant apparaître en lien avec le thème.</p>
          </GlassCard>
          <GlassCard padding='p-5'>
            <p className='mb-2 text-xs font-bold uppercase tracking-wide text-ij-text'>Mode télégraphique</p>
            <p className='text-sm text-ij-text-muted'>Le mode télégraphique est accepté.</p>
          </GlassCard>
        </div>
        <div className='mt-6 space-y-3'>
          <GlassCard className='border-ij-warning/20 bg-ij-warning/5' padding='p-4'>
            <p className='text-sm text-ij-text'>
              Lorsque la rédaction du PV est demandée, la mention « PV rédigé intégralement » sera inscrite.
            </p>
          </GlassCard>
          <GlassCard className='border-ij-warning/20 bg-ij-warning/5' padding='p-4'>
            <p className='text-sm text-ij-text'>
              Dans le cas d&apos;une extension de compétence, le numéro de l&apos;article de référence devra être
              visé pour tous les actes (ex. : art. 18 alinéa 3).
            </p>
          </GlassCard>
          <GlassCard className='border-ij-warning/20 bg-ij-warning/5' padding='p-4'>
            <p className='text-sm text-ij-text'>
              Si un changement de cadre juridique intervient dans le thème, le faire apparaître au moment le plus
              approprié, soit dans le corps du procès-verbal concerné, soit dans un procès-verbal distinct.
            </p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
