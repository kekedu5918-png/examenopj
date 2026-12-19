import { SDCP_ENTETE_DROIT_PLAINTE, SDCP_ENTETE_GAUCHE_PLAINTE } from '@/data/modeles-pv/plainte-sdcp-shared';
import type { PVBloc } from '@/types/pv';

/**
 * Fragments partagés des modèles ME2 (garde à vue et audition libre,
 * version au 01/12/2025). Les mentions conditionnelles du fascicule sont
 * encodées en blocs `mention` préfixés « Si … : » (voir le commentaire du
 * type `PVBloc` dans `src/types/pv.ts`).
 */

export const ME2_ENTETE_GAUCHE: string[] = SDCP_ENTETE_GAUCHE_PLAINTE;
export const ME2_ENTETE_DROIT: string[] = SDCP_ENTETE_DROIT_PLAINTE;

export function me2Source(numeroInventaire: number, page: number): string {
  return `Support officiel — La garde à vue et l'audition libre (version au 01/12/2025), modèle n° ${numeroInventaire}, p. ${page}`;
}

/** Marge gauche type ME2 : affaire, objet, régime. */
export function me2Margin(objet: string[], regime: string[] = []): string[] {
  return [
    'AFFAIRE :',
    'C/ (Prénom, NOM)',
    "(qualification de l'infraction)",
    'OBJET :',
    ...objet,
    'NOM, Prénom, âge,',
    'profession, adresse',
    ...regime,
  ];
}

export function r(numero: number, texte: string): PVBloc {
  return { type: 'rubrique-numerotee', numero, texte };
}

export function p(texte: string): PVBloc {
  return { type: 'paragraphe', texte };
}

export function mention(texte: string): PVBloc {
  return { type: 'mention', texte };
}

/** Mention conditionnelle du fascicule, préfixée « Si … : ». */
export function si(condition: string, texte: string): PVBloc {
  return { type: 'mention', texte: `--- Si ${condition} : ${texte}` };
}

export function signature(...signataires: string[]): PVBloc {
  return { type: 'signature', signataires };
}

export function annexe(texte: string): PVBloc {
  return { type: 'annexe', texte };
}

/** Ouverture commune : lieu, cadre juridique, visa, comparution, petite identité. */
export function me2Ouverture(visa: string, start = 1): PVBloc[] {
  return [
    r(start, '--- Nous trouvant au service.'),
    r(start + 1, '--- Agissant en matière de (cadre juridique et visa des articles).'),
    r(start + 2, `--- ${visa}`),
    r(start + 3, '--- Faisons comparaître devant nous le (la) nommé(e) : (petite identité).'),
  ];
}

export const ME2_VISA_GAV = 'Vu les articles (77, ou 154,) 62-2 à 63-4-3 du code de procédure pénale.';
export const ME2_VISA_GAV_MINEUR =
  'Vu les articles (77, ou 154,) 62-2 à 63-4-3 du code de procédure pénale et les dispositions des articles L. 413-6 et suivants du code de la justice pénale des mineurs.';

/** Objectifs 62-2 + raisons plausibles, à compléter par la qualification. */
export const ME2_OBJECTIFS_ET_RAISONS =
  "--- Lui notifions, en langue (à préciser) qu'il (elle) comprend : que cette mesure étant l'unique moyen de parvenir à l'un au moins des objectifs prévus par l'article 62-2 1° à 6° du code de procédure pénale, en l'espèce : (visa du ou des objectifs) ; et au vu d'une ou de plusieurs raisons plausibles de soupçonner qu'il (elle) a commis ou tenté de commettre";

/**
 * Bloc « Je prends acte » commun à la notification de placement (majeur et
 * mineur) : silence, interprète, consultation des pièces, observations sur
 * la prolongation, document des droits.
 */
export const ME2_DROITS_PLACEMENT =
  "--- « Je prends acte : que j'ai le droit, lors de mes auditions, après avoir décliné mon identité, de faire des déclarations, de répondre aux questions qui me sont posées ou de me taire ; que j'ai le droit, s'il y a lieu, d'être assisté(e) par un interprète ; que j'ai le droit de consulter, dans les meilleurs délais et au plus tard avant l'éventuelle prolongation de la mesure, les documents mentionnés à l'article 63-4-1 du code de procédure pénale ou leur copie, en l'espèce la notification du placement et des droits y étant attachés, le certificat médical établi en application de l'article 63-3, ainsi que les procès-verbaux d'audition me concernant ; que j'ai le droit de présenter des observations au procureur de la République ou, le cas échéant, au juge d'instruction ou au juge des libertés et de la détention, lorsque ce magistrat se prononce sur l'éventuelle prolongation, tendant à ce qu'il soit mis fin à cette mesure — si je ne suis pas présenté(e) devant le magistrat, je peux faire connaître mes observations dans un procès-verbal d'audition qui lui sera communiqué avant qu'il ne statue ; qu'un document énonçant mes droits m'est remis (art. 803-6 du code de procédure pénale). »";

