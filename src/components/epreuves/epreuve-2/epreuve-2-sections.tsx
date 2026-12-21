import Link from 'next/link';

import { ArticulationDefinitionForme } from '@/components/epreuves/epreuve-2/articulation-definition-forme';
import { ArticulationTableExample } from '@/components/epreuves/epreuve-2/articulation-table-example';
import { PVCartouchesSection, type PVTabValue } from '@/components/epreuves/epreuve-2/pv-cartouches-section';
import { QualificationFaitsBlock } from '@/components/epreuves/epreuve-2/qualification-faits-block';
import { RapportSyntheseSchema } from '@/components/epreuves/epreuve-2/rapport-synthese-blocks';
import { MotionSection } from '@/components/epreuves/epreuve-interactive';
import { LANDING_EASE } from '@/components/home/motion';
import { GlassCard } from '@/components/ui/GlassCard';
import type { SectionAccordionItem } from '@/components/ui/section-accordion';
import { SectionAccordion } from '@/components/ui/section-accordion';

const ease = [...LANDING_EASE] as [number, number, number, number];

const sectionMotion = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' as const },
  transition: { duration: 0.55, ease },
};

const cartoucheSections: { id: string; trigger: string; badge: string; lock: PVTabValue }[] = [
  { id: 'cart-saisines', trigger: 'Cartouches — Saisines et plaintes', badge: '3 PV', lock: 'saisines' },
  { id: 'cart-gav', trigger: 'Cartouches — Garde à vue', badge: '5 PV', lock: 'gav' },
  {
    id: 'cart-prolongation',
    trigger: 'Cartouches — Prolongation et fin de GAV',
    badge: '4 PV',
    lock: 'prolongation',
  },
  { id: 'cart-avis', trigger: 'Cartouches — Avis obligatoires', badge: '6 PV', lock: 'avis' },
  { id: 'cart-interpellations', trigger: 'Cartouches — Interpellations', badge: '4 PV', lock: 'interpellations' },
  {
    id: 'cart-constatations',
    trigger: 'Cartouches — Constatations et transport',
    badge: '5 PV',
    lock: 'constatations',
  },
  { id: 'cart-fouilles', trigger: 'Cartouches — Fouilles et perquisitions', badge: '6 PV', lock: 'fouilles' },
  { id: 'cart-auditions', trigger: 'Cartouches — Auditions et confrontations', badge: '8 PV', lock: 'auditions' },
  {
    id: 'cart-techniques',
    trigger: 'Cartouches — PV techniques et réquisitions',
    badge: '5 PV',
    lock: 'techniques',
  },
  { id: 'cart-divers', trigger: 'Cartouches — Divers et clôture', badge: '4 PV', lock: 'divers' },
];

