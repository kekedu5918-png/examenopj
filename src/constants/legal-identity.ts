/**
 * Identité juridique de l'éditeur — SOURCE UNIQUE pour les mentions légales
 * et les CGV.
 *
 * Chaque champ vaut `null` tant que Kevin ne l'a pas fourni : la page affiche
 * alors un repère discret « à compléter » plutôt qu'une donnée inventée.
 * Renseigner la valeur ici suffit à la publier sur les deux pages.
 */
export const LEGAL_IDENTITY = {
  /** Nom et prénom de l'entrepreneur, ou dénomination sociale. */
  nom: null as string | null,
  /** Ex. entrepreneur individuel, micro-entreprise, SASU… (+ capital si société). */
  formeJuridique: null as string | null,
  /** Adresse complète du siège / de l'établissement (n°, rue, code postal, ville). */
  adresse: null as string | null,
  /** Numéro SIREN (9 chiffres). */
  siren: null as string | null,
  /** Immatriculation RCS ou RM (ville + numéro), ou mention de non-immatriculation. */
  immatriculation: null as string | null,
  /** N° de TVA intracommunautaire, ou mention « TVA non applicable, art. 293 B du CGI ». */
  tva: null as string | null,
  /** Nom du directeur ou de la directrice de la publication. */
  directeurPublication: null as string | null,
  /** Téléphone de contact professionnel (obligatoire en vente à distance). */
  telephone: null as string | null,
  /** Médiateur de la consommation : nom, adresse et site (obligatoire pour les consommateurs). */
  mediateur: null as string | null,
} as const;

export type LegalIdentityField = keyof typeof LEGAL_IDENTITY;

/**
 * Champs d'identité légale encore manquants (lot cap-9 A-L4).
 * Tant que cette liste n'est pas vide, l'ouverture du checkout est
 * techniquement impossible : voir `evaluateCheckoutGuard`.
 */
export function missingLegalIdentityFields(
  identity: Record<LegalIdentityField, string | null> = LEGAL_IDENTITY,
): LegalIdentityField[] {
  return (Object.keys(identity) as LegalIdentityField[]).filter((field) => identity[field] === null);
}

export function isLegalIdentityComplete(
  identity: Record<LegalIdentityField, string | null> = LEGAL_IDENTITY,
): boolean {
  return missingLegalIdentityFields(identity).length === 0;
}

/** Libellés des champs encore manquants, pour le suivi interne. */
export const LEGAL_IDENTITY_LABELS: Record<LegalIdentityField, string> = {
  nom: 'nom de l’éditeur (personne physique ou dénomination sociale)',
  formeJuridique: 'forme juridique (et capital social si société)',
  adresse: 'adresse complète du siège ou de l’établissement',
  siren: 'numéro SIREN',
  immatriculation: 'immatriculation RCS/RM (ville et numéro) ou mention de non-immatriculation',
  tva: 'numéro de TVA intracommunautaire ou mention de franchise (art. 293 B du CGI)',
  directeurPublication: 'nom du directeur de la publication',
  telephone: 'téléphone de contact professionnel',
  mediateur: 'médiateur de la consommation (nom, adresse, site)',
};
