/** Tableau récapitulatif thématique F03 à F07 — repères « I – Élément légal » alignés sur les fascicules (version au 01/12/2025). */

export const recapSectionsF03F07 = [
  {
    id: 'f03-circulation',
    fascicule: 'F03' as const,
    groupTitle: 'Les infractions à la circulation routière',
    headerClass: 'bg-ij-accent-soft text-ij-accent',
    rows: [
      {
        infraction: '**La conduite sous l’empire d’un état alcoolique**',
        legal: 'Art. L. 234-1 / I et V du C.R.',
        materiel:
          '**UN CONDUCTEUR DE VÉHICULE OU UN ACCOMPAGNATEUR D’ÉLÈVE CONDUCTEUR** (véhicules y compris cycles et traction animale) / **CONDUITE OU ACCOMPAGNEMENT SUR VOIE OUVERTE À LA CIRCULATION PUBLIQUE** / **ÉTAT ALCOOLIQUE : TAUX DÉLICTUEL ≥ 0,80 G/L SANG OU ≥ 0,40 MG/L AIR EXPIRÉ** / **TAUX CONTRAVENTIONNEL (AUTRES CAS) : ≥ 0,50 G/L OU 0,25 MG/L** ; **SEUILS BAS POUR TC, PERMIS PROBATOIRE, APPRENTISSAGE**',
        moral:
          '**VOLONTÉ DE CONDUIRE EN AYANT CONSOMMÉ DE L’ALCOOL** — infraction intentionnelle (*Cass. crim.* 19/12/1994) / Repères : immunité diplomatique applicable ; parlementaires (dépistage possible en flagrant délit).',
        priorite: 'core' as const,
        noteExamen: 'Piège : seuils délictuel et contraventionnel, seuils abaissés pour certains conducteurs ; l’accompagnateur d’élève conducteur est visé comme le conducteur.',
      },
      {
        infraction: '**La conduite en état d’ivresse manifeste**',
        legal: 'Art. L. 237-1 C.R. (ancien art. L. 234-1 II, abrogé au 20/08/2026)',
        materiel:
          '**CONDUCTEUR OU ACCOMPAGNATEUR** / **ÉTAT D’IVRESSE MANIFESTE** : signes extérieurs perceptibles (élocution, équilibre, coordination, agressivité, etc.) / **PAS DE SEUIL CHIFFRÉ OBLIGATOIRE**',
        moral: '**CONSCIENCE D’ÊTRE EN ÉTAT D’IVRESSE AU MOMENT DE CONDUIRE**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : signes extérieurs perceptibles, aucun seuil chiffré obligatoire ; à distinguer de la conduite sous l’empire d’un état alcoolique mesuré.',
      },
      {
        infraction: '**La conduite après usage de stupéfiants**',
        legal: 'Art. L. 235-1 / I du C.R.',
        materiel:
          '**CONDUCTEUR OU ACCOMPAGNATEUR D’ÉLÈVE CONDUCTEUR** / **USAGE DE SUBSTANCES OU PLANTES CLASSÉES COMME STUPÉFIANTS** établi par **ANALYSE SANGUINE OU SALIVAIRE**',
        moral: '**VOLONTÉ DE CONDUIRE EN AYANT FAIT USAGE DE STUPÉFIANTS**',
        priorite: 'core' as const,
        noteExamen: 'Piège : usage établi par analyse sanguine ou salivaire, sans seuil de concentration ; conducteur et accompagnateur visés.',
      },
      {
        infraction: '**Le délit de fuite**',
        legal: 'Art. 434-10 C.P. et L. 231-1 C.R.',
        materiel:
          '**CONDUCTEUR DE VÉHICULE OU ENGIN** (terrestre, fluvial ou maritime) / **ACCIDENT** : dommage matériel ou corporel / **ABSENCE D’ARRÊT** et **TENTATIVE D’ÉCHAPPER** à la responsabilité pénale ou civile',
        moral:
          '**CONNAISSANCE D’AVOIR CAUSÉ OU OCCASIONNÉ UN ACCIDENT** / **VOLONTÉ D’ÉCHAPPER À LA RESPONSABILITÉ**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : accident, connaissance d’en être l’auteur ou la cause, absence d’arrêt et volonté d’échapper à la responsabilité pénale ou civile.',
      },
      {
        infraction: '**L’homicide routier**',
        legal: 'Art. 221-18 C.P. (loi n° 2025-622 du 09/07/2025)',
        materiel:
          '**CONDUCTEUR DE VTM** / **CIRCONSTANCE DE « VIOLENCE ROUTIÈRE »** (alcool, stupéfiants, excès de vitesse ≥ 30 km/h, défaut de permis, fuite, téléphone au volant, refus d’obtempérer, écran, etc.) / **MORT SANS INTENTION DE LA DONNER** / **CAUSALITÉ**',
        moral: '**ABSENCE D’INTENTION HOMICIDE** / **FAUTE QUALIFIÉE ET COMPORTEMENT DANGEREUX**',
        priorite: 'core' as const,
        // Doublon fusionné dans la fiche homicide routier (personnes) : visible
        // aussi en circulation via alsoInFascicules, une seule fiche au catalogue.
        fusionnee: true,
      },
      {
        infraction: '**Le refus d’obtempérer**',
        legal: 'Art. L. 233-1 / I C.R. (simple) / Art. L. 233-1-1 C.R. (mise en danger — aggravé)',
        materiel:
          '**CONDUCTEUR** / **SOMMATION DE S’ARRÊTER** par agent **HABILITÉ**, **INSIGNES APPARENTS** / **REFUS : NE PAS S’ARRÊTER**',
        moral: '**CONSCIENCE DE LA SOMMATION** / **VOLONTÉ DE NE PAS OBTEMPÉRER**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : sommation de s’arrêter par un agent habilité aux insignes apparents et refus de s’arrêter ; la mise en danger relève de la forme aggravée.',
      },
      {
        infraction: '**Le refus de se soumettre aux vérifications**',
        legal: 'Art. L. 233-2 / I C.R. (définit et réprime)',
        materiel:
          '**CONDUCTEUR** / **REFUS** (verbal ou passif, après information sur le motif du contrôle) / **VÉRIFICATIONS CONCERNANT LA PERSONNE** (permis de conduire valable, titre justifiant une autorisation de conduire) **OU LE VÉHICULE** (certificat d’immatriculation, attestation d’assurance, contrôle technique, équipements réglementaires : éclairage, plaques, gilet, triangle…) — règles administratives et techniques de conduite et de circulation (*R. 233-1 et R. 233-3 C.R.*) / **EXCLUSION : vérifications relatives à l’alcoolémie ou à l’usage de stupéfiants**, infractions autonomes (*L. 234-8 et L. 235-3 C.R.*)',
        moral:
          '**REFUSER VOLONTAIREMENT ET EN CONNAISSANCE DE CAUSE DE SE SOUMETTRE AUX VÉRIFICATIONS** / Peine : 3 mois d’emprisonnement et 3 750 € d’amende (tentative : non ; complicité : oui)',
        priorite: 'freq' as const,
        noteExamen: 'Piège : vérifications sur la personne ou le véhicule seulement ; les refus alcool et stupéfiants sont des délits autonomes distincts, pas des circonstances aggravantes.',
      },
      {
        infraction: '**Le défaut de permis de conduire**',
        legal: 'Art. L.221-2 C.R.',
        materiel:
          '**CONDUIRE UN VÉHICULE** **SANS PERMIS ADAPTÉ** À LA CATÉGORIE / **OU** permis **ANNULÉ, INVALIDÉ, SUSPENDU OU RETENU**',
        moral: '**VOLONTÉ DE CONDUIRE EN SACHANT NE PAS ÊTRE LÉGITIMEMENT TITULAIRE**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : permis non adapté à la catégorie, ou permis annulé, invalidé, suspendu ou retenu ; vérifier la catégorie exigée pour le véhicule.',
      },
      {
        infraction: '**Le défaut d’assurance**',
        legal: 'Art. L. 324-2 / I C.R.',
        materiel:
          '**MISE OU MAINTIEN EN CIRCULATION** d’un **VÉHICULE TERRESTRE À MOTEUR** ou **REMORQUE OU SEMI-REMORQUE** / **ABSENCE DE GARANTIE RC** obligatoire',
        moral: '**INCRIMINATION Y COMPRIS PAR NÉGLIGENCE (art. L. 324-2, I, C.R.) : aucune conscience de ne pas être assuré n’est exigée**',
        priorite: 'secours' as const,
        noteExamen: 'Piège : la négligence suffit — aucune conscience de ne pas être assuré n’est exigée (art. L. 324-2/I C.R.).',
      },
      {
        infraction: '**Les délits relatifs aux plaques et inscriptions**',
        legal: 'Art. L. 317-2 / I, L. 317-3 / I, L. 317-4 / I et L. 317-4-1 / I C.R.',
        materiel:
          '**USAGE D’UNE PLAQUE OU INSCRIPTION PORTANT DES INFORMATIONS FAUSSES OU SUPPOSÉES** (*L. 317-2 / I*) / **FAIRE CIRCULER SANS PLAQUES OU INSCRIPTIONS EXIGÉES** et **DÉCLARER** un numéro, nom ou domicile autre (*L. 317-3 / I*) / **PLAQUE OU INSCRIPTION NE CORRESPONDANT PAS** à la qualité du véhicule ou de l’utilisateur (*L. 317-4 / I*) / **PLAQUE PORTANT UN NUMÉRO ATTRIBUÉ À UN AUTRE VÉHICULE** dans des circonstances pouvant déterminer des poursuites contre un tiers (*L. 317-4-1 / I*)',
        moral: '**VOLONTÉ D’UTILISER OU DE FAIRE CIRCULER AVEC DES PLAQUES NON CONFORMES**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**Le grand excès de vitesse**',
        legal: 'Art. L. 413-1 / I C.R. — délit dès la première fois depuis le 29/12/2025 (loi n° 2025-622 du 9 juillet 2025, décret n° 2025-1269 du 22 décembre 2025)',
        materiel:
          '**CONDUCTEUR** / **DÉPASSEMENT ≥ 50 KM/H** par rapport à la vitesse maximale autorisée / **DÉLIT DÈS LA PREMIÈRE FOIS DEPUIS LE 29/12/2025** (avant : contravention de 5e classe, délit seulement en récidive)',
        moral: '**VOLONTÉ DE DÉPASSER LA VITESSE AUTORISÉE**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : dépassement d’au moins 50 km/h, délit dès la première fois depuis le 29/12/2025 ; ne plus raisonner en récidive.',
      },
      {
        infraction: '**Le rodéo motorisé**',
        legal: 'Art. L. 236-1 C.R.',
        materiel:
          '**VÉHICULE TERRESTRE À MOTEUR** / **CONDUITE RÉPÉTANT DE FAÇON INTENTIONNELLE DES MANŒUVRES** constituant des violations d’obligations particulières de sécurité ou de prudence du code de la route (depuis le 20 août 2026, sans condition de compromission de la sécurité des usagers ni de trouble à la tranquillité publique)',
        moral: '**VOLONTÉ D’ADOPTER UNE CONDUITE DANGEREUSE RÉPÉTÉE ET INTENTIONNELLE**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : manœuvres répétées intentionnellement, en violation d’obligations de sécurité ou de prudence — une seule manœuvre dangereuse ne suffit pas. Depuis le 20/08/2026 (loi n° 2026-798 du 18/08/2026), ne plus exiger la compromission de la sécurité des usagers ni le trouble à la tranquillité publique : éléments supprimés, les réclamer encore est le piège des anciens supports.',
      },
      {
        infraction: '**L’incitation, l’organisation et la promotion de rodéos motorisés**',
        legal: 'Art. L. 236-2 C.R.',
        materiel:
          '**INCITER, ORGANISER OU PROMOUVOIR** la commission d’un rodéo motorisé / **PAR TOUT MOYEN** (réseaux sociaux, appels, etc.)',
        moral: '**VOLONTÉ D’INCITER, D’ORGANISER OU DE PROMOUVOIR**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**Le refus de se soumettre aux vérifications de l’imprégnation alcoolique**',
        legal: 'Art. L. 234-8 C.R. (définit et réprime) — vérifications des art. L. 234-4 à L. 234-6 et L. 234-9 C.R.',
        materiel:
          '**CONDUCTEUR OU ACCOMPAGNATEUR D’ÉLÈVE CONDUCTEUR** / **REFUS DE SE SOUMETTRE AUX VÉRIFICATIONS** destinées à établir la preuve de l’état alcoolique : **ANALYSES OU EXAMENS MÉDICAUX, CLINIQUES OU BIOLOGIQUES** ou **APPAREIL HOMOLOGUÉ D’ANALYSE DE L’AIR EXPIRÉ** / **LE MODE DE VÉRIFICATION EST CHOISI PAR LE POLICIER**, pas par l’intéressé',
        moral: '**REFUS VOLONTAIRE ET EN CONNAISSANCE DE CAUSE DE SE SOUMETTRE AUX VÉRIFICATIONS**',
        priorite: 'freq' as const,
        noteExamen:
          'Piège : refuser le seul dépistage (éthylotest) n’est pas ce délit, il déclenche les vérifications ; le délit autonome naît du refus des vérifications (éthylomètre ou prélèvement). À distinguer du refus de vérifications du véhicule et de la personne (art. L. 233-2 C.R.).',
      },
      {
        infraction: '**Le refus de se soumettre aux vérifications de l’usage de stupéfiants**',
        legal: 'Art. L. 235-3 C.R. (définit et réprime) — vérifications de l’art. L. 235-2 C.R.',
        materiel:
          '**CONDUCTEUR** / **REFUS DE SE SOUMETTRE AUX VÉRIFICATIONS** : **ANALYSES OU EXAMENS MÉDICAUX, CLINIQUES ET BIOLOGIQUES** (prélèvement salivaire ou sanguin) en vue d’établir si la personne conduisait **APRÈS USAGE DE SUBSTANCES OU PLANTES CLASSÉES COMME STUPÉFIANTS** / après **DÉPISTAGE POSITIF, REFUSÉ OU IMPOSSIBLE**',
        moral: '**REFUS VOLONTAIRE ET EN CONNAISSANCE DE CAUSE DE SE SOUMETTRE AUX VÉRIFICATIONS**',
        priorite: 'freq' as const,
        noteExamen:
          'Piège : le refus du seul test de dépistage ne constitue pas une infraction, il entraîne l’obligation de se soumettre aux vérifications ; seul le refus de ces vérifications est le délit autonome, même sans usage finalement établi.',
      },
    ],
  },
  {
    id: 'f04-etat',
    fascicule: 'F04' as const,
    groupTitle: 'Crimes et délits contre la Nation, l’État et la paix publique',
    headerClass: 'bg-ij-accent-soft text-ij-accent',
    rows: [
      {
        infraction: '**Les discriminations commises par une personne exerçant une fonction publique**',
        legal: 'Art. 432-7 C.P. (prévoit et réprime)',
        materiel:
          '**DISCRIMINATION** au sens des **225-1 et 225-1-1 C.P.** / **DÉPOSITAIRE DE L’AUTORITÉ PUBLIQUE** ou **MISSION DE SERVICE PUBLIC** / **DANS L’EXERCICE OU À L’OCCASION DES FONCTIONS** / **REFUS D’UN DROIT** ou **ENTRAVE À UNE ACTIVITÉ ÉCONOMIQUE**',
        moral: '**CONSCIENCE DE COMMETTRE UN ACTE DISCRIMINATOIRE** / **CONNAISSANCE DU MOTIF DISCRIMINATOIRE**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**Les atteintes à l’inviolabilité du domicile (par une personne publique)**',
        legal: 'Art. 432-8 C.P. (prévoit et réprime)',
        materiel:
          '**INTRODUCTION OU TENTATIVE** dans le **DOMICILE D’AUTRUI** / **CONTRE LE GRÉ DE L’OCCUPANT** / **PAR DÉPOSITAIRE DE L’AUTORITÉ PUBLIQUE** / **HORS CAS LÉGAUX**',
        moral: '**CONSCIENCE D’AGIR HORS DES CAS PRÉVUS PAR LA LOI**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**Les atteintes au secret des correspondances (par une personne publique)**',
        legal: 'Art. 432-9 C.P. (prévoit et réprime)',
        materiel:
          '**ORDONNER, COMMETTRE OU FACILITER**, hors cas légaux, détournement, suppression, ouverture de **CORRESPONDANCES** ou **RÉVÉLATION DU CONTENU** de correspondances / **OU**, pour agent de réseau ou fournisseur de télécommunications : **INTERCEPTION**, **DÉTOURNEMENT** des correspondances **ÉLECTRONIQUES**, **UTILISATION OU DIVULGATION** de leur contenu / **AUTORITÉ PUBLIQUE** ou **MISSION DE SERVICE PUBLIC** (selon cas)',
        moral: '**CONSCIENCE D’AGIR HORS DES CAS PRÉVUS PAR LA LOI**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La concussion**',
        legal: 'Art. 432-10 C.P. (prévoit et réprime)',
        materiel:
          '**AUTEUR PARTICULIER** : dépositaire de l’autorité publique ou chargé d’une mission de service public / **PERCEPTION INDUE (al. 1)** : **RECEVOIR, EXIGER OU ORDONNER DE PERCEVOIR**, à titre de **DROITS, CONTRIBUTIONS, IMPÔTS OU TAXES PUBLICS**, une somme **NON DUE** ou **EXCÉDANT** ce qui est dû / **EXONÉRATION OU FRANCHISE INDUE (al. 2)** : **ACCORDER ILLÉGALEMENT**, sous une forme quelconque et pour quelque motif que ce soit, une **EXONÉRATION OU UNE FRANCHISE** de droits, contributions, impôts ou taxes publics',
        moral:
          '**CONSCIENCE QUE LA SOMME RÉCLAMÉE OU REÇUE N’ÉTAIT PAS DUE OU EXCÉDAIT CE QUI ÉTAIT DÛ** / **ACCORDER VOLONTAIREMENT UNE EXONÉRATION OU UNE FRANCHISE EN VIOLATION DES TEXTES LÉGAUX OU RÉGLEMENTAIRES**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La corruption passive**',
        legal: 'Art. 432-11 al. 1 et 2 C.P. (prévoit et réprime)',
        materiel:
          '**SOLLICITER OU AGRÉER SANS DROIT** offres, promesses, dons, avantages / **AUTORITÉ PUBLIQUE** ou **MISSION DE SP** / **POUR ACCOMPLIR OU S’ABSTENIR** d’un **ACTE DE SA FONCTION**',
        moral:
          '**CONSCIENCE D’AGIR EN VIOLATION DU DEVOIR DE PROBITÉ** / **VOLONTÉ D’OBTENIR UN AVANTAGE EN CONTREPARTIE D’ACTES DE FONCTION OU D’ABSTENTION**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : qualité de l’auteur, sollicitation ou agrément d’offres, promesses, dons ou avantages, en contrepartie d’un acte de la fonction ; à distinguer du trafic d’influence, où l’on abuse d’une influence réelle ou supposée.',
      },
      {
        infraction: '**Le trafic d’influence passif (personne publique, mission de SP ou mandat électif)**',
        legal: 'Art. 432-11, 2° C.P. (définit et réprime)',
        materiel:
          '**SOLLICITER OU AGRÉER SANS DROIT** des offres, promesses, dons, présents ou avantages / **POUR ABUSER OU AVOIR ABUSÉ** de son **INFLUENCE RÉELLE OU SUPPOSÉE** / **EN VUE D’OBTENIR** distinctions, emplois, marchés ou **Toute AUTRE DÉCISION FAVORABLE** d’une autorité ou administration',
        moral: '**CONSCIENCE D’ABUSER DE SON INFLUENCE** / **VOLONTÉ D’OBTENIR UN AVANTAGE**',
        priorite: 'secours' as const,
        noteExamen: 'Piège : dans l’art. 432-11, le 1° est la corruption passive et le 2° le trafic d’influence passif — ne pas inverser.',
      },
      {
        infraction: '**Le trafic d’influence actif (corrupteur d’influence — particulier)**',
        legal: 'Art. 433-1 C.P. (prévoit et réprime)',
        materiel:
          '**PROPOSER SANS DROIT**, directement ou indirectement, des offres, promesses, dons, présents ou avantages **À PERSONNE DÉPOSITAIRE DE L’AUTORITÉ PUBLIQUE, CHARGÉE D’UNE MISSION DE SP OU INVESTIE D’UN MANDAT ÉLECTIF** / **POUR QU’ELLE ABUSE OU QU’ELLE AIT ABUSÉ** de son influence réelle ou supposée',
        moral: '**CONSCIENCE DE CORROMPRE L’INFLUENCE**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La prise illégale d’intérêts**',
        legal: 'Art. 432-12 C.P. (prévoit et réprime)',
        materiel:
          '**PRENDRE, RECEVOIR OU CONSERVER**, directement ou indirectement, **EN CONNAISSANCE DE CAUSE**, un **INTÉRÊT DE NATURE À ALTÉRER SON IMPARTIALITÉ, SON INDÉPENDANCE OU SON OBJECTIVITÉ** (loi n° 2025-1249 du 22/12/2025) / dans une **AFFAIRE, ENTREPRISE OU OPÉRATION** dont la personne a, **AU MOMENT DE L’ACTE**, en tout ou partie, la **CHARGE D’ASSURER LA SURVEILLANCE, L’ADMINISTRATION, LA LIQUIDATION OU LE PAIEMENT** / **AUTORITÉ PUBLIQUE** ou **MISSION DE SP** ou **MANDAT ÉLECTIF**',
        moral: '**CONSCIENCE D’AGIR EN VIOLATION DU DEVOIR DE PROBITÉ** / **CONNAISSANCE DE LA SITUATION D’INCOMPATIBILITÉ**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La soustraction et le détournement de biens publics**',
        legal: 'Art. 432-15 C.P. (prévoit et réprime)',
        materiel:
          '**SOUSTRACTION OU DÉTOURNEMENT** de **DENIERS PUBLICS OU PRIVÉS, EFFETS, PIÈCES OU TITRES** détenus en raison des fonctions / **AUTORITÉ PUBLIQUE, MISSION DE SP, COMPTABLE PUBLIC, DÉPOSITAIRE PUBLIC OU L’UN DE SES SUBORDONNÉS**',
        moral: '**CONSCIENCE D’APPROPRIER OU DE FAIRE BÉNÉFICIER UN TIERS** / **VOLONTÉ DE DÉTOURNER**',
        priorite: 'secours' as const,
      },
      {
        infraction:
          '**Les menaces de crime ou délit envers une personne dépositaire de l’autorité publique, chargée d’une mission de service public ou assimilée**',
        legal: 'Art. 433-3 C.P.',
        materiel:
          '**MENACE DE COMMETTRE UN CRIME OU UN DÉLIT** / **DESTINATAIRE DE LA MENACE DÉTERMINÉ** / **MENACE MOTIVÉE PAR LES FONCTIONS DE LA VICTIME** / **QUALITÉ DE LA VICTIME CONNUE DE L’AUTEUR**',
        moral: '**VOLONTÉ DE PORTER ATTEINTE À UNE PERSONNE (OU À SES PROCHES) EN RAISON DE SES FONCTIONS**',
        priorite: 'secours' as const,
      },
      {
        infraction:
          '**Les menaces, violences ou actes d’intimidation aux fins d’obtention d’une dérogation aux règles de fonctionnement d’un service public**',
        legal: 'Art. 433-3-1 C.P.',
        materiel:
          '**MENACES, VIOLENCES OU TOUT ACTE D’INTIMIDATION** / **DIRIGÉS CONTRE UNE PERSONNE PARTICIPANT À L’EXÉCUTION D’UNE MISSION DE SERVICE PUBLIC** / **DANS LE BUT D’OBTENIR UNE APPLICATION DÉROGATOIRE DES RÈGLES DE FONCTIONNEMENT DU SERVICE PUBLIC** / **AU BÉNÉFICE DE SOI-MÊME OU D’AUTRUI**',
        moral: '**VOLONTÉ D’EXERCER UNE PRESSION SUR LA VICTIME EN VUE D’OBTENIR UNE APPLICATION DÉROGATOIRE DES RÈGLES**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**L’outrage**',
        legal: 'Art. 433-5 C.P. (prévoit et réprime)',
        materiel:
          '**PAROLES, GESTES, MENACES, ÉCRITS OU IMAGES NON PUBLICS**, ou envoi d’objets / **À PERSONNE CHARGÉE D’UNE MISSION DE SP** (exercice ou occasion) / **ATTEINTE À LA DIGNITÉ** ou au **RESPECT DÛ À LA FONCTION**',
        moral: '**VOLONTÉ DE PORTER ATTEINTE À LA DIGNITÉ OU AU RESPECT DÛ À LA FONCTION** / **CONNAISSANCE DE LA QUALITÉ DE LA VICTIME**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La rébellion**',
        legal: 'Art. 433-6 C.P. (définition) / Art. 433-7 C.P. (répression)',
        materiel:
          '**RÉSISTANCE PAR VIOLENCE OU VOIE DE FAIT** / **À AUTORITÉ PUBLIQUE OU MISSION DE SP** / **AGISSANT POUR L’EXÉCUTION DES LOIS, ORDRES, DÉCISIONS DE JUSTICE**',
        moral: '**VOLONTÉ DE RÉSISTER** / **CONNAISSANCE DE LA QUALITÉ DE LA PERSONNE**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : résistance violente à une personne dépositaire de l’autorité publique agissant pour l’exécution des lois, ordres, décisions ou mandats ; une simple fuite ou un refus passif ne suffit pas.',
      },
      {
        infraction: '**La provocation directe à la rébellion**',
        legal: 'Art. 433-10 C.P.',
        materiel: '**ACTE DE PROVOCATION DIRECTE** / **MANIFESTÉ PAR DIVERS MOYENS**',
        moral: '**VOLONTÉ D’INCITER UN TIERS À COMMETTRE UN ACTE DE RÉBELLION**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**L’usurpation de titres ou qualités (personne chargée de service public)**',
        legal: 'Art. 433-17 C.P.',
        materiel:
          '**USURPER UN TITRE, UNE QUALITÉ OU UNE ATTRIBUTION** permettant de présenter comme personne **INVESTIE D’UNE FONCTION PUBLIQUE** / **USAGE PUBLIC DE CE TITRE OU DE SIGNES DISTINCTIFS** (selon cas)',
        moral: '**VOLONTÉ D’USURPER LA FONCTION OU LE SIGNE DISTINCTIF** / **CONSCIENCE DE LA TROMPERIE SUR SA QUALITÉ**',
        priorite: 'freq' as const,
        noteExamen:
          'Très classique en sujet mêlant contrôle d’identité, interpellation ou barrière de sécurité. Non développé dans l’extrait crimes et délits contre la nation, l’État et la paix publique fourni — vérifier le programme officiel.',
      },
      {
        infraction: '**La non-dénonciation de crime**',
        legal: 'Art. 434-1 C.P. (prévoit et réprime)',
        materiel:
          '**CONNAISSANCE D’UN CRIME** encore **PRÉVENABLE** ou dont les auteurs peuvent **RECIDIVER** / **ABSENCE D’INFORMATION** aux autorités judiciaires ou administratives',
        moral: '**CONSCIENCE DE L’EXISTENCE DU CRIME** / **VOLONTÉ DE NE PAS INFORMER**',
        priorite: 'secours' as const,
        noteExamen: 'Piège : l’immunité familiale et le secret professionnel protègent — sauf pour les crimes commis sur les mineurs.',
      },
      {
        infraction: '**Le témoignage mensonger**',
        legal: 'Art. 434-13 C.P. (définit et réprime)',
        materiel:
          '**DÉPOSITION MENSONGÈRE SOUS SERMENT** / **DEVANT JURIDICTION** ou **OPJ EN COMMISSION ROGATOIRE**',
        moral: '**CONSCIENCE DE LA FAUSSETÉ** / **VOLONTÉ DE TROMPER LA JUSTICE**',
        priorite: 'secours' as const,
        noteExamen: 'Piège : le serment est constitutif ; et le faux témoin qui se rétracte spontanément avant la fin de la procédure est exempté de peine.',
      },
      {
        infraction: '**Le faux et l’usage de faux**',
        legal: 'Art. 441-1 C.P. (définit et réprime)',
        materiel:
          '**ALTÉRATION FRAUDULEUSE DE LA VÉRITÉ** dans un écrit ou support d’expression de la pensée / **DE NATURE À CAUSER UN PRÉJUDICE** / **MOYENS LÉGAUX** : contrefaçon, falsification, suppression, addition, etc.',
        moral: '**CONSCIENCE DE L’ALTÉRATION** / **INTENTION FRAUDULEUSE (TROMPER)**',
        priorite: 'secours' as const,
        noteExamen: 'Piège : l’usage de faux est puni des mêmes peines que le faux, et le préjudice peut être seulement éventuel.',
      },
      {
        infraction: '**Le faux dans un document administratif**',
        legal: 'Art. 441-2 C.P. — faux et usage (définit et réprime)',
        materiel:
          '**CONTREFAÇON OU FALSIFICATION** d’un **DOCUMENT DÉLIVRÉ PAR UNE ADMINISTRATION** établi pour constater **DROIT, IDENTITÉ, QUALITÉ** ou **AUTORISATION**',
        moral: '**CONSCIENCE DE FALSIFIER UN DOCUMENT ADMINISTRATIF** / **INTENTION FRAUDULEUSE**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**Le faux dans une écriture publique ou authentique**',
        legal: 'Art. 441-4 C.P. (définit et réprime)',
        materiel: '**FAUX** dans une **ÉCRITURE PUBLIQUE OU AUTHENTIQUE** ou enregistrement ordonné par l’autorité publique',
        moral: '**INTENTION FRAUDULEUSE**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La délivrance indue de document administratif**',
        legal: 'Art. 441-5 C.P.',
        materiel: '**DOCUMENT ADMINISTRATIF** / **PROCURÉ FRAUDULEUSEMENT À AUTRUI**',
        moral: '**ACCOMPLISSEMENT DE LA REMISE EN TOUTE CONNAISSANCE DE CAUSE**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**L’obtention indue de document administratif**',
        legal: 'Art. 441-6 C.P.',
        materiel:
          '**DOCUMENT ADMINISTRATIF OU ASSIMILÉ OBTENU FRAUDULEUSEMENT** / **OU ALLOCATION, PRESTATION, PAIEMENT OU AVANTAGE INDU OBTENU PAR UNE FAUSSE DÉCLARATION OU UNE DÉCLARATION INCOMPLÈTE**',
        moral:
          '**CONSCIENCE DE SE FAIRE DÉLIVRER INDÛMENT DES DOCUMENTS, ALLOCATION, PRESTATION, PAIEMENT OU AVANTAGE** / **VOLONTÉ D’UTILISER UN MOYEN FRAUDULEUX** / **FAUSSE DÉCLARATION OU DÉCLARATION INCOMPLÈTE FAITE VOLONTAIREMENT**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**Les faux certificats ou attestations**',
        legal: 'Art. 441-7 C.P. — établissement et usage (définit et réprime)',
        materiel:
          '**ATTESTATION OU CERTIFICAT** sur des **FAITS MATÉRIELLEMENT INEXACTS** / **FALSIFICATION** d’un certificat sincère / **USAGE** de certificat inexact ou falsifié',
        moral: '**CONSCIENCE DE L’INEXACTITUDE**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**L’association de malfaiteurs**',
        legal: 'Art. 450-1 C.P. (définit et réprime — infraction formelle)',
        materiel:
          '**GROUPEMENT OU ENTENTE** / **EN VUE DE LA PRÉPARATION** d’**INFRACTIONS PUNIES D’AU MOINS 5 ANS** / **FAITS MATÉRIELS** caractérisant la participation (réunions, échanges, moyens…) / **AU MOINS 2 PERSONNES**',
        moral: '**PARTICIPATION SCIEMMENT VOLONTAIRE** / **CONNAISSANCE DU BUT**',
        priorite: 'secours' as const,
        noteExamen: 'Piège : infraction formelle — la participation est punie dès la préparation caractérisée par un ou plusieurs faits matériels, sans que l’infraction visée soit commise ni même tentée.',
      },
      {
        infraction: '**Les actes de terrorisme**',
        legal:
          'Art. 421-1 C.P. (liste des infractions qualifiées) — Art. 421-2 C.P. (terrorisme écologique) — Art. 421-3 C.P. (peines aggravées)',
        materiel:
          '**UNE INFRACTION DE LA LISTE** : atteintes volontaires à la vie ou à l’intégrité, enlèvement et séquestration, détournement de moyen de transport / vols, extorsions, destructions, infractions informatiques / groupes de combat et mouvements dissous / armes, explosifs, matières nucléaires / blanchiment, délits d’initiés / ou **INTRODUCTION D’UNE SUBSTANCE DE NATURE À METTRE EN PÉRIL LA SANTÉ OU LE MILIEU NATUREL** (art. 421-2) / **RELATION INTENTIONNELLE AVEC UNE ENTREPRISE INDIVIDUELLE OU COLLECTIVE**',
        moral:
          '**BUT DE TROUBLER GRAVEMENT L’ORDRE PUBLIC PAR L’INTIMIDATION OU LA TERREUR** / **RELATION INTENTIONNELLE** entre l’infraction et cette entreprise',
        priorite: 'freq' as const,
        noteExamen:
          'Piège : le terrorisme n’est pas une infraction autonome unique, c’est une qualification qui s’ajoute à une infraction de la liste de l’art. 421-1 quand le but spécial est établi ; sans ce but, l’infraction reste de droit commun. La peine est alors relevée selon l’échelle de l’art. 421-3.',
      },
    ],
  },
  {
    id: 'f05-stupefiants',
    fascicule: 'F05' as const,
    groupTitle: 'Usage et trafic de stupéfiants',
    headerClass: 'bg-ij-accent-soft text-ij-accent',
    rows: [
      {
        infraction: '**L’usage illicite de stupéfiants**',
        legal: 'Art. L. 3421-1 al. 1 C.S.P. (définit et réprime)',
        materiel:
          '**USAGE** (consommation / absorption) d’une **SUBSTANCE OU PLANTE CLASSÉE STUPÉFIANT** au sens de l’**art. L. 5132-7 C.S.P.** / **Peut inclure** acquisition, détention ou transport lorsque **DESTINÉS À L’USAGE EXCLUSIF** de la personne (appréciation au cas par cas)',
        moral: '**USAGE INTENTIONNEL EN CONNAISSANCE DE CAUSE**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : substance ou plante classée comme stupéfiant ; acquisition, détention ou transport pour usage exclusif peuvent être qualifiés d’usage selon les circonstances.',
      },
      {
        infraction:
          '**La provocation d’un majeur à l’usage ou au trafic de stupéfiants (ou présentation sous un jour favorable)**',
        legal: 'Art. L. 3421-4 al. 1 et 2 C.S.P. (définit et réprime)',
        materiel:
          '**ACTE DE PROVOCATION OU DE PUBLICITÉ** : provocation (directe ou indirecte) encourageant ou incitant l’usage ou le trafic — **même non suivie d’effet** — à l’infraction d’**usage *L. 3421-1*** ou aux infractions **222-34 à 222-39 C.P.** / **OU** **présentation sous un jour favorable** de ces infractions / **OU** provocation à l’usage de substances **présentées comme** ayant les effets de stupéfiants (*al.2*)',
        moral:
          '**PROVOQUER OU PRÉSENTER EN CONNAISSANCE DE CAUSE** — *alinéa 1* ; *al.2* : provocation en connaissance de cause à l’usage de substances **présentées comme** stupéfiants',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La direction ou l’organisation d’un trafic de stupéfiants**',
        legal: 'Art. 222-34 al. 1 C.P. (définit et réprime)',
        materiel:
          '**DIRIGER OU ORGANISER** un **GROUPEMENT** (ensemble structuré de personnes, pas seulement biens réunis par un seul individu) ayant pour objet la **production, fabrication, importation, exportation, transport, détention, offre, cession, acquisition ou emploi ILLICITES** de stupéfiants / **≠ association de malfaiteurs** : 222-34 suppose le **trafic effectivement commis**, l’association peut exister **avant** la réalisation du trafic',
        moral: '**DIRIGER OU ORGANISER EN CONNAISSANCE DE CAUSE** un groupement ayant pour objet le trafic',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La production ou la fabrication illicites de stupéfiants**',
        legal: 'Art. 222-35 al. 1 C.P. (réprime)',
        materiel: '**PRODUCTION OU FABRICATION** de stupéfiants **SANS AUTORISATION**',
        moral: '**CONSCIENCE DE PRODUIRE OU FABRIQUER ILLICITEMENT**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : produire ou fabriquer, pas seulement détenir ; la nature classée du produit doit être établie.',
      },
      {
        infraction: '**L’importation ou l’exportation illicites de stupéfiants**',
        legal: 'Art. 222-36 al. 1 C.P. (réprime)',
        materiel:
          '**IMPORTATION OU EXPORTATION ILLICITES** : **importation** : pénétration ou tentative sur le territoire national **en possession** de stupéfiants (y compris destination étrangère alléguée) ; **exportation** : hypothèses plus rares / **Stupéfiants** au sens **222-41 C.P.** (listes **L. 5132-7 C.S.P.**) — désignation précise de la substance',
        moral: '**IMPORTER OU EXPORTER EN CONNAISSANCE DE CAUSE** des stupéfiants sans droit',
        priorite: 'freq' as const,
        noteExamen: 'Piège : franchissement de la frontière en connaissance de cause ; le transport intérieur relève d’une autre qualification.',
      },
      {
        infraction:
          '**Le transport, la détention, l’offre, la cession, l’acquisition ou l’emploi illicites de stupéfiants**',
        legal: 'Art. 222-37 al. 1 C.P. (réprime)',
        materiel:
          '**TRANSPORT** : transporter sans autorisation (*ex.* porteur sur la voie publique — peut cumuler **transport et détention**, *Cass. crim.*) / **DÉTENTION** : possession de stupéfiants (y compris à proximité, *cache sous matelas d’un codétenu* si lien de droit établi) ; **détention illicite** seulement si **inscrite dans un trafic** ou **222-39** / **OFFRE, CESSION, ACQUISITION, EMPLOI** illicites — **trafic entre plusieurs personnes** ; **cession à personne déterminée pour sa conso perso.** → **222-39**',
        moral: '**CONSCIENCE D’AGIR DANS LE TRAFIC** ou sans droit selon l’acte',
        priorite: 'core' as const,
        noteExamen: 'Piège : formes alternatives du trafic ; l’usage exclusif personnel peut faire basculer vers l’usage, à apprécier au cas par cas.',
      },
      {
        infraction: '**La facilitation de l’usage illicite de stupéfiants**',
        legal: 'Art. 222-37 al. 2 C.P. (définit et réprime)',
        materiel:
          '**FACILITER PAR QUELQUE MOYEN QUE CE SOIT** l’usage illicite / **OU** **SE FAIRE DÉLIVRER** des stupéfiants au moyen d’**ORDONNANCES FICTIVES OU DE COMPLAISANCE** / **OU** **DÉLIVRER** des stupéfiants sur de telles ordonnances **EN CONNAISSANT** leur caractère fictif ou complaisant',
        moral: '**FACILITER EN CONNAISSANCE DE CAUSE** l’usage illicite (ou dol équivalent selon hypothèse)',
        priorite: 'freq' as const,
        noteExamen: 'Piège : faciliter l’usage d’autrui, par exemple en procurant un local ou des moyens ; à distinguer de la provocation d’un majeur.',
      },
      {
        infraction: '**La cession ou l’offre illicite de stupéfiants en vue d’une consommation personnelle**',
        legal: 'Art. 222-39 al. 1 C.P. (définit et réprime)',
        materiel:
          '**OFFRE OU CESSION** de stupéfiants **À UNE PERSONNE DÉTERMINÉE** en vue de sa **CONSOMMATION PERSONNELLE** (« petits trafics » — *offrir à un mineur pour sa conso* peut poser **222-39 *al.2*** aggravé).',
        moral: '**CONSCIENCE DE CÉDER OU D’OFFRIR DANS CE CADRE**',
        priorite: 'secours' as const,
        noteExamen: 'Piège : la période de sûreté ne vise que la forme aggravée (art. 222-39 al. 2), pas la forme simple.',
      },
      {
        infraction: '**Le blanchiment du produit du trafic de stupéfiants**',
        legal: 'Art. 222-38 al. 1 C.P. (définit et réprime)',
        materiel:
          '**FAUSSE JUSTIFICATION DE L’ORIGINE** du bien provenant du trafic **OU** **concours au placement, à la dissimulation ou à la conversion** du produit du trafic',
        moral: '**CONSCIENCE QUE LE BIEN PROVIENT DU TRAFIC**',
        priorite: 'secours' as const,
      },
    ],
  },
  {
    id: 'f06-mineurs',
    fascicule: 'F06' as const,
    groupTitle: 'Atteintes aux mineurs et à la famille',
    headerClass: 'bg-ij-danger/10 text-ij-danger',
    rows: [
      {
        infraction: '**L’abandon de famille**',
        legal: 'Art. 227-3 C.P. (définit et réprime)',
        materiel:
          '**INEXÉCUTION** d’une **DÉCISION JUDICIAIRE** ou **TITRE EXÉCUTOIRE** (373-2-2, 229-1 C.civ., etc.) imposant pension, contribution, subsides ou prestations / **> DEUX MOIS** sans acquitter **INTÉGRALEMENT** / **BÉNÉFICIAIRE** : enfant mineur, ascendant, descendant ou conjoint',
        moral: '**VOLONTÉ DE NE PAS EXÉCUTER** (non involontaire si précarité non imputable)',
        priorite: 'secours' as const,
        noteExamen: 'Piège : il faut plus de deux mois sans s’acquitter intégralement de l’obligation — le paiement partiel ne suffit pas à éteindre le délit.',
      },
      {
        infraction:
          '**Le non-respect d’une ordonnance de protection du juge aux affaires familiales (violences)**',
        legal: 'Art. 227-4-2 C.P. (définit et réprime)',
        materiel:
          '**VIOLATION D’OBLIGATIONS OU D’INTERDICTIONS** fixées par **ORDONNANCE DE PROTECTION** (*art. 515-9 et s. C.civ.*) / **NOTIFIÉE** ou exécutée volontairement',
        moral: '**CONSCIENCE DE NE PAS RESPECTER L’ORDONNANCE**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**Le défaut de notification de changement de domicile au créancier d’une pension (ordonnance de protection)**',
        legal: 'Art. 227-4-3 C.P. (définit et réprime)',
        materiel:
          '**PERSONNE TENUE DE VERSER UNE CONTRIBUTION OU DES SUBSIDES AU TITRE D’UNE ORDONNANCE DE PROTECTION** (*art. 515-9 C.civ.*) / **CHANGEMENT DE DOMICILE** / **DÉFAUT DE NOTIFICATION AU CRÉANCIER DANS LE DÉLAI D’UN MOIS** à compter du changement',
        moral: '**VOLONTÉ DE NE PAS NOTIFIER**',
        priorite: 'secours' as const,
        noteExamen: 'Piège : le délai d’un mois à compter du changement de domicile est un élément constitutif, pas une simple modalité.',
      },
      {
        infraction: '**La non-représentation d’enfant mineur**',
        legal: 'Art. 227-5 C.P. (définit et réprime)',
        materiel:
          '**DÉTENTION LÉGALE** de l’enfant mineur / **REFUS DE LE PRÉSENTER** à la personne ayant **DROIT DE VISION** ou garde judiciaire non exclusif',
        moral: '**VOLONTÉ DE PRIVIER L’AUTRE PARENT OU TITULAIRE DU DROIT**',
        priorite: 'secours' as const,
        noteExamen: 'Piège : le refus doit être « indû » et le droit invoqué est le droit de réclamer l’enfant — plus large que le seul droit de visite.',
      },
      {
        infraction: '**Le défaut de notification de transfert de domicile d’enfant**',
        legal: 'Art. 227-6 C.P. (définit et réprime)',
        materiel:
          '**CONVENTION OU DÉCISION** prévoyant droit de visite / **TRANSFERT RÉEL DE RÉSIDENCE** de l’enfant **SANS INFORMATION** du titulaire du droit dans les délais et formes requises',
        moral: '**VOLONTÉ DE SOUSTRAIRE L’INFORMATION**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La soustraction d’enfant mineur par ascendant**',
        legal: 'Art. 227-7 C.P. (définit et réprime)',
        materiel:
          '**ASCENDANT** (ou assimilé) / **SOUSTRACTION À L’EXERCICE DE L’AUTORITÉ PARENTALE, DROIT DE GARDE OU DROIT DE VISION LÉGITIME**',
        moral: '**VOLONTÉ DE SOUSTRAIRE**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La soustraction d’enfant mineur sans violence ni fraude (non-ascendant)**',
        legal: 'Art. 227-8 C.P. (définit et réprime)',
        materiel:
          '**AUTEUR AUTRE QU’ASCENDANT** / **SOUSTRACTION SANS FRAUDE NI VIOLENCE** à l’égard de l’enfant / **à l’égard du titulaire de l’autorité parentale ou du droit de garde**',
        moral: '**VOLONTÉ DE SOUSTRAIRE**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La privation d’aliments ou de soins à mineur de quinze ans (mise en péril)**',
        legal: 'Art. 227-15 C.P. (définit et réprime)',
        materiel:
          '**VICTIME MINEURE DE QUINZE ANS** (moins de 15 ans) / **QUALITÉ DE L’AUTEUR** : ascendant, personne exerçant l’autorité parentale ou ayant autorité sur le mineur / **PRIVATION D’ALIMENTS OU DE SOINS** (nourriture insuffisante en quantité ou qualité ; défaut de soins quotidiens, hygiène, soins médicaux) — notamment maintenir un enfant de moins de six ans sur la voie publique ou dans un espace de transport collectif pour solliciter la générosité des passants (*al. 2*) / **COMPROMISSION DE LA SANTÉ DU MINEUR** : privations au point de compromettre sa santé (il suffit qu’elles soient susceptibles de l’altérer)',
        moral:
          '**CONSCIENCE QUE LES PRIVATIONS RISQUENT DE CAUSER UN DOMMAGE À L’ENFANT** (ni volonté de nuire ni volonté de causer un dommage requises)',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La soustraction d’un parent à ses obligations légales**',
        legal: 'Art. 227-17 C.P. (définit et réprime)',
        materiel:
          '**ENFANT MINEUR** (moins de 18 ans, sans condition d’âge) / **AUTEUR : LE PÈRE OU LA MÈRE** (à l’exclusion des autres ascendants ; seul le lien de filiation compte, sans référence à l’autorité parentale ni à la garde) / **SE SOUSTRAIRE À SES OBLIGATIONS LÉGALES** (abandon moral ou matériel, même en restant au domicile) / **AU POINT DE COMPROMETTRE LA SANTÉ, LA SÉCURITÉ, LA MORALITÉ OU L’ÉDUCATION** de l’enfant / **SANS MOTIF LÉGITIME**',
        moral: '**CONSCIENCE DE SE SOUSTRAIRE À SES OBLIGATIONS LÉGALES**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La provocation directe d’un mineur à l’usage illicite de stupéfiants**',
        legal: 'Art. 227-18 al. 1 C.P. (définit et réprime)',
        materiel:
          '**PROVOCATION DIRECTE** : agissements encourageant ou incitant l’**usage** illicite — **relation précise et incontestable** et **lien étroit** entre provocation et faits (*Cass. crim.*) / **s’adresser à un mineur identifié** / **Se distingue de *L. 3421-4 C.S.P.*** (apologie ou propagande sans incitation directe vers un mineur déterminé)',
        moral: '**CONSCIENCE D’INCITER UN MINEUR** à l’usage illicite',
        priorite: 'freq' as const,
        noteExamen: 'Piège : provocation directe d’un mineur à l’usage, même non suivie d’effet ; l’âge de la victime fait la qualification spéciale.',
      },
      {
        infraction: '**La provocation directe d’un mineur au trafic de stupéfiants**',
        legal: 'Art. 227-18-1 al. 1 C.P. (définit et réprime)',
        materiel:
          '**PROVOCATION DIRECTE** du mineur à **transporter, détenir, offrir ou céder** des stupéfiants **ou** à se rendre **complice** — vise les **infractions de trafic** (transport, détention, offre, cession illicites, etc.)',
        moral: '**CONSCIENCE D’INCITER UN MINEUR** au trafic',
        priorite: 'freq' as const,
        noteExamen: 'Piège : provocation directe d’un mineur à participer au trafic, à distinguer de la provocation à l’usage.',
      },
      {
        infraction: '**La provocation directe d’un mineur à la consommation excessive d’alcool**',
        legal: 'Art. 227-19 C.P. (prévoit et réprime)',
        materiel:
          '**PROVOCATION DIRECTE** à la consommation **EXCESSIVE OU HABITUELLE** de boissons alcooliques / **MINEUR**',
        moral: '**CONSCIENCE DE PROVOQUER LE MINEUR**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La provocation directe d’un mineur à commettre un crime ou un délit**',
        legal: 'Art. 227-21 al. 1 C.P. (prévoit et réprime)',
        materiel:
          '**PROVOCATION DIRECTE** / **CRIME OU DÉLIT** (hors cas spécialement réprimés)',
        moral: '**VOLONTÉ D’INCITER**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La corruption de mineur**',
        legal: 'Art. 227-22 al. 1 et 2 C.P. (prévoit et réprime)',
        materiel:
          '**AIDER, INCITER OU FACILITER** la **CORRUPTION** d’un mineur / être **PRÉSENT** à réunion ou spectacle où mineurs **ONT DES RAPPORTS SEXUELS** / **À TITRE ONÉREUX OU GRATUIT**',
        moral: '**CONSCIENCE DE FAVORISER LA CORRUPTION**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : favoriser ou tenter de favoriser la corruption d’un mineur, ou organiser des réunions avec exhibitions ou relations sexuelles auxquelles il assiste ou participe.',
      },
      {
        infraction: '**Les propositions sexuelles à un mineur de quinze ans par moyen électronique**',
        legal: 'Art. 227-22-1 C.P. (prévoit et réprime)',
        materiel:
          '**AUTEUR MAJEUR** / **PROPOSITIONS SEXUELLES EXPLICITES PAR UN MOYEN DE COMMUNICATION ÉLECTRONIQUE** / **VICTIME MINEURE DE QUINZE ANS OU SE PRÉSENTANT COMME TELLE** / **CIRCONSTANCE AGGRAVANTE (al. 2)** : propositions **SUIVIES D’UNE RENCONTRE** (la rencontre n’est pas un élément de l’infraction simple)',
        moral:
          '**VOLONTÉ DE FAIRE DES PROPOSITIONS SEXUELLES VIA UN MOYEN DE COMMUNICATION ÉLECTRONIQUE À UN MINEUR DE QUINZE ANS** (sait ou suppose la minorité)',
        priorite: 'freq' as const,
        noteExamen: 'Piège : majeur, propositions sexuelles par moyen de communication électronique à un mineur de 15 ans ou à une personne se présentant comme telle.',
      },
      {
        infraction: '**La captation, la détention ou la diffusion d’images à caractère pornographique de mineurs**',
        legal: 'Art. 227-23 C.P. — plusieurs figures (à l’al. 1 notamment : prévoit et réprime la captation en vue de diffusion)',
        materiel:
          '**FIXER, ENREGISTRER OU TRANSMETTRE EN VUE DE LA DIFFUSION** (même sans vue de diffusion si mineur de quinze ans) / **OFFRIR, RENDRE DISPONIBLE, DIFFUSER, IMPORTER, EXPORTER** / **CONSULTER HABITUELLEMENT OU CONTRE PAIEMENT UN SERVICE EN LIGNE, ACQUÉRIR OU DÉTENIR** des **IMAGES À CARACTÈRE PORNOGRAPHIQUE** d’un **MINEUR OU PERSONNE AYANT L’APPARENCE D’UN MINEUR**',
        moral: '**CONSCIENCE DU CARACTÈRE PORNOGRAPHIQUE ET DE LA MINORITÉ (OU APPARENCE)**',
        priorite: 'secours' as const,
        noteExamen: 'Piège : depuis la loi du 21 avril 2021, la détention et la consultation habituelle ou payante sont punies de 5 ans / 75 000 €, comme la fabrication en vue de diffusion — l’ancien quantum de 2 ans / 30 000 € n’existe plus.',
      },
      {
        infraction:
          '**La diffusion d’un message à caractère violent, terroriste, pornographique ou dangereux susceptible d’être vu par un mineur**',
        legal: 'Art. 227-24 al. 1 C.P. (prévoit et réprime)',
        materiel:
          '**FABRIQUER, TRANSPORTER, DIFFUSER** (par quelque moyen et sur quelque support que ce soit) **OU FAIRE COMMERCE** d’un **MESSAGE** à caractère violent, incitant au terrorisme, pornographique ou de nature à porter gravement atteinte à la dignité humaine ou à inciter des mineurs à se livrer à des jeux les mettant physiquement en danger / **SUSCEPTIBLE D’ÊTRE VU OU PERÇU PAR UN MINEUR**',
        moral: '**CONSCIENCE DE LA DIFFUSION ET DU CONTENU**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La provocation à la pédopornographie**',
        legal: 'Art. 227-28-3 C.P. (prévoit et réprime)',
        materiel:
          '**OFFRES, PROMESSES, DONS, PRÉSENTS OU AVANTAGES QUELCONQUES** faits à une personne **AFIN QU’ELLE COMMETTE À L’ENCONTRE D’UN MINEUR** l’un des crimes ou délits visés aux art. **222-22 à 222-31, 225-5 à 225-11, 227-22, 227-23, 227-25 à 227-28 C.P.** / **INFRACTION PROVOQUÉE NI COMMISE NI TENTÉE**',
        moral: '**VOLONTÉ DE PROVOQUER LA COMMISSION**',
        priorite: 'secours' as const,
        noteExamen: 'Piège : l’infraction provoquée ne doit avoir été ni commise ni tentée — sinon, c’est la complicité qui s’applique.',
      },
      {
        infraction: '**Les atteintes sexuelles sur mineur de quinze ans par un majeur**',
        legal: 'Art. 227-25 C.P. (prévoit et réprime) / Art. 227-27-2-1 C.P. (atteinte incestueuse)',
        materiel:
          '**ATTEINTE SEXUELLE** (contact physique, sans violence, contrainte, menace ni surprise ; hors viol et agressions sexuelles des art. 222-22 à 222-33-1) / **AUTEUR MAJEUR** / **VICTIME MINEURE DE QUINZE ANS** / **ÉCART D’ÂGE INFÉRIEUR À CINQ ANS** : si la différence d’âge est d’au moins cinq ans, les faits sont exclus du 227-25 et relèvent du viol (*222-23-1*) ou de l’agression sexuelle (*222-29-2*) commis par un majeur sur un mineur de 15 ans',
        moral: '**CONSCIENCE DE L’ACTE ACCOMPLI** (auteur conscient de l’âge réel de la victime)',
        priorite: 'freq' as const,
        noteExamen: 'Piège : atteinte sexuelle sans violence, contrainte, menace ni surprise, par un majeur sur un mineur de 15 ans ; avec ces moyens, basculer vers viol ou agression sexuelle.',
      },
      {
        infraction:
          '**Les atteintes sexuelles sur mineur de plus de quinze ans avec abus d’autorité**',
        legal: 'Art. 227-27 C.P. (prévoit et réprime)',
        materiel:
          '**MAJEUR** et **MINEUR DE 15 À 18 ANS** / **ASCENDANT, PERSONNE AYANT AUTORITÉ OU CHARGE DE L’ÉDUCER** / **ATTEINTE SEXUELLE SANS VIOLENCE, CONTRAINTE, MENACE OU SURPRISE** (*hors viol et assimilés*)',
        moral: '**CONSCIENCE DE L’ABUS D’AUTORITÉ OU DE LA RELATION**',
        priorite: 'secours' as const,
      },
    ],
  },
  {
    id: 'f07-armes',
    fascicule: 'F07' as const,
    groupTitle: 'Armes et munitions',
    headerClass: 'bg-ij-warning/10 text-ij-warning',
    rows: [
      {
        infraction:
          '**L’acquisition, la détention ou la cession de matériels de guerre, armes, éléments d’arme ou munitions des catégories A ou B sans autorisation**',
        legal: 'Art. 222-52 C.P. (réprime — v. al. 1 à 3 selon hypothèses)',
        materiel:
          '**ACQUISITION** (achat, don ou legs, autorisation préalable) / **CESSION** (don, legs ou vente à un tiers) / **DÉTENTION** : **MAÎTRISE DE FAIT, MAINMISE MATÉRIELLE**, au **DOMICILE OU LIEU ASSIMILÉ**, sans être forcément propriétaire / de **MATÉRIELS DE GUERRE, ARMES, ÉLÉMENTS D’ARME OU MUNITIONS** **A OU B** / **SANS AUTORISATION** prévue (notamment **L. 2332-1 C.DEF.** et **L. 312-1 à L. 312-4**, **L. 312-4-3**, **L. 314-2**, **L. 314-3 C.S.I.**) — l’autorisation est une **DÉROGATION**, le principe est l’interdiction',
        moral: '**VOLONTÉ DE DÉTENIR UNE ARME** / **CONSCIENCE DE NE PAS ÊTRE EN POSSESSION DE L’AUTORISATION CORRESPONDANTE**',
        priorite: 'core' as const,
        noteExamen:
          'Piège : la détention est une maîtrise de fait, pas forcément la propriété ; et une autorisation de détention n’autorise ni le port ni le transport, qui relèvent des fiches suivantes.',
      },
      {
        infraction: '**Le port ou le transport sans autorisation ou sans motif légitime (catégories A ou B)**',
        legal: 'Art. 222-54 C.P. (prévoit et réprime — v. al. 1 à 3)',
        materiel:
          '**PORT** : arme **SUR SOI, UTILISABLE IMMÉDIATEMENT** / **TRANSPORT** : arme **AUPRÈS DE SOI, INUTILISABLE IMMÉDIATEMENT**, déplacée d’un lieu à un autre / de **MATÉRIELS DE GUERRE, ARMES, ÉLÉMENTS D’ARME OU MUNITIONS A OU B**, **ÉLÉMENTS INCLUS** (arme en pièces détachées) / **HORS DU DOMICILE** / **SANS MOTIF LÉGITIME**, sauf exceptions des **L. 315-1 et L. 315-2 C.S.I.** / **MÊME EN ÉTANT RÉGULIÈREMENT DÉTENTEUR**',
        moral:
          '**VOLONTÉ DE PORTER OU TRANSPORTER UNE ARME EN DEHORS DE SON DOMICILE** / **CONSCIENCE DE PORTER OU TRANSPORTER UNE ARME SANS MOTIF LÉGITIME**',
        priorite: 'freq' as const,
        noteExamen:
          'Piège : être régulièrement détenteur ne suffit pas hors du domicile ; port = utilisable immédiatement, transport = inutilisable immédiatement, et le motif légitime (déménagement, armurerie, compétition, chasse…) doit être établi.',
      },
      {
        infraction:
          '**Le port ou le transport sans motif légitime d’armes, munitions ou éléments des catégories C ou D (hors faible dangerosité non visée)**',
        legal: 'Art. L. 317-8 C.S.I. (prévoit et réprime)',
        materiel:
          '**PORT** : arme **SUR SOI, UTILISABLE IMMÉDIATEMENT** / **TRANSPORT** : arme **AUPRÈS DE SOI, INUTILISABLE IMMÉDIATEMENT** / **HORS DU DOMICILE** / d’**ARMES, MUNITIONS OU LEURS ÉLÉMENTS** de **CATÉGORIE C** ou de **CATÉGORIE D**, **À L’EXCEPTION DE CEUX QUI PRÉSENTENT UNE FAIBLE DANGEROSITÉ ET FIGURENT SUR UNE LISTE FIXÉE PAR ARRÊTÉ** / **SANS MOTIF LÉGITIME**, sauf exceptions des **L. 315-1 et L. 315-2 C.S.I.** / **MÊME EN ÉTANT RÉGULIÈREMENT DÉTENTEUR** — **exception** : les matériels de **FAIBLE DANGEROSITÉ** figurant sur la liste dédiée sont exclus',
        moral:
          '**VOLONTÉ DE PORTER OU TRANSPORTER UNE ARME EN DEHORS DE SON DOMICILE** / **CONSCIENCE DE PORTER OU TRANSPORTER UNE ARME SANS MOTIF LÉGITIME**',
        priorite: 'freq' as const,
        noteExamen:
          'Piège : acquisition et détention libres en catégorie D ne veulent pas dire port libre ; hors domicile, le motif légitime est exigé pour C et D listés, couteaux compris, sauf faible dangerosité listée.',
      },
    ],
  },
];
