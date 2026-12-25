/** F01 — Partie 1 : atteintes aux personnes (synthèse : vie, violences, agressions sexuelles, menaces, atteintes routières, images de violence). */
export const recapSectionF01P1 = {
  id: 'f01-p1',
  fascicule: 'F01',
  fasciculePart: 'Partie 1',
  groupTitle: 'Atteintes aux personnes (partie 1)',
  headerClass: 'bg-ij-danger/10 text-ij-danger',
  rows: [
    {
      infraction: '**Le meurtre**',
      legal: 'Art. 221-1 C.P.',
      materiel:
        '**UN ACTE POSITIF DE VIOLENCE** / **SUR LA PERSONNE D\'AUTRUI** / **UN LIEN DE CAUSALITÉ ENTRE L\'ACTE ET LE DÉCÈS DE LA VICTIME**',
      moral: '**UNE INTENTION HOMICIDE**',
      priorite: 'core',
      noteExamen: 'Socle programme — citez la définition au mot près.',
    },
    {
      infraction:
        '**Le meurtre avec préméditation (qualification usuelle « assassinat », art. 221-3 C.P.)**',
      legal:
        'Art. 221-3 C.P. — qualification du meurtre aggravé par la préméditation (art. 132-72 C.P.), distinct du meurtre simple',
      materiel: '**MÊMES ÉLÉMENTS QUE LE MEURTRE** / **PRÉMÉDITATION**',
      moral: '**UNE INTENTION HOMICIDE**',
      priorite: 'core',
      noteExamen: 'Qualification aggravée du meurtre : citez la préméditation et le lien avec le meurtre simple.',
    },
    {
      infraction: '**L\'empoisonnement**',
      legal: 'Art. 221-5 C.P.',
      materiel:
        '**UN ACTE D\'EMPLOI OU D\'ADMINISTRATION** / **SUR LA PERSONNE D\'AUTRUI** / **SUBSTANCES DE NATURE À ENTRAÎNER LA MORT**',
      moral:
        '**CONNAISSANCE DE LA NATURE MORTELLE DE LA SUBSTANCE EMPLOYÉE** / **INTENTION DE DONNER LA MORT**',
      priorite: 'secours',
        noteExamen: 'Piège : infraction formelle — elle est consommée dès l’emploi ou l’administration de substances de nature à entraîner la mort, même si la victime survit.',
    },
    {
      infraction: '**L\'homicide involontaire**',
      legal: 'Art. 221-6 C.P.',
      materiel:
        '**UN ACTE INVOLONTAIRE : LA FAUTE** / **UN LIEN DE CAUSALITÉ** / **SUR LA PERSONNE D\'AUTRUI** / **UN DOMMAGE**',
      moral: '**L’ÉLÉMENT MORAL N’EST PAS REQUIS POUR LES INFRACTIONS NON INTENTIONNELLES** — toutefois, il est nécessaire d’établir que l’auteur a adopté un comportement risqué en toute connaissance de cause, sans vouloir pour autant que le résultat se réalise.',
      priorite: 'freq',
      noteExamen: 'Piège : pas d’intention homicide ; tout se joue sur la faute (imprudence, négligence, manquement) et le lien de causalité avec le décès.',
    },
    {
      infraction: '**Les violences ayant entraîné la mort sans intention de la donner**',
      legal: 'Art. 222-7 C.P.',
      materiel: '**UN ACTE POSITIF** / **SUR LA PERSONNE D\'AUTRUI** / **UN RÉSULTAT DOMMAGEABLE : LE DÉCÈS**',
      moral: '**CONSCIENCE DE COMMETTRE UN ACTE QUI VA AFFECTER L\'INTÉGRITÉ PHYSIQUE ET/OU PSYCHIQUE D\'AUTRUI**',
      priorite: 'freq',
      noteExamen: 'Piège : violences volontaires, mort sans intention de la donner, lien de causalité ; à distinguer du meurtre, où l’intention homicide est exigée.',
    },
    {
      infraction: '**Les violences ayant entraîné une mutilation ou infirmité permanente**',
      legal: 'Art. 222-9 C.P.',
      materiel:
        '**UN ACTE POSITIF** / **SUR LA PERSONNE D\'AUTRUI** / **UN RÉSULTAT DOMMAGEABLE : MUTILATION OU INFIRMITÉ PERMANENTE**',
      moral:
        '**CONSCIENCE DE COMMETTRE UN ACTE QUI VA AFFECTER L\'INTÉGRITÉ PHYSIQUE ET/OU PSYCHIQUE D\'AUTRUI**',
      priorite: 'freq',
      noteExamen: 'Piège : le résultat (mutilation ou infirmité permanente) commande la qualification ; l’intention de violenter suffit, pas l’intention du résultat.',
    },
    {
      infraction: '**Les violences ayant entraîné une ITT supérieure à 8 jours**',
      legal: 'Art. 222-11 C.P.',
      materiel:
        '**UN ACTE POSITIF** / **SUR LA PERSONNE D\'AUTRUI** / **UN RÉSULTAT DOMMAGEABLE**',
      moral:
        '**CONSCIENCE DE COMMETTRE UN ACTE QUI VA AFFECTER L\'INTÉGRITÉ PHYSIQUE ET/OU PSYCHIQUE D\'AUTRUI**',
      priorite: 'core',
      noteExamen: 'Très fréquent — maîtrisez le seuil ITT et le quantum.',
    },
    {
      infraction: '**Les violences ayant entraîné une ITT ≤ 8 jours ou sans ITT**',
      legal: 'Art. R.624-1 C.P. (sans ITT) / Art. R.625-1 C.P. (ITT ≤ 8 j) / Art. 222-13 C.P. (circonstances aggravantes)',
      materiel:
        '**UN ACTE POSITIF** / **SUR LA PERSONNE D\'AUTRUI** / **UN RÉSULTAT DOMMAGEABLE : ITT ≤ 8 JOURS OU SANS ITT**',
      moral:
        '**CONSCIENCE DE COMMETTRE UN ACTE QUI VA AFFECTER L\'INTÉGRITÉ PHYSIQUE ET/OU PSYCHIQUE D\'AUTRUI**',
      priorite: 'freq',
      noteExamen: 'Piège : seuil d’ITT et circonstances aggravantes font basculer entre contravention et délit ; toujours vérifier la qualité de la victime et le moyen employé.',
    },
    {
      infraction: '**Les violences habituelles sur conjoint ou concubin**',
      legal: 'Art. 222-14 al. 6 C.P. (définit ; répression al. 2 à 5)',
      materiel:
        '**UN ACTE POSITIF** / **DES VIOLENCES HABITUELLES** / **UN LIEN PARTICULIER ENTRE LA VICTIME ET L\'AUTEUR** / **UN RÉSULTAT DOMMAGEABLE**',
      moral:
        '**CONSCIENCE DE COMMETTRE UN ACTE QUI VA AFFECTER L\'INTÉGRITÉ PHYSIQUE ET/OU PSYCHIQUE D\'AUTRUI**',
      priorite: 'freq',
      noteExamen: 'Rupture conventionnelle ou PACS : attention aux qualifications voisines.',
    },
    {
      infraction: '**L\'administration de substances nuisibles**',
      legal: 'Art. 222-15 C.P.',
      materiel: '**ADMINISTRATION DE SUBSTANCES** / **UNE ATTEINTE À LA PERSONNE**',
      moral:
        '**LA CONNAISSANCE DU CARACTÈRE NUISIBLE DE LA SUBSTANCE** / **L\'INTENTION DE NUIRE À LA SANTÉ PHYSIQUE OU PSYCHIQUE DE LA PERSONNE**',
      priorite: 'secours',
        noteExamen: 'Piège : pas de peine propre — les peines sont celles des violences (art. 222-7 à 222-14-1) selon le résultat causé.',
    },
    {
      infraction: '**Le viol**',
      legal: 'Art. 222-23 C.P. (définit et réprime : 15 ans)',
      materiel:
        '**UN ACTE DE PÉNÉTRATION SEXUELLE** / **OU UN ACTE BUCCO-GÉNITAL OU BUCCO-ANAL** / **COMMIS SUR LA PERSONNE DE LA VICTIME OU SUR LA PERSONNE DE L\'AUTEUR** / **UNE VICTIME** / **UNE ABSENCE DE CONSENTEMENT**',
      moral:
        '**CONNAISSANCE DE L\'AUTEUR DE L\'ABSENCE DE CONSENTEMENT** / **VOLONTÉ DE L\'AUTEUR D\'IMPOSER UN ACTE DE NATURE SEXUELLE**',
      priorite: 'core',
      noteExamen: 'Définition intégrale + absent consentement ; articulation mineurs : 222-23-1, 227-25, 227-27.',
    },
    {
      infraction: '**L\'agression sexuelle (autre que le viol)**',
      legal: 'Art. 222-22 C.P. — Art. 222-27 C.P.',
      materiel:
        '**UN ACTE DE NATURE SEXUELLE AUTRE QU\'UNE PÉNÉTRATION OU QU\'UN ACTE BUCCO-GÉNITAL OU BUCCO-ANAL** / **COMMIS SUR LA PERSONNE DE LA VICTIME OU SUR LA PERSONNE DE L\'AUTEUR** / **UNE VICTIME** / **UNE ABSENCE DE CONSENTEMENT**',
      moral:
        '**CONNAISSANCE DE L\'AUTEUR DE L\'ABSENCE DE CONSENTEMENT** / **VOLONTÉ DE L\'AUTEUR D\'IMPOSER UN ACTE IMMORAL OU OBSCÈNE**',
      priorite: 'core',
      noteExamen: 'Pas de pénétration : VCMS ; attention aux incriminations spécialisées mineurs / vulnérabilité.',
    },
    {
      infraction:
        '**Les agressions sexuelles imposées à un mineur de 15 ans par violence, contrainte, menace ou surprise**',
      legal: 'Art. 222-22 C.P. (définition) — Art. 222-29-1 C.P. (prévoit et réprime : 10 ans / 150 000 €)',
      materiel:
        '**UN ACTE DE NATURE SEXUELLE AUTRE QU\'UNE PÉNÉTRATION OU QU\'UN ACTE BUCCO-GÉNITAL OU BUCCO-ANAL** / **UNE VICTIME MINEURE DE MOINS DE 15 ANS** / **L\'ABSENCE DE CONSENTEMENT**',
      moral:
        '**CONSCIENCE DE L\'AUTEUR DE COMMETTRE UN ACTE IMMORAL OU OBSCÈNE CONTRE LE GRÉ DE LA VICTIME** / **LA CONNAISSANCE DE L\'ÂGE INFÉRIEUR À QUINZE ANS DE LA VICTIME**',
      priorite: 'freq',
      noteExamen: 'Piège : pas de pénétration, sinon viol ; violence, contrainte, menace ou surprise et minorité de 15 ans se cumulent.',
    },
    {
      infraction: '**L\'exhibition sexuelle**',
      legal: 'Art. 222-32 C.P.',
      materiel: '**UN ACTE MATÉRIEL IMPUDIQUE** / **LA PUBLICITÉ DE L\'ACTE**',
      moral: '**CONSCIENCE DE L\'IMPUDICITÉ DE L\'ACTE**',
      priorite: 'freq',
      noteExamen: 'Piège : exhibition imposée à la vue d’autrui dans un lieu accessible aux regards du public ; un lieu privé sans public visé ne suffit pas.',
    },
    {
      infraction: '**Le harcèlement sexuel**',
      legal: 'Art. 222-33 C.P.',
      materiel:
        '**HARCÈLEMENT SEXUEL EXIGEANT DES ACTES RÉPÉTÉS** / **OU HARCÈLEMENT SEXUEL RÉSULTANT DE LA COMMISSION D\'UN ACTE UNIQUE**',
      moral: '**CONSCIENCE DE L’AUTEUR DE SE LIVRER À UN ACTE DE HARCÈLEMENT** / **VOLONTÉ POUR L’AUTEUR D’OBTENIR UN ACTE DE NATURE SEXUELLE**',
      priorite: 'freq',
      noteExamen: 'Piège : propos ou comportements à connotation sexuelle ou sexiste répétés, ou pression grave même non répétée en vue d’obtenir un acte de nature sexuelle.',
    },
    {
      infraction: '**Les menaces de commettre un crime ou un délit contre les personnes — sans condition**',
      legal: 'Art. 222-17 al. 1 C.P.',
      materiel:
        '**MENACE D\'UN CRIME OU DÉLIT DONT LA TENTATIVE EST PUNISSABLE** / **DIRIGÉE CONTRE UNE PERSONNE** / **UN MOYEN DÉTERMINÉ**',
      moral: '**CONSCIENCE D\'EXERCER UNE PRESSION SUR LA VICTIME**',
      priorite: 'freq',
      noteExamen: 'Piège : menace réitérée ou matérialisée par un écrit, une image ou un objet ; avec condition, c’est l’article suivant.',
    },
    {
      infraction: '**Les menaces de mort — sans condition**',
      legal: 'Art. 222-17 al. 2 C.P.',
      materiel: '**MENACE D’UN CRIME OU DÉLIT DONT LA TENTATIVE EST PUNISSABLE — ici, MENACE DE MORT** / **DIRIGÉE CONTRE UNE PERSONNE** / **UN MOYEN DÉTERMINÉ** (menace réitérée ou matérialisée par un écrit, une image ou tout autre objet)',
      moral: '**CONSCIENCE D\'EXERCER UNE PRESSION SUR LA VICTIME**',
      priorite: 'freq',
      noteExamen: 'Piège : menace de mort réitérée ou matérialisée ; la condition éventuelle change d’article, pas seulement la peine.',
    },
    {
      infraction: '**Les menaces de crime ou délit contre les personnes — avec condition**',
      legal: 'Art. 222-18 al. 1 C.P.',
      materiel:
        '**MENACE DE TOUT CRIME OU DÉLIT CONTRE LES PERSONNES** / **DIRIGÉE CONTRE UNE PERSONNE** / **UN MOYEN INDÉTERMINÉ** / **ORDRE DE REMPLIR UNE CONDITION**',
      moral:
        '**CONSCIENCE D\'EXERCER UNE PRESSION SUR LA VICTIME EN VUE DE LA CONTRAINDRE À FAIRE OU NE PAS FAIRE UN ACTE DÉTERMINÉ**',
      priorite: 'secours',
        noteExamen: 'Piège : sans l’ordre de remplir une condition, ce n’est pas l’art. 222-18 mais l’art. 222-17 (menace sans condition).',
    },
    {
      infraction: '**Les menaces de mort — avec condition**',
      legal: 'Art. 222-18 al. 2 C.P.',
      materiel: '**MENACE DE TOUT CRIME OU DÉLIT CONTRE LES PERSONNES — ici, MENACE DE MORT** / **DIRIGÉE CONTRE UNE PERSONNE** / **UN MOYEN INDÉTERMINÉ** / **ORDRE DE REMPLIR UNE CONDITION**',
      moral:
        '**CONSCIENCE D\'EXERCER UNE PRESSION SUR LA VICTIME EN VUE DE LA CONTRAINDRE À FAIRE OU NE PAS FAIRE UN ACTE DÉTERMINÉ**',
      priorite: 'secours',
        noteExamen: 'Piège : la condition est l’élément qui fait basculer de l’art. 222-17 al. 2 (3 ans) à l’art. 222-18 al. 2 (5 ans).',
    },
    {
      infraction: '**Les blessures involontaires — ITT > 3 mois**',
      legal: 'Art. 222-19 C.P.',
      materiel:
        '**UN ACTE INVOLONTAIRE : LA FAUTE** / **UN LIEN DE CAUSALITÉ** / **SUR LA PERSONNE D\'AUTRUI** / **UN DOMMAGE : ITT > 3 MOIS**',
      moral: '**L’ÉLÉMENT MORAL N’EST PAS REQUIS POUR LES INFRACTIONS NON INTENTIONNELLES** — toutefois, il est nécessaire d’établir que l’auteur a adopté un comportement risqué en toute connaissance de cause, sans vouloir pour autant que le résultat se réalise.',
      priorite: 'freq',
      noteExamen: 'Piège : faute involontaire et ITT supérieure à 3 mois ; la violation manifestement délibérée relève d’un texte distinct à ITT moindre.',
    },
    {
      infraction: '**Les blessures involontaires — ITT ≤ 3 mois (contraventions)**',
      legal: 'Art. R.625-2 C.P.',
      materiel:
        '**UN ACTE INVOLONTAIRE : LA FAUTE** / **UN LIEN DE CAUSALITÉ** / **SUR LA PERSONNE D\'AUTRUI** / **UN DOMMAGE : ITT ≤ 3 MOIS**',
      moral: '**L’ÉLÉMENT MORAL N’EST PAS REQUIS POUR LES INFRACTIONS NON INTENTIONNELLES** — toutefois, il est nécessaire d’établir que l’auteur a adopté un comportement risqué en toute connaissance de cause, sans vouloir pour autant que le résultat se réalise.',
      priorite: 'freq',
      noteExamen: 'Piège : ITT de 3 mois au plus et faute simple ; violation manifestement délibérée = délit, même à ITT égale.',
    },
    {
      infraction: '**Les atteintes involontaires par violation manifestement délibérée d\'une obligation de sécurité ou de prudence — ITT ≤ 3 mois**',
      legal: 'Art. 222-20 C.P.',
      materiel:
        '**EXISTENCE D\'UNE OBLIGATION PARTICULIÈRE DE PRUDENCE OU DE SÉCURITÉ** / **CONNAISSANCE DE CETTE OBLIGATION PAR LA PERSONNE** / **UNE VOLONTÉ DE NE PAS RESPECTER L\'OBLIGATION** / **UN DOMMAGE**',
      moral: '**VIOLATION MANIFESTEMENT DÉLIBÉRÉE**',
      priorite: 'freq',
      noteExamen: 'Distinguer la faute simple (R.625-2) de la violation manifestement délibérée (222-20) : le seuil ITT est identique mais la qualification monte en délit.',
    },
    {
      infraction: '**Les tortures et actes de barbarie**',
      legal: 'Art. 222-1 C.P.',
      materiel:
        '**DES ACTES DE TORTURE ET DE BARBARIE** / **UNE SOUFFRANCE INFLIGÉE** / **SUR LA PERSONNE D\'AUTRUI**',
      moral:
        '**INTENTION COUPABLE** / **VOLONTÉ DE CAUSER UNE SOUFFRANCE**',
      priorite: 'core',
      noteExamen: 'Piège : actes d’une gravité exceptionnelle dépassant de simples violences ; la volonté de soumettre la victime à ces actes est au centre.',
    },
    {
      infraction: '**Les violences habituelles sur mineur de 15 ans ou personne vulnérable**',
      legal: 'Art. 222-14 C.P.',
      materiel:
        '**UN ACTE POSITIF** / **DES VIOLENCES HABITUELLES** / **UNE VICTIME PARTICULIÈRE** / **UN RÉSULTAT DOMMAGEABLE**',
      moral:
        '**CONSCIENCE DE COMMETTRE UN ACTE QUI VA AFFECTER L\'INTÉGRITÉ PHYSIQUE ET/OU PSYCHIQUE D\'AUTRUI**',
      priorite: 'core',
      noteExamen: 'Piège : habitude, qualité de la victime et résultat selon l’ITT ; un fait isolé relève des violences simples ou aggravées, pas de l’habitude.',
    },
    {
      infraction:
        '**Les violences avec arme sur dépositaire d\'autorité publique, sapeur-pompier ou agent de transport public**',
      legal: 'Art. 222-14-1 C.P. (définit et réprime : délit 10 ans / 150 000 € si ITT ≤ 8 j ; crime au-delà selon le résultat)',
      materiel:
        '**UNE COMMISSION EN BANDE ORGANISÉE OU AVEC GUET-APENS** / **DES VIOLENCES COMMISES AVEC USAGE OU MENACE D\'UNE ARME** / **UNE VICTIME PARTICULIÈRE** / **UN CONTEXTE** / **UN RÉSULTAT DOMMAGEABLE**',
      moral:
        '**CONSCIENCE DE COMMETTRE UN ACTE QUI VA AFFECTER L\'INTÉGRITÉ PHYSIQUE ET/OU PSYCHIQUE D\'AUTRUI** / **VOLONTÉ DE COMMETTRE DES VIOLENCES SUR UNE PERSONNE DONT LA QUALITÉ EST DÉTERMINÉE**',
      priorite: 'core',
      noteExamen: 'Piège : arme, qualité de la victime et résultat (ITT, mutilation, mort) se cumulent et font monter la qualification jusqu’au crime.',
    },
    {
      infraction: '**La participation à un groupement violent**',
      legal: 'Art. 222-14-2 C.P.',
      materiel:
        '**LE FAIT DE PARTICIPER À UN GROUPEMENT, MÊME FORMÉ DE FAÇON TEMPORAIRE** / **EN VUE DE LA PRÉPARATION CARACTÉRISÉE PAR UN OU PLUSIEURS FAITS MATÉRIELS** / **DE VIOLENCES VOLONTAIRES CONTRE LES PERSONNES OU DE DESTRUCTIONS OU DÉGRADATIONS DE BIENS**',
      moral:
        '**L\'AUTEUR PARTICIPE SCIEMMENT AU GROUPEMENT** / **L\'AUTEUR A CONNAISSANCE DES FAITS DE PRÉPARATION DE VIOLENCES OU DE DESTRUCTIONS**',
      priorite: 'freq',
      noteExamen: 'Piège : participation sciemment à un groupement, même formé temporairement, en vue de violences volontaires ou de destructions ; pas besoin d’avoir soi-même frappé.',
    },
    {
      infraction:
        '**Les violences sur forces de sécurité intérieure ou élus locaux (ITT ≤ 8 j ou sans ITT)**',
      legal: 'Art. 222-14-5 C.P.',
      materiel:
        '**UN ACTE POSITIF** / **UNE VICTIME PARTICULIÈRE** / **UN CONTEXTE** / **UN RÉSULTAT DOMMAGEABLE**',
      moral:
        '**CONSCIENCE DE COMMETTRE UN ACTE QUI VA AFFECTER L\'INTÉGRITÉ PHYSIQUE ET/OU PSYCHIQUE D\'AUTRUI** / **VOLONTÉ DE COMMETTRE DES VIOLENCES SUR UNE PERSONNE DONT LA QUALITÉ EST DÉTERMINÉE**',
      priorite: 'freq',
      noteExamen: 'Piège : qualité de la victime et ITT de 8 jours au plus ou sans ITT ; au-delà, d’autres qualifications prennent le relais.',
    },
    {
      infraction: '**L\'embuscade**',
      legal: 'Art. 222-15-1 C.P.',
      materiel: '**UNE INFRACTION PRÉPARÉE** / **UNE VICTIME PARTICULIÈRE**',
      moral: '**UNE MATÉRIALISATION DE LA VOLONTÉ D\'AGIR**',
      priorite: 'secours',
    },
    {
      infraction: '**Les appels et messages malveillants / agressions sonores (trouble de la tranquillité)**',
      legal: 'Art. 222-16 C.P.',
      materiel:
        '**DES APPELS TÉLÉPHONIQUES, DES ENVOIS DE MESSAGES ÉMIS PAR LA VOIE DES COMMUNICATIONS ÉLECTRONIQUES** / **UN CARACTÈRE MALVEILLANT** / **UNE RÉITÉRATION** / **AGRESSIONS SONORES**',
      moral:
        '**LA MALVEILLANCE** / **VOLONTÉ DE TROUBLER LA TRANQUILLITÉ D\'AUTRUI**',
      priorite: 'secours',
        noteExamen: 'Piège : les appels et messages exigent la réitération ; les agressions sonores, non.',
    },
    {
      infraction: '**L\'homicide routier**',
      legal: 'Art. 221-18 C.P. (loi n° 2025-622 du 09/07/2025)',
      materiel:
        '**UN CONDUCTEUR DE VÉHICULE TERRESTRE À MOTEUR** / **UN ACTE FAUTIF ACCOMPAGNÉ D\'UN COMPORTEMENT DANGEREUX** (liste 1° à 10° de l\'art. 221-18 : violation manifestement délibérée, alcool, stupéfiants, substances psychoactives, défaut de permis, excès de vitesse ≥ 30 km/h, fuite, téléphone tenu en main ou dispositif sonore à l\'oreille, refus d\'obtempérer, rodéo) / **UN LIEN DE CAUSALITÉ** / **UN DOMMAGE : LA MORT D\'AUTRUI**',
      moral: '**L’ÉLÉMENT MORAL N’EST PAS REQUIS POUR LES INFRACTIONS NON INTENTIONNELLES** — toutefois, il est nécessaire d’établir que l’auteur a adopté un comportement risqué en toute connaissance de cause, sans vouloir pour autant que le résultat se réalise.',
      priorite: 'core',
      alsoInFascicules: ['F03'],
      noteExamen: 'Piège : conducteur de véhicule terrestre à moteur, circonstance de violence routière et mort sans intention de la donner ; sans cette circonstance, homicide involontaire de droit commun.',
    },
    {
      infraction: '**Les blessures routières — ITT > 3 mois**',
      legal: 'Art. 221-19 C.P. (loi n° 2025-622)',
      materiel: '**UN CONDUCTEUR DE VÉHICULE TERRESTRE À MOTEUR** / **UN ACTE FAUTIF ACCOMPAGNÉ D’UN COMPORTEMENT DANGEREUX** / **UN LIEN DE CAUSALITÉ** / **UN DOMMAGE : UNE I.T.T. > À TROIS MOIS À AUTRUI**',
      moral: '**L’ÉLÉMENT MORAL N’EST PAS REQUIS POUR LES INFRACTIONS NON INTENTIONNELLES** — toutefois, il est nécessaire d’établir que l’auteur a adopté un comportement risqué en toute connaissance de cause, sans vouloir pour autant que le résultat se réalise.',
      priorite: 'freq',
      alsoInFascicules: ['F03'],
      noteExamen: 'Piège : circonstance de violence routière et ITT supérieure à 3 mois ; vérifier d’abord la circonstance, ensuite le seuil d’ITT.',
    },
    {
      infraction: '**Les blessures routières — ITT ≤ 3 mois**',
      legal: 'Art. 221-20 C.P. (loi n° 2025-622)',
      materiel: '**UN CONDUCTEUR DE VÉHICULE TERRESTRE À MOTEUR** / **UN ACTE FAUTIF ACCOMPAGNÉ D’UN COMPORTEMENT DANGEREUX** / **UN LIEN DE CAUSALITÉ** / **UN DOMMAGE : UNE I.T.T. ≤ À TROIS MOIS À AUTRUI**',
      moral: '**L’ÉLÉMENT MORAL N’EST PAS REQUIS POUR LES INFRACTIONS NON INTENTIONNELLES** — toutefois, il est nécessaire d’établir que l’auteur a adopté un comportement risqué en toute connaissance de cause, sans vouloir pour autant que le résultat se réalise.',
      alsoInFascicules: ['F03'],
      priorite: 'freq',
      noteExamen: 'Piège : même seuil d’ITT que les blessures involontaires, mais la circonstance de violence routière change la qualification ; vérifier l’article selon le résultat.',
    },
    {
      infraction:
        '**Les atteintes involontaires à l\'intégrité par conducteur de VTM — ITT ≤ 3 mois (sans violence routière)**',
      legal: 'Art. 222-20-1 C.P.',
      materiel:
        '**UN ACTE INVOLONTAIRE : LA FAUTE** / **UN LIEN DE CAUSALITÉ** / **SUR LA PERSONNE D\'AUTRUI** / **UN DOMMAGE**',
      moral:
        '**L’ÉLÉMENT MORAL N’EST PAS REQUIS POUR LES INFRACTIONS NON INTENTIONNELLES** — toutefois, il est nécessaire d’établir que l’auteur a adopté un comportement risqué en toute connaissance de cause, sans vouloir pour autant que le résultat se réalise.',
      priorite: 'freq',
      alsoInFascicules: ['F03'],
      noteExamen: 'Piège : conducteur de véhicule terrestre à moteur sans circonstance de violence routière ; avec cette circonstance, basculer vers les blessures routières.',
    },
    {
      infraction: '**Le viol commis par un majeur sur un mineur de 15 ans**',
      legal: 'Art. 222-23-1 C.P. (définition) — Art. 222-23-3 C.P. (répression)',
      materiel:
        '**UN ACTE DE PÉNÉTRATION SEXUELLE OU UN ACTE BUCCO-GÉNITAL OU BUCCO-ANAL** / **COMMIS SUR LA PERSONNE DE LA VICTIME OU SUR LA PERSONNE DE L\'AUTEUR** / **UN AUTEUR MAJEUR** / **UNE VICTIME MINEURE DE MOINS DE 15 ANS** / **UNE DIFFÉRENCE D\'ÂGE D\'AU MOINS CINQ ANS, SAUF CONTREPARTIE**',
      moral:
        '**CONNAISSANCE DE L\'ÂGE INFÉRIEUR À QUINZE ANS DE LA VICTIME** / **VOLONTÉ DE L\'AUTEUR D\'IMPOSER UN ACTE DE NATURE SEXUELLE**',
      priorite: 'freq',
      noteExamen: 'Piège : qualité d’auteur majeur et victime de moins de 15 ans au centre ; ne pas confondre avec les atteintes sexuelles sans violence, contrainte, menace ni surprise.',
    },
    {
      infraction: '**Le viol incestueux**',
      legal: 'Art. 222-23-2 C.P. (définition) — Art. 222-23-3 C.P. (répression)',
      materiel:
        '**UN ACTE DE PÉNÉTRATION SEXUELLE OU UN ACTE BUCCO-GÉNITAL OU BUCCO-ANAL** / **COMMIS SUR LA PERSONNE DE LA VICTIME OU SUR LA PERSONNE DE L\'AUTEUR** / **UN AUTEUR MAJEUR** / **UNE VICTIME MINEURE** / **UN LIEN DE PARENTÉ DIRECT OU INDIRECT** / **UNE AUTORITÉ DE DROIT OU DE FAIT SUR LA VICTIME**',
      moral:
        '**CONNAISSANCE DU LIEN DE PARENTÉ ET DE LA MINORITÉ DE LA VICTIME** / **VOLONTÉ DE L\'AUTEUR D\'IMPOSER UN ACTE DE NATURE SEXUELLE**',
      priorite: 'core',
      noteExamen: 'Piège : viol et lien familial visé par le texte ; la qualité de l’auteur par rapport à la victime fait la qualification, en plus des éléments du viol.',
    },
    {
      infraction: '**Les agressions sexuelles sur personne vulnérable**',
      legal: 'Art. 222-29 C.P.',
      materiel:
        '**UN ACTE DE NATURE SEXUELLE AUTRE QU\'UNE PÉNÉTRATION OU QU\'UN ACTE BUCCO-GÉNITAL OU BUCCO-ANAL** / **UNE VICTIME PARTICULIÈRE** / **L\'ABSENCE DE CONSENTEMENT**',
      moral:
        '**CONNAISSANCE DE L\'AUTEUR DE L\'ABSENCE DE CONSENTEMENT** / **VOLONTÉ DE L\'AUTEUR DE COMMETTRE UN ACTE IMMORAL OU OBSCÈNE**',
      priorite: 'freq',
      noteExamen: 'Piège : pas de pénétration et particulière vulnérabilité apparente ou connue de l’auteur ; vérifier l’état préexistant de la victime.',
    },
    {
      infraction: '**L\'agression sexuelle commise par un majeur sur un mineur de 15 ans**',
      legal: 'Art. 222-29-2 C.P.',
      materiel:
        '**UN ACTE DE NATURE SEXUELLE AUTRE QU\'UNE PÉNÉTRATION OU QU\'UN ACTE BUCCO-GÉNITAL OU BUCCO-ANAL** / **COMMIS SUR LA PERSONNE DE LA VICTIME OU SUR LA PERSONNE DE L\'AUTEUR** / **UN AUTEUR MAJEUR** / **UNE VICTIME MINEURE DE MOINS DE 15 ANS** / **UNE DIFFÉRENCE D\'ÂGE D\'AU MOINS CINQ ANS, SAUF CONTREPARTIE**',
      moral:
        '**CONNAISSANCE DE L\'ÂGE INFÉRIEUR À QUINZE ANS DE LA VICTIME** / **VOLONTÉ DE L\'AUTEUR D\'IMPOSER UN ACTE IMMORAL OU OBSCÈNE**',
      priorite: 'freq',
      noteExamen: 'Piège : pas de pénétration, sinon viol ; l’âge de la victime et la qualité de majeur de l’auteur font la qualification spéciale.',
    },
    {
      infraction: '**L\'agression sexuelle incestueuse**',
      legal: 'Art. 222-29-3 C.P.',
      materiel:
        '**UN ACTE DE NATURE SEXUELLE AUTRE QU\'UNE PÉNÉTRATION OU QU\'UN ACTE BUCCO-GÉNITAL OU BUCCO-ANAL** / **COMMIS SUR LA PERSONNE DE LA VICTIME OU SUR LA PERSONNE DE L\'AUTEUR** / **UN AUTEUR MAJEUR** / **UNE VICTIME MINEURE** / **UN LIEN DE PARENTÉ DIRECT OU INDIRECT** / **UNE AUTORITÉ DE DROIT OU DE FAIT SUR LA VICTIME**',
      moral:
        '**CONNAISSANCE DU LIEN DE PARENTÉ ET DE LA MINORITÉ DE LA VICTIME** / **VOLONTÉ DE L\'AUTEUR D\'IMPOSER UN ACTE IMMORAL OU OBSCÈNE**',
      priorite: 'freq',
      noteExamen: 'Piège : agression sexuelle et lien familial visé ; sans pénétration, sinon viol incestueux.',
    },
    {
      infraction: '**L\'administration de substance pour viol ou agression sexuelle**',
      legal: 'Art. 222-30-1 C.P.',
      materiel:
        '**ADMINISTRATION D\'UNE SUBSTANCE** / **À L\'INSU DE LA VICTIME** / **DE NATURE À ALTÉRER SON DISCERNEMENT OU LE CONTRÔLE DE SES ACTES** / **DANS LE BUT DE COMMETTRE UN VIOL OU UNE AGRESSION SEXUELLE**',
      moral:
        '**CONNAISSANCE DU CARACTÈRE SÉDATIF/AMNÉSIANT DE LA SUBSTANCE** / **VOLONTÉ DE PROFITER DE LA SOUMISSION CHIMIQUE DE LA VICTIME POUR COMMETTRE UN VIOL OU UNE AGRESSION SEXUELLE**',
      priorite: 'freq',
      noteExamen: 'Piège : administrer une substance à l’insu de la victime pour altérer son discernement ou le contrôle de ses actes, en vue d’un viol ou d’une agression sexuelle.',
    },
    {
      infraction: '**L\'enregistrement d\'images de violences (happy slapping)**',
      legal: 'Art. 222-33-3 C.P.',
      materiel: '**ENREGISTREMENT D\'IMAGES DE VIOLENCE** / **FAITS JUSTIFICATIFS**',
      moral:
        '**ENREGISTREMENT RÉALISÉ SCIEMMENT** / **CONSCIENCE QUE LES IMAGES SONT RELATIVES À DES INFRACTIONS DE VIOLENCE**',
      priorite: 'freq',
      noteExamen: 'Piège : enregistrer sciemment des violences n’est pas seulement être témoin ; la diffusion relève de l’alinéa suivant, à distinguer.',
    },
    {
      infraction: '**La diffusion d\'images de violences**',
      legal: 'Art. 222-33-3 al. 2 C.P.',
      materiel: '**DIFFUSION D\'IMAGES DE VIOLENCE** / **FAITS JUSTIFICATIFS**',
      moral:
        '**CONNAISSANCE DU CONTENU DES IMAGES ENREGISTRÉES** / **VOLONTÉ DE DIFFUSER CES IMAGES**',
      priorite: 'secours',
    },
  ],
};
