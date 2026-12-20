import type { Flashcard } from '@/data/flashcards-types';

/**
 * Renfort des thèmes absents ou quasi absents du deck flashcards
 * (audit 2026-12-20 : libertés publiques et juridictions de jugement
 * sans aucune carte, sanction et nullités à 2 cartes, contre 134 pour
 * les atteintes aux personnes). Recto : question + cadre légal ; verso :
 * réponse en lignes, esprit Par cœur.
 *
 * Sources : cours officiels fournis par Kevin (libertés publiques,
 * juridictions de jugement et exécution des décisions, sanction,
 * nullités des actes de procédure — versions au 01/12/2025) croisés
 * avec les synthèses du site. Aucun fait inventé, aucun code interne
 * dans les libellés candidat.
 */
export const flashcardsRenfort: Flashcard[] = [
  // ── Libertés publiques (0 → 4) ────────────────────────────────────────
  {
    id: 'fc-renfort-libertes-regimes',
    theme: 8,
    domaine: 'DPG',
    nom: 'Libertés publiques — régime répressif ou préventif : quelle différence ?',
    legal: 'Art. 5 de la Déclaration de 1789 ; lois de 1881 (réunion, presse) et de 1901 (association)',
    materiel: [
      '**Régime répressif** (le plus favorable) : la liberté est la règle, seul l’abus constitutif d’une infraction est sanctionné, après coup, par un juge — exemple : la presse.',
      '**Régime préventif** : l’exercice est soumis à un contrôle préalable de l’administration — interdiction, autorisation préalable (permis de conduire) ou déclaration préalable (manifestation, association).',
      'La déclaration préalable n’est pas une autorisation : l’administration est informée, délivre un récépissé, mais peut ensuite interdire.',
    ],
    moral: '',
  },
  {
    id: 'fc-renfort-libertes-manifestation',
    theme: 8,
    domaine: 'DPG',
    nom: 'Manifestation sur la voie publique — déclaration : délai et autorité ?',
    legal: 'Code de la sécurité intérieure, régime des manifestations',
    materiel: [
      '**Déclaration préalable** obligatoire, déposée **3 à 15 jours francs** avant la manifestation.',
      'En commune à police étatisée, seul le **préfet** peut interdire une manifestation, pas le maire.',
      'L’interdiction doit rester l’unique moyen de maintenir l’ordre public : pas d’interdiction générale et absolue en période normale.',
    ],
    moral: '',
  },
  {
    id: 'fc-renfort-libertes-qpc',
    theme: 8,
    domaine: 'DPG',
    nom: 'Question prioritaire de constitutionnalité — qui la soulève, quel parcours ?',
    legal: 'Art. 61-1 de la Constitution (révision du 23 juillet 2008)',
    materiel: [
      'Une **partie à l’instance en cours** soutient qu’une disposition législative porte atteinte aux droits et libertés garantis par la Constitution ; la QPC ne peut pas être soulevée d’office.',
      'Parcours en 3 étapes : juridiction saisie, filtre du Conseil d’État ou de la Cour de cassation, décision du Conseil constitutionnel.',
      'Disposition déclarée inconstitutionnelle : elle est **abrogée** ; déclarée conforme : plus de QPC, sauf changement de circonstances.',
    ],
    moral: '',
  },
  {
    id: 'fc-renfort-libertes-sources',
    theme: 8,
    domaine: 'DPG',
    nom: 'Libertés publiques — sources et hiérarchie des normes ?',
    legal: 'Préambule de la Constitution du 4 octobre 1958 ; art. 34 de la Constitution',
    materiel: [
      'Source principale : le **préambule de la Constitution de 1958**, qui renvoie à la Déclaration de 1789, au préambule de 1946 et à la Charte de l’environnement de 2004.',
      'Hiérarchie décroissante : Constitution, engagements internationaux, lois, principes généraux du droit, règlements.',
      'Art. 34 : la **loi** fixe les règles des droits civiques et des garanties fondamentales des libertés publiques ; l’exécutif n’intervient qu’à titre subsidiaire.',
    ],
    moral: '',
  },
  // ── Juridictions de jugement (0 → 4) ──────────────────────────────────
  {
    id: 'fc-renfort-juridictions-comparution-immediate',
    theme: 13,
    domaine: 'Procédure pénale',
    categorie: 'Procédure pénale',
    categorieSlug: 'procedure-penale',
    groupe: 'Juridictions de jugement',
    nom: 'Comparution immédiate — conditions de seuil et d’état du dossier ?',
    legal: 'Art. 395 C.P.P.',
    materiel: [
      'Délit **flagrant** puni d’au moins **6 mois** d’emprisonnement, ou charges suffisantes pour un délit puni d’au moins **2 ans**.',
      'Et, dans les deux cas, affaire **en état d’être jugée** : une seule condition manquante rend le mode inapplicable.',
    ],
    moral: '',
  },
  {
    id: 'fc-renfort-juridictions-saisine',
    theme: 13,
    domaine: 'Procédure pénale',
    categorie: 'Procédure pénale',
    categorieSlug: 'procedure-penale',
    groupe: 'Juridictions de jugement',
    nom: 'Saisine du tribunal correctionnel — repères COPJ, convocation par PV, CRPC ?',
    legal: 'Art. 390-1, 394 et 495-7 C.P.P.',
    materiel: [
      '**COPJ** (art. 390-1) : convocation en justice délivrée par l’OPJ, sans défèrement.',
      '**Convocation par procès-verbal** (art. 394) : après défèrement devant le procureur.',
      '**CRPC** (art. 495-7) : comparution sur reconnaissance préalable de culpabilité, lorsque la culpabilité est reconnue.',
      'Crime : instruction préparatoire obligatoire, saisine par réquisitoire introductif.',
    ],
    moral: '',
  },
  {
    id: 'fc-renfort-juridictions-composition-penale',
    theme: 13,
    domaine: 'Procédure pénale',
    categorie: 'Procédure pénale',
    categorieSlug: 'procedure-penale',
    groupe: 'Juridictions de jugement',
    nom: 'Composition pénale ou alternatives aux poursuites — quel effet sur l’action publique ?',
    legal: 'Art. 41-1 et 41-2 C.P.P.',
    materiel: [
      '**Composition pénale** (art. 41-2), validée par le président du tribunal : son exécution **éteint l’action publique**.',
      '**Alternatives aux poursuites** (art. 41-1) : mesures proposées par le procureur qui, elles, **n’éteignent pas** l’action publique.',
    ],
    moral: '',
  },
  {
    id: 'fc-renfort-juridictions-opportunite',
    theme: 13,
    domaine: 'Procédure pénale',
    categorie: 'Procédure pénale',
    categorieSlug: 'procedure-penale',
    groupe: 'Juridictions de jugement',
    nom: 'Opportunité des poursuites — qui décide de la suite donnée à une infraction ?',
    legal: 'Art. 40 C.P.P.',
    materiel: [
      'Le **procureur de la République** apprécie la suite à donner : poursuites, alternative, composition pénale ou classement sans suite.',
      'L’OPJ constate, rassemble les preuves et rend compte ; la décision de poursuite ne lui appartient pas.',
    ],
    moral: '',
  },
  // ── Nullités (2 → 4) ──────────────────────────────────────────────────
  {
    id: 'fc-renfort-nullites-ordre-public',
    theme: 15,
    domaine: 'Procédure pénale',
    categorie: 'Procédure pénale',
    categorieSlug: 'procedure-penale',
    groupe: 'Nullités',
    nom: 'Nullité d’ordre public ou d’ordre privé — grief exigé ou non ?',
    legal: 'Art. 171 et 802 C.P.P.',
    materiel: [
      '**Ordre privé** : nullité prononcée seulement si l’irrégularité a porté atteinte aux intérêts de la partie concernée — « pas de nullité sans grief » (art. 802).',
      '**Ordre public** : règles fondamentales (organisation, composition et compétences des juridictions, par exemple) — relevée d’office, sans grief, sans purge.',
    ],
    moral: '',
  },
  {
    id: 'fc-renfort-nullites-effets',
    theme: 15,
    domaine: 'Procédure pénale',
    categorie: 'Procédure pénale',
    categorieSlug: 'procedure-penale',
    groupe: 'Nullités',
    nom: 'Effets d’une annulation — pièces, actes subséquents, dernier mémoire ?',
    legal: 'Art. 174 et 198 C.P.P.',
    materiel: [
      'Actes annulés **retirés du dossier** et classés au greffe de la cour d’appel ; interdit d’y puiser aucun renseignement contre les parties (art. 174).',
      'La **chambre de l’instruction** décide si l’annulation s’étend à tout ou partie de la procédure ultérieure.',
      'Depuis le **30/09/2025**, le dernier mémoire récapitule l’ensemble des moyens de nullité, à défaut ils sont réputés abandonnés (art. 198).',
    ],
    moral: '',
  },
  // ── Sanction (2 → 4) ──────────────────────────────────────────────────
  {
    id: 'fc-renfort-sanction-echelle',
    theme: 10,
    domaine: 'DPG',
    nom: 'Échelle des peines — paliers crimes, délits, contraventions ?',
    legal: 'Art. 131-1 à 131-18 C. pén.',
    materiel: [
      '**Crimes** : réclusion ou détention criminelle — perpétuité, 30, 20, 15 ou 10 ans.',
      '**Délits** : emprisonnement jusqu’à **10 ans**, amende d’au moins 3 750 €, TIG, détention à domicile sous surveillance électronique…',
      '**Contraventions** : amende de 38 € (1re classe) à 1 500 € (5e classe, 3 000 € en récidive).',
    ],
    moral: '',
  },
  {
    id: 'fc-renfort-sanction-casier',
    theme: 10,
    domaine: 'DPG',
    nom: 'Casier judiciaire — bulletins B1, B2, B3 : qui peut les obtenir ?',
    legal: 'Art. 768, 775 et 777 C.P.P.',
    materiel: [
      '**B1** : relevé intégral, réservé aux magistrats et à certaines administrations.',
      '**B2** : contenu et destinataires limitativement énumérés par la loi.',
      '**B3** : seul bulletin accessible à la personne concernée — un « casier vierge » au sens courant est un B3 vierge, le B1 peut contenir des mentions.',
    ],
    moral: '',
  },
];
