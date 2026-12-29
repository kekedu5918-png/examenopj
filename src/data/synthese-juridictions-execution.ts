import type { SyntheseTheme } from './syntheses-types';

/**
 * Synthèse juridictions de jugement et exécution des décisions,
 * résumée du cours officiel : principes, juridictions de droit commun
 * et spécialisées, voies de recours avec leurs délais, exécution,
 * contrainte judiciaire et juge de l’application des peines.
 */
export const JURIDICTIONS_EXECUTION: SyntheseTheme = {
  slug: 'juridictions-execution',
  titre: 'Juridictions de jugement et exécution des décisions',
  description:
    'Principes généraux, juridictions de droit commun et spécialisées, voies de recours et leurs délais, exécution des peines, contrainte judiciaire et juge de l’application des peines.',
  source:
    'Support officiel — Les juridictions de jugement, l’exécution des décisions de justice, version au 01/12/2025',
  stats: [
    { valeur: '10 jours', label: 'délai d’appel de droit commun' },
    { valeur: '10 j francs', label: 'délai du pourvoi en cassation' },
    { valeur: '2 000 €', label: 'seuil minimal de la contrainte judiciaire' },
    { valeur: '65 ans', label: 'âge d’exemption de la contrainte judiciaire' },
  ],
  sections: [
    {
      id: 'principes-juridictions',
      titre: 'Principes et juridictions de jugement',
      essentiel:
        'Les juridictions de droit commun jugent toutes les infractions d’une catégorie ; les juridictions d’exception n’ont qu’une compétence d’attribution délimitée par la loi.',
      points: [
        'Principes : séparation des pouvoirs, procès équitable et contradictoire, séparation parquet/siège, indépendance et inamovibilité des juges du siège.',
        'Article préliminaire du code de procédure pénale : présomption d’innocence, information des charges, défenseur, interprète, délai raisonnable, droit au silence notifié.',
        'Contrainte et atteintes à la vie privée : décision ou contrôle de l’autorité judiciaire, nécessité et proportionnalité, respect de la dignité.',
        'Tribunal de police : toutes les contraventions ; juge du tribunal judiciaire, officier du ministère public, greffier.',
        'Tribunal correctionnel : les délits (emprisonnement ou amende d’au moins 3 750 €) ; formation collégiale, juge unique dans les cas prévus.',
        'Cour d’assises : les crimes, plénitude de juridiction ; 3 magistrats et 6 jurés en premier ressort, 9 en appel ; décision défavorable à 7 voix au moins, 8 en appel.',
        'Cour criminelle départementale : crimes punis de 15 ou 20 ans de réclusion, hors récidive légale ; 5 magistrats professionnels, sans jury ; appel devant la cour d’assises.',
        'Mineurs : juge des enfants et tribunal pour enfants (contraventions de 5e classe, délits, crimes des moins de 16 ans), cour d’assises des mineurs (crimes des 16-18 ans).',
        'Stupéfiants et terrorisme : cours d’assises spéciales sans jury ; terrorisme, compétence concurrente des juridictions parisiennes.',
        'Économique et financier : procureur de la République financier à Paris, compétence nationale ; marchés financiers, compétence exclusive parisienne.',
        'Criminalité organisée : 8 juridictions interrégionales spécialisées (Paris, Lyon, Marseille, Lille, Rennes, Bordeaux, Nancy, Fort-de-France).',
        'Crimes sériels ou non élucidés : pôle national au tribunal judiciaire de Nanterre, notamment si l’auteur n’est pas identifié plus de 18 mois après les faits.',
        'Autres : juridictions militaires spécialisées en temps de paix, Haute Cour (destitution du Président), Cour de justice de la République (membres du gouvernement, 15 juges).',
      ],
      tableau: {
        colonnes: ['Juridiction', 'Compétence', 'Composition'],
        lignes: [
          ['Tribunal de police', 'Contraventions', '1 juge, ministère public, greffier'],
          ['Tribunal correctionnel', 'Délits', 'Président + 2 juges (ou juge unique)'],
          [
            'Cour criminelle départementale',
            'Crimes 15 ou 20 ans, hors récidive',
            'Président + 4 assesseurs, sans jury',
          ],
          ['Cour d’assises', 'Crimes', '3 magistrats + 6 jurés (9 en appel)'],
        ],
      },
      pieges: [
        'La cour criminelle départementale perd sa compétence s’il existe un coaccusé ne remplissant pas les conditions.',
        'Contraventions de 5e classe des mineurs : juridictions pour enfants, pas le tribunal de police (qui garde les 4 premières classes).',
      ],
    },
    {
      id: 'voies-recours',
      titre: 'Voies de recours et délais',
      essentiel:
        'Recours ordinaires ouverts pour tout motif (opposition, appel) ; recours extraordinaires limités aux cas prévus par la loi (cassation, révision, réexamen).',
      points: [
        'Opposition : jugement par défaut, devant la même juridiction ; elle anéantit la décision rendue par défaut.',
        'Délai d’opposition : 10 jours en métropole, 1 mois hors métropole, à compter de la signification ou de la connaissance du jugement.',
        'Ordonnance pénale : opposition du ministère public sous 10 jours, du prévenu sous 30 jours à compter de l’envoi de la lettre recommandée.',
        'Appel : nouvel examen par une juridiction supérieure ; déclaration au greffe sous 10 jours à compter du prononcé si la décision est contradictoire.',
        'Appel en 24 heures : jugement sur demande de mise en liberté ou de mainlevée du contrôle judiciaire.',
        'Appel du procureur général : 20 jours à compter du prononcé ; son délai n’est pas suspensif.',
        'Appel des jugements de police limité : amende supérieure à 150 €, réparations civiles, ou certains cas de 5e classe (suspension du permis, amende supérieure au maximum de 2e classe).',
        'Effets de l’appel : suspensif (sauf maintien en détention) et dévolutif ; crimes rejugés par une autre cour d’assises désignée par la Cour de cassation.',
        'Pourvoi en cassation : contre les décisions en dernier ressort, pour erreur de droit ; délai de 10 jours francs à compter du prononcé ou de la signification.',
        'Cour de cassation : juge du droit, pas un troisième degré ; rejet = décision définitive, cassation = renvoi devant une juridiction de même degré et de même nature.',
        'Révision : condamnation criminelle ou correctionnelle, fait nouveau établissant l’innocence ou créant un doute ; aucun délai.',
        'Réexamen : après condamnation de la France par la Cour européenne des droits de l’homme ; demande dans le délai d’1 an.',
        '36 cours d’appel ; chambre des appels correctionnels pour les délits et contraventions, chambre spéciale des mineurs pour les mineurs.',
      ],
      tableau: {
        colonnes: ['Recours', 'Délai', 'Point de départ'],
        lignes: [
          ['Opposition', '10 jours (1 mois hors métropole)', 'Signification ou connaissance'],
          ['Appel', '10 jours', 'Prononcé de la décision'],
          ['Appel du procureur général', '20 jours', 'Prononcé de la décision'],
          ['Appel liberté / contrôle judiciaire', '24 heures', 'Prononcé de la décision'],
          ['Pourvoi en cassation', '10 jours francs', 'Prononcé ou signification'],
          ['Révision', 'Aucun délai', '—'],
          ['Réexamen', '1 an', 'Décision de la Cour européenne'],
        ],
      },
      pieges: [
        'Choix entre appel et opposition : irrévocable ; en cas d’itératif défaut, l’opposition est nulle mais l’appel redevient possible.',
        'Le pourvoi dans l’intérêt de la loi n’appartient qu’au procureur général près la Cour de cassation.',
      ],
    },
    {
      id: 'execution-contrainte-jap',
      titre: 'Exécution, contrainte judiciaire et juge de l’application des peines',
      essentiel:
        'On n’exécute qu’une décision définitive, sous le contrôle des autorités judiciaires ; le ministère public poursuit l’exécution, le juge de l’application des peines en fixe les modalités.',
      points: [
        'Principe (art. 707 et 708 du code de procédure pénale) : exécution effective et dans les meilleurs délais, une fois la décision définitive ; le délai d’appel du procureur général ne fait pas obstacle.',
        'Pendant les délais d’opposition et d’appel, il est sursis à l’exécution, sauf exceptions (maintien en détention, exécution provisoire).',
        'Ministère public : exécution des peines privatives de liberté ; il peut requérir directement la force publique.',
        'Incarcération : pas de délai dans le code ; l’instruction générale prescrit une mise à exécution sous 15 jours.',
        'Entrée au domicile pour exécuter un emprisonnement : heures légales (6 h à 21 h) et autorisation du ministère public.',
        'Amendes : recouvrement par le comptable public au nom du procureur ; extraits transmis sous 35 jours, 45 jours après rejet du pourvoi.',
        'Paiement sous 1 mois : amende et droit fixe diminués de 20 %, dans la limite de 1 500 €.',
        'Jours-amende impayés : mise en demeure, puis après 5 jours, réquisition d’emprisonnement pour une durée égale aux jours-amende impayés.',
        'Contrainte judiciaire : incarcération en cas d’inexécution volontaire d’une amende prononcée pour un crime ou un délit puni d’emprisonnement.',
        'Exemptions de contrainte : mineurs de moins de 18 ans au moment des faits, débiteurs d’au moins 65 ans à la condamnation, insolvables, deux époux simultanément.',
        'Procédure de contrainte : commandement de payer, réquisition du procureur, débat contradictoire devant le juge de l’application des peines, appel sous 10 jours, exécution 5 jours au moins après le commandement.',
        'Le juge peut accorder des délais de paiement et ajourner sa décision pour 6 mois au maximum ; la dette subsiste après la contrainte effectuée.',
        'Juge de l’application des peines (art. 712-2 CPP) : magistrat du siège désigné dans chaque tribunal judiciaire ; milieu fermé (réductions de peine, permissions, semi-liberté, libération conditionnelle) et milieu ouvert (travail d’intérêt général, sursis probatoire, suivi socio-judiciaire).',
        'Forme et saisine (art. 712-2 CPP) : les mesures sont accordées, modifiées, ajournées, refusées, retirées ou révoquées par ordonnance ou jugement motivé, d’office, à la demande du condamné ou sur réquisitions du procureur.',
        'Débat contradictoire (art. 712-6 CPP) : depuis la juridictionnalisation engagée par la loi du 15 juin 2000, les grandes mesures de milieu fermé — placement à l’extérieur, semi-liberté, suspension ou fractionnement des peines, détention à domicile sous surveillance électronique, libération conditionnelle — sont prononcées par jugement, après avis de l’administration pénitentiaire et débat contradictoire en chambre du conseil : réquisitions du ministère public, observations du condamné et de son avocat.',
        'Ordonnances et milieu ouvert (art. 712-4 et 712-6 CPP) : réductions de peine, autorisations de sortie sous escorte et permissions de sortir sont accordées par ordonnances, après avis de la commission de l’application des peines ; en milieu ouvert, le JAP détermine les conditions du suivi socio-judiciaire, de l’interdiction de séjour, du travail d’intérêt général et du sursis probatoire. Le SPIP assure le suivi des personnes et vérifie la faisabilité des mesures.',
        'Pouvoirs (art. 712-11 à 712-20 CPP) : le JAP et le tribunal de l’application des peines peuvent faire procéder, sur tout le territoire national, à examens, auditions, expertises, enquêtes et réquisitions ; le JAP délivre mandats d’amener ou d’arrêt contre le condamné qui ne respecte pas ses obligations et peut ordonner son incarcération provisoire.',
        'Tribunal de l’application des peines (art. 712-3 et 712-7 CPP) : juridiction du premier degré établie dans le ressort de chaque cour d’appel, composée d’un président et de deux assesseurs désignés parmi les juges de l’application des peines ; par jugement motivé rendu après débat contradictoire, il connaît du relèvement de la période de sûreté, de la libération conditionnelle des peines supérieures à 10 ans et des suspensions de peine ne relevant pas du JAP.',
        'Appel des décisions d’application des peines (art. 712-11 à 712-20 CPP) : 10 jours à compter de la notification, devant la chambre de l’application des peines ; pourvoi en cassation non suspensif sous 5 jours.',
      ],
      tableau: {
        colonnes: ['Condamnation pécuniaire', 'Contrainte judiciaire maximale'],
        lignes: [
          ['Moins de 2 000 €', 'Exclue'],
          ['2 000 € à 4 000 €', '20 jours'],
          ['4 000 € à 8 000 €', '1 mois'],
          ['8 000 € à 15 000 €', '2 mois'],
          ['Plus de 15 000 €', '3 mois'],
          ['Stupéfiants / douane connexe, plus de 100 000 €', '1 an'],
        ],
      },
      pieges: [
        'Contrainte judiciaire exclue si seule une amende est encourue, et pour les jours-amende.',
        'Appel du ministère public sous 24 heures contre une décision d’application des peines : il suspend l’exécution.',
      ],
    },
  ],
  autotest: [
    {
      id: 'je-01',
      question: 'Combien de jurés composent le jury d’assises en premier ressort et en appel ?',
      reponse: '6 jurés en premier ressort, 9 en appel.',
      source: 'Support officiel — Juridictions de jugement, cour d’assises',
    },
    {
      id: 'je-02',
      question: 'Quels crimes juge la cour criminelle départementale ?',
      reponse: 'Les crimes punis de 15 ou 20 ans de réclusion, hors récidive légale, pour des accusés majeurs.',
      source: 'Support officiel — Juridictions de jugement, cour criminelle départementale',
    },
    {
      id: 'je-03',
      question: 'Quel est le délai d’opposition à un jugement par défaut ?',
      reponse:
        '10 jours en métropole, 1 mois hors métropole, à compter de la signification ou de la connaissance du jugement.',
      source: 'Support officiel — Juridictions de jugement, voies de recours',
    },
    {
      id: 'je-04',
      question: 'Quel est le délai d’appel de droit commun, et celui du procureur général ?',
      reponse: '10 jours à compter du prononcé ; 20 jours pour le procureur général.',
      source: 'Support officiel — Juridictions de jugement, voies de recours',
    },
    {
      id: 'je-05',
      question: 'Dans quel délai fait-on appel d’un jugement sur une demande de mise en liberté ?',
      reponse: '24 heures.',
      source: 'Support officiel — Juridictions de jugement, voies de recours',
    },
    {
      id: 'je-06',
      question: 'À partir de quel montant l’appel d’un jugement de police est-il recevable sur l’amende ?',
      reponse: 'Amende supérieure à 150 € (ou réparations civiles, ou certains cas de 5e classe).',
      source: 'Support officiel — Juridictions de jugement, voies de recours',
    },
    {
      id: 'je-07',
      question: 'Quel est le délai du pourvoi en cassation ?',
      reponse: '10 jours francs à compter du prononcé ou de la signification de la décision.',
      source: 'Support officiel — Juridictions de jugement, voies de recours',
    },
    {
      id: 'je-08',
      question: 'Quel délai pour demander la révision, et pour le réexamen après une décision européenne ?',
      reponse:
        'Révision : aucun délai. Réexamen : 1 an à compter de la décision de la Cour européenne des droits de l’homme.',
      source: 'Support officiel — Juridictions de jugement, voies de recours',
    },
    {
      id: 'je-09',
      question: 'Sous quel délai l’amende payée volontairement est-elle réduite, et de combien ?',
      reponse: 'Paiement sous 1 mois : diminution de 20 % de l’amende et du droit fixe, plafonnée à 1 500 €.',
      source: 'Support officiel — Exécution des décisions de justice, amendes',
    },
    {
      id: 'je-10',
      question: 'En dessous de quel montant la contrainte judiciaire est-elle exclue ?',
      reponse: 'Amende inférieure à 2 000 €.',
      source: 'Support officiel — Exécution des décisions de justice, contrainte judiciaire',
    },
    {
      id: 'je-11',
      question: 'Durée maximale de contrainte judiciaire pour une condamnation supérieure à 15 000 € ?',
      reponse: '3 mois (1 an si stupéfiants ou douane connexe et condamnations supérieures à 100 000 €).',
      source: 'Support officiel — Exécution des décisions de justice, contrainte judiciaire',
    },
    {
      id: 'je-12',
      question: 'Qui est exempté de la contrainte judiciaire ?',
      reponse:
        'Mineurs de moins de 18 ans au moment des faits, débiteurs d’au moins 65 ans à la condamnation, insolvables ; pas les deux époux simultanément.',
      source: 'Support officiel — Exécution des décisions de justice, contrainte judiciaire',
    },
  ],
  limites: [
    'Synthèse de révision, pas un substitut au cours : les modes de saisine détaillés de chaque juridiction et la composition complète de la Cour de cassation ne sont pas repris.',
    'Les juridictions militaires en temps de guerre, du littoral maritime et en matière sanitaire et environnementale sont seulement mentionnées.',
    'Les conditions d’octroi des aménagements de peine (libération conditionnelle, semi-liberté, détention à domicile) ne sont pas détaillées dans le cours résumé ici : seules les compétences et les délais de recours sont repris.',
  ],
};
