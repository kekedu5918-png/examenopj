import type { EnqueteComplete } from '@/data/enquetes-premium-a';

/**
 * Couche pédagogique des enquêtes Alpha et Bravo (lot cap-9 n°3, item 5-1).
 * Même gabarit que les enquêtes complètes Charly → Patrimoniale
 * (`EnqueteComplete` : scénario, faits clés, actes base / PV attendu / piège,
 * documents attendus, pièges et nullités, corrigé masqué).
 *
 * Source unique : les pièces déjà au dossier de chaque enquête (sujet,
 * articulation, PV de plainte pour Alpha, rapport de synthèse). Aucun fait,
 * aucune pièce et aucun attendu n’est ajouté : chaque ligne se rattache à un
 * cartouche, à une section du rapport ou à un paragraphe du sujet.
 * Le cartouche 4 de l’articulation suite Bravo, publié en brouillon, n’est
 * pas utilisé comme source et n’est pas modifié (décision en attente).
 */
export const ENQUETES_ALPHA_BRAVO: Record<string, EnqueteComplete> = {
  alpha: {
    id: 'alpha',
    scenario: [
      'Le 10 septembre 20AA à 09 h 30, Mme Danielle POTIN, 69 ans, sort étendre du linge dans le jardin de son pavillon, 10 rue de Bretagne à Clermont-Ferrand, en omettant de refermer la porte à clé. À son retour, quelques minutes plus tard, elle découvre dans le hall d’entrée un homme en train de fouiller les tiroirs d’un buffet. Surpris, l’homme prend immédiatement la fuite par la porte restée ouverte.',
      'Mme POTIN constate la disparition de 100 euros en billets de 10 et 20 euros et d’une montre en or. Elle se présente au commissariat à 10 h 30 pour déposer plainte : l’homme lui semblait familier et elle pense pouvoir le reconnaître s’il lui est représenté. L’enquête est diligentée en flagrant délit.',
      'Une consultation photographique du fichier TAJ permet de sélectionner 26 fiches à partir de son signalement : elle reconnaît formellement la personne du cliché n° 10, identifiée comme Paul DESVIGNES, 25 ans, connu des services, dont le dernier domicile connu est le 32 rue des Hirondelles. Les constatations au domicile de la victime, avec le technicien de police technique et scientifique, font état d’une absence d’effraction et d’un désordre dans le hall ; aucune trace papillaire n’est relevée et l’enquête de voisinage est négative.',
      'Paul DESVIGNES est interpellé à son domicile le même jour à 13 h 15 et placé en garde à vue. La fouille intégrale est négative, mais la perquisition découvre, sous le matelas de son lit, une montre en métal jaune correspondant à la description de la montre dérobée, placée sous scellé n° UN. Après entretien avec l’avocat commis d’office, il est présenté à la victime au sein d’un groupe constitué, qui le reconnaît formellement ; en audition, assisté de son avocat, il reconnaît les faits et indique avoir intégralement dépensé l’argent. Sur instructions du parquet : fin de la garde à vue, convocation par OPJ pour l’audience du tribunal correctionnel du 5 novembre, et restitution de la montre à la victime.',
    ],
    faitsCles: [
      'Faits à 09 h 30, plainte à 10 h 30 le même matin : l’enquête s’ouvre en flagrant délit (art. 53 et suivants C.P.P., cadre visé dans le PV de plainte).',
      'Qualification du dossier : vol dans un local d’habitation, art. 311-1 et 311-4 6° C. pén. — c’est la conclusion du rapport de synthèse.',
      'Entrée par la porte laissée ouverte : les constatations relèvent une absence d’effraction ; le vol dans un local d’habitation n’en est pas moins constitué.',
      'Préjudice : 100 euros en billets de 10 et 20 euros et une montre en or, décrits au compte rendu d’infraction initial joint au PV de plainte.',
      'Identification par la victime sur le fichier TAJ : 26 fiches présentées sans nom, reconnaissance formelle du cliché n° 10, puis identification de Paul DESVIGNES.',
      'La perquisition retrouve la montre sous le matelas du mis en cause : saisie et scellé n° UN, pièce qui relie le suspect aux faits.',
      'Aveux en audition avec assistance de l’avocat ; l’argent a été intégralement dépensé, seule la montre peut être restituée.',
      'Issue fixée par le parquet : fin de garde à vue, convocation par OPJ (audience du 5 novembre, code NATINF 28152) et restitution autorisée de la montre.',
    ],
    actes: [
      {
        titre: 'Saisine et plainte de Mme POTIN contre X',
        base: 'Flagrant délit (art. 53 et suivants C.P.P.) ; information et mise en œuvre des droits de la victime (art. 10-2 C.P.P.), visés dans le PV de plainte.',
        pvAttendu: 'PV de saisine-plainte (cote 1) : récit des faits, qualification de vol dans un local d’habitation, préjudice (100 euros et montre en or), mention que la victime peut reconnaître l’auteur ; récépissé de déclaration, avis au parquet et à la hiérarchie, photo et facture de la montre en annexe.',
        piege: 'Ne pas nommer un suspect à ce stade : la plainte est contre X, l’identification vient après, par la présentation photographique tracée au dossier.',
      },
      {
        titre: 'Présentation des photographies du fichier TAJ à la victime',
        base: 'Consultation photographique du TAJ à partir du signalement descriptif donné par la victime (sujet §2).',
        pvAttendu: 'PV de présentation (cote 2) : 26 fiches sélectionnées, sans identification de noms, reconnaissance formelle du cliché n° 10 ; puis PV d’identification (cote 3) avec photographie extraite du TAJ, album photographique et fiche signalétique en annexes.',
        piege: 'Présenter une seule photographie ou des fiches nominatives orienterait la reconnaissance : le dossier trace une sélection de 26 fiches anonymes.',
      },
      {
        titre: 'Recherches dans les fichiers et vérification de domicile',
        base: 'Recherches et vérification menées par des APJ sur instructions de l’OPJ (cotes 4 et 5).',
        pvAttendu: 'PV de recherches fichiers (cote 4) : Paul DESVIGNES non recherché, dernier domicile connu au 32 rue des Hirondelles ; PV de vérification de domicile (cote 5) : résultat positif, appartement n° 305 localisé.',
        piege: 'Se transporter à une adresse non vérifiée : c’est la vérification positive qui fonde le transport et l’interpellation au bon domicile.',
      },
      {
        titre: 'Transport et constatations au domicile de la victime',
        base: 'Constatations en flagrance, avec l’assistance du technicien du service local de police technique et scientifique (sujet §3, cote 6).',
        pvAttendu: 'PV de transport-constatations (cote 6) : absence d’effraction, désordre visible dans le hall d’entrée, conformité avec les déclarations de la victime ; rapport, plan et album photographique en annexes, absence de vidéoprotection relevée.',
        piege: 'Conclure à l’absence d’infraction faute d’effraction ou de traces : les constatations corroborent le récit de la victime, et aucune trace papillaire relevée ne fait pas disparaître le vol.',
      },
      {
        titre: 'Enquête de voisinage',
        base: 'Enquête menée simultanément par les gardiens A, B et C sur instructions de l’OPJ (sujet §3, cote 7).',
        pvAttendu: 'PV d’enquête de voisinage (cote 7) : résultat négatif, absence de vidéoprotection dans l’environnement du domicile.',
        piege: 'Omettre de tracer un résultat négatif : le PV existe même sans témoin, il ferme une piste et justifie la suite (identification par le TAJ).',
      },
      {
        titre: 'Transport et interpellation de Paul DESVIGNES à son domicile',
        base: 'Interpellation en flagrance au domicile vérifié, le 10 septembre à 13 h 15 (sujet §4, cote 8).',
        pvAttendu: 'PV de transport-interpellation (cote 8) : ouverture de la porte par le jeune homme qui décline son identité et présente sa carte nationale d’identité, interpellation à 13 h 15, palpation de sécurité négative, information verbale du placement en garde à vue, notification des droits par PV séparé.',
        piege: 'Le délai de garde à vue court à compter de l’interpellation (13 h 15), pas de l’arrivée au service : le cartouche de notification le rappelle expressément.',
      },
      {
        titre: 'Notification du placement en garde à vue et avis au parquet',
        base: 'Garde à vue d’un majeur : motifs 1°, 2° et 3° de l’art. 62-2 C.P.P., durée 24 h renouvelable une fois (cote 9).',
        pvAttendu: 'PV de notification (cote 9) : point de départ au 10/09 à 13 h 15, faits et qualification notifiés, droits énumérés (silence, interprète, avis à une personne de son choix, avocat, médecin, communication avec un tiers, consultation de certaines pièces, observations au magistrat), remise du formulaire de déclaration des droits ; le gardé à vue sollicite un avocat commis d’office et l’avis à son père. PV d’avis au parquet (cote 10).',
        piege: 'Oublier de tracer les diligences demandées : l’entretien avec l’avocat et l’avis au père Auguste DESVIGNES sont ensuite justifiés dans le PV de fin de garde à vue (avis avocat à 13 h 40, avis au père à 13 h 45).',
      },
      {
        titre: 'Fouille intégrale du mis en cause',
        base: 'Fouille justifiée par les nécessités de l’enquête — recherche des objets volés — la palpation de sécurité et la détection électronique étant inappropriées (cote 11).',
        pvAttendu: 'PV de fouille intégrale (cote 11) : motifs de la mesure, résultat négatif quant à l’affaire.',
        piege: 'Fouiller intégralement par routine : le cartouche motive la mesure (objets volés recherchés, moyens moindres inadaptés) et le résultat, même négatif, est versé au dossier.',
      },
      {
        titre: 'Perquisition au domicile de Paul DESVIGNES',
        base: 'Perquisition en flagrance, enquêteurs déjà dans les lieux, en présence constante et effective du mis en cause (cote 12).',
        pvAttendu: 'PV de perquisition (cote 12) : début à 14 h 00, découverte entre le sommier et le matelas d’une montre en métal jaune correspondant à la description de la montre dérobée, saisie et scellé n° UN.',
        piege: 'Décrire la montre comme « la montre volée » avant sa présentation à la victime : le cartouche la décrit et la scelle ; c’est Mme POTIN qui la reconnaîtra sur présentation du scellé (cote 17).',
      },
      {
        titre: 'Entretien avec l’avocat et présentation du suspect à la victime',
        base: 'Entretien de 30 minutes avec l’avocat commis d’office sollicité, pièces consultables mises à disposition (cote 14) ; présentation au sein d’un groupe constitué (cotes 15 et 16).',
        pvAttendu: 'PV d’entretien avocat (cote 14) ; PV de constitution du groupe (cote 15, photographie en annexe) ; PV de présentation à la victime (cote 16) : identification formelle de Paul DESVIGNES, en présence de son avocat ; avis téléphonique préalable à la victime (cote 13).',
        piege: 'Présenter le suspect seul, sans groupe constitué : la reconnaissance ne vaut que parce qu’elle se fait parmi d’autres personnes, avec l’avocat présent.',
      },
      {
        titre: 'Plainte contre personne dénommée et audition du mis en cause',
        base: 'Plainte de Mme POTIN contre Paul DESVIGNES après la reconnaissance (cote 17) ; audition en garde à vue avec assistance de l’avocat (cote 18).',
        pvAttendu: 'PV de plainte contre personne dénommée (cote 17) : présentation du scellé n° UN, la victime reconnaît la montre et en demande la restitution, droits des victimes à nouveau mis en œuvre. PV d’audition (cote 18) : le mis en cause reconnaît les faits, accepte la restitution de la montre, déclare avoir dépensé l’argent ; aucune question ni observation de l’avocat.',
        piege: 'Faire déposer la plainte contre personne dénommée avant la double reconnaissance (photographie puis groupe) : l’ordre des actes est ce qui rend l’identification solide.',
      },
      {
        titre: 'Compte rendu au parquet, fin de garde à vue et restitution',
        base: 'Instructions du substitut de permanence à 18 h 30 (sujet §9) : fin de garde à vue, convocation par OPJ, restitution autorisée.',
        pvAttendu: 'PV de compte rendu au parquet (cote 19) ; PV de signalisation génétique avec demande d’analyse et enregistrement au FNAEG (cote 20) ; PV de notification du déroulement et de la fin de garde à vue (cote 21 : fin à 19 h 20, remise en liberté avec convocation par OPJ pour le 5 novembre à 14 h 00) ; PV de restitution à la victime (cote 22 : bris du scellé n° UN, montre restituée, nouveau scellé n° DEUX) et PV de récolement (cote 23).',
        piege: 'Restituer la montre sans l’accord du parquet ou sans tracer le bris de scellé : la restitution donne lieu à un nouveau scellé (le bris) et à un récolement, sinon la chaîne du scellé est rompue.',
      },
    ],
    documentsAttendus: [
      'Articulation de procédure : les 23 cartouches chronologiques, de la saisine-plainte (cote 1) au récolement (cote 23).',
      'PV de plainte contre X avec le compte rendu d’infraction initial, le récépissé de déclaration et les annexes (photo et facture de la montre).',
      'PV de présentation des 26 photographies du TAJ et PV d’identification du cliché n° 10, album photographique en annexe.',
      'PV de recherches fichiers, de vérification de domicile, de constatations (plan et album photographique) et d’enquête de voisinage.',
      'PV d’interpellation, de notification de garde à vue (droits et diligences) et d’avis au parquet.',
      'PV de fouille intégrale, de perquisition et de saisie avec le scellé n° UN (montre en métal jaune).',
      'PV d’entretien avec l’avocat, de constitution du groupe et de présentation du suspect à la victime.',
      'PV de plainte contre personne dénommée, PV d’audition du mis en cause, PV de fin de garde à vue avec convocation par OPJ.',
      'PV de restitution (bris du scellé n° UN, scellé n° DEUX) et PV de récolement ; rapport de synthèse au procureur.',
    ],
    piegesNullites: [
      'Point de départ de la garde à vue : l’interpellation à 13 h 15, non l’arrivée au service ni la notification — tout retard se compte à partir de cette heure.',
      'Fouille intégrale sans motivation : elle suppose les nécessités de l’enquête et l’inadaptation de la palpation et de la détection électronique, comme le cartouche 11 le motive.',
      'Perquisition sans la présence constante et effective du mis en cause, ou saisie décrite sans scellé numéroté : la montre ne pourrait plus être présentée ni restituée proprement.',
      'Reconnaissance sur photographie unique ou présentation du suspect hors groupe constitué : l’identification par la victime serait contestable.',
      'Inventer une effraction : les constatations disent l’inverse (porte laissée ouverte) ; la qualification retenue est le vol dans un local d’habitation (art. 311-4 6° C. pén.).',
      'Restitution d’un scellé sans accord du parquet, sans bris tracé ni récolement : la procédure des cotes 22 et 23 est le modèle à suivre.',
    ],
    corrige: [
      '1. Ouvrir en flagrance : faits à 09 h 30, plainte à 10 h 30 ; qualification de travail : vol dans un local d’habitation (art. 311-1 et 311-4 6° C. pén.), plainte contre X, droits de la victime mis en œuvre (art. 10-2 C.P.P.).',
      '2. Identifier sans orienter : signalement, sélection de 26 fiches du TAJ présentées sans nom, reconnaissance formelle du cliché n° 10, identification de Paul DESVIGNES, recherches fichiers et vérification de domicile positives.',
      '3. Corroborer sur place : constatations avec la police technique et scientifique (pas d’effraction, désordre, aucune trace papillaire) et enquête de voisinage négative, les deux résultats tracés au dossier.',
      '4. Interpeller au domicile vérifié à 13 h 15 : c’est le point de départ de la garde à vue ; notification complète des droits (art. 62-2 C.P.P.), avis au parquet, diligences avocat et famille tracées.',
      '5. Chercher le butin dans l’ordre : fouille intégrale motivée et négative, puis perquisition en présence constante et effective du mis en cause — la montre est découverte sous le matelas et placée sous scellé n° UN.',
      '6. Faire reconnaître deux fois : présentation du suspect au sein d’un groupe constitué, avocat présent, reconnaissance formelle ; plainte contre personne dénommée et présentation du scellé, que la victime reconnaît.',
      '7. Clore selon les instructions du parquet : audition avec aveux (argent dépensé), compte rendu, fin de garde à vue à 19 h 20 avec convocation par OPJ pour le 5 novembre, restitution de la montre avec bris de scellé tracé et récolement, rapport de synthèse proposant la poursuite pour vol aggravé dans un local d’habitation.',
    ],
  },
  bravo: {
    id: 'bravo',
    scenario: [
      'Le 11 décembre 20AA vers 18 h 15, M. Alain VILLA, 40 ans, professeur de français, quitte le collège Louis BLÉRIOT, rue Molière à Beaumont (63). Un homme masqué par une écharpe lui reproche son comportement avec les élèves et le roue de coups à l’aide d’une batte de base-ball. Un passant, M. Toufik ZIDI, crie, met l’agresseur en fuite et prévient les secours ; dans sa fuite, l’agresseur perd son écharpe et percute le gardien de l’immeuble du 102 rue Molière, M. Roger GARCIA. M. VILLA dépose plainte le soir même à 22 h 00 ; il est dans l’impossibilité de reconnaître son agresseur.',
      'L’OPJ de permanence de nuit avise le parquet et établit une réquisition au médecin de garde des urgences médico-judiciaires : le certificat descriptif fixe une incapacité totale de travail de 4 jours. Les constatations et l’enquête de voisinage aux abords du collège ne donnent rien. M. ZIDI, identifié par réquisition au CODIS, confirme les faits, remet l’écharpe perdue par l’agresseur — saisie sous scellé n° UN — et désigne M. GARCIA comme le témoin qui a pu voir l’agresseur à visage découvert.',
      'M. GARCIA, absent jusqu’au 21 décembre, est entendu le 22 : il nomme Raoul VERT, 15 ans, qui l’a percuté en fuyant. À cette date, la flagrance est éteinte : l’enquête se poursuit en enquête préliminaire, comme le cartouche du changement de cadre l’explique. Les recherches situent Raoul VERT au 8 allée des Sapins à Beaumont ; il n’est pas élève de M. VILLA, mais son frère Nicolas l’est. Le parquet, avisé de l’identification d’un suspect en préliminaire, prescrit de poursuivre les investigations. Raoul VERT et son père Paul, civilement responsable, sont convoqués pour le 23 décembre à 11 h 00.',
      'Le 23 décembre, Raoul VERT est placé en garde à vue dès son arrivée, avec les droits attachés à sa minorité. Son père reconnaît l’écharpe comme celle de son fils et donne son assentiment exprès et manuscrit à la perquisition du domicile : une batte de base-ball en bois clair de 82 cm est découverte sous le lit de Raoul (scellé n° DEUX), et, incidemment, six téléphones portables neufs dont personne ne peut expliquer la provenance. Sur instructions du parquet, la procédure incidente de recel est poursuivie en flagrant délit pendant que l’enquête initiale continue en préliminaire. Raoul nie d’abord, puis, confronté à M. GARCIA le 24 décembre, reconnaît les faits : il a voulu venger les mauvaises notes données par M. VILLA à son frère Nicolas. Les téléphones proviennent d’un vol par effraction commis dans un magasin de Clermont-Ferrand, mais les traces papillaires relevées sur place ne correspondent pas à celles de Raoul, qui déclare les avoir reçus en dépôt d’un camarade qu’il refuse de nommer. Le parquet ordonne la fin de la garde à vue et le déferrement du mineur le 24 décembre à 11 h 00.',
    ],
    faitsCles: [
      'Faits le 11/12 à 18 h 15, plainte le soir même à 22 h 00 : la saisine s’opère en flagrant délit, comme le porte le premier cartouche.',
      'ITT de 4 jours fixée par le certificat de l’UMJ : c’est ce seuil (ITT inférieure ou égale à huit jours) qui place la qualification dans l’art. 222-13 C. pén., selon la conclusion du rapport de synthèse.',
      'Circonstances relevées par le rapport : violences avec arme (la batte de base-ball), avec préméditation, aux abords d’un établissement scolaire dans un temps voisin de la sortie des élèves, sur un enseignant, par une personne dissimulant son visage (art. 222-13, 4° bis, 9°, 10°, 11° et 15°).',
      'La préméditation n’est qu’une hypothèse à étayer au stade de la plainte (annotation du cartouche 1) : elle ne ressort qu’à la fin, des déclarations du mineur (batte achetée dans ce but, horaires de sortie du professeur repérés).',
      'Changement de cadre en cours d’enquête : flagrance éteinte au 22/12, poursuite en enquête préliminaire (art. 53 C.P.P.) — avec, pour conséquence directe, l’assentiment exprès et manuscrit exigé pour la perquisition (art. 76 C.P.P.).',
      'Suspect mineur de 15 ans : avis au représentant légal, avocat et médecin de droit, auditions et confrontation sous enregistrement audiovisuel.',
      'Deux pièces relient le suspect aux faits : l’écharpe perdue dans la fuite (scellé n° UN), reconnue par le père comme celle de son fils, et la batte découverte sous son lit (scellé n° DEUX), reconnue par la victime.',
      'Découverte incidente des six téléphones : procédure incidente de recel en flagrant délit, en parallèle de l’enquête préliminaire initiale, sur instructions du parquet — et les traces papillaires du vol d’origine ne correspondent pas à Raoul VERT.',
    ],
    actes: [
      {
        titre: 'Saisine et plainte de M. VILLA contre X',
        base: 'Flagrant délit à la saisine : faits à 18 h 15, plainte le 11/12 à 22 h 00 (cote 1).',
        pvAttendu: 'PV de saisine-plainte (cote 1) : violences volontaires avec arme sur un enseignant, aux abords d’un établissement scolaire dans un temps voisin de la sortie des élèves, par une personne dissimulant son visage ; information et mise en œuvre des droits de la victime, récépissé de déclaration, avis à l’OPJ et à la hiérarchie.',
        piege: 'Retenir d’emblée la préméditation : l’annotation du cartouche prévient qu’elle « mérite d’être étayée, notamment par les auditions ultérieures » — à ce stade, l’auteur est inconnu et masqué.',
      },
      {
        titre: 'Avis au parquet et réquisition au médecin de l’UMJ',
        base: 'Avis au magistrat de permanence par l’OPJ de permanence de nuit (cote 2) ; réquisition au médecin de garde des urgences médico-judiciaires (cote 3).',
        pvAttendu: 'PV d’avis au parquet (cote 2) transmettant les renseignements de la plainte ; réquisition à médecin (cote 3) : examiner M. VILLA et rédiger un certificat médical descriptif précisant l’ITT.',
        piege: 'Qualifier définitivement avant le certificat : c’est l’ITT de 4 jours, reçue le lendemain, qui fixe le cadre de l’art. 222-13 C. pén.',
      },
      {
        titre: 'Transport, constatations et enquête de voisinage aux abords du collège',
        base: 'Constatations du 12/12 au matin, rue Molière à Beaumont, avec l’assistance de l’identité judiciaire (cote 4) ; enquête de voisinage menée par un APJ sur instructions (cote 5).',
        pvAttendu: 'PV de transport-constatations (cote 4) : recherches négatives, absence de vidéoprotection, plan des lieux et album photographique en annexes ; PV d’enquête de voisinage (cote 5) : négative, absence de vidéoprotection.',
        piege: 'Laisser passer la matinée : les lieux d’une agression sur la voie publique se décrivent et se photographient avant que les traces ne disparaissent, même si le résultat est négatif.',
      },
      {
        titre: 'Réponse à la réquisition médicale et réquisitions d’identification',
        base: 'Certificat de l’UMJ du CHU de Clermont-Ferrand (cote 6) ; réquisitions au principal du collège (cote 7) et au CODIS 63 (cote 8).',
        pvAttendu: 'PV de réponse à réquisition (cote 6) : blessures occasionnant une ITT de 4 jours, réquisition et certificat en annexes. PV de renseignements du collège (cote 7) : liste des élèves de M. VILLA reçue en réponse à la réquisition. PV de renseignements du CODIS (cote 8) : identification de l’appelant aux secours, M. Toufik ZIDI, 3 rue des Érables à Beaumont.',
        piege: 'Identifier le témoin par un autre canal que la réquisition : le dossier trace la chaîne (appel aux secours → CODIS → identité et adresse du témoin).',
      },
      {
        titre: 'Audition du témoin ZIDI et saisie de l’écharpe',
        base: 'Audition du témoin qui a mis l’agresseur en fuite et appelé les secours (cote 9).',
        pvAttendu: 'PV d’audition (cote 9) : confirmation des déclarations de la victime, remise de l’écharpe perdue par l’auteur et saisie sous scellé n° UN, désignation du second témoin, M. GARCIA, qui a pu voir l’agresseur à visage découvert.',
        piege: 'Le témoin a ramassé l’écharpe sur la voie publique sans précaution particulière (sujet §2) : le PV trace la remise telle qu’elle s’est faite, sans enjoliver la valeur de la pièce.',
      },
      {
        titre: 'Convocation du témoin GARCIA et nouvelle audition de la victime',
        base: 'Transport au 102 rue Molière le 12/12 à 17 h 30 (cote 10) ; nouvelle audition de M. VILLA le 13/12 (cote 11).',
        pvAttendu: 'PV de transport (cote 10) : M. GARCIA absent pendant dix jours, convocation déposée pour une audition dès son retour. PV d’audition de M. VILLA (cote 11) : présentation de l’écharpe (scellé n° UN), qu’il reconnaît comme celle portée par son agresseur.',
        piege: 'Considérer l’enquête comme bloquée pendant l’absence du témoin : la convocation déposée et l’audition complémentaire de la victime maintiennent la procédure en vie jusqu’au 22/12.',
      },
      {
        titre: 'Audition du témoin GARCIA et changement de cadre juridique',
        base: 'Audition du 22/12 (cote 12) : la flagrance est éteinte — les faits remontent au 11/12 et aucun acte ne s’est déroulé dans le temps très voisin de l’action (art. 53 C.P.P.) — l’enquête se poursuit en enquête préliminaire.',
        pvAttendu: 'PV d’audition (cote 12) : M. GARCIA identifie le jeune qui l’a percuté en fuyant, Raoul VERT, demeurant 6 ou 8 allée des Sapins à Beaumont ; présentation du scellé n° UN, qu’il ne reconnaît pas ; mention du changement de cadre et de sa conséquence (assentiment de l’art. 76 C.P.P. pour la perquisition à venir).',
        piege: 'Continuer à agir en flagrance onze jours après les faits : tous les actes coercitifs postérieurs, à commencer par la perquisition, seraient viciés ; le cartouche 12 est le pivot du dossier.',
      },
      {
        titre: 'Recherches sur le suspect, avis au magistrat et convocations',
        base: 'Recherches dans les fichiers et la main courante informatisée (cote 13) ; compte rendu au parquet qui prescrit de poursuivre les investigations (cote 14, sujet §3).',
        pvAttendu: 'PV de renseignements (cote 13) : Raoul VERT, né le 10/03/20XX à Nîmes (30), 15 ans, adresse précise au 8 allée des Sapins (3e étage, porte droite, appartement 12), inconnu des services et non recherché ; le nom VERT figure sur la liste des élèves de M. VILLA, mais avec le prénom Nicolas. PV d’avis au magistrat (cote 14). PV de transport (cote 15) : convocations de Raoul VERT et de son père, civilement responsable, pour le 23/12 à 11 h 00.',
        piege: 'Confondre les deux frères : le suspect n’est pas l’élève de la victime ; c’est Nicolas qui l’est, et ce lien familial deviendra le mobile déclaré.',
      },
      {
        titre: 'Placement en garde à vue du mineur et avis obligatoires',
        base: 'Garde à vue d’un mineur de 15 ans à compter du 23/12 à 11 h 00 : motifs 1°, 2° et 4° de l’art. 62-2 C.P.P., durée maximale 24 h + 24 h (cote 16).',
        pvAttendu: 'PV de notification de garde à vue (cote 16) : droits du mineur, dont, de droit, l’avis au représentant légal, le médecin et l’avocat, la remise du formulaire de déclaration des droits ; PV d’avis au parquet (cote 17), d’avis au médecin (cote 18), d’avis au représentant légal (cote 19 : le père sollicite l’entretien et l’assistance d’un avocat commis d’office) et d’avis à l’avocat (cote 21) ; examen médical constatant un état compatible avec la mesure (cote 23).',
        piege: 'Appliquer le régime du majeur : pour un mineur, l’avis au représentant légal, l’examen médical et l’assistance de l’avocat sont de droit, et ses auditions sont enregistrées audiovisuellement.',
      },
      {
        titre: 'Audition du civilement responsable et assentiment à la perquisition',
        base: 'Audition de Paul VERT, père et civilement responsable (cote 20) ; en enquête préliminaire, la perquisition suppose l’assentiment exprès et manuscrit de la personne chez qui elle a lieu (art. 76 C.P.P.).',
        pvAttendu: 'PV d’audition du civilement responsable (cote 20) : mêmes informations que celles communiquées au mineur, présentation de l’écharpe (scellé n° UN) qu’il reconnaît comme celle de son fils Raoul, assentiment donné pour la perquisition du domicile.',
        piege: 'Recueillir l’assentiment après être entré dans les lieux : il est préalable, exprès et manuscrit, signé par Paul VERT et joint en annexe du PV de perquisition.',
      },
      {
        titre: 'Perquisition au domicile et découverte incidente des téléphones',
        base: 'Perquisition en préliminaire avec assentiment, entrée dans les lieux à 12 h 45, en présence constante et effective de Raoul VERT et de son père (cote 22) ; découverte incidente traitée en saisine incidente (articulation suite, cote 1).',
        pvAttendu: 'PV de perquisition (cote 22) : découverte d’une batte de base-ball en bois sous le lit de Raoul, saisie sous scellé n° DEUX ; à 12 h 50, découverte incidente de six téléphones portables neufs dans l’armoire, dont ni Raoul ni son père ne peuvent expliquer la provenance ; avis au parquet. PV de saisine incidente (suite, cote 1) : faits de recel contre Raoul VERT, présentation des téléphones aux deux VERT, saisie des six téléphones sous scellé n° UN de la procédure incidente, avis au parquet et à la hiérarchie.',
        piege: 'Verser les téléphones dans la procédure de violences : le parquet prescrit deux cadres distincts — la procédure incidente se poursuit en flagrant délit, les investigations initiales continuent en préliminaire (sujet §5).',
      },
      {
        titre: 'Entretien avec l’avocat, première audition et audition du frère',
        base: 'Entretien de 30 minutes avec l’avocat, pièces consultables mises à disposition (cote 24) ; audition du mis en cause sous enregistrement audiovisuel, avec assistance de l’avocat (cote 25) ; audition de Nicolas VERT (cote 26). Pour les faits distincts de recel, une notification de droits propre est faite au mineur (articulation suite, cote 2) et l’avocat est avisé (suite, cote 3).',
        pvAttendu: 'PV d’entretien avocat (cote 24). PV d’audition (cote 25) : représentation de l’écharpe (scellé n° UN) et de la batte (scellé n° DEUX), le mineur nie les faits, aucune observation de l’avocat. PV d’audition de Nicolas VERT (cote 26) : il avait fait part à son frère des difficultés rencontrées avec M. VILLA et ignorait tout des intentions de Raoul.',
        piege: 'Auditionner sur les faits de recel avec les seuls droits notifiés pour les violences : des faits distincts exigent leur propre notification de droits, comme le fait l’articulation suite.',
      },
      {
        titre: 'Confrontation avec le témoin GARCIA et seconde audition',
        base: 'Confrontation du 24/12 au matin, en considération des dénégations du mineur et des déclarations du témoin, sous enregistrement audiovisuel et avec l’assistance de l’avocat (cote 27) ; seconde audition dans la foulée (cote 28).',
        pvAttendu: 'PV de confrontation (cote 27) : Raoul VERT modifie sa déclaration et reconnaît les faits. PV de seconde audition (cote 28) : reconnaissance circonstanciée — il a frappé M. VILLA pour venger les mauvaises notes données à son frère Nicolas, avec une batte achetée dans ce but après s’être renseigné sur les horaires de sortie du professeur.',
        piege: 'Confronter sans l’avocat ou sans enregistrement : pour ce mineur gardé à vue, les deux sont au dossier, et c’est la confrontation régulière qui fait basculer les dénégations en aveux.',
      },
      {
        titre: 'Plainte contre personne dénommée, compte rendu au parquet et fin de garde à vue',
        base: 'Plainte de M. VILLA contre Raoul VERT (cote 29) ; instructions du substitut de permanence le 24/12 à 09 h 30 : fin de la garde à vue et déferrement le jour même à 11 h 00 (cote 30, sujet §5).',
        pvAttendu: 'PV de plainte contre personne dénommée (cote 29) : présentation du scellé n° DEUX, la victime reconnaît la batte. PV de compte rendu au parquet (cote 30), d’avis à la victime (cote 31) et d’audition du civilement responsable prenant acte de la décision (cote 32). Scellé n° TROIS du CD-ROM des auditions et de la confrontation (cote 33), signalisation génétique en concertation avec le parquet (cote 34), récolement des trois scellés à destination du greffe (cote 35), PV de notification du déroulement et de la fin de garde à vue (cote 36 : fin à 10 h 20 pour présentation au magistrat à 11 h 00).',
        piege: 'Oublier le scellé des enregistrements : les auditions et la confrontation d’un mineur sont enregistrées, et le CD-ROM est lui-même placé sous scellé n° TROIS avant le récolement général.',
      },
    ],
    documentsAttendus: [
      'Articulation de procédure : les 36 cartouches de l’enquête principale, du saisine-plainte (cote 1) à la fin de garde à vue (cote 36), et les cartouches de la saisine incidente pour les téléphones.',
      'PV de plainte contre X, récépissé de déclaration et mise en œuvre des droits de la victime.',
      'Réquisition au médecin de l’UMJ et certificat médical descriptif fixant l’ITT à 4 jours.',
      'PV de constatations et d’enquête de voisinage, réquisitions au collège et au CODIS avec leurs réponses.',
      'PV d’audition des témoins ZIDI et GARCIA, de nouvelle audition de la victime, avec les présentations du scellé n° UN.',
      'PV de notification de garde à vue du mineur et PV d’avis (parquet, médecin, représentant légal, avocat), examen médical.',
      'PV d’audition du civilement responsable avec l’assentiment exprès et manuscrit à la perquisition, joint en annexe.',
      'PV de perquisition et de saisies : scellé n° UN (écharpe), scellé n° DEUX (batte), scellé n° TROIS (CD-ROM des enregistrements), récolement des scellés.',
      'PV d’audition du mineur, de confrontation et de seconde audition ; PV de plainte contre personne dénommée ; rapport de synthèse au procureur.',
    ],
    piegesNullites: [
      'Préméditation affirmée dès la plainte : l’annotation du cartouche 1 la présente comme une hypothèse à étayer ; elle ne ressort que des aveux de la seconde audition (batte achetée dans ce but, attente du professeur).',
      'Flagrance prolongée au-delà de son temps : au 22/12, les faits du 11/12 ne sont plus dans le temps très voisin de l’action (art. 53 C.P.P.) ; ne pas basculer en préliminaire vicie la suite.',
      'Perquisition en préliminaire sans assentiment exprès et manuscrit préalable (art. 76 C.P.P.) : c’est l’assentiment signé de Paul VERT qui rend la découverte de la batte régulière.',
      'Garde à vue d’un mineur traitée comme celle d’un majeur : avis au représentant légal, médecin et avocat de droit, enregistrement audiovisuel des auditions et de la confrontation.',
      'Confusion des deux procédures : violences en préliminaire, recel en flagrance incidente ; chaque cadre a sa saisine, ses droits notifiés et ses scellés propres.',
      'Imputer le vol des téléphones à Raoul VERT : les traces papillaires relevées au magasin ne correspondent pas aux siennes ; le dossier ne retient contre lui, à ce stade, que la détention de téléphones dont il ne peut expliquer la provenance.',
    ],
    corrige: [
      '1. Ouvrir en flagrance le soir des faits : plainte contre X, droits de la victime, avis au parquet et réquisition à l’UMJ — le certificat fixe une ITT de 4 jours, donc le cadre de l’art. 222-13 C. pén.',
      '2. Ne rien affirmer au-delà des pièces : auteur masqué et inconnu, préméditation laissée comme hypothèse à étayer ; constatations et voisinage négatifs sont tracés, pas passés sous silence.',
      '3. Identifier par les témoins : ZIDI, retrouvé par réquisition au CODIS, remet l’écharpe perdue par l’agresseur (scellé n° UN) et désigne GARCIA, seul à avoir vu l’agresseur à visage découvert.',
      '4. Basculer de cadre au bon moment : le 22/12, la flagrance est éteinte (art. 53 C.P.P.), l’enquête continue en préliminaire ; GARCIA nomme Raoul VERT, les recherches précisent son adresse et son âge (15 ans), le parquet prescrit de poursuivre.',
      '5. Garde à vue du mineur dans les formes : notification des droits, avis de droit au représentant légal, au médecin et à l’avocat ; le père reconnaît l’écharpe et donne son assentiment exprès et manuscrit à la perquisition (art. 76 C.P.P.).',
      '6. Perquisition régulière et double découverte : la batte sous le lit (scellé n° DEUX), puis les six téléphones, qui ouvrent — sur instructions du parquet — une procédure incidente de recel en flagrant délit, distincte de l’enquête préliminaire, sans imputer à Raoul le vol d’origine, que les traces papillaires ne lui attribuent pas.',
      '7. Faire la preuve par la confrontation : dénégations en première audition, confrontation régulière avec GARCIA (avocat, enregistrement), aveux circonstanciés en seconde audition qui établissent le mobile et la préméditation ; plainte contre personne dénommée, fin de garde à vue et déferrement selon les instructions du parquet, rapport de synthèse proposant les poursuites sur le fondement de l’art. 222-13 C. pén.',
    ],
  },
};
