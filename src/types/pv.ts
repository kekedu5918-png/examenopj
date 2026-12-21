export type PVBloc =
  | { type: 'rubrique-numerotee'; numero: number; texte: string }
  | { type: 'paragraphe'; texte: string }
  | { type: 'signature'; signataires: string[] }
  | { type: 'annexe'; texte: string }
  /**
   * Mention libre. Les mentions conditionnelles des modèles ME2 sont encodées
   * ici, préfixées « Si … : », plutôt que dans un type dédié
   * `mention-conditionnelle` : le renderer `PVRenderer` (hors périmètre de
   * l'ajout ME2) rend `null` pour tout type inconnu, un nouveau type y serait
   * donc invisible à l'écran. À migrer vers un bloc structuré
   * `{ type: 'mention-conditionnelle'; condition: string; texte: string }`
   * le jour où le renderer saura l'afficher.
   */
  | { type: 'mention'; texte: string }
  | { type: 'suite'; texte: string };

export type ModelePV = {
  id: string;
  titre: string;
  source: string;
  fascicule: string;
  categorie: PVCategorie;
  cartouche: {
    enteteGauche: string[];
    enteteDroit: string[];
    marginGauche: string[];
  };
  corps: PVBloc[];
  notesPedagogiques?: string[];
  isPremium: boolean;
};

/**
 * Corrigé annoté d'un sujet d'entraînement (atelier PV / rapport) :
 * plan de rédaction, mentions qui font les points, pièges fréquents et
 * articulation de la procédure complète autour de l'acte demandé.
 * Synthèse pédagogique originale — jamais la copie d'un corrigé officiel.
 */
export type CorrigeAnnote = {
  plan: string[];
  mentionsCles: string[];
  pieges: string[];
  articulation: string[];
};

/** Modèle tel que servi au client : sans le repère interne de classement. */
export type ModelePVServi = Omit<ModelePV, 'fascicule'>;

export type PVCategorie =
  | 'plainte'
  | 'constatation'
  | 'voisinage'
  | 'interpellation'
  | 'gav-placement'
  | 'gav-prolongation'
  | 'gav-fin'
  | 'gav-mineur'
  | 'avis-diligence'
  | 'audition-temoin'
  | 'audition-libre'
  | 'audition-suspect-gav'
  | 'confrontation'
  | 'perquisition'
  | 'scelle'
  | 'requisition'
  | 'rapport-synthese';
