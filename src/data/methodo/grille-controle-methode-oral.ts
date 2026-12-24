/**
 * Grille de contrôle de la méthode orale — checklist réutilisable,
 * appliquée aux sujets d'entraînement oral et aux sujets oraux des
 * examens blancs, en plus des grilles /20 existantes.
 *
 * Contenu : les 8 points du chapeau introductif de la « Synthèse de la
 * méthodologie de l'épreuve oral », cochés un par un, puis les items
 * critiques du canevas d'extraction de la fiche « Le compte rendu
 * téléphonique au parquet » (réf. 01_FICHE_METHODO_CR_Pqt_FIOPJ_M2_0122).
 * Module sans `server-only` : les libellés sont de simples chaînes,
 * affichables par les composants clients qui reçoivent les sujets.
 */

/** Les 8 points du chapeau introductif, dans l'ordre de la Synthèse. */
export const GRILLE_CONTROLE_CHAPEAU_ORAL: readonly string[] = [
  'Chapeau 1 — Présentation : je me présente et je m’assure de mon interlocuteur (préciser la section : majeur / mineur / criminelle)',
  'Chapeau 2 — But de l’appel : prolongation, avis de placement en garde à vue, autorisation, compte rendu final…',
  'Chapeau 3 — Qualifications exactes des faits, date et lieu (précision importante : arme, ITT précis…)',
  'Chapeau 4 — Cadre juridique : flagrant délit, préliminaire…',
  'Chapeau 5 — Auteurs des faits : gardés à vue ou autres statuts, identités, spécificités (mineur, connu, ivresse…)',
  'Chapeau 6 — Victimes : identités, spécificités et préjudice (matériel, physique ou moral)',
  'Chapeau 7 — Retentissement médiatique ou difficultés rencontrées (victime policier, élu, affrontement entre cités…) — ou retentissement inexistant, alors inutile de l’aborder',
  'Chapeau 8 — Rappel des faits motivant la saisine',
] as const;

/** Items critiques du canevas d'extraction (fiche CR au parquet). */
export const GRILLE_CONTROLE_CANEVAS_ORAL: readonly string[] = [
  'Canevas — Victime : ITT et certificat médical',
  'Canevas — Mis en cause : examen médical ou psychiatrique',
  'Canevas — Garde à vue : heures de début, de prolongation et de reprise, et temps restant',
  'Canevas — Victime : n° de sécurité sociale',
  'Canevas — Conditions d’interpellation',
] as const;

/** Checklist complète : 8 points du chapeau + items critiques du canevas. */
export const GRILLE_CONTROLE_METHODE_ORAL: readonly string[] = [
  ...GRILLE_CONTROLE_CHAPEAU_ORAL,
  ...GRILLE_CONTROLE_CANEVAS_ORAL,
] as const;
