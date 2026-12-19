import type { PVCategorie } from '@/types/pv';

export type PVCategorieMeta = {
  label: string;
  shortLabel: string;
  badgeClass: string;
};

export const PV_CATEGORIE_META: Record<PVCategorie, PVCategorieMeta> = {
  plainte: {
    label: 'Plainte',
    shortLabel: 'Plainte',
    badgeClass: 'bg-ij-accent-soft text-ij-accent ring-ij-accent/30',
  },
  constatation: {
    label: 'Constatation',
    shortLabel: 'Constat.',
    badgeClass: 'bg-ij-success/20 text-ij-success ring-ij-success/30',
  },
  voisinage: {
    label: 'Voisinage',
    shortLabel: 'Voisin.',
    badgeClass: 'bg-ij-success/20 text-ij-success ring-ij-success/30',
  },
  interpellation: {
    label: 'Interpellation',
    shortLabel: 'Interp.',
    badgeClass: 'bg-ij-danger/20 text-ij-danger ring-ij-danger/30',
  },
  'gav-placement': {
    label: 'Placement en GAV',
    shortLabel: 'Placement',
    badgeClass: 'bg-ij-danger/20 text-ij-danger ring-ij-danger/30',
  },
  'gav-prolongation': {
    label: 'Prolongation de GAV',
    shortLabel: 'Prolong.',
    badgeClass: 'bg-ij-warning/20 text-ij-warning ring-ij-warning/35',
  },
  'gav-fin': {
    label: 'Déroulement et fin de GAV',
    shortLabel: 'Fin GAV',
    badgeClass: 'bg-ij-success/20 text-ij-success ring-ij-success/30',
  },
  'gav-mineur': {
    label: 'Retenue / GAV mineur',
    shortLabel: 'Mineur',
    badgeClass: 'bg-ij-danger/20 text-ij-danger ring-ij-danger/30',
  },
  'avis-diligence': {
    label: 'Avis et diligences',
    shortLabel: 'Avis',
    badgeClass: 'bg-ij-accent-soft text-ij-accent ring-ij-accent/30',
  },
  'audition-libre': {
    label: 'Audition libre',
    shortLabel: 'Aud. libre',
    badgeClass: 'bg-ij-accent-soft text-ij-accent ring-ij-accent/30',
  },
  'audition-temoin': {
    label: 'Audition témoin',
    shortLabel: 'Témoin',
    badgeClass: 'bg-ij-accent-soft text-ij-accent ring-ij-accent/30',
  },
  'audition-suspect-gav': {
    label: 'Audition GAV',
    shortLabel: 'Aud. GAV',
    badgeClass: 'bg-ij-warning/20 text-ij-warning ring-ij-warning/35',
  },
  confrontation: {
    label: 'Confrontation',
    shortLabel: 'Confr.',
    badgeClass: 'bg-ij-accent-soft text-ij-accent ring-ij-accent/30',
  },
  perquisition: {
    label: 'Perquisition',
    shortLabel: 'Perquis.',
    badgeClass: 'bg-ij-warning/20 text-ij-warning ring-ij-warning/35',
  },
  scelle: {
    label: 'Scellé',
    shortLabel: 'Scellé',
    badgeClass: 'bg-ij-border-strong/20 text-ij-text ring-ij-border/30',
  },
  requisition: {
    label: 'Réquisition',
    shortLabel: 'Réquis.',
    badgeClass: 'bg-ij-accent-soft text-ij-accent ring-ij-accent/30',
  },
  'rapport-synthese': {
    label: 'Rapport de synthèse',
    shortLabel: 'Rapport',
    badgeClass: 'bg-ij-accent-soft text-ij-accent ring-ij-accent/30',
  },
};

export const PV_CATEGORIES_ORDER: PVCategorie[] = [
  'plainte',
  'constatation',
  'voisinage',
  'interpellation',
  'gav-placement',
  'gav-mineur',
  'avis-diligence',
  'audition-temoin',
  'audition-libre',
  'audition-suspect-gav',
  'confrontation',
  'gav-prolongation',
  'gav-fin',
  'perquisition',
  'scelle',
  'requisition',
  'rapport-synthese',
];

export function pvCategorieLabel(c: PVCategorie): string {
  return PV_CATEGORIE_META[c].label;
}