export const ME2_MENTION_MER =
  "que je serai présenté(e) devant le juge des libertés et de la détention ou, le cas échéant, devant le juge d'instruction, dès mon arrivée sur le sol français, la présente mesure faisant suite à une mesure restrictive ou privative de liberté intervenue en mer ; pour cette présentation, je pourrai demander l'assistance d'un avocat.";

/** Avis à tiers / employeur / consulaire + communication avec un tiers (art. 63-2). */
export const ME2_AVIS_TIERS_ET_COMMUNICATION =
  "--- « Je prends acte de mon droit de faire prévenir par téléphone une personne avec laquelle je vis habituellement, ou l'un de mes parents en ligne directe, ou l'un de mes frères et sœurs, ou toute autre personne par moi désignée, de la mesure dont je fais l'objet, ainsi que mon employeur et, si je suis de nationalité étrangère, les autorités consulaires de mon pays, sauf avis contraire du magistrat compétent. Sauf circonstance insurmontable ou instruction contraire du magistrat, ces avis seront réalisés dans un délai maximum de trois heures à compter de ma demande. »\n" +
  '--- « Je désire faire prévenir (préciser lien éventuel, identité et coordonnées) » / ou « Je ne désire faire prévenir ni un membre de ma famille, ni une personne avec laquelle je vis habituellement, ni toute autre personne. »\n' +
  '--- « Je souhaite / ne souhaite pas faire prévenir mon employeur (préciser identité et coordonnées). »\n' +
  '--- « Je (ne) souhaite (pas) faire prévenir les autorités consulaires de mon pays. » (si ressortissant étranger)\n' +
  "--- « Je prends acte de mon droit de demander à communiquer par écrit, par téléphone ou lors d'un entretien ne pouvant excéder trente minutes avec une personne avec laquelle je vis habituellement, ou l'un de mes parents en ligne directe, ou l'un de mes frères et sœurs, ou toute personne par moi désignée, ou mon employeur (ou, si majeur protégé, mon tuteur / curateur / mandataire spécial ; ou, si ressortissant étranger, les autorités consulaires de mon pays), sauf incompatibilité avec la mesure en cours ou risque de permettre une infraction (art. 63-2 II du code de procédure pénale). »\n" +
  '--- « Je ne souhaite communiquer avec aucune de ces personnes » / ou « Je souhaite communiquer avec (préciser qualité ou lien éventuel, identité et coordonnées). »';

/** Examen médical sur demande (majeur, mineur 16-18 ans) — art. 63-3. */
export const ME2_EXAMEN_MEDICAL_SUR_DEMANDE =
  "--- « Je prends acte que j'ai le droit de demander à être examiné(e) par un médecin, désigné par le magistrat compétent ou l'officier de police judiciaire, qui se prononcera sur mon aptitude au maintien en garde à vue et procédera à toutes constatations utiles ; en cas de prolongation, je pourrai demander à être examiné(e) une seconde fois. »\n" +
  "--- « Je désire faire l'objet d'un examen médical. Je prends acte que cet examen peut intervenir sans délai à compter de la demande et que, sauf circonstance insurmontable, l'appel au médecin interviendra dans les trois heures à compter de la demande. » / ou « Je ne désire pas faire l'objet d'un examen médical. »";

/** Examen médical obligatoire (mineur de 10 à 16 ans). */
export const ME2_EXAMEN_MEDICAL_OBLIGATOIRE_MINEUR =
  "--- « Je prends acte qu'un médecin, désigné dès le début de la mesure par le magistrat compétent, va m'examiner ; cet examen peut intervenir sans délai et, sauf circonstance insurmontable, l'appel au médecin interviendra dans les trois heures ; en cas de prolongation, je serai examiné(e) à nouveau. »";

