import type { LucideIcon } from 'lucide-react';
import { Compass, Flag, Gavel, Map, Sparkles } from 'lucide-react';

export const CADRES_PARCOURS_SLUG = 'cadres-enquetes' as const;

export type CadresStepSlug = 'intro' | 'flagrance' | 'garde-a-vue' | 'enquete-preliminaire' | 'synthese';

export type CadresStepMeta = {
  slug: CadresStepSlug;
  title: string;
  shortTitle: string;
  subtitle: string;
  Icon: LucideIcon;
  /** Gradient stops (Tailwind-ish) */
  gradient: string;
  glow: string;
  /** intro = pas de quiz ; synthese = déblocage final */
  kind: 'intro' | 'lesson' | 'synthese';
};

export const CADRES_STEPS: CadresStepMeta[] = [
  {
    slug: 'intro',
    title: 'Cartographier les cadres',
    shortTitle: 'Introduction',
    subtitle: 'Vue d’ensemble avant d’entrer dans le détail',
    Icon: Compass,
    gradient: 'from-ij-accent-soft via-ij-accent-soft to-ij-accent-soft',
    glow: 'shadow-[0_0_60px_-12px_rgba(18,26,43,0.10)]',
    kind: 'intro',
  },
  {
    slug: 'flagrance',
    title: 'La flagrance',
    shortTitle: 'Flagrance',
    subtitle: 'Critères, effets, durée',
    Icon: Flag,
    gradient: 'from-ij-danger/25 via-ij-warning/15 to-ij-warning/40',
    glow: 'shadow-[0_0_60px_-12px_rgba(18,26,43,0.10)]',
    kind: 'lesson',
  },
  {
    slug: 'garde-a-vue',
    title: 'La garde à vue',
    shortTitle: 'GAV',
    subtitle: 'Cadre, droits, prolongations',
    Icon: Gavel,
    gradient: 'from-ij-accent-soft via-ij-accent-soft to-ij-accent-soft',
    glow: 'shadow-[0_0_60px_-12px_rgba(18,26,43,0.10)]',
    kind: 'lesson',
  },
  {
    slug: 'enquete-preliminaire',
    title: 'L’enquête préliminaire',
    shortTitle: 'EP / AP',
    subtitle: 'Ouverture, actes, contrôle',
    Icon: Map,
    gradient: 'from-ij-success/25 via-ij-success/15 to-ij-surface-2/40',
    glow: 'shadow-[0_0_60px_-12px_rgba(18,26,43,0.10)]',
    kind: 'lesson',
  },
  {
    slug: 'synthese',
    title: 'Synthèse débloquée',
    shortTitle: 'Synthèse',
    subtitle: 'Ta carte mentale du module',
    Icon: Sparkles,
    gradient: 'from-ij-warning/30 via-ij-warning/20 to-ij-warning/50',
    glow: 'shadow-[0_0_70px_-10px_rgba(18,26,43,0.10)]',
    kind: 'synthese',
  },
];

export const CADRES_QUIZ_PASS_PCT = 70;

/**
 * Les questions du mini-QCM (réponses + explications) ne sont PAS ici :
 * banque server-only dans `src/features/parcours/cadres-quiz-bank.ts`,
 * distribuée par `/api/entrainement/cadres/session` (DTO sans réponse)
 * et corrigée par `/api/entrainement/cadres/answer` après réponse.
 */

export function cadresMarkdownPath(slug: CadresStepSlug): string {
  return `parcours/cadres-enquetes/${slug}.md`;
}