export function Epreuve2Sections() {
  const articulationDef: SectionAccordionItem = {
    id: 'articulation-def',
    trigger: "L'articulation de procédure — Définition et forme",
    badge: '/10',
    badgeColor: 'blue',
    defaultOpen: true,
    content: <ArticulationDefinitionForme exemple={<ArticulationTableExample />} />,
  };

  const articulationExemple: SectionAccordionItem = {
    id: 'articulation-exemple',
    trigger: "Exemple d'articulation — Tableau PV commenté",
    badge: 'Exemple',
    badgeColor: 'green',
    defaultOpen: true,
    content: (
      <div className='space-y-4'>
        <p className='text-sm text-ij-text-muted'>
          Chaque bloc correspond à un procès-verbal : colonne de gauche (côte, date et heure de début, qualité du
          rédacteur) et contenu du PV à droite. Les trois cartouches ci-dessous sont complets — objet, identité,
          lieu et mentions de légalité — pour montrer la densité réelle attendue, de la saisine à la perquisition.
        </p>
        <ArticulationTableExample />
        <div className='grid gap-4 md:grid-cols-2'>
          <GlassCard padding='p-5'>
            <p className='mb-2 text-xs font-bold uppercase tracking-wide text-ij-text'>Gras</p>
            <p className='text-sm text-ij-text-muted'>
              Dans le PV rédigé, les mentions fixes du cartouche apparaissent en gras, telles que dans le modèle
              officiel.
            </p>
          </GlassCard>
          <GlassCard padding='p-5'>
            <p className='mb-2 text-xs font-bold uppercase italic text-ij-accent'>Italique</p>
            <p className='text-sm text-ij-text-muted'>
              Les éléments propres au thème (noms, qualifications, faits précis…) sont indiqués en italique dans la consigne
              : ils varient selon l’énoncé.
            </p>
          </GlassCard>
        </div>
      </div>
    ),
  };

  const qualificationFaits: SectionAccordionItem = {
    id: 'qualification-faits',
    trigger: 'La qualification des faits — la règle des numéros Q',
    badge: 'Méthode',
    badgeColor: 'blue',
    content: <QualificationFaitsBlock />,
  };

  const cartItems: SectionAccordionItem[] = cartoucheSections.map((c) => ({
    id: c.id,
    trigger: c.trigger,
    badge: c.badge,
    badgeColor: 'gray' as const,
    content: <PVCartouchesSection lockCategory={c.lock} />,
  }));

  const rapportItem: SectionAccordionItem = {
    id: 'rapport-synthese',
    trigger: 'Le rapport de synthèse — Structure complète',
    badge: 'Synthèse',
    badgeColor: 'blue',
    content: (
      <div className='space-y-6'>
        <GlassCard padding='p-6' className='mb-2'>
          <p className='leading-relaxed text-ij-text'>
            Le rapport de synthèse est un document récapitulatif de l&apos;ensemble de la procédure, destiné au
            magistrat. Il doit être clair, structuré et synthétique.
          </p>
        </GlassCard>
        <RapportSyntheseSchema />
      </div>
    ),
  };

  const items: SectionAccordionItem[] = [articulationDef, qualificationFaits, articulationExemple, ...cartItems, rapportItem];

  return (
    <div className='mx-auto max-w-4xl space-y-16 px-6 pb-24'>
      <GlassCard padding='p-5' className='border-ij-accent/25 bg-ij-accent-soft'>
        <p className='text-sm font-semibold text-ij-text'>Enquêtes planches (entraînement)</p>
        <p className='mt-2 text-sm text-ij-text-muted'>
          Sujet complet, articulation commentée, PV rédigé et rapport de synthèse pour les thèmes Alpha et Bravo — avec
          fac-similés des documents officiels.
        </p>
        <div className='mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm'>
          <Link href='/enquetes' className='font-medium text-ij-accent transition hover:text-ij-accent'>
            Rubrique Enquêtes →
          </Link>
          <Link href='/epreuves' className='font-medium text-ij-text-muted transition hover:text-ij-text'>
            Vue 3 épreuves
          </Link>
          <Link href='/entrainement/articulation' className='font-medium text-ij-text-muted transition hover:text-ij-text'>
            Articulation interactive
          </Link>
        </div>
      </GlassCard>

      <div className='grid gap-6 md:grid-cols-2'>
        <GlassCard padding='p-5' className='border-ij-danger/30 bg-ij-danger/[0.06]'>
          <p className='text-xs font-bold uppercase tracking-wide text-ij-danger'>Erreurs qui peuvent coûter très cher</p>
          <ul className='mt-3 list-inside list-disc space-y-2 text-sm text-ij-text'>
            <li>Cartouche sans titre opérationnel clair ou sans qualité OPJ/APJ.</li>
            <li>Mélange des cadres (flagrant / préliminaire) sans acte de changement.</li>
            <li>PV en « roman » : le jury attend du télégraphique et des renvois maîtrisés.</li>
            <li>Rapport de synthèse hors consigne de forme (gras, italique, structure imposée).</li>
          </ul>
        </GlassCard>
        <GlassCard padding='p-5' className='border-ij-success/30 bg-ij-success/[0.06]'>
          <p className='text-xs font-bold uppercase tracking-wide text-ij-success'>Check-list veille d’examen OPJ</p>
          <ul className='mt-3 list-inside list-disc space-y-2 text-sm text-ij-text'>
            <li>Relire une articulation complète (Alpha ou Bravo) en 20 minutes chrono.</li>
            <li>Refaire une grille de rapport sur papier sans supports.</li>
            <li>Vérifier les mentions obligatoires GAV / avis sur un sujet tiré au hasard.</li>
            <li>Dormir : le jour J, la méthode doit être du réflexe, pas de la lecture.</li>
          </ul>
        </GlassCard>
      </div>

      <SectionAccordion allowMultiple items={items} />

      <MotionSection id='navigation' className='scroll-mt-28 space-y-6' {...sectionMotion}>
        <div>
          <p className='text-xs font-semibold uppercase tracking-wide text-ij-accent'>Suite</p>
          <h2 className='font-sans text-2xl font-bold text-ij-text'>Continuer la préparation</h2>
          <p className='mt-2 text-sm text-ij-text-muted'>Autres épreuves de l’examen OPJ</p>
        </div>
        <div className='grid gap-4 sm:grid-cols-2'>
          <Link
            href='/epreuves/epreuve-1'
            className='group rounded-2xl border-2 border-ij-danger/35 bg-ij-surface p-6 transition-colors hover:border-ij-danger/55 hover:bg-ij-danger/[0.06]'
          >
            <p className='font-sans text-lg font-semibold text-ij-danger group-hover:text-ij-danger'>
              Épreuve 1 — DPG / DPS
            </p>
            <p className='mt-2 text-sm text-ij-text-muted group-hover:text-ij-text-muted'>Droit pénal général et spécial</p>
          </Link>
          <Link
            href='/epreuves/epreuve-3'
            className='group rounded-2xl border-2 border-ij-success/35 bg-ij-surface p-6 transition-colors hover:border-ij-success/55 hover:bg-ij-success/[0.06]'
          >
            <p className='font-sans text-lg font-semibold text-ij-success group-hover:text-ij-success'>
              Épreuve 3 — Oral (CR Parquet)
            </p>
            <p className='mt-2 text-sm text-ij-text-muted group-hover:text-ij-text-muted'>Compte rendu téléphonique</p>
          </Link>
        </div>
      </MotionSection>
    </div>
  );
}