/**
 * Assistance de l'avocat en GAV : droit dès le début, entretien, présence,
 * carence de deux heures, refus réversible, report éventuel.
 * `obligatoire` : mineur, qui « doit être assisté » (représentants légaux et,
 * à défaut, saisine sans délai du bâtonnier).
 */
export function me2AssistanceAvocatGav(obligatoire: boolean): string {
  const tete = obligatoire
    ? "--- « Je prends acte que je dois être assisté(e) par un avocat de mon choix ou, à défaut, commis d'office, dès le début de la mesure et à tout moment."
    : "--- « Je prends acte que j'ai le droit, dès le début de la garde à vue et à tout moment, de demander à être assisté(e) par un avocat de mon choix ou, à défaut, commis d'office.";
  const suite =
    " Ce droit comprend la possibilité de m'entretenir avec un avocat et de bénéficier de sa présence lors de mes auditions et confrontations, mais également lors des reconstitutions d'infraction et des présentations pour identification à victime ou témoin ; je pourrai m'entretenir à nouveau avec un avocat dès le début de la prolongation si celle-ci est accordée. Je prends acte que le magistrat compétent pourra décider de reporter la présence de l'avocat lors de mes auditions et confrontations pour des raisons impérieuses tenant aux circonstances particulières de l'enquête. »\n" +
    "--- « Je désire bénéficier de l'assistance d'un avocat. Mon avocat est (préciser identité et coordonnées). Si l'avocat désigné ne peut être contacté, ou s'il déclare ne pas pouvoir se présenter dans un délai de deux heures à compter de l'avis qui lui sera adressé, ou s'il ne s'est pas présenté après l'expiration de ce délai, je prends acte que le bâtonnier sera saisi afin qu'un avocat soit commis d'office. »\n" +
    "--- ou « Je n'ai pas d'avocat particulier et souhaite un avocat commis d'office. »\n" +
    "--- ou « Pour le moment, je ne désire pas bénéficier de l'assistance d'un avocat. Je prends acte que je peux revenir sur ma décision à tout moment. »";
  const mineur = obligatoire
    ? "\n--- « Mes représentants légaux pourront désigner un avocat ou demander qu'il m'en soit commis un d'office ; à défaut, le procureur de la République, le juge d'instruction ou l'officier de police judiciaire informera par tout moyen et sans délai le bâtonnier afin qu'il commette un avocat d'office. »"
    : '';
  return tete + suite + mineur;
}

/** Droits spécifiques du mineur (avis aux représentants, accompagnement, vie privée…). */
export const ME2_DROITS_SPECIFIQUES_MINEUR =
  "--- « Je prends acte que mes représentants légaux et la personne ou le service auquel je suis confié(e) seront informés de cette mesure dès que le procureur de la République ou le juge d'instruction aura été avisé, sauf avis contraire de ce magistrat ; que lors de mes auditions, je pourrai être accompagné(e) par mes représentants légaux si les services d'enquête l'estiment nécessaire, à la condition qu'ils puissent être identifiés et joints et que leur présence ne soit ni contraire à mes intérêts ni ne compromette la procédure — à défaut, je pourrai désigner un adulte approprié accepté par l'autorité compétente, ou le magistrat compétent pourra désigner une autre personne pour m'accompagner ; que mes représentants légaux ou l'adulte désigné seront informés par tout moyen et dans les meilleurs délais de mes droits ; que j'ai droit à la protection de ma vie privée, garantie par l'interdiction de diffuser les enregistrements de mes auditions, par la tenue des audiences en publicité restreinte et par l'interdiction de publier le compte rendu des débats d'audience ou tout élément permettant mon identification ; que j'ai le droit d'être détenu(e) séparément des gardés à vue majeurs ; que j'ai droit à la préservation de ma santé ainsi qu'au respect de la liberté de religion ou de conviction. »\n" +
  '--- « Mon (lien avec le mineur) est (prénom, NOM et coordonnées) ; je suis / ne suis pas confié(e) à une personne ou un service : (préciser). »';

/** Majeur protégé : avis au tuteur / curateur / mandataire spécial sous six heures. */
export const ME2_MAJEUR_PROTEGE =
  "« Je fais l'objet d'une mesure de protection juridique ou de sauvegarde de justice. Mon tuteur / curateur / mandataire spécial est (prénom, NOM), demeurant (adresse), tél. : (numéro). Je prends acte que cette personne sera avisée de la mesure en cours dans un délai maximum de six heures, sauf instruction contraire du magistrat compétent (art. 706-112-1 du code de procédure pénale) ; elle pourra désigner un avocat ou demander qu'il m'en soit désigné un par le bâtonnier si je n'en ai pas fait la demande, et pourra également demander mon examen médical si je n'en ai pas fait la demande. »";

