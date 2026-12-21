import type { SyntheseTheme } from './syntheses-types';

/**
 * Synthèse libertés publiques, résumée du cours officiel.
 * Périmètre : notion, sources, hiérarchie, régimes, recours,
 * Défenseur des droits, CNIL, sûreté, vie privée, manifestations,
 * attroupements, presse. Histoire détaillée, séjour, circulation et
 * discriminations restent signalés en limites, pas repris ici.
 */
export const LIBERTES_PUBLIQUES: SyntheseTheme = {
  slug: 'libertes-publiques',
  titre: 'Libertés publiques',
  description:
    'Notion et sources, hiérarchie des normes, régimes, recours et QPC, Défenseur des droits, CNIL, sûreté, vie privée, manifestations, attroupements et presse.',
  source: 'Support officiel — Les libertés publiques, version au 01/12/2025',
  stats: [
    { valeur: '1789', label: 'Déclaration des droits de l’homme et du citoyen' },
    { valeur: '2 mois', label: 'délai des recours administratifs' },
    { valeur: '6 ans', label: 'mandat du Défenseur des droits, non renouvelable' },
    { valeur: '3 à 15 j', label: 'jours francs pour déclarer une manifestation' },
  ],
  sections: [
    {
      id: 'notion-sources',
      titre: 'Notion et sources',
      essentiel:
        'Une liberté publique est un droit fondamental consacré par un texte, dont l’exercice est réglementé et les atteintes sanctionnées : c’est un droit de l’homme inséré dans le droit positif.',
      points: [
        '« Publiques » = intervention de l’État : il consacre le principe, aménage l’exercice et assure le respect.',
        'L’État ne doit pas seulement s’abstenir : il fournit aussi les moyens d’exercice effectif (ex. liberté d’enseignement).',
        'Source principale actuelle : le préambule de la Constitution du 4 octobre 1958.',
        'Il renvoie à la Déclaration de 1789, au préambule de 1946 et à la Charte de l’environnement de 2004.',
        'Déclaration de 1789 : égalité, liberté, propriété, sûreté, résistance à l’oppression ; droits individuels, universels, abstraits.',
        'Préambule de 1946 : droits sociaux (grève, syndicat, emploi, instruction, asile, égalité homme/femme).',
        'Textes internationaux : Déclaration universelle de 1948, Convention européenne des droits de l’homme du 4 novembre 1950 (ratifiée par la France en 1974).',
        'Grandes lois libérales : réunion (30 juin 1881), presse (29 juillet 1881), association (1er juillet 1901).',
      ],
      pieges: [
        'Libertés publiques ≠ droits de l’homme : les premières sont la catégorie juridiquement consacrée et protégée.',
        'La Déclaration de 1789 ne proclame pas de droits collectifs (association, grève, réunion viendront plus tard).',
      ],
    },
    {
      id: 'hierarchie-normes',
      titre: 'Hiérarchie des normes',
      essentiel:
        'Plus le texte qui proclame une liberté est élevé dans la hiérarchie, mieux elle est protégée : toute règle doit respecter la règle supérieure.',
      points: [
        'Ordre décroissant : Constitution, engagements internationaux, lois, principes généraux du droit, règlements.',
        'Le bloc constitutionnel comprend le préambule : Déclaration de 1789, préambule de 1946, principes fondamentaux reconnus par les lois de la République.',
        'Article 34 de la Constitution : la loi fixe les règles des droits civiques et des garanties fondamentales des libertés publiques.',
        'Le législateur peut créer, aménager, restreindre (au nom d’un principe constitutionnel contraire) voire supprimer une liberté, sous contrôle du Conseil constitutionnel.',
        'Le pouvoir réglementaire complète la loi et intervient pour l’ordre public (national : Président, Premier ministre ; local : préfet, maire).',
        'En période normale : pas d’interdiction générale et absolue ; l’interdiction temporaire doit être indispensable à l’ordre public (arrêt Benjamin, 19 mai 1933).',
      ],
      tableau: {
        colonnes: ['Rang', 'Norme'],
        lignes: [
          ['1', 'Constitution et son préambule'],
          ['2', 'Engagements internationaux'],
          ['3', 'Lois et textes de valeur législative'],
          ['4', 'Principes généraux du droit'],
          ['5', 'Règlements'],
        ],
      },
      pieges: ['Compétence de principe = législateur ; l’exécutif n’intervient qu’à titre subsidiaire.'],
    },
    {
      id: 'regimes',
      titre: 'Régime répressif, régime préventif',
      essentiel:
        'Deux techniques d’aménagement : le régime répressif, le plus favorable, ne sanctionne que les abus ; le régime préventif soumet l’exercice à un contrôle préalable de l’administration.',
      points: [
        'Répressif : fondé sur l’article 5 de la Déclaration de 1789 — tout ce qui n’est pas défendu par la loi ne peut être empêché.',
        'Répressif : l’abus constitutif d’une infraction est sanctionné par un juge ; sinon, préfet ou maire peuvent interdire pour faire cesser le trouble.',
        'Préventif : interdiction préalable, autorisation préalable (permis de conduire, visa d’exploitation) ou déclaration préalable (manifestation, association).',
        'Déclaration préalable : moins attentatoire que l’autorisation ; l’administration délivre un récépissé, mais peut aussi interdire.',
        'Omission ou irrégularité de déclaration : sanctions pénales, civiles ou administratives selon la liberté.',
        'Interdiction préalable possible au titre des polices spéciales ou de la police générale, si elle est l’unique moyen de maintenir l’ordre.',
        'En commune à police étatisée, seul le préfet peut interdire une manifestation, pas le maire.',
        'Périodes exceptionnelles : état de siège (art. 36, prorogation au-delà de 12 jours par le Parlement), article 16, état d’urgence (12 jours, prorogation par une loi), circonstances exceptionnelles.',
      ],
      tableau: {
        colonnes: ['', 'Répressif', 'Préventif'],
        lignes: [
          ['Principe', 'Liberté = règle', 'N’est permis que ce qui est autorisé'],
          ['Moment du contrôle', 'Après l’abus', 'Avant l’exercice'],
          ['Acteur clé', 'Le juge', 'L’administration'],
          ['Exemples', 'Presse (loi de 1881)', 'Manifestation, permis'],
        ],
      },
      pieges: [
        '« Répressif » ne veut pas dire sévère : c’est le régime le plus protecteur des libertés.',
        'Une déclaration préalable n’est pas une autorisation : l’administration est informée, elle peut ensuite interdire.',
      ],
    },
    {
      id: 'recours-qpc',
      titre: 'Recours et question prioritaire de constitutionnalité',
      essentiel:
        'La protection passe par les juges judiciaire et administratif, les recours non juridictionnels, le contrôle de constitutionnalité — a priori et, depuis 2008, a posteriori par la QPC.',
      points: [
        'Juge judiciaire : répression des infractions portant atteinte aux libertés ; exception d’illégalité devant le tribunal répressif (art. 111-5 du code pénal).',
        'Juge administratif : recours pour excès de pouvoir (annulation de l’acte illégal, effet à l’égard de tous) et recours en indemnité.',
        'Délai commun : 2 mois à compter de la publication ou de la notification de l’acte.',
        'Contrôle du juge administratif : nécessité (menace réelle ou très probable) et proportionnalité de la mesure.',
        'Recours non juridictionnels : gracieux (auteur de l’acte), hiérarchique (supérieur, jusqu’au ministre), pétition.',
        'Contrôle a priori : avant promulgation, saisine du Conseil constitutionnel par le Président, le Premier ministre, les présidents des assemblées, 60 députés ou 60 sénateurs.',
        'QPC (art. 61-1, révision du 23 juillet 2008) : une partie soutient qu’une disposition législative porte atteinte aux droits et libertés garantis par la Constitution.',
        'QPC en 3 étapes : juridiction saisie, filtre du Conseil d’État ou de la Cour de cassation (3 mois pour la Cour de cassation), décision du Conseil constitutionnel.',
        'Disposition déclarée inconstitutionnelle : abrogée ; déclarée conforme : plus de QPC, sauf changement de circonstances.',
        'Recours internationaux : Cour européenne des droits de l’homme (Strasbourg), Cour de justice de l’Union européenne (Luxembourg).',
      ],
      pieges: [
        'Excès de pouvoir = annulation erga omnes ; exception d’illégalité et indemnité laissent subsister l’acte.',
        'La QPC ne peut pas être soulevée d’office : elle est soulevée par une partie à l’instance en cours.',
      ],
    },
    {
      id: 'defenseur-cnil',
      titre: 'Défenseur des droits et CNIL',
      essentiel:
        'Deux autorités indépendantes : le Défenseur des droits veille au respect des droits et libertés ; la CNIL régule les données personnelles.',
      points: [
        'Défenseur des droits : autorité constitutionnelle indépendante, nommée par le Président de la République pour 6 ans non renouvelables.',
        '5 missions : relations avec les services publics, droits de l’enfant, lutte contre les discriminations, déontologie de la sécurité, lanceurs d’alerte.',
        'Assisté de 4 adjoints ; saisi par toute personne physique ou morale, ou autosaisine.',
        'Pouvoirs : demandes d’explications, mise en demeure, visites de vérification, recommandations, rapport annuel.',
        'CNIL : autorité administrative indépendante, 18 membres nommés pour 5 ans, président nommé par décret pour 5 ans.',
        'Missions CNIL (loi du 6 janvier 1978) : informer, veiller au respect de la protection des données, labelliser, observations devant les juridictions.',
        'Le règlement général sur la protection des données a supprimé les déclarations de fichiers, sauf formalités pour certains secteurs (santé, police-justice).',
        'Droits des personnes : information, accès direct, rectification, complément, effacement.',
        'À connaître aussi : le Contrôleur général des lieux de privation de liberté, nommé pour 6 ans non renouvelables, visite à tout moment les lieux de privation de liberté.',
      ],
      tableau: {
        colonnes: ['', 'Défenseur des droits', 'CNIL'],
        lignes: [
          ['Statut', 'Autorité constitutionnelle indépendante', 'Autorité administrative indépendante'],
          ['Mandat', '6 ans non renouvelables', '18 membres, 5 ans'],
          ['Domaine', 'Droits et libertés, discriminations', 'Données personnelles'],
        ],
      },
      pieges: [
        'Le Défenseur des droits peut se saisir d’office ; il succède notamment au Médiateur de la République et à la HALDE.',
      ],
    },
    {
      id: 'surete',
      titre: 'Sûreté ou liberté individuelle',
      essentiel:
        'Nul ne peut être arrêté ou détenu que dans les cas déterminés par la loi et selon ses formes : l’autorité judiciaire, gardienne de la liberté individuelle, contrôle toute privation de liberté.',
      points: [
        'Fondements : article 7 de la Déclaration de 1789 (cas et formes déterminés par la loi) et article 66 de la Constitution de 1958 (nul ne peut être arbitrairement détenu).',
        'Deux logiques : sanction d’un trouble à l’ordre public, décidée par l’autorité judiciaire ; ou préservation de l’ordre public, décidée par l’autorité administrative, dans des cas exceptionnels et limités.',
        'Quatre garanties en matière pénale : légalité des délits et des peines, non-rétroactivité de la loi pénale plus sévère (rétroactivité de la loi plus douce), présomption d’innocence, respect des règles de procédure pénale.',
        'Mesures judiciaires : garde à vue, contrôles, vérifications et relevés d’identité, mandats, contrôle judiciaire, détention provisoire, emprisonnement et réclusion.',
        'Rétention de sûreté : mesure exceptionnelle après une peine de réclusion d’au moins 15 ans pour les crimes visés, si la cour d’assises l’a prévue ; un an renouvelable, surveillance de sûreté de 2 ans renouvelable à défaut.',
        'Mesures administratives : interdiction de paraître liée au trafic de stupéfiants (1 mois au plus, jamais le domicile), assignation à résidence en circonstances exceptionnelles, retenues de 4 heures au plus (vérification de situation, perquisition administrative, visite domiciliaire), soins psychiatriques sans consentement.',
        'Protection judiciaire : le juge décide lui-même la mesure ou contrôle sa légalité et les conditions de la détention, y compris pour les mesures administratives.',
        'Sanctions de l’arbitraire : arrestation ou détention arbitraire par un fonctionnaire (art. 432-4 à 432-6 du code pénal), par un particulier (art. 224-1), indemnisation de la détention provisoire abusive.',
      ],
      tableau: {
        colonnes: ['', 'Mesure judiciaire', 'Mesure administrative'],
        lignes: [
          ['Finalité', 'Sanctionner, instruire, juger', 'Préserver ou rétablir l’ordre public'],
          ['Décidée par', 'Autorité judiciaire, policiers dans les cas légaux', 'Préfet, ministre, autorité de police administrative'],
          ['Exemples', 'Garde à vue, mandat, détention provisoire', 'Assignation à résidence, retenue de 4 heures'],
          ['Contrôle', 'Juge judiciaire, gardien de la liberté individuelle', 'Juge judiciaire également'],
        ],
      },
      pieges: [
        'Sûreté ne veut pas dire absence de privation de liberté : elle exige un cas prévu par la loi, ses formes, et un contrôle judiciaire.',
        'Une mesure administrative privative de liberté n’est pas une sanction : sa finalité est préventive, et elle reste limitée et contrôlée.',
      ],
    },
    {
      id: 'vie-privee',
      titre: 'Vie privée, correspondances et domicile',
      essentiel:
        'Chacun a droit au respect de sa vie privée : vidéoprotection autorisée et limitée, atteintes pénales ciblées, secret des correspondances et inviolabilité du domicile, avec des exceptions strictement prévues par la loi.',
      points: [
        'Fondements : article 8 de la Convention européenne des droits de l’homme, article 9 du code civil, loi du 17 juillet 1970 ; rattachement à l’article 2 de la Déclaration de 1789 par le Conseil constitutionnel (23 juillet 1999).',
        'Vidéoprotection sur la voie publique : finalités listées par la loi, autorisation du préfet après avis de la commission départementale, 5 ans renouvelable ; jamais l’intérieur des immeubles d’habitation ni, de façon spécifique, leurs entrées.',
        'Enregistrements de vidéoprotection : destruction dans le délai fixé par l’autorisation, 1 mois au plus, hors enquête de flagrance, préliminaire ou information judiciaire.',
        'Caméras individuelles des policiers et gendarmes : pas d’enregistrement permanent, caméra apparente avec signal, personnes informées sauf impossibilité, accès limité aux nécessités du service.',
        'Protection pénale : atteinte à l’intimité de la vie privée (art. 226-1 : paroles privées, image en lieu privé, localisation, sans consentement), conservation ou diffusion de l’enregistrement (226-2), diffusion d’images sexuelles sans accord (226-2-1), voyeurisme (226-3-1), montage ou contenu généré algorithmiquement sans consentement (226-8).',
        'Secret des correspondances : atteinte par un particulier (art. 226-15, y compris par voie électronique) ou par une personne publique dans ses fonctions (art. 432-9 : 3 ans et 45 000 €), hors les cas prévus par la loi.',
        'Interceptions judiciaires : juge d’instruction, peine encourue d’au moins 3 ans d’emprisonnement, 4 mois au plus renouvelables dans les mêmes conditions ; protections renforcées pour avocats, parlementaires et magistrats.',
        'Domicile : notion extensive, lieu où l’on a le droit de se dire chez soi, y compris résidence secondaire, chambre d’hôtel, dépendances proches et lieux normalement clos ; le véhicule n’est pas un domicile sauf s’il est aménagé pour l’habitation.',
        'Violation de domicile : par un particulier (art. 226-4, introduction par manœuvres, menaces, voies de fait ou contrainte, ou maintien) ou par une personne publique hors cas légaux (art. 432-8 : 2 ans et 30 000 €).',
        'Entrée des policiers dans un domicile : heures légales de 6 heures à 21 heures en principe ; hors de ces heures, cas limités comme la réclamation de l’intérieur, l’incendie ou l’inondation, l’assistance à personne en péril, la criminalité organisée ou l’état de nécessité.',
      ],
      tableau: {
        colonnes: ['Protection', 'Texte repère', 'Exception ou limite'],
        lignes: [
          ['Vie privée', 'Art. 9 du code civil, art. 226-1 du code pénal', 'Consentement, faits notoires'],
          ['Vidéoprotection', 'Autorisation préfectorale, 5 ans', 'Conservation 1 mois au plus, pas l’intérieur des habitations'],
          ['Correspondances', 'Art. 226-15 et 432-9 du code pénal', 'Interceptions du juge d’instruction, 4 mois renouvelables'],
          ['Domicile', 'Art. 226-4 et 432-8 du code pénal', 'Cas légaux, heures de 6 h à 21 h en principe'],
        ],
      },
      pieges: [
        'Un enregistrement obtenu avec consentement peut quand même fonder un délit s’il est diffusé sans accord quand il porte sur des paroles ou images à caractère sexuel.',
        'Le véhicule n’est ni un domicile ni son prolongement, sauf aménagé pour l’habitation : sa fouille n’est pas une perquisition.',
      ],
    },
    {
      id: 'manifestations-presse',
      titre: 'Manifestations, attroupements et presse',
      essentiel:
        'Manifestation = liberté déclarée ; attroupement = rassemblement susceptible de troubler l’ordre public, dispersé après sommations ; presse = régime répressif de la loi du 29 juillet 1881.',
      points: [
        'Manifestation sur la voie publique : déclaration préalable obligatoire (sauf manifestations folkloriques ou processions religieuses).',
        'Délai de déclaration : 3 jours francs au moins et 15 jours francs au plus avant la manifestation.',
        'Lieu : à Paris, préfecture de police ; police étatisée, préfecture ou sous-préfecture ; sinon mairie.',
        'Interdiction par arrêté motivé si la manifestation est de nature à troubler l’ordre public ; notification immédiate par un OPJ aux signataires.',
        'Organiser une manifestation non déclarée ou interdite : 6 mois d’emprisonnement et 7 500 € d’amende (art. 431-9 du code pénal).',
        'Participer à une manifestation interdite : contravention de 4e classe ; port d’arme en manifestation : 3 ans et 45 000 €.',
        'Attroupement (art. 431-3) : tout rassemblement sur la voie publique ou dans un lieu public susceptible de troubler l’ordre public — une simple menace suffit.',
        'Dispersion : annonce, puis 2 sommations par une autorité habilitée portant les insignes de sa fonction ; ensuite seulement, emploi de la force proportionnée.',
        'Force immédiate possible si des violences sont exercées contre les forces de l’ordre ou pour défendre le terrain occupé.',
        'Continuer à participer après les sommations, sans arme : 1 an et 15 000 € ; visage dissimulé : 3 ans et 45 000 € ; avec arme : 3 ans et 45 000 €, 5 ans et 75 000 € après sommations.',
        'Presse : tout journal peut être publié sans déclaration ni autorisation préalable (art. 5 de la loi de 1881).',
        'Limites presse : injure et diffamation publiques, fausses nouvelles, provocations, apologie, contestation de crimes contre l’humanité.',
        'Secret des sources protégé ; perquisitions chez un journaliste ou dans une entreprise de presse : magistrat uniquement, décision écrite et motivée, à peine de nullité.',
        'Prescription presse : 3 mois pour l’action publique et civile ; 1 an pour certains délits discriminatoires.',
      ],
      tableau: {
        colonnes: ['', 'Manifestation', 'Attroupement'],
        lignes: [
          ['Régime', 'Déclaration préalable', 'Dispersion après sommations'],
          ['Délai / formalité', '3 à 15 jours francs', 'Annonce + 2 sommations'],
          [
            'Sanction type',
            'Organisation non déclarée : 6 mois, 7 500 €',
            'Participation après sommations : 1 an, 15 000 €',
          ],
        ],
      },
      pieges: [
        'Attroupement ≠ manifestation illicite ou interdite : le critère est le risque de trouble à l’ordre public, sans violence exigée.',
        'L’État est civilement responsable des dégâts causés par les attroupements ou rassemblements, avec action récursoire contre les auteurs.',
      ],
    },
  ],
  autotest: [
    {
      id: 'lp-01',
      question: 'Qui fixe les règles des garanties fondamentales des libertés publiques, et sur quel texte ?',
      reponse: 'La loi, en vertu de l’article 34 de la Constitution de 1958.',
      source: 'Support officiel — Les libertés publiques, régime juridique',
    },
    {
      id: 'lp-02',
      question: 'Quel est le délai du recours pour excès de pouvoir et du recours en indemnité ?',
      reponse: '2 mois à compter de la publication ou de la notification de l’acte.',
      source: 'Support officiel — Les libertés publiques, recours administratifs',
    },
    {
      id: 'lp-03',
      question: 'Combien de députés ou de sénateurs peuvent saisir le Conseil constitutionnel a priori ?',
      reponse: '60 députés ou 60 sénateurs (outre le Président, le Premier ministre et les présidents des assemblées).',
      source: 'Support officiel — Les libertés publiques, contrôle de constitutionnalité',
    },
    {
      id: 'lp-04',
      question: 'Dans quel délai la Cour de cassation se prononce-t-elle sur le renvoi d’une QPC ?',
      reponse: '3 mois à compter de sa saisine.',
      source: 'Support officiel — Les libertés publiques, question prioritaire de constitutionnalité',
    },
    {
      id: 'lp-05',
      question: 'Qui nomme le Défenseur des droits, et pour quelle durée ?',
      reponse: 'Le Président de la République, pour 6 ans non renouvelables.',
      source: 'Support officiel — Les libertés publiques, Défenseur des droits',
    },
    {
      id: 'lp-06',
      question: 'Combien de membres compte la CNIL et pour quelle durée sont-ils nommés ?',
      reponse: '18 membres, nommés pour 5 ans.',
      source: 'Support officiel — Les libertés publiques, CNIL',
    },
    {
      id: 'lp-07',
      question: 'Dans quel délai une manifestation sur la voie publique doit-elle être déclarée ?',
      reponse: '3 jours francs au moins et 15 jours francs au plus avant la manifestation.',
      source: 'Support officiel — Les libertés publiques, manifestations',
    },
    {
      id: 'lp-08',
      question: 'Où déclare-t-on une manifestation à Paris ?',
      reponse: 'À la préfecture de police.',
      source: 'Support officiel — Les libertés publiques, manifestations',
    },
    {
      id: 'lp-09',
      question: 'Quelle peine encourt l’organisateur d’une manifestation non déclarée ou interdite ?',
      reponse: '6 mois d’emprisonnement et 7 500 € d’amende (art. 431-9 du code pénal).',
      source: 'Support officiel — Les libertés publiques, manifestations',
    },
    {
      id: 'lp-10',
      question: 'Combien de sommations avant de disperser un attroupement par la force ?',
      reponse: 'Une annonce de présence, puis 2 sommations (la seconde est la dernière).',
      source: 'Support officiel — Les libertés publiques, attroupements',
    },
    {
      id: 'lp-11',
      question: 'Peine pour participation volontaire à un attroupement après les sommations, sans arme ?',
      reponse: '1 an d’emprisonnement et 15 000 € d’amende (art. 431-4 du code pénal).',
      source: 'Support officiel — Les libertés publiques, attroupements',
    },
    {
      id: 'lp-12',
      question: 'Quel est le délai de prescription des infractions de presse ?',
      reponse: '3 mois pour l’action publique et civile ; 1 an pour certains délits à caractère discriminatoire.',
      source: 'Support officiel — Les libertés publiques, liberté de la presse',
    },
    {
      id: 'lp-13',
      question: 'Quels textes fondent la sûreté, et qui en est le gardien ?',
      reponse:
        'Article 7 de la Déclaration de 1789 et article 66 de la Constitution de 1958 ; l’autorité judiciaire est gardienne de la liberté individuelle.',
      source: 'Support officiel — Les libertés publiques, sûreté',
    },
    {
      id: 'lp-14',
      question: 'Durée maximale d’une retenue administrative de vérification, et qui peut y mettre fin ?',
      reponse:
        '4 heures au plus à compter du début du contrôle ; le procureur de la République, informé dès le début, peut y mettre fin à tout moment.',
      source: 'Support officiel — Les libertés publiques, sûreté',
    },
    {
      id: 'lp-15',
      question: 'Durée d’autorisation d’un système de vidéoprotection et conservation maximale des enregistrements ?',
      reponse:
        'Autorisation de 5 ans renouvelable ; enregistrements détruits dans le délai fixé, 1 mois au plus, hors procédure pénale.',
      source: 'Support officiel — Les libertés publiques, vie privée',
    },
    {
      id: 'lp-16',
      question: 'Quelles sont les heures légales d’entrée dans un domicile, et un véhicule est-il un domicile ?',
      reponse:
        'De 6 heures à 21 heures en principe, hors cas limités prévus par la loi. Le véhicule n’est pas un domicile, sauf s’il est aménagé pour l’habitation.',
      source: 'Support officiel — Les libertés publiques, domicile',
    },
  ],
  limites: [
    'Synthèse de révision, pas un substitut au cours : la liberté d’aller et venir, le séjour des étrangers, la police de la circulation et les discriminations ne sont pas développés ici ; sûreté et vie privée sont résumées à leurs repères, sans le détail de chaque mesure.',
    'L’évolution historique des libertés publiques avant 1958 est seulement esquissée par ses grandes dates.',
    'Les seuils de concentration de la presse et le statut détaillé des journalistes ne sont pas repris : à relire dans le cours si le sujet tombe.',
  ],
};
