import type { SyntheseTheme } from './syntheses-types';

/**
 * Synthèse libertés publiques, résumée du cours officiel.
 * Périmètre prudent : notion, sources, hiérarchie, régimes, recours,
 * Défenseur des droits, CNIL, manifestations, attroupements, presse.
 * Les développements détaillés (histoire, séjour, circulation, vie
 * privée, discriminations) sont signalés en limites, pas repris ici.
 */
export const LIBERTES_PUBLIQUES: SyntheseTheme = {
  slug: 'libertes-publiques',
  titre: 'Libertés publiques',
  description:
    'Notion et sources, hiérarchie des normes, régimes répressif et préventif, recours et QPC, Défenseur des droits, CNIL, manifestations, attroupements et presse.',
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
  ],
  limites: [
    'Synthèse de révision, pas un substitut au cours : les chapitres détaillés sur la sûreté et les mesures privatives de liberté, la liberté d’aller et venir, le séjour des étrangers, la police de la circulation, la vie privée (vidéoprotection, domicile, correspondances) et les discriminations ne sont pas développés ici.',
    'L’évolution historique des libertés publiques avant 1958 est seulement esquissée par ses grandes dates.',
    'Les seuils de concentration de la presse et le statut détaillé des journalistes ne sont pas repris : à relire dans le cours si le sujet tombe.',
  ],
};