/** Formule de clôture signée par la personne et l'OPJ, avec date et heure. */
export const ME2_CLOTURE_SIGNATURE =
  "--- Lecture faite par lui-même (elle-même), le (la) nommé(e) (prénom, NOM) persiste et signe le présent avec nous le (date et heure). Mention du refus d'émargement le cas échéant.";

/**
 * Récapitulatif de déroulement (PV de fin) : avis, communication, examen
 * médical, avocat, fouille. Chaque issue est une mention conditionnelle.
 */
export function me2RecapDeroulement(opts: { mineur: boolean }): PVBloc[] {
  const blocs: PVBloc[] = [];
  if (opts.mineur) {
    blocs.push(
      mention(
        '--- Avis aux représentants légaux : il lui est rappelé que nous avons avisé son (représentant légal / personne ou service auquel il est confié), en la personne de (identité et coordonnées), le (date et heure).'
      ),
      si(
        'le représentant légal ou la personne / le service auquel le mineur est confié n’a pu être joint',
        'mentionner la date et l’heure des tentatives.'
      ),
      si(
        'l’avis aux représentants légaux n’a pas été effectué sur instruction du magistrat',
        'le rappeler expressément.'
      )
    );
  } else {
    blocs.push(
      si(
        'majeur protégé',
        "rappeler l'avis au tuteur / curateur / mandataire spécial (nom, prénom, adresse, téléphone) le (date et heure), ou l'impossibilité de le joindre, ou l'absence d'avis conformément aux instructions du magistrat informé."
      )
    );
  }
  blocs.push(
    mention(
      "--- Avis à tiers : il (elle) n'a souhaité faire prévenir ni un membre de sa famille, ni une personne avec laquelle il (elle) vit habituellement, ni toute autre personne."
    ),
    si(
      'avis à tiers demandé et réalisé',
      "rappeler qu'à sa demande nous avons avisé (lien éventuel, identité et coordonnées) le (date et heure)."
    ),
    si(
      'avis à tiers demandé mais tiers injoignable',
      'mentionner (lien éventuel, identité et coordonnées) et la date et heure des tentatives.'
    ),
    si('avis à tiers non effectué sur instruction du magistrat', 'le rappeler expressément.'),
    mention(
      "--- Avis à l'employeur : il (elle) n'a pas souhaité faire prévenir son employeur / ou, à sa demande, nous avons avisé (identité et coordonnées) le (date et heure) / ou l'employeur n'a pu être joint le (date et heure) / ou l'avis n'a pas été effectué conformément aux instructions du magistrat informé."
    ),
    si(
      'ressortissant étranger',
      'avis aux autorités consulaires : non souhaité / ou réalisé auprès de (identité et coordonnées) le (date et heure) / ou autorités injoignables le (date et heure) / ou avis non effectué conformément aux instructions du magistrat informé.'
    ),
    mention(
      "--- Communication avec un tiers (art. 63-2 II) : il (elle) n'a pas souhaité exercer son droit de communiquer avec un membre de sa famille, une personne vivant habituellement avec lui (elle), toute autre personne ou son employeur (ou, si majeur protégé, son tuteur / curateur / mandataire spécial ; ou, si ressortissant étranger, les autorités consulaires de son pays)."
    ),
    si(
      'communication demandée mais refusée par l’OPJ',
      "rapporter que le souhait de communiquer avec (qualité ou lien éventuel, identité et coordonnées) n'a pu être satisfait en raison de l'incompatibilité de cette demande avec la mesure en cours (ou du risque de permettre une infraction)."
    ),
    si(
      'communication demandée mais mesure expirée avant sa réalisation',
      'le mentionner (terme de la mesure intervenu avant).'
    ),
    si('la personne est revenue sur sa demande de communication', 'mentionner la date et l’heure du revirement.'),
    si(
      'communication non satisfaite du fait du tiers',
      'préciser carence du tiers ou refus du tiers, avec date et heure.'
    ),
    si('communication non satisfaite du fait de la personne gardée à vue', 'rapporter sa propre carence.'),
    si(
      'communication impossible car le tiers n’a pas été avisé sur décision du magistrat',
      'le rapporter expressément.'
    ),
    si(
      'une communication a eu lieu',
      'préciser le mode (par écrit / par téléphone / entretien), la date, les heures de début et de fin, et (qualité ou lien éventuel, identité et coordonnées) du tiers — entretien de trente minutes au plus.'
    ),
    mention(
      "--- Examen médical : il (elle) n'a pas fait l'objet d'un examen médical / ou, à sa demande / sur décision de l'officier de police judiciaire ou du magistrat / à la demande de (prénom, NOM, lien avec la personne gardée à vue) formulée le (date, heure), un médecin a été requis le (date) à (heure) et l'examen a été pratiqué le (date et heure)."
    ),
    si(
      'examen de prolongation réalisé par téléconsultation',
      "préciser l'accord exprès de la personne et le moyen de vidéotransmission utilisé ; si malgré la demande un examen physique direct a eu lieu, en donner la raison (refus du médecin ou obstacles techniques)."
    ),
    mention(
      "--- Assistance de l'avocat : conformément à sa demande, Maître (nom, prénom) du barreau de (ville) a été informé téléphoniquement le (date et heure) au (numéro), de la mesure prise pour les faits de (qualification des faits notifiée et date présumée) ; entretien le (dates et heures de début et de fin) / ou il (elle) n'a pas souhaité s'entretenir avec un avocat / ou il (elle) n'a pas rencontré son avocat pour les raisons suivantes : (préciser). Il (elle) a pu bénéficier de la présence de son conseil pendant ses auditions et/ou confrontations et/ou reconstitution d'infraction et/ou présentation pour identification à victime ou témoin."
    ),
    si(
      'présence de l’avocat différée',
      "mentionner l'autorisation écrite et motivée du magistrat compétent et la date et heure de fin du report, puis la présence effective du conseil ensuite."
    ),
    mention(
      "--- Fouille : indiquons que l'intéressé(e) a / n'a pas fait l'objet d'une fouille intégrale à l'occasion de la mesure ; indiquons qu'il (elle) a / n'a pas fait l'objet d'investigations corporelles internes."
    ),
    si(
      'personne laissée libre sans convocation ni décision du procureur sur l’action publique (hors commission rogatoire)',
      "lui donner connaissance, conformément à l'article 63-8 du code de procédure pénale, des dispositions de l'article 77-2 : à l'expiration d'un délai d'un an après la mesure, elle pourra demander au procureur de la République, par lettre recommandée avec demande d'avis de réception ou par déclaration au greffe contre récépissé, à consulter le dossier de la procédure afin de formuler ses observations."
    )
  );
  return blocs;
}

