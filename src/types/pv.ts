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
