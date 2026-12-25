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
          '**UN CONDUCTEUR DE VÉHICULE OU UN ACCOMPAGNATEUR D’ÉLÈVE CONDUCTEUR** (véhicules y compris cycles et traction animale) / **LES CAS DE CONTRÔLE DE L’ALCOOLÉMIE** (recherches obligatoires, facultatives, préventives) / **LES MOYENS DE RECHERCHE DE L’ALCOOLÉMIE** (dépistage de l’imprégnation alcoolique ; preuve de l’état alcoolique — en sous-points : taux délictuel ≥ 0,80 g/l sang ou ≥ 0,40 mg/l air expiré, taux contraventionnel ≥ 0,50 g/l ou 0,25 mg/l, seuils bas pour TC, permis probatoire, apprentissage)',
        moral:
          '**VOLONTÉ DE CONDUIRE EN AYANT CONSOMMÉ DE L’ALCOOL** — infraction intentionnelle (*Cass. crim.* 19/12/1994).',
        priorite: 'core' as const,
        noteExamen: 'Piège : seuils délictuel et contraventionnel, seuils abaissés pour certains conducteurs ; l’accompagnateur d’élève conducteur est visé comme le conducteur.',
      },
      {
        infraction: '**La conduite en état d’ivresse manifeste**',
        legal: 'Art. L. 234-1 / II et V du C.R.',
        materiel: '**UN CONDUCTEUR DE VÉHICULE OU UN ACCOMPAGNATEUR D’ÉLÈVE CONDUCTEUR** / **LA PREUVE DE L’ALCOOLÉMIE**',
        moral: '**VOLONTÉ DE CONDUIRE EN AYANT CONSOMMÉ DE L’ALCOOL**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : signes extérieurs perceptibles, aucun seuil chiffré obligatoire ; à distinguer de la conduite sous l’empire d’un état alcoolique mesuré.',
      },
      {
        infraction: '**La conduite après usage de stupéfiants**',
        legal: 'Art. L. 235-1 / I du C.R.',
        materiel:
          '**UN CONDUCTEUR DE VÉHICULE OU UN ACCOMPAGNATEUR D’ÉLÈVE CONDUCTEUR** / **UN CAS PERMETTANT LA RECHERCHE DE LA PRÉSENCE DE PRODUITS STUPÉFIANTS** / **LA PREUVE DE LA PRÉSENCE DE PRODUITS STUPÉFIANTS DANS L’ORGANISME** (analyse sanguine ou salivaire)',
        moral: '**VOLONTÉ DE CONDUIRE UN VÉHICULE APRÈS AVOIR FAIT USAGE DE SUBSTANCES OU PLANTES CLASSÉES COMME STUPÉFIANTS**',
        priorite: 'core' as const,
        noteExamen: 'Piège : usage établi par analyse sanguine ou salivaire, sans seuil de concentration ; conducteur et accompagnateur visés.',
      },
      {
        infraction: '**Le délit de fuite**',
        legal: 'Art. 434-10 C.P. et L. 231-1 C.R.',
        materiel:
          '**UN CONDUCTEUR DE VÉHICULE** (ou engin terrestre, fluvial ou maritime) / **UN ACCIDENT** (dommage matériel ou corporel) / **UNE OMISSION DE S’ARRÊTER** (et tentative d’échapper à la responsabilité pénale ou civile)',
        moral:
          '**CONSCIENCE D’AVOIR CAUSÉ OU OCCASIONNÉ UN ACCIDENT** / **VOLONTÉ DE SE SOUSTRAIRE A UNE RESPONSABILITÉ PÉNALE OU CIVILE**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : accident, connaissance d’en être l’auteur ou la cause, absence d’arrêt et volonté d’échapper à la responsabilité pénale ou civile.',
      },
      {
        infraction: '**L’homicide routier**',
        legal: 'Art. 221-18 C.P. (loi n° 2025-622 du 09/07/2025)',
        materiel:
          '**UN CONDUCTEUR DE VÉHICULE TERRESTRE À MOTEUR** / **UN ACTE FAUTIF ACCOMPAGNÉ D’UN COMPORTEMENT DANGEREUX** (liste 1° à 10° de l’art. 221-18) / **UN LIEN DE CAUSALITÉ** / **UN DOMMAGE : LA MORT D’AUTRUI**',
        moral: '**L’ÉLÉMENT MORAL N’EST PAS REQUIS POUR LES INFRACTIONS NON INTENTIONNELLES** — toutefois, il est nécessaire d’établir que l’auteur a adopté un comportement risqué en toute connaissance de cause, sans vouloir pour autant que le résultat se réalise.',
        priorite: 'core' as const,
        // Doublon fusionné dans la fiche homicide routier (personnes) : visible
        // aussi en circulation via alsoInFascicules, une seule fiche au catalogue.
        fusionnee: true,
      },
      {
        infraction: '**Le refus d’obtempérer**',
        legal: 'Art. L. 233-1 / I C.R. (simple) / Art. L. 233-1-1 C.R. (mise en danger — aggravé)',
        materiel:
          '**LES AGENTS HABILITÉS** (munis des insignes extérieurs et apparents de leur qualité) / **LA SOMMATION DE S’ARRÊTER** / **LE REFUS D’OBTEMPÉRER**',
        moral: '**VOLONTÉ DE NE PAS OBÉIR A UNE SOMMATION DE S’ARRÊTER**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : sommation de s’arrêter par un agent habilité aux insignes apparents et refus de s’arrêter ; la mise en danger relève de la forme aggravée.',
      },
      {
        infraction: '**Le refus de se soumettre aux vérifications**',
        legal: 'Art. L. 233-2 / I C.R. (définit et réprime)',
        materiel: '**LE REFUS** / **LES VÉRIFICATIONS** (concernant la PERSONNE ou le VÉHICULE — permis, immatriculation, assurance, contrôle technique, équipements ; EXCLUSION : vérifications relatives à l’alcoolémie ou à l’usage de stupéfiants, infractions autonomes — art. L. 234-8 et L. 235-3 C.R.)',
        moral: '**REFUSER VOLONTAIREMENT ET EN CONNAISSANCE DE CAUSE DE SE SOUMETTRE AUX VÉRIFICATIONS**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : vérifications sur la personne ou le véhicule seulement ; les refus alcool et stupéfiants sont des délits autonomes distincts, pas des circonstances aggravantes.',
      },
      {
        infraction: '**Le défaut de permis de conduire**',
        legal: 'Art. L.221-2 C.R.',
        materiel: '**UN CONDUCTEUR DE VÉHICULE** / **UN DÉFAUT DE PERMIS DE CONDUIRE**',
        moral: '**CONDUIRE VOLONTAIREMENT UN VÉHICULE SANS ÊTRE TITULAIRE DU PERMIS CORRESPONDANT A LA CATÉGORIE DUDIT VÉHICULE**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : permis non adapté à la catégorie ; vérifier la catégorie exigée pour le véhicule. La conduite malgré annulation, invalidation, suspension ou rétention relève de l’art. L. 224-16 C.R., pas du défaut de permis.',
      },
      {
        infraction: '**Le défaut d’assurance**',
        legal: 'Art. L. 324-2 / I C.R.',
        materiel: '**LES VÉHICULES CONCERNÉS PAR L’OBLIGATION DE S’ASSURER** / **UN DÉFAUT D’ASSURANCE**',
        moral: '**CONDUIRE VOLONTAIREMENT UN VÉHICULE TOUT EN SACHANT QU\'IL N\'EST PAS ASSURE**',
        priorite: 'secours' as const,
        noteExamen: 'Piège : l’élément moral exige de conduire volontairement en sachant que le véhicule n’est pas assuré (art. L. 324-2/I C.R.) — la simple négligence ne suffit pas.',
      },
      {
        infraction: '**Les délits relatifs aux plaques et inscriptions**',
        legal: 'Art. L. 317-2 / I, L. 317-3 / I, L. 317-4 / I et L. 317-4-1 / I C.R.',
        materiel: '**UN DÉFAUT DE RESPECT DES RÈGLES RELATIVES AUX PLAQUES ET INSCRIPTIONS**',
        moral: '**CONSCIENCE ET VOLONTÉ DE NE PAS RESPECTER LES RÈGLES PRESCRITES EN MATIÈRE D’IMMATRICULATION DES VÉHICULES**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**Le grand excès de vitesse**',
        legal: 'Art. L. 413-1 / I C.R. (définit et réprime) — délit constitué en état de récidive (art. 132-11 C.P.)',
        materiel:
          '**UN DÉPASSEMENT DE LA VITESSE MAXIMALE AUTORISÉE ÉGAL OU SUPÉRIEUR À 50 KM/H** / **UNE COMMISSION EN ÉTAT DE RÉCIDIVE** (l’excès ≥ 50 km/h est une contravention de 5e classe — art. R. 413-14-1 / I C.R. — qui devient un délit lorsqu’elle est commise en état de récidive, art. 132-11 C.P.)',
        moral: '**CONSCIENCE ET VOLONTÉ DE COMMETTRE UN DÉPASSEMENT DE LA VITESSE MAXIMALE AUTORISÉE ÉGAL OU SUPÉRIEUR À 50 KM/H EN RÉCIDIVE**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : dépassement d’au moins 50 km/h commis en état de récidive (délai porté à 3 ans, art. 132-11 al. 2 C.P.) ; sans récidive, contravention de 5e classe.',
      },
      {
        infraction: '**Le rodéo motorisé**',
        legal: 'Art. L. 236-1 C.R.',
        materiel: '**CONDUITE D’UN VÉHICULE TERRESTRE À MOTEUR** / **DES MANŒUVRES RÉPÉTÉES CONSTITUANT DES VIOLATIONS D’OBLIGATIONS DE SÉCURITÉ OU DE PRUDENCE** / **UN DANGER POUR LA SÉCURITÉ DES USAGERS OU UN TROUBLE À LA TRANQUILLITÉ PUBLIQUE**',
        moral: '**VIOLATION MANIFESTEMENT DÉLIBÉRÉE ET RÉPÉTÉE D’OBLIGATIONS PARTICULIÈRES DE SÉCURITÉ OU DE PRUDENCE** / **CONSCIENCE DE COMPROMETTRE LA SÉCURITÉ DES USAGERS DE LA ROUTE OU DE TROUBLER LA TRANQUILLITÉ PUBLIQUE**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : manœuvres répétées intentionnellement, en violation d’obligations de sécurité ou de prudence — une seule manœuvre dangereuse ne suffit pas ; le danger pour la sécurité des usagers ou le trouble à la tranquillité publique est un élément constitutif au programme de l’examen.',
      },
      {
        infraction: '**L’incitation, l’organisation et la promotion de rodéos motorisés**',
        legal: 'Art. L. 236-2 C.R.',
        materiel: '**INCITER DIRECTEMENT UNE PERSONNE À PARTICIPER À UN RODÉO MOTORISÉ** / **ORGANISER UN RASSEMBLEMENT DESTINÉ À PERMETTRE LA COMMISSION D’UN RODÉO MOTORISÉ EN RÉUNION** / **FAIRE LA PROMOTION, PAR TOUT MOYEN, D’UN RODÉO MOTORISÉ, OU D’UN RASSEMBLEMENT DESTINÉ À PERMETTRE LA COMMISSION D’UN RODÉO MOTORISÉ EN RÉUNION** / **MÊME SI L’INCITATION, L’ORGANISATION OU LA PROMOTION N’A PAS ÉTÉ SUIVIE D’EFFET**',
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
        materiel: '**UNE DISCRIMINATION** / **COMMISE PAR UNE PERSONNE EXERÇANT UNE FONCTION PUBLIQUE** / **DANS L’EXERCICE OU À L’OCCASION DE L’EXERCICE DE SES FONCTIONS OU DE SA MISSION** / **L’OBJET DE LA DISCRIMINATION** / **UNE VICTIME**',
        moral: '**EXISTENCE D’UNE VOLONTÉ DISCRIMINATOIRE**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**Les atteintes à l’inviolabilité du domicile (par une personne publique)**',
        legal: 'Art. 432-8 C.P. (prévoit et réprime)',
        materiel: '**UN AUTEUR** / **AGISSANT DANS L’EXERCICE OU À L’OCCASION DE SES FONCTIONS OU DE SA MISSION** / **UN DOMICILE** / **UNE INTRODUCTION OU UNE TENTATIVE D\'INTRODUCTION ILLICITE**',
        moral: '**CONSCIENCE DE PÉNÉTRER IRRÉGULIÈREMENT AU DOMICILE D’AUTRUI** / **VOLONTÉ DE PASSER OUTRE LE CONSENTEMENT DE L’INTÉRESSÉ**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**Les atteintes au secret des correspondances (par une personne publique)**',
        legal: 'Art. 432-9 C.P. (prévoit et réprime)',
        materiel: '**L’AUTEUR DE L’ATTEINTE** / **DES CORRESPONDANCES** / **UN ACTE MATÉRIEL D’ATTEINTE**',
        moral: '**VOLONTÉ D’ATTENTER AU SECRET DE LA CORRESPONDANCE**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La concussion**',
        legal: 'Art. 432-10 C.P. (prévoit et réprime)',
        materiel: '**UN AUTEUR PARTICULIER** / **UNE PERCEPTION INDUE (al. 1)** / **UNE EXONÉRATION OU FRANCHISE INDUE (al. 2)**',
        moral: '**CONSCIENCE QUE LA SOMME RÉCLAMÉE OU REÇUE N’ÉTAIT PAS DUE OU EXCÉDAIT CE QUI ÉTAIT DÛ** / **ACCORDER VOLONTAIREMENT UNE EXONÉRATION OU UNE FRANCHISE DE DROITS, CONTRIBUTIONS, IMPÔTS OU TAXES PUBLICS EN VIOLATION DES TEXTES LÉGAUX OU RÉGLEMENTAIRES**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La corruption passive**',
        legal: 'Art. 432-11 al. 1 et 2 C.P. (prévoit et réprime)',
        materiel: '**UN AUTEUR : LE CORROMPU** / **L’ACCOMPLISSEMENT D’UN ACTE PAR L’AUTEUR** / **UN BÉNÉFICE ATTENDU**',
        moral:
          '**CONSCIENCE D’AGIR EN VIOLATION DU DEVOIR DE PROBITÉ** / **VOLONTÉ D’OBTENIR UN AVANTAGE EN CONTREPARTIE D’ACTES DE FONCTION OU D’ABSTENTION**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : qualité de l’auteur, sollicitation ou agrément d’offres, promesses, dons ou avantages, en contrepartie d’un acte de la fonction ; à distinguer du trafic d’influence, où l’on abuse d’une influence réelle ou supposée.',
      },
      {
        infraction: '**Le trafic d’influence passif (personne publique, mission de SP ou mandat électif)**',
        legal: 'Art. 432-11, 2° C.P. (définit et réprime)',
        materiel: '**UN AUTEUR PARTICULIER** / **L’ACCOMPLISSEMENT D’UN ACTE PAR L’AUTEUR** / **UN BÉNÉFICE ATTENDU** / **UN ACTE D’INFLUENCE** / **TENDANT À L’OBTENTION DE DISTINCTIONS, EMPLOIS, MARCHES OU TOUTE DÉCISION FAVORABLE** / **D’UNE AUTORITÉ OU D’UNE ADMINISTRATION PUBLIQUE**',
        moral: '**CONSCIENCE D’AGIR EN VIOLATION DE SON DEVOIR DE PROBITÉ** / **VOLONTÉ D’OBTENIR UN AVANTAGE**',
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
          '**QUALITÉ DE LA PERSONNE OUTRAGÉE** (personne chargée d’une mission de service public, dans l’exercice ou à l’occasion de l’exercice de ses fonctions) / **UNE EXPRESSION OUTRAGEANTE** (paroles, gestes, menaces, écrits ou images non publics, envoi d’objets)',
        moral: '**CONNAISSANCE DE LA QUALITÉ DE LA PERSONNE OUTRAGÉE** / **CONSCIENCE D’ADRESSER À AUTRUI UN MESSAGE POUVANT PORTER ATTEINTE À SA DIGNITÉ OU AU RESPECT DÛ À SA FONCTION**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La rébellion**',
        legal: 'Art. 433-6 C.P. (définition) / Art. 433-7 C.P. (répression)',
        materiel:
          '**UNE VICTIME PARTICULIÈRE** (autorité publique ou personne chargée d’une mission de service public) / **AGISSANT DANS L’EXERCICE DE SES FONCTIONS** / **POUR L’EXÉCUTION DES LOIS, DES ORDRES DE L’AUTORITÉ PUBLIQUE, DES DÉCISIONS DE JUSTICE OU DES MANDATS** / **UN ACTE DE RÉSISTANCE VIOLENTE**',
        moral: '**CONNAISSANCE DE LA QUALITÉ DE L’AGENT PUBLIC** / **VOLONTÉ DE RÉSISTER À L’AGENT PUBLIC**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : résistance violente à une personne dépositaire de l’autorité publique agissant pour l’exécution des lois, ordres, décisions ou mandats ; une simple fuite ou un refus passif ne suffit pas.',
      },
      {
        infraction: '**La provocation directe à la rébellion**',
        legal: 'Art. 433-10 C.P.',
        materiel: '**UN ACTE DE PROVOCATION DIRECTE** / **MANIFESTÉ PAR DIVERS MOYENS**',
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
        materiel: '**CONNAISSANCE DE LA COMMISSION D’UN CRIME** / **ABSTENTION DE DÉNONCIATION**',
        moral: '**S’ABSTENIR VOLONTAIREMENT DE DÉNONCER UN CRIME**',
        priorite: 'secours' as const,
        noteExamen: 'Piège : l’immunité familiale et le secret professionnel protègent — sauf pour les crimes commis sur les mineurs.',
      },
      {
        infraction: '**Le témoignage mensonger**',
        legal: 'Art. 434-13 C.P. (définit et réprime)',
        materiel: '**UN TÉMOIGNAGE INTERVENANT DEVANT UNE JURIDICTION OU UN O.P.J.** / **UN TÉMOIGNAGE FAIT SOUS SERMENT** / **UN TÉMOIGNAGE MENSONGER**',
        moral: '**L’AUTEUR A CONSCIENCE DE MENTIR, DE TRAHIR LE SERMENT PRÊTÉ** / **DESSEIN CONSCIENT DE TROMPER EFFECTIVEMENT LA JUSTICE**',
        priorite: 'secours' as const,
        noteExamen: 'Piège : le serment est constitutif ; et le faux témoin qui se rétracte spontanément avant la fin de la procédure est exempté de peine.',
      },
      {
        infraction: '**Le faux et l’usage de faux**',
        legal: 'Art. 441-1 C.P. (définit et réprime)',
        materiel:
          '**ÉTABLISSEMENT D’UN SUPPORT MATÉRIEL DU FAUX** (altération frauduleuse de la vérité dans un écrit ou support d’expression de la pensée : contrefaçon, falsification, suppression, addition…) / **UN PRÉJUDICE** (de nature à causer un préjudice) / **L’USAGE DU FAUX**',
        moral: '**CONCERNANT L’INFRACTION DE FAUX : VOLONTÉ DE RÉALISER LA FALSIFICATION ; CONSCIENCE D’ALTÉRER LA VÉRITÉ DANS DES CONDITIONS DE NATURE À CAUSER UN PRÉJUDICE** / **CONCERNANT L’INFRACTION D’USAGE DE FAUX : VOLONTÉ D’USER DE LA PIÈCE FAUSSE ; CONNAISSANCE DE LA FAUSSETÉ DE LA PIÈCE**',
        priorite: 'secours' as const,
        noteExamen: 'Piège : l’usage de faux est puni des mêmes peines que le faux, et le préjudice peut être seulement éventuel.',
      },
      {
        infraction: '**Le faux dans un document administratif**',
        legal: 'Art. 441-2 C.P. — faux et usage (définit et réprime)',
        materiel: '**CONTREFAÇON OU FALSIFICATION D’UN DOCUMENT ADMINISTRATIF** / **UN DOCUMENT ADMINISTRATIF** / **UN PRÉJUDICE** / **L’USAGE DU FAUX**',
        moral: '**CONCERNANT L’INFRACTION DE FAUX : VOLONTÉ DE RÉALISER LA FALSIFICATION ; CONSCIENCE D’ALTÉRER LA VÉRITÉ DANS DES CONDITIONS DE NATURE À CAUSER UN PRÉJUDICE** / **CONCERNANT L’INFRACTION D’USAGE DE FAUX : VOLONTÉ D’USER DE LA PIÈCE FAUSSE ; CONNAISSANCE DE LA FAUSSETÉ DE LA PIÈCE**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**Le faux dans une écriture publique ou authentique**',
        legal: 'Art. 441-4 C.P. (définit et réprime)',
        materiel: '**ÉTABLISSEMENT D’UN FAUX DOCUMENT** / **CAUSANT UN PRÉJUDICE** / **L’USAGE DU FAUX**',
        moral: '**CONCERNANT L’INFRACTION DE FAUX : VOLONTÉ DE RÉALISER LA FALSIFICATION ; CONSCIENCE D’ALTÉRER LA VÉRITÉ DANS DES CONDITIONS DE NATURE À CAUSER UN PRÉJUDICE** / **CONCERNANT L’INFRACTION D’USAGE DE FAUX : VOLONTÉ D’USER DE LA PIÈCE FAUSSE ; CONNAISSANCE DE LA FAUSSETÉ DE LA PIÈCE**',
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
        materiel: '**UN CERTIFICAT OU UNE ATTESTATION** / **ÉTABLI, FALSIFIÉ OU DONT IL EST FAIT USAGE**',
        moral: '**CONNAISSANCE DE L’INEXACTITUDE DES FAITS CERTIFIÉS** / **DANS LE CADRE DE L’USAGE, VOLONTÉ D\'USER DU DOCUMENT**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**L’association de malfaiteurs**',
        legal: 'Art. 450-1 C.P. (définit et réprime — infraction formelle)',
        materiel: '**UNE RÉSOLUTION D’AGIR EN COMMUN** / **LA NÉCESSITE D’UNE ORGANISATION** / **LE BUT POURSUIVI**',
        moral: '**CHAQUE PARTICIPANT S’EST INTÉGRÉ AU GROUPEMENT EN CONNAISSANCE DE CAUSE** / **VOLONTÉ D’APPORTER SON AIDE AUX AUTRES PARTICIPANTS DANS LA PRÉPARATION DU CRIME OU DÉLIT PROJETÉ**',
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
          '**USAGE ILLICITE** (consommation / absorption) / **UNE SUBSTANCE OU PLANTE OU PRÉPARATION VÉNÉNEUSE CLASSÉE COMME STUPÉFIANT** (art. L. 5132-7 C.S.P.) / Sont également considérés comme usage l’acquisition, la détention ou le transport lorsque **DESTINÉS À L’USAGE EXCLUSIF** de la personne (appréciation au cas par cas)',
        moral: '**FAIRE UN USAGE INTENTIONNEL DE PRODUITS STUPÉFIANTS**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : substance ou plante classée comme stupéfiant ; acquisition, détention ou transport pour usage exclusif peuvent être qualifiés d’usage selon les circonstances.',
      },
      {
        infraction:
          '**La provocation d’un majeur à l’usage ou au trafic de stupéfiants (ou présentation sous un jour favorable)**',
        legal: 'Art. L. 3421-4 al. 1 et 2 C.S.P. (définit et réprime)',
        materiel: '**UN ACTE DE PROVOCATION OU DE PUBLICITÉ** / **À COMMETTRE UNE INFRACTION EN MATIÈRE DE STUPÉFIANTS**',
        moral: '**PROVOQUER EN CONNAISSANCE DE CAUSE L’USAGE, LE TRAFIC DE STUPÉFIANTS OU PRÉSENTER EN CONNAISSANCE DE CAUSE CES INFRACTIONS SOUS UN JOUR FAVORABLE** / **PROVOQUER EN CONNAISSANCE DE CAUSE L\'USAGE DE SUBSTANCES PRÉSENTÉES COMME AYANT LES EFFETS DE SUBSTANCES OU PLANTES CLASSÉES COMME STUPÉFIANTS**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La direction ou l’organisation d’un trafic de stupéfiants**',
        legal: 'Art. 222-34 al. 1 C.P. (définit et réprime)',
        materiel:
          '**LA DIRECTION OU L’ORGANISATION D’UN GROUPEMENT** (ensemble de personnes, pas seulement des biens réunis par un seul individu) / **AYANT POUR BUT LE TRAFIC DE STUPÉFIANTS** (production, fabrication, importation, exportation, transport, détention, offre, cession, acquisition ou emploi illicites) / **≠ association de malfaiteurs** : 222-34 suppose le **trafic effectivement commis**, l’association peut exister **avant** la réalisation du trafic',
        moral: '**DIRIGER OU ORGANISER EN CONNAISSANCE DE CAUSE UN GROUPEMENT AYANT POUR OBJET LE TRAFIC DE STUPÉFIANTS**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La production ou la fabrication illicites de stupéfiants**',
        legal: 'Art. 222-35 al. 1 C.P. (réprime)',
        materiel: '**LA PRODUCTION OU LA FABRICATION ILLICITES** / **DE STUPÉFIANTS**',
        moral: '**PRODUIRE OU FABRIQUER EN CONNAISSANCE DE CAUSE DES PRODUITS STUPÉFIANTS**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : produire ou fabriquer, pas seulement détenir ; la nature classée du produit doit être établie.',
      },
      {
        infraction: '**L’importation ou l’exportation illicites de stupéfiants**',
        legal: 'Art. 222-36 al. 1 C.P. (réprime)',
        materiel: '**L’IMPORTATION OU L’EXPORTATION ILLICITES** / **DE STUPÉFIANTS**',
        moral: '**IMPORTER OU EXPORTER EN CONNAISSANCE DE CAUSE DES PRODUITS STUPÉFIANTS**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : franchissement de la frontière en connaissance de cause ; le transport intérieur relève d’une autre qualification.',
      },
      {
        infraction:
          '**Le transport, la détention, l’offre, la cession, l’acquisition ou l’emploi illicites de stupéfiants**',
        legal: 'Art. 222-37 al. 1 C.P. (réprime)',
        materiel:
          '**LE TRANSPORT, LA DÉTENTION, L’OFFRE, LA CESSION, L’ACQUISITION OU L’EMPLOI ILLICITES** / **DE STUPÉFIANTS** (art. 222-41 C.P. / L. 5132-7 C.S.P. — cession à une personne déterminée pour sa consommation personnelle → 222-39)',
        moral: '**LE TRANSPORT, LA DÉTENTION, L’OFFRE, LA CESSION, L’ACQUISITION OU L’EMPLOI EN CONNAISSANCE DE CAUSE DES PRODUITS STUPÉFIANTS**',
        priorite: 'core' as const,
        noteExamen: 'Piège : formes alternatives du trafic ; l’usage exclusif personnel peut faire basculer vers l’usage, à apprécier au cas par cas.',
      },
      {
        infraction: '**La facilitation de l’usage illicite de stupéfiants**',
        legal: 'Art. 222-37 al. 2 C.P. (définit et réprime)',
        materiel: '**UN ACTE FACILITANT L’USAGE ILLICITE** / **DE STUPÉFIANTS**',
        moral: '**FACILITER EN CONNAISSANCE DE CAUSE L’USAGE DE PRODUITS STUPÉFIANTS**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : faciliter l’usage d’autrui, par exemple en procurant un local ou des moyens ; à distinguer de la provocation d’un majeur.',
      },
      {
        infraction: '**La cession ou l’offre illicite de stupéfiants en vue d’une consommation personnelle**',
        legal: 'Art. 222-39 al. 1 C.P. (définit et réprime)',
        materiel: '**LA CESSION OU L’OFFRE ILLICITES A UNE PERSONNE EN VUE DE SA CONSOMMATION** / **UN PRODUIT STUPÉFIANT**',
        moral: '**CÉDER OU OFFRIR EN CONNAISSANCE DE CAUSE DES PRODUITS STUPÉFIANTS**',
        priorite: 'secours' as const,
        noteExamen: 'Piège : la période de sûreté ne vise que la forme aggravée (art. 222-39 al. 2), pas la forme simple.',
      },
      {
        infraction: '**Le blanchiment du produit du trafic de stupéfiants**',
        legal: 'Art. 222-38 al. 1 C.P. (définit et réprime)',
        materiel: '**UN AGISSEMENT FACILITANT LE BLANCHIMENT** / **DES REVENUS DU « TRAFIC » DE STUPÉFIANTS**',
        moral: '**FACILITER EN CONNAISSANCE DE CAUSE LE BLANCHIMENT DES REVENUS DU TRAFIC DE STUPÉFIANTS**',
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
        materiel: '**UN ACTE IMPOSANT LE VERSEMENT D’UNE SOMME D’ARGENT** / **UN DÉFAUT DE PAIEMENT**',
        moral: '**VOLONTÉ DE L’AUTEUR DE NE PAS EXÉCUTER UN ACTE IMPOSANT LE VERSEMENT D’UNE SOMME D’ARGENT**',
        priorite: 'secours' as const,
        noteExamen: 'Piège : il faut plus de deux mois sans s’acquitter intégralement de l’obligation — le paiement partiel ne suffit pas à éteindre le délit.',
      },
      {
        infraction:
          '**Le non-respect d’une ordonnance de protection du juge aux affaires familiales (violences)**',
        legal: 'Art. 227-4-2 C.P. (définit et réprime)',
        materiel: '**UNE PERSONNE FAISANT L\'OBJET D\'UNE OU PLUSIEURS OBLIGATIONS OU INTERDICTIONS IMPOSÉES DANS UNE ORDONNANCE DE PROTECTION** / **UNE PERSONNE FAISANT L\'OBJET D\'UNE OU PLUSIEURS OBLIGATIONS OU INTERDICTIONS IMPOSÉES DANS UNE ORDONNANCE PROVISOIRE DE PROTECTION IMMÉDIATE** / **LA PERSONNE DOIT SE CONFORMER À L’ORDONNANCE DE PROTECTION**',
        moral: '**VOLONTÉ DE L’AUTEUR DE NE PAS SE CONFORMER À UNE OU PLUSIEURS DES OBLIGATIONS OU INTERDICTIONS IMPOSÉES PAR L’ORDONNANCE DE PROTECTION**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**Le défaut de notification de changement de domicile au créancier d’une pension (ordonnance de protection)**',
        legal: 'Art. 227-4-3 C.P. (définit et réprime)',
        materiel: '**UNE PERSONNE TENUE DE VERSER UNE CONTRIBUTION OU DES SUBSIDES** (au titre d’une ordonnance de protection, art. 515-9 C.civ.) / **UN DÉFAUT DE NOTIFICATION DE CHANGEMENT DE DOMICILE AU CRÉANCIER** (dans le délai d’UN MOIS à compter du changement)',
        moral: '**VOLONTÉ DE L’AUTEUR DE NE PAS INFORMER LE CRÉANCIER DE SON CHANGEMENT DE DOMICILE**',
        priorite: 'secours' as const,
        noteExamen: 'Piège : le délai d’un mois à compter du changement de domicile est un élément constitutif, pas une simple modalité.',
      },
      {
        infraction: '**La non-représentation d’enfant mineur**',
        legal: 'Art. 227-5 C.P. (définit et réprime)',
        materiel:
          '**LE DROIT DE RÉCLAMER LE MINEUR** / **LE REFUS DE REPRÉSENTER LE MINEUR**',
        moral: '**CONSCIENCE DE L’AUTEUR DE FAIRE ÉCHEC AUX DROITS DE CELUI QUI RÉCLAME LE MINEUR**',
        priorite: 'secours' as const,
        noteExamen: 'Piège : le refus doit être « indû » et le droit invoqué est le droit de réclamer l’enfant — plus large que le seul droit de visite.',
      },
      {
        infraction: '**Le défaut de notification de transfert de domicile d’enfant**',
        legal: 'Art. 227-6 C.P. (définit et réprime)',
        materiel: '**UN TRANSFERT DE DOMICILE** / **UNE ABSENCE DE NOTIFICATION DE CE TRANSFERT**',
        moral: '**VOLONTÉ DE L’AUTEUR DE NE PAS INFORMER LE TITULAIRE DU DROIT DE VISITE OU D’HÉBERGEMENT DE SON CHANGEMENT DE DOMICILE**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La soustraction d’enfant mineur par ascendant**',
        legal: 'Art. 227-7 C.P. (définit et réprime)',
        materiel: '**L’AUTEUR EST UN ASCENDANT DU MINEUR** / **UN ACTE DE SOUSTRACTION**',
        moral: '**CONSCIENCE DE L’AUTEUR DE SOUSTRAIRE LE MINEUR A L’AUTORITÉ DE CEUX AUXQUELS IL A ÉTÉ SOUMIS OU CONFIÉ**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La soustraction d’enfant mineur sans violence ni fraude (non-ascendant)**',
        legal: 'Art. 227-8 C.P. (définit et réprime)',
        materiel: '**L’AUTEUR N’EST PAS UN ASCENDANT DU MINEUR** / **UN ACTE DE SOUSTRACTION SANS FRAUDE NI VIOLENCE**',
        moral: '**CONSCIENCE DE L’AUTEUR DE SOUSTRAIRE LE MINEUR A L’AUTORITÉ DE CEUX AUXQUELS IL A ÉTÉ SOUMIS OU CONFIÉ**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La privation d’aliments ou de soins à mineur de quinze ans (mise en péril)**',
        legal: 'Art. 227-15 C.P. (définit et réprime)',
        materiel: '**UNE VICTIME MINEURE** / **LA QUALITÉ DE L’AUTEUR** (ascendant, personne exerçant l’autorité parentale ou ayant autorité sur le mineur, personne chargée de sa garde…) / **UNE PRIVATION D’ALIMENTS OU DE SOINS** / **LA COMPROMISSION DE LA SANTÉ DU MINEUR**',
        moral: '**CONSCIENCE DE L’AUTEUR QUE LES PRIVATIONS RISQUENT DE CAUSER UN DOMMAGE A L’ENFANT**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La soustraction d’un parent à ses obligations légales**',
        legal: 'Art. 227-17 C.P. (définit et réprime)',
        materiel: '**LES PERSONNES VISÉES PAR L’INFRACTION** (père ou mère d’un mineur de moins de 18 ans, sans condition d’âge pour le mineur, à l’exclusion des autres ascendants ou collatéraux) / **UNE SOUSTRACTION AUX OBLIGATIONS LÉGALES** / **DES CONSÉQUENCES ÉVENTUELLES POUR LE MINEUR** / **UNE ABSENCE DE MOTIF LÉGITIME** (se soustraire SANS MOTIF LÉGITIME)',
        moral: '**CONSCIENCE DE L’AUTEUR DE SE SOUSTRAIRE A SES OBLIGATIONS LÉGALES**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La provocation directe d’un mineur à l’usage illicite de stupéfiants**',
        legal: 'Art. 227-18 al. 1 C.P. (définit et réprime)',
        materiel: '**UN ACTE DE PROVOCATION DIRECTE** / **À COMMETTRE OU À SE RENDRE COMPLICE D’UNE INFRACTION EN MATIÈRE DE STUPÉFIANTS** / **ADRESSÉ À UN MINEUR**',
        moral: '**CONSCIENCE DE L’AUTEUR D’INCITER UN MINEUR À L\'USAGE OU AU TRAFIC DE STUPÉFIANTS**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : provocation directe d’un mineur à l’usage, même non suivie d’effet ; l’âge de la victime fait la qualification spéciale.',
      },
      {
        infraction: '**La provocation directe d’un mineur au trafic de stupéfiants**',
        legal: 'Art. 227-18-1 al. 1 C.P. (définit et réprime)',
        materiel: '**UN ACTE DE PROVOCATION DIRECTE** / **À COMMETTRE OU À SE RENDRE COMPLICE D’UNE INFRACTION EN MATIÈRE DE STUPÉFIANTS** / **ADRESSÉ À UN MINEUR**',
        moral: '**CONSCIENCE DE L’AUTEUR D’INCITER UN MINEUR À L\'USAGE OU AU TRAFIC DE STUPÉFIANTS**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : provocation directe d’un mineur à participer au trafic, à distinguer de la provocation à l’usage.',
      },
      {
        infraction: '**La provocation directe d’un mineur à la consommation excessive d’alcool**',
        legal: 'Art. 227-19 C.P. (prévoit et réprime)',
        materiel: '**UNE PROVOCATION DIRECTE** / **ADRESSÉE A UN MINEUR** / **À LA CONSOMMATION HABITUELLE OU EXCESSIVE DE BOISSONS ALCOOLIQUES**',
        moral: '**CONSCIENCE DE L’AUTEUR DE PROVOQUER UN MINEUR A LA CONSOMMATION HABITUELLE OU EXCESSIVE DE BOISSONS ALCOOLIQUES**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La provocation directe d’un mineur à commettre un crime ou un délit**',
        legal: 'Art. 227-21 al. 1 C.P. (prévoit et réprime)',
        materiel: '**UNE PROVOCATION DIRECTE** / **ADRESSÉE À UN MINEUR** / **À LA COMMISSION D’UN CRIME OU D’UN DÉLIT**',
        moral: '**CONSCIENCE DE L’AUTEUR DE PROVOQUER UN MINEUR À LA COMMISSION D’UN CRIME OU D’UN DÉLIT**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La corruption de mineur**',
        legal: 'Art. 227-22 al. 1 et 2 C.P. (prévoit et réprime)',
        materiel:
          '**UN AUTEUR DES FAITS** / **UNE VICTIME MINEURE** / **UN ACTE DE CORRUPTION** (favoriser ou tenter de favoriser la corruption du mineur ; organiser des réunions comportant des exhibitions ou des relations sexuelles auxquelles le mineur assiste ou participe)',
        moral: '**CONSCIENCE DE L’AUTEUR DE L’OBSCÉNITÉ DE SON ACTE ET DE L’ÂGE DE LA VICTIME** / **VOLONTÉ DE L’AUTEUR DE PERPÉTRER L’ACTE POUR CORROMPRE SA VICTIME**',
        priorite: 'freq' as const,
        noteExamen: 'Piège : favoriser ou tenter de favoriser la corruption d’un mineur, ou organiser des réunions avec exhibitions ou relations sexuelles auxquelles il assiste ou participe.',
      },
      {
        infraction: '**Les propositions sexuelles à un mineur de quinze ans par moyen électronique**',
        legal: 'Art. 227-22-1 C.P. (prévoit et réprime)',
        materiel: '**UN AUTEUR MAJEUR** / **DES PROPOSITIONS SEXUELLES PAR UN MOYEN DE COMMUNICATION ÉLECTRONIQUE** (PROPOSITIONS SEXUELLES EXPLICITES ; SUIVIES D’UNE RENCONTRE, elles relèvent de la forme aggravée — al. 2) / **UNE VICTIME MINEURE DE QUINZE ANS OU SE PRÉSENTANT COMME TELLE**',
        moral:
          '**VOLONTÉ DE FAIRE DES PROPOSITIONS SEXUELLES VIA UN MOYEN DE COMMUNICATION ÉLECTRONIQUE À UN MINEUR DE QUINZE ANS** (sait ou suppose la minorité)',
        priorite: 'freq' as const,
        noteExamen: 'Piège : majeur, propositions sexuelles par moyen de communication électronique à un mineur de 15 ans ou à une personne se présentant comme telle.',
      },
      {
        infraction: '**La captation, la détention ou la diffusion d’images à caractère pornographique de mineurs**',
        legal: 'Art. 227-23 C.P. — plusieurs figures (à l’al. 1 notamment : prévoit et réprime la captation en vue de diffusion)',
        materiel: '**UNE IMAGE OU UNE REPRÉSENTATION À CARACTÈRE PORNOGRAPHIQUE D’UN MINEUR** / **UNE EXPLOITATION DE L’IMAGE OU DE LA REPRÉSENTATION** (fixer, enregistrer ou transmettre en vue de la diffusion ; offrir, rendre disponible, diffuser, importer, exporter ; CONSULTER habituellement ou contre paiement, ACQUÉRIR ou DÉTENIR)',
        moral: '**CONSCIENCE DE L’AUTEUR QUE L’IMAGE OU LA REPRÉSENTATION EST CONTRAIRE AUX BONNES MŒURS**',
        priorite: 'secours' as const,
        noteExamen: 'Piège : depuis la loi du 21 avril 2021, la détention et la consultation habituelle ou payante sont punies de 5 ans / 75 000 €, comme la fabrication en vue de diffusion — l’ancien quantum de 2 ans / 30 000 € n’existe plus.',
      },
      {
        infraction:
          '**La diffusion d’un message à caractère violent, terroriste, pornographique ou dangereux susceptible d’être vu par un mineur**',
        legal: 'Art. 227-24 al. 1 C.P. (prévoit et réprime)',
        materiel: '**UN MESSAGE À CARACTÈRE VIOLENT, INCITANT AU TERRORISME, PORNOGRAPHIQUE OU INCITANT À UN JEU DANGEREUX** / **LES ACTES INCRIMINÉS** (FABRIQUER, TRANSPORTER, DIFFUSER OU FAIRE COMMERCE) / **UN MINEUR DESTINATAIRE DU MESSAGE**',
        moral: '**CONSCIENCE DE L’AUTEUR DE LA POSSIBLE DIFFUSION À DES MINEURS**',
        priorite: 'secours' as const,
      },
      {
        infraction: '**La provocation à la pédopornographie**',
        legal: 'Art. 227-28-3 C.P. (prévoit et réprime)',
        materiel: '**UN ACTE DE PROVOCATION** (OFFRES, PROMESSES, dons, présents ou avantages quelconques) / **À COMMETTRE UN CRIME OU UN DÉLIT À L’ENCONTRE D’UN MINEUR** / **ABSENCE DE RÉALISATION DU CRIME OU DU DÉLIT** (infraction provoquée NI COMMISE NI TENTÉE)',
        moral: '**VOLONTÉ DE L’AUTEUR DE FAIRE COMMETTRE À UN TIERS UN CRIME OU UN DÉLIT À L’ENCONTRE D’UN MINEUR**',
        priorite: 'secours' as const,
        noteExamen: 'Piège : l’infraction provoquée ne doit avoir été ni commise ni tentée — sinon, c’est la complicité qui s’applique.',
      },
      {
        infraction: '**Les atteintes sexuelles sur mineur de quinze ans par un majeur**',
        legal: 'Art. 227-25 C.P. (prévoit et réprime) / Art. 227-27-2-1 C.P. (atteinte incestueuse)',
        materiel:
          '**UNE ATTEINTE SEXUELLE** (sans violence, contrainte, menace ni surprise ; hors viol et agressions sexuelles) / **UN AUTEUR MAJEUR** (sous-point : si la différence d’âge est d’au moins cinq ans, les faits sont exclus du champ d’application de l’art. 227-25 et relèvent de la qualification de viol ou d’agression sexuelle) / **UNE VICTIME MINEURE DE QUINZE ANS**',
        moral: '**CONSCIENCE DE L’ACTE ACCOMPLI** (auteur conscient de l’âge réel de la victime)',
        priorite: 'freq' as const,
        noteExamen: 'Piège : atteinte sexuelle sans violence, contrainte, menace ni surprise, par un majeur sur un mineur de 15 ans ; avec ces moyens, basculer vers viol ou agression sexuelle.',
      },
      {
        infraction:
          '**Les atteintes sexuelles sur mineur de plus de quinze ans avec abus d’autorité**',
        legal: 'Art. 227-27 C.P. (prévoit et réprime)',
        materiel: '**UNE ATTEINTE SEXUELLE** / **UN AUTEUR MAJEUR** / **UNE VICTIME MINEURE DE PLUS DE QUINZE ANS**',
        moral: '**CONSCIENCE DE L’AUTEUR DE L’ACTE ACCOMPLI**',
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
          '**L’ACQUISITION, LA CESSION OU LA DÉTENTION** (acquisition : achat, don ou legs ; détention : maîtrise de fait, mainmise matérielle, au domicile ou lieu assimilé, sans être forcément propriétaire) / **LES ARMES OU LES MUNITIONS CONCERNÉES** (matériels de guerre, armes, éléments d’arme ou munitions des catégories A ou B) / **L’ABSENCE D’AUTORISATION** (l’autorisation est une dérogation, le principe est l’interdiction — notamment L. 2332-1 C.DÉF. et L. 312-1 à L. 312-4, L. 312-4-3, L. 314-2, L. 314-3 C.S.I.)',
        moral: '**VOLONTÉ DE DÉTENIR UNE ARME** / **CONSCIENCE DE NE PAS ÊTRE EN POSSESSION DE L’AUTORISATION CORRESPONDANTE**',
        priorite: 'core' as const,
        noteExamen:
          'Piège : la détention est une maîtrise de fait, pas forcément la propriété ; et une autorisation de détention n’autorise ni le port ni le transport, qui relèvent des fiches suivantes.',
      },
      {
        infraction: '**Le port ou le transport sans autorisation ou sans motif légitime (catégories A ou B)**',
        legal: 'Art. 222-54 C.P. (prévoit et réprime — v. al. 1 à 3)',
        materiel: '**LE PORT OU LE TRANSPORT DES MATÉRIELS DE GUERRE, D’ARMES, DE MUNITIONS OU D’ÉLÉMENTS CONSTITUTIFS D’ARMES DE CATÉGORIE A OU B** / **L’INTERDICTION DU PORT OU DU TRANSPORT HORS DU DOMICILE** / **LES DÉROGATIONS À L’INTERDICTION ABSOLUE DE PORT OU DE TRANSPORT**',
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
        materiel: '**LE PORT OU LE TRANSPORT D\'ARMES, DE MUNITIONS OU DE LEURS ÉLÉMENTS DE CATÉGORIE C OU D** (À L’EXCEPTION DE CEUX QUI PRÉSENTENT UNE FAIBLE DANGEROSITÉ ET FIGURENT SUR UNE LISTE FIXÉE PAR ARRÊTÉ) / **L\'INTERDICTION DU PORT OU DU TRANSPORT HORS DU DOMICILE** / **LES DÉROGATIONS A L\'INTERDICTION ABSOLUE DE PORT OU DE TRANSPORT**',
        moral:
          '**VOLONTÉ DE PORTER OU TRANSPORTER UNE ARME EN DEHORS DE SON DOMICILE** / **CONSCIENCE DE PORTER OU TRANSPORTER UNE ARME SANS MOTIF LÉGITIME**',
        priorite: 'freq' as const,
        noteExamen:
          'Piège : acquisition et détention libres en catégorie D ne veulent pas dire port libre ; hors domicile, le motif légitime est exigé pour C et D listés, couteaux compris, sauf faible dangerosité listée.',
      },
    ],
  },
];