/** Annexes médicales du PV de fin / d'examen médical. */
export const ME2_ANNEXE_MEDICALE =
  "--- De même suite, annexons au présent la copie de la réquisition au docteur (prénom, NOM), l'attestation de mission, ainsi que le certificat de ce praticien attestant de l'aptitude au maintien en garde à vue de l'intéressé(e) / ou de son inaptitude pour les raisons suivantes : (motifs). Si examen de prolongation par téléconsultation : attestation que l'examen a été réalisé par vidéotransmission (ou autre moyen à préciser), ou qu'un examen à distance n'était pas adapté et qu'un examen physique direct était nécessaire.";

/** Identité complète recueillie en audition (suspect GAV / audition libre). */
export const ME2_IDENTITE_AUDITION =
  "--- SUR SON IDENTITÉ : « Je me nomme (prénom, NOM). Je suis né(e) le (…) à (…), de (…) et (…). Je n'ai pas de surnom. Je suis marié(e) à (nom) depuis (durée), nous n'avons pas d'enfant / avons (…) enfant(s). Je suis domicilié(e) (…) rue (…) à (…), téléphone (…). Je suis de nationalité (…). J'exerce la profession de (…), mon entreprise se nomme (…) et est située (adresse). Le montant de mes revenus est d'environ (…) euros par mois ; mes charges, d'environ (…) euros par mois, sont les suivantes : (…). Je possède un compte courant n° (…) auprès de (…). Je suis immatriculé(e) à la sécurité sociale sous le numéro (…). Je suis exempté(e) du service national. J'ai été scolarisé(e) jusqu'en (…) au lycée (…) à (ville) ; je suis titulaire du (diplôme). Je suis titulaire du permis de conduire catégorie B, délivré par la préfecture de (…). Je ne détiens aucune arme à feu et ne possède pas de permis de chasser. Je ne suis pas connu(e) des services de police et je n'ai jamais été condamné(e). »";
