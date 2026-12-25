import { readdirSync,readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import { ENQUETES } from '@/data/enquetes-data';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { normalizeForSearch } from '@/utils/search-normalize';

/**
 * Chantier 1A (2026-12-24) — verrouillage de fidélité aux fascicules.
 *
 * Les écarts documentés dans l'audit VOLET1-FIDELITE.md ne doivent pas
 * réapparaître : éléments constitutifs repris des titres des fascicules
 * (marqués «  »), aucune affirmation sans source dans les documents de Kevin.
 */

const catalog = getInfractionsCatalog();

/** Unifie apostrophes typographiques et droites (les données mélangent les deux). */
function ap(s: string): string {
  return s.replace(/’/g, "'");
}

function fiche(name: string) {
  const item = catalog.find(
    (i) => normalizeForSearch(ap(i.infraction.replace(/\*\*/g, ''))) === normalizeForSearch(ap(name)),
  );
  expect(item, name).toBeDefined();
  return item!;
}

/** Contient la phrase, apostrophes unifiées des deux côtés. */
function contient(texte: string, phrase: string): boolean {
  return ap(texte).includes(ap(phrase));
}

function readContent(rel: string): string {
  return readFileSync(path.join(process.cwd(), rel), 'utf8');
}

describe('fidélité fascicules — grand excès de vitesse (F03, classe 3)', () => {
  const gev = fiche('le grand excès de vitesse');
  const tout = `${gev.legal} ${gev.materiel} ${gev.moral} ${gev.noteExamen ?? ''}`;

  it('ne mentionne plus le décret n° 2025-1269 ni le « délit dès la première fois »', () => {
    expect(tout).not.toContain('2025-1269');
    expect(normalizeForSearch(tout)).not.toContain('des la premiere fois');
  });

  it('restaure la récidive comme élément matériel et le moral source', () => {
    expect(contient(gev.materiel, 'UNE COMMISSION EN ÉTAT DE RÉCIDIVE')).toBe(true);
    expect(contient(gev.materiel, 'ÉGAL OU SUPÉRIEUR À 50 KM/H')).toBe(true);
    expect(contient(gev.moral, 'CONSCIENCE ET VOLONTÉ DE COMMETTRE UN DÉPASSEMENT')).toBe(true);
    expect(contient(gev.moral, 'EN RÉCIDIVE')).toBe(true);
    expect(gev.legal).toContain('132-11');
  });
});

describe('fidélité fascicules — homicide routier (F01/F03)', () => {
  const hr = fiche("l'homicide routier");

  it('aucun élément moral fabriqué : la source dit qu’il n’est pas requis', () => {
    expect(contient(hr.moral, 'L’ÉLÉMENT MORAL N’EST PAS REQUIS')).toBe(true);
    expect(contient(hr.moral, 'FAUTE QUALIFIÉE')).toBe(false);
    expect(contient(hr.moral, 'COMMISSION D’UNE FAUTE')).toBe(false);
  });

  it('matériel aligné sur les titres F01, sans « écran » ni intention classée en matériel', () => {
    expect(contient(hr.materiel, 'UN CONDUCTEUR DE VÉHICULE TERRESTRE À MOTEUR')).toBe(true);
    expect(contient(hr.materiel, 'UN ACTE FAUTIF ACCOMPAGNÉ D’UN COMPORTEMENT DANGEREUX')).toBe(true);
    expect(contient(hr.materiel, 'UN DOMMAGE : LA MORT D’AUTRUI')).toBe(true);
    expect(normalizeForSearch(hr.materiel)).not.toContain('ecran');
    expect(contient(hr.materiel, 'PAS D’INTENTION DE DONNER LA MORT')).toBe(false);
  });
});

describe('fidélité fascicules — titres des fascicules restaurés', () => {
  it('conduite alcoolique (F03) : cas de contrôle et moyens de recherche', () => {
    const f = fiche("la conduite sous l'empire d'un état alcoolique");
    expect(contient(f.materiel, 'LES CAS DE CONTRÔLE DE L’ALCOOLÉMIE')).toBe(true);
    expect(contient(f.materiel, 'LES MOYENS DE RECHERCHE DE L’ALCOOLÉMIE')).toBe(true);
    expect(f.moral).not.toContain('immunité');
    expect(f.moral).not.toContain('parlementaires');
  });

  it('conduite après usage de stupéfiants (F03) : titres et moral complets', () => {
    const f = fiche('la conduite après usage de stupéfiants');
    expect(contient(f.materiel, 'UN CAS PERMETTANT LA RECHERCHE DE LA PRÉSENCE DE PRODUITS STUPÉFIANTS')).toBe(true);
    expect(contient(f.materiel, 'LA PREUVE DE LA PRÉSENCE DE PRODUITS STUPÉFIANTS')).toBe(true);
    expect(contient(f.moral, 'VOLONTÉ DE CONDUIRE UN VÉHICULE APRÈS AVOIR FAIT USAGE DE SUBSTANCES OU PLANTES CLASSÉES COMME STUPÉFIANTS')).toBe(true);
  });

  it('stupéfiants 222-37 (F05) : titres matériel et moral mot pour mot', () => {
    const f = fiche('le transport, la détention, l’offre, la cession, l’acquisition ou l’emploi illicites de stupéfiants');
    expect(contient(f.materiel, 'LE TRANSPORT, LA DÉTENTION, L’OFFRE, LA CESSION, L’ACQUISITION OU L’EMPLOI ILLICITES')).toBe(true);
    expect(contient(f.moral, 'EN CONNAISSANCE DE CAUSE DES PRODUITS STUPÉFIANTS')).toBe(true);
  });

  it('outrage (F04) : titres matériel et moral source', () => {
    const f = fiche("l'outrage");
    expect(contient(f.materiel, 'QUALITÉ DE LA PERSONNE OUTRAGÉE')).toBe(true);
    expect(contient(f.materiel, 'UNE EXPRESSION OUTRAGEANTE')).toBe(true);
    expect(contient(f.moral, 'CONNAISSANCE DE LA QUALITÉ DE LA PERSONNE OUTRAGÉE')).toBe(true);
  });

  it('faux et usage de faux (F04) : L’USAGE DU FAUX restauré, moral en deux blocs', () => {
    const f = fiche("le faux et l'usage de faux");
    expect(contient(f.materiel, 'ÉTABLISSEMENT D’UN SUPPORT MATÉRIEL DU FAUX')).toBe(true);
    expect(contient(f.materiel, 'L’USAGE DU FAUX')).toBe(true);
    expect(contient(f.moral, 'CONCERNANT L’INFRACTION DE FAUX')).toBe(true);
    expect(contient(f.moral, 'CONCERNANT L’INFRACTION D’USAGE DE FAUX')).toBe(true);
  });

  it('refus d’obtempérer (F03) : titres source, moral unique', () => {
    const f = fiche("le refus d'obtempérer");
    expect(contient(f.materiel, 'LES AGENTS HABILITÉS')).toBe(true);
    expect(contient(f.materiel, 'LA SOMMATION DE S’ARRÊTER')).toBe(true);
    expect(contient(f.materiel, 'LE REFUS D’OBTEMPÉRER')).toBe(true);
    expect(contient(f.moral, 'VOLONTÉ DE NE PAS OBÉIR A UNE SOMMATION DE S’ARRÊTER')).toBe(true);
    expect(contient(f.moral, 'CONSCIENCE DE LA SOMMATION')).toBe(false);
  });

  it('délit de fuite (F03) : moral complet « responsabilité pénale ou civile »', () => {
    const f = fiche('le délit de fuite');
    expect(contient(f.materiel, 'UNE OMISSION DE S’ARRÊTER')).toBe(true);
    expect(contient(f.moral, 'VOLONTÉ DE SE SOUSTRAIRE A UNE RESPONSABILITÉ PÉNALE OU CIVILE')).toBe(true);
  });

  it('usage illicite de stupéfiants (F05) : titre « préparation vénéneuse » et moral source', () => {
    const f = fiche("l'usage illicite de stupéfiants");
    expect(contient(f.materiel, 'UNE SUBSTANCE OU PLANTE OU PRÉPARATION VÉNÉNEUSE CLASSÉE COMME STUPÉFIANT')).toBe(true);
    expect(contient(f.moral, 'FAIRE UN USAGE INTENTIONNEL DE PRODUITS STUPÉFIANTS')).toBe(true);
  });

  it('non-représentation d’enfant (F06) : droit de réclamer, moral source', () => {
    const f = fiche("la non-représentation d'enfant mineur");
    expect(contient(f.materiel, 'LE DROIT DE RÉCLAMER LE MINEUR')).toBe(true);
    expect(contient(f.materiel, 'LE REFUS DE REPRÉSENTER LE MINEUR')).toBe(true);
    expect(contient(f.materiel, 'DROIT DE VISION')).toBe(false);
    expect(contient(f.moral, 'CONSCIENCE DE L’AUTEUR DE FAIRE ÉCHEC AUX DROITS DE CELUI')).toBe(true);
  });

  it('corruption de mineur (F06) : deux éléments moraux, pas d’ajout « à titre onéreux ou gratuit »', () => {
    const f = fiche('la corruption de mineur');
    expect(contient(f.materiel, 'UN ACTE DE CORRUPTION')).toBe(true);
    expect(contient(f.materiel, 'À TITRE ONÉREUX OU GRATUIT')).toBe(false);
    expect(contient(f.moral, 'OBSCÉNITÉ DE SON ACTE')).toBe(true);
    expect(contient(f.moral, 'VOLONTÉ DE L’AUTEUR DE PERPÉTRER L’ACTE POUR CORROMPRE SA VICTIME')).toBe(true);
  });

  it('tortures et barbarie (F01) : titres source sans fusion avec le corps', () => {
    const f = fiche('les tortures et actes de barbarie');
    expect(contient(f.materiel, 'UNE SOUFFRANCE INFLIGÉE')).toBe(true);
    expect(contient(f.materiel, 'INTENSITÉ INSUPPORTABLE')).toBe(false);
    expect(contient(f.moral, 'VOLONTÉ DE CAUSER UNE SOUFFRANCE')).toBe(true);
    expect(contient(f.moral, 'EXCEPTIONNELLEMENT AIGUË')).toBe(false);
  });

  it('assassinat (F01) : pas d’élément moral propre ajouté — la préméditation est une aggravante du meurtre', () => {
    const f = fiche('le meurtre avec préméditation (qualification usuelle « assassinat », art. 221-3 c.p.)');
    expect(contient(f.moral, 'PROJET RÉFLÉCHI')).toBe(false);
    expect(contient(f.materiel, 'PRÉMÉDITATION')).toBe(true);
  });

  it('atteintes sexuelles 227-25 (F06) : trois titres seulement, écart d’âge en sous-point', () => {
    const f = fiche('les atteintes sexuelles sur mineur de quinze ans par un majeur');
    expect(contient(f.materiel, 'UNE ATTEINTE SEXUELLE')).toBe(true);
    expect(contient(f.materiel, 'UN AUTEUR MAJEUR')).toBe(true);
    expect(contient(f.materiel, 'UNE VICTIME MINEURE DE QUINZE ANS')).toBe(true);
    expect(contient(f.materiel, 'ÉCART D’ÂGE INFÉRIEUR À CINQ ANS')).toBe(false);
    expect(f.materiel).not.toContain('222-23-1');
    expect(f.materiel).not.toContain('222-29-2');
  });
});

describe('fidélité fascicules — enquêtes', () => {
  it('Bravo : métadonnées sur l’art. 222-12 (ITT 12 jours du scénario pédagogique)', () => {
    const bravo = ENQUETES.find((e) => e.id === 'bravo')!;
    expect(bravo.articles).toContain('222-12');
    expect(bravo.articles).not.toContain('222-13');
  });

  it('Bravo (bravo.md) : deux circonstances → 7 ans / 100 000 €, enseignant au 4° bis', () => {
    const md = readContent('content/enquetes/bravo.md');
    expect(md).toContain('4° bis');
    expect(md).not.toContain('5° bis');
    expect(md).toContain('7 ans / 100 000 €');
    expect(md).not.toContain('→ **5 ans / 75 000 €**');
  });

  it('Alpha : les voisins sans soupçon sont des témoins (art. 62), pas des suspects libres (61-1)', () => {
    const md = readContent('content/enquetes/alpha.md');
    const ligneVoisins = md.split('\n').find((l) => l.includes('voisins'));
    expect(ligneVoisins).toBeDefined();
    expect(ligneVoisins).toContain('Art. 62 C.P.P.');
    expect(md).not.toContain('Audition libre de tiers (voisins) | Art. 61-1');
  });

  it('Charlie : plus aucune référence à l’art. 222-31-1 pour l’inceste', () => {
    const md = readContent('content/enquetes/charlie.md');
    expect(md).not.toContain('222-31-1');
    expect(md).toContain('222-22-3');
    expect(md).toContain('222-23-2');
    expect(md).toContain('222-29-3');
    expect(md).toContain('227-27-2-1');
  });

  it('contrôle d’identité : les 8 h sont territoriales (Mayotte, Guyane — art. 78-3), pas liées au séjour', () => {
    const md = readContent('content/cours/controle-identite.md');
    expect(md).toContain('Mayotte');
    expect(md).toContain('Guyane');
    expect(md).not.toContain('en matière de séjour');
    expect(md).not.toContain('matière séjour');
  });
});

describe('fidélité fascicules — chantier 1B (balayage des 134 fiches hors échantillon)', () => {
  it('F01 non-intentionnelles : aucun élément moral fabriqué (le fascicule dit « pas requis »)', () => {
    for (const name of [
      "l'homicide involontaire",
      'les blessures involontaires — ITT > 3 mois',
      'les blessures involontaires — ITT ≤ 3 mois (contraventions)',
      "les atteintes involontaires à l'intégrité par conducteur de VTM — ITT ≤ 3 mois (sans violence routière)",
      'les blessures routières — ITT > 3 mois',
      'les blessures routières — ITT ≤ 3 mois',
    ]) {
      const f = fiche(name);
      expect(contient(f.moral, 'L’ÉLÉMENT MORAL N’EST PAS REQUIS'), name).toBe(true);
      expect(contient(f.moral, 'ABSENCE D’INTENTION'), name).toBe(false);
      expect(contient(f.moral, 'FAUTE QUALIFIÉE'), name).toBe(false);
    }
  });

  it('blessures routières (F01) : matériel = titres du chapitre, pas les titres génériques involontaires', () => {
    for (const name of ['les blessures routières — ITT > 3 mois', 'les blessures routières — ITT ≤ 3 mois']) {
      const f = fiche(name);
      expect(contient(f.materiel, 'UN CONDUCTEUR DE VÉHICULE TERRESTRE À MOTEUR'), name).toBe(true);
      expect(contient(f.materiel, 'UN ACTE FAUTIF ACCOMPAGNÉ D’UN COMPORTEMENT DANGEREUX'), name).toBe(true);
      expect(contient(f.materiel, 'UN DOMMAGE : UNE I.T.T.'), name).toBe(true);
    }
  });

  it('violences 222-7 : ni causalité en matériel, ni absence d’intention en moral (titres du chapitre violences)', () => {
    const f = fiche('les violences ayant entraîné la mort sans intention de la donner');
    expect(contient(f.materiel, 'LIEN DE CAUSALITÉ')).toBe(false);
    expect(contient(f.moral, 'ABSENCE D’INTENTION')).toBe(false);
    expect(contient(f.materiel, 'UN RÉSULTAT DOMMAGEABLE : LE DÉCÈS')).toBe(true);
  });

  it('harcèlement sexuel (F01) : moral = les deux titres source', () => {
    const f = fiche('le harcèlement sexuel');
    expect(contient(f.moral, 'CONSCIENCE DE L’AUTEUR DE SE LIVRER À UN ACTE DE HARCÈLEMENT')).toBe(true);
    expect(contient(f.moral, 'VOLONTÉ POUR L’AUTEUR D’OBTENIR UN ACTE DE NATURE SEXUELLE')).toBe(true);
    expect(contient(f.moral, 'FORME ASSIMILÉE')).toBe(false);
  });

  it('menaces de mort (F01) : matériel = titres des chapitres 222-17 / 222-18', () => {
    const sans = fiche('les menaces de mort — sans condition');
    expect(contient(sans.materiel, 'DIRIGÉE CONTRE UNE PERSONNE')).toBe(true);
    expect(contient(sans.materiel, 'UN MOYEN DÉTERMINÉ')).toBe(true);
    const avec = fiche('les menaces de mort — avec condition');
    expect(contient(avec.materiel, 'ORDRE DE REMPLIR UNE CONDITION')).toBe(true);
    expect(contient(avec.materiel, 'UN MOYEN INDÉTERMINÉ')).toBe(true);
  });

  it('mise en danger par diffusion d’informations (F01) : moral source, pas de segment finaliste en matériel', () => {
    const f = fiche("la mise en danger par la diffusion d'informations personnelles");
    expect(contient(f.moral, 'INTENTION DE NUIRE GRAVEMENT À AUTRUI')).toBe(true);
    expect(contient(f.materiel, 'DANS LE BUT D’EXPOSER')).toBe(false);
    expect(contient(f.materiel, 'COMMISE PAR TOUTE PERSONNE')).toBe(true);
  });

  it('discriminations (F01) : les six situations de l’art. 225-2 sont des titres, pas un résumé', () => {
    const f = fiche('les discriminations');
    expect(contient(f.materiel, 'REFUS DE FOURNITURE D’UN BIEN OU D’UN SERVICE')).toBe(true);
    expect(contient(f.materiel, 'REFUSER D’EMBAUCHER, SANCTIONNER OU LICENCIER UNE PERSONNE')).toBe(true);
    expect(contient(f.materiel, 'LES MOTIFS DISCRIMINATOIRES')).toBe(true);
    expect(contient(f.materiel, 'LES EXCEPTIONS')).toBe(true);
  });

  it('atteinte à l’intimité de la vie privée (F01) : titres complets, sans ellipses', () => {
    const f = fiche("l'atteinte à l'intimité de la vie privée");
    expect(contient(f.materiel, 'DES PAROLES D’UNE PERSONNE PRONONCÉES À TITRE PRIVÉ OU CONFIDENTIEL')).toBe(true);
    expect(contient(f.materiel, 'LOCALISATION EN TEMPS RÉEL OU EN DIFFÉRÉ')).toBe(true);
    expect(f.materiel).not.toContain('…');
  });

  it('demande de fonds sous contrainte (F02) : titres UN COMPORTEMENT / UNE SOLLICITATION et moral source', () => {
    const f = fiche('la demande de fonds sous contrainte');
    expect(contient(f.materiel, 'UN COMPORTEMENT')).toBe(true);
    expect(contient(f.materiel, 'UNE SOLLICITATION')).toBe(true);
    expect(contient(f.moral, 'AVOIR UN COMPORTEMENT MENAÇANT POUR OBTENIR LA REMISE DE FONDS')).toBe(true);
  });

  it('F02 titres restaurés : menaces de destruction, détention de substances, données STAD, fausses alertes', () => {
    const menaces = fiche('menaces de destruction sans condition');
    expect(contient(menaces.materiel, 'LA FORME DE LA MENACE')).toBe(true);
    expect(contient(menaces.materiel, 'L’OBJET DE LA MENACE')).toBe(true);
    const detention = fiche('détention/transport de substances en vue de destructions');
    expect(contient(detention.materiel, 'LA DÉTENTION OU LE TRANSPORT')).toBe(true);
    expect(contient(detention.materiel, 'LA PRÉPARATION CARACTÉRISÉE DE CERTAINES INFRACTIONS')).toBe(true);
    const stad = fiche('introduction/suppression/modification frauduleuse de données');
    expect(contient(stad.materiel, 'UNE ACTION SUR LES DONNÉES')).toBe(true);
    expect(contient(stad.materiel, 'LES PRATIQUES INCRIMINÉES')).toBe(true);
    const alertes = fiche('fausses alertes');
    expect(contient(alertes.moral, 'NÉCESSITÉ D’UNE INTERVENTION DES SECOURS')).toBe(true);
    expect(contient(alertes.moral, 'SINISTRE')).toBe(false);
  });

  it('ivresse manifeste (F03, classe 3) : article du fascicule L. 234-1/II, titres source, aucune référence 2026', () => {
    const f = fiche('la conduite en état d’ivresse manifeste');
    expect(f.legal).toContain('L. 234-1 / II');
    expect(f.legal).not.toContain('237-1');
    expect(contient(f.materiel, 'LA PREUVE DE L’ALCOOLÉMIE')).toBe(true);
    expect(contient(f.moral, 'VOLONTÉ DE CONDUIRE EN AYANT CONSOMMÉ DE L’ALCOOL')).toBe(true);
    expect(f.peines?.peineSimple ?? '').not.toContain('237-1');
  });

  it('défaut de permis (F03, classe 3) : le fascicule exclut suspension/annulation (L. 224-16), titres source', () => {
    const f = fiche('le défaut de permis de conduire');
    expect(contient(f.materiel, 'UN DÉFAUT DE PERMIS DE CONDUIRE')).toBe(true);
    expect(contient(f.materiel, 'ANNULÉ')).toBe(false);
    expect(contient(f.materiel, 'SUSPENDU')).toBe(false);
    expect(contient(f.moral, 'SANS ÊTRE TITULAIRE DU PERMIS CORRESPONDANT A LA CATÉGORIE DUDIT VÉHICULE')).toBe(true);
  });

  it('défaut d’assurance (F03, classe 3) : moral du fascicule, pas de « négligence suffisante »', () => {
    const f = fiche('le défaut d’assurance');
    expect(contient(f.moral, 'CONDUIRE VOLONTAIREMENT UN VÉHICULE TOUT EN SACHANT')).toBe(true);
    expect(contient(f.moral, 'NÉGLIGENCE')).toBe(false);
    expect(contient(f.materiel, 'LES VÉHICULES CONCERNÉS PAR L’OBLIGATION DE S’ASSURER')).toBe(true);
  });

  it('rodéo motorisé (F03, classe 3) : élément « danger / tranquillité » restauré, peine simple du tableau V', () => {
    const f = fiche('le rodéo motorisé');
    expect(contient(f.materiel, 'UN DANGER POUR LA SÉCURITÉ DES USAGERS OU UN TROUBLE À LA TRANQUILLITÉ PUBLIQUE')).toBe(true);
    expect(contient(f.moral, 'CONSCIENCE DE COMPROMETTRE LA SÉCURITÉ DES USAGERS')).toBe(true);
    const tout = `${f.legal} ${f.materiel} ${f.moral} ${f.noteExamen ?? ''} ${f.peines?.peineSimple ?? ''}`;
    expect(tout).not.toContain('2026-798');
    expect(f.peines?.peineSimple).toContain("1 an d'emprisonnement et 15 000 €");
    expect(f.peines?.aggravantes[0].peine).toContain("2 ans d'emprisonnement et 30 000 €");
  });

  it('plaques et refus de vérifications (F03) : titres source ; plus de peine dans le moral du refus', () => {
    const plaques = fiche('les délits relatifs aux plaques et inscriptions');
    expect(contient(plaques.materiel, 'UN DÉFAUT DE RESPECT DES RÈGLES RELATIVES AUX PLAQUES ET INSCRIPTIONS')).toBe(true);
    expect(contient(plaques.moral, 'EN MATIÈRE D’IMMATRICULATION DES VÉHICULES')).toBe(true);
    const refus = fiche('le refus de se soumettre aux vérifications');
    expect(contient(refus.materiel, 'LES VÉRIFICATIONS')).toBe(true);
    expect(refus.moral).not.toContain('3 mois');
    expect(refus.moral).not.toContain('3 750');
    // La peine vit dans les données peines (tableau V, F03) : 3 mois / 3 750 €.
    expect(refus.peines?.peineSimple).toContain('3 mois');
    expect(refus.peines?.peineSimple).toContain('3 750');
  });

  it('incitation aux rodéos (F03) : les quatre titres matériels source', () => {
    const f = fiche('l’incitation, l’organisation et la promotion de rodéos motorisés');
    expect(contient(f.materiel, 'INCITER DIRECTEMENT UNE PERSONNE À PARTICIPER À UN RODÉO MOTORISÉ')).toBe(true);
    expect(contient(f.materiel, 'MÊME SI L’INCITATION, L’ORGANISATION OU LA PROMOTION N’A PAS ÉTÉ SUIVIE D’EFFET')).toBe(true);
  });

  it('F04 probité et confiance publique : titres source restaurés', () => {
    const discr = fiche('les discriminations commises par une personne exerçant une fonction publique');
    expect(contient(discr.moral, 'EXISTENCE D’UNE VOLONTÉ DISCRIMINATOIRE')).toBe(true);
    expect(contient(discr.materiel, 'L’OBJET DE LA DISCRIMINATION')).toBe(true);
    const domicile = fiche('les atteintes à l’inviolabilité du domicile (par une personne publique)');
    expect(contient(domicile.materiel, 'UNE INTRODUCTION OU UNE TENTATIVE D\'INTRODUCTION ILLICITE')).toBe(true);
    expect(contient(domicile.moral, 'VOLONTÉ DE PASSER OUTRE LE CONSENTEMENT DE L’INTÉRESSÉ')).toBe(true);
    const secret = fiche('les atteintes au secret des correspondances (par une personne publique)');
    expect(contient(secret.moral, 'VOLONTÉ D’ATTENTER AU SECRET DE LA CORRESPONDANCE')).toBe(true);
    const corruption = fiche('la corruption passive');
    expect(contient(corruption.materiel, 'UN AUTEUR : LE CORROMPU')).toBe(true);
    const trafic = fiche('le trafic d’influence passif (personne publique, mission de SP ou mandat électif)');
    expect(contient(trafic.materiel, 'UN ACTE D’INFLUENCE')).toBe(true);
    expect(contient(trafic.moral, 'CONSCIENCE D’AGIR EN VIOLATION DE SON DEVOIR DE PROBITÉ')).toBe(true);
    const nonDenonciation = fiche('la non-dénonciation de crime');
    expect(contient(nonDenonciation.materiel, 'ABSTENTION DE DÉNONCIATION')).toBe(true);
    expect(contient(nonDenonciation.moral, 'S’ABSTENIR VOLONTAIREMENT DE DÉNONCER UN CRIME')).toBe(true);
    const temoignage = fiche('le témoignage mensonger');
    expect(contient(temoignage.materiel, 'UN TÉMOIGNAGE FAIT SOUS SERMENT')).toBe(true);
    expect(contient(temoignage.moral, 'DESSEIN CONSCIENT DE TROMPER EFFECTIVEMENT LA JUSTICE')).toBe(true);
  });

  it('F04 faux spécialisés et association de malfaiteurs : titres source restaurés', () => {
    for (const name of ['le faux dans un document administratif', 'le faux dans une écriture publique ou authentique']) {
      const f = fiche(name);
      expect(contient(f.materiel, 'L’USAGE DU FAUX'), name).toBe(true);
      expect(contient(f.moral, 'CONCERNANT L’INFRACTION DE FAUX'), name).toBe(true);
      expect(contient(f.moral, 'CONNAISSANCE DE LA FAUSSETÉ DE LA PIÈCE'), name).toBe(true);
    }
    const certificats = fiche('les faux certificats ou attestations');
    expect(contient(certificats.materiel, 'ÉTABLI, FALSIFIÉ OU DONT IL EST FAIT USAGE')).toBe(true);
    expect(contient(certificats.moral, 'CONNAISSANCE DE L’INEXACTITUDE DES FAITS CERTIFIÉS')).toBe(true);
    const association = fiche('l’association de malfaiteurs');
    expect(contient(association.materiel, 'UNE RÉSOLUTION D’AGIR EN COMMUN')).toBe(true);
    expect(contient(association.materiel, 'LE BUT POURSUIVI')).toBe(true);
    expect(contient(association.materiel, 'AU MOINS 2 PERSONNES')).toBe(false);
  });

  it('F05 : titres source restaurés (production, importation, facilitation, cession 222-39, blanchiment 222-38, provocation)', () => {
    const production = fiche('la production ou la fabrication illicites de stupéfiants');
    expect(contient(production.materiel, 'LA PRODUCTION OU LA FABRICATION ILLICITES')).toBe(true);
    expect(contient(production.moral, 'PRODUIRE OU FABRIQUER EN CONNAISSANCE DE CAUSE DES PRODUITS STUPÉFIANTS')).toBe(true);
    const importation = fiche('l’importation ou l’exportation illicites de stupéfiants');
    expect(contient(importation.materiel, 'L’IMPORTATION OU L’EXPORTATION ILLICITES')).toBe(true);
    const facilitation = fiche('la facilitation de l’usage illicite de stupéfiants');
    expect(contient(facilitation.materiel, 'UN ACTE FACILITANT L’USAGE ILLICITE')).toBe(true);
    expect(contient(facilitation.materiel, 'ORDONNANCES FICTIVES')).toBe(false);
    const cession = fiche('la cession ou l’offre illicite de stupéfiants en vue d’une consommation personnelle');
    expect(contient(cession.materiel, 'LA CESSION OU L’OFFRE ILLICITES A UNE PERSONNE EN VUE DE SA CONSOMMATION')).toBe(true);
    const blanchiment = fiche('le blanchiment du produit du trafic de stupéfiants');
    expect(contient(blanchiment.materiel, 'UN AGISSEMENT FACILITANT LE BLANCHIMENT')).toBe(true);
    expect(contient(blanchiment.moral, 'FACILITER EN CONNAISSANCE DE CAUSE LE BLANCHIMENT DES REVENUS DU TRAFIC DE STUPÉFIANTS')).toBe(true);
    const provocation = fiche('la provocation d’un majeur à l’usage ou au trafic de stupéfiants (ou présentation sous un jour favorable)');
    expect(contient(provocation.materiel, 'À COMMETTRE UNE INFRACTION EN MATIÈRE DE STUPÉFIANTS')).toBe(true);
  });

  it('F06 famille : titres source restaurés (abandon, ordonnances, soustractions, privation, provocations)', () => {
    const abandon = fiche('l’abandon de famille');
    expect(contient(abandon.materiel, 'UN ACTE IMPOSANT LE VERSEMENT D’UNE SOMME D’ARGENT')).toBe(true);
    expect(contient(abandon.materiel, 'UN DÉFAUT DE PAIEMENT')).toBe(true);
    const ordonnance = fiche('le non-respect d’une ordonnance de protection du juge aux affaires familiales (violences)');
    expect(contient(ordonnance.materiel, 'LA PERSONNE DOIT SE CONFORMER À L’ORDONNANCE DE PROTECTION')).toBe(true);
    expect(contient(ordonnance.materiel, 'ORDONNANCE PROVISOIRE DE PROTECTION IMMÉDIATE')).toBe(true);
    const ascendant = fiche('la soustraction d’enfant mineur par ascendant');
    expect(contient(ascendant.materiel, 'L’AUTEUR EST UN ASCENDANT DU MINEUR')).toBe(true);
    expect(contient(ascendant.materiel, 'DROIT DE VISION')).toBe(false);
    const privation = fiche('la privation d’aliments ou de soins à mineur de quinze ans (mise en péril)');
    expect(contient(privation.materiel, 'LA COMPROMISSION DE LA SANTÉ DU MINEUR')).toBe(true);
    expect(contient(privation.moral, 'CONSCIENCE DE L’AUTEUR QUE LES PRIVATIONS RISQUENT DE CAUSER UN DOMMAGE')).toBe(true);
    const provCrime = fiche('la provocation directe d’un mineur à commettre un crime ou un délit');
    expect(contient(provCrime.materiel, 'À LA COMMISSION D’UN CRIME OU D’UN DÉLIT')).toBe(true);
    expect(contient(provCrime.moral, 'CONSCIENCE DE L’AUTEUR DE PROVOQUER UN MINEUR')).toBe(true);
  });

  it('F06 sexuel : aggravante sortie du matériel des propositions ; titres captation / diffusion / atteintes > 15 ans', () => {
    const propositions = fiche('les propositions sexuelles à un mineur de quinze ans par moyen électronique');
    expect(contient(propositions.materiel, 'CIRCONSTANCE AGGRAVANTE')).toBe(false);
    expect(contient(propositions.materiel, 'DES PROPOSITIONS SEXUELLES PAR UN MOYEN DE COMMUNICATION ÉLECTRONIQUE')).toBe(true);
    const captation = fiche('la captation, la détention ou la diffusion d’images à caractère pornographique de mineurs');
    expect(contient(captation.materiel, 'UNE EXPLOITATION DE L’IMAGE OU DE LA REPRÉSENTATION')).toBe(true);
    expect(contient(captation.moral, 'CONTRAIRE AUX BONNES MŒURS')).toBe(true);
    const diffusion = fiche('la diffusion d’un message à caractère violent, terroriste, pornographique ou dangereux susceptible d’être vu par un mineur');
    expect(contient(diffusion.moral, 'CONSCIENCE DE L’AUTEUR DE LA POSSIBLE DIFFUSION À DES MINEURS')).toBe(true);
    const atteintes = fiche('les atteintes sexuelles sur mineur de plus de quinze ans avec abus d’autorité');
    expect(atteintes.materiel).not.toContain('ÉDUCER');
    expect(contient(atteintes.materiel, 'UNE VICTIME MINEURE DE PLUS DE QUINZE ANS')).toBe(true);
    expect(contient(atteintes.moral, 'CONSCIENCE DE L’AUTEUR DE L’ACTE ACCOMPLI')).toBe(true);
  });

  it('F07 port/transport : titres source restaurés pour les catégories A/B et C/D', () => {
    const ab = fiche('le port ou le transport sans autorisation ou sans motif légitime (catégories A ou B)');
    expect(contient(ab.materiel, 'LE PORT OU LE TRANSPORT DES MATÉRIELS DE GUERRE')).toBe(true);
    expect(contient(ab.materiel, 'L’INTERDICTION DU PORT OU DU TRANSPORT HORS DU DOMICILE')).toBe(true);
    expect(contient(ab.materiel, 'LES DÉROGATIONS À L’INTERDICTION ABSOLUE DE PORT OU DE TRANSPORT')).toBe(true);
    const cd = fiche('le port ou le transport sans motif légitime d’armes, munitions ou éléments des catégories C ou D (hors faible dangerosité non visée)');
    expect(contient(cd.materiel, 'LE PORT OU LE TRANSPORT D\'ARMES, DE MUNITIONS OU DE LEURS ÉLÉMENTS DE CATÉGORIE C OU D')).toBe(true);
    expect(contient(cd.materiel, 'L\'INTERDICTION DU PORT OU DU TRANSPORT HORS DU DOMICILE')).toBe(true);
  });
});

/**
 * Correctif final (2026-12-25) — garde GLOBALE, suite à la vérification
 * indépendante du gros lot : les chantiers 1A/1B avaient corrigé les
 * fiches récapitulatives, mais le contenu classé FAUX par l'audit
 * subsistait sur les autres surfaces publiées (quiz, flashcards,
 * essentiel, cours, métadonnées de peines). Ce bloc balaye TOUS les
 * fichiers de données et de contenu publiés (hors tests, hors
 * `content/_sources/`, archives non publiées) et interdit le retour
 * des formulations/régimes que les journaux 1A/1B ont classés faux :
 * - grand excès de vitesse : « décret n° 2025-1269 », « délit dès la
 *   première fois », « ne plus raisonner en récidive » (régime source :
 *   délit en état de récidive, art. 132-11 C.P.) ;
 * - ivresse publique et manifeste : article fantôme « L. 237-1 »
 *   (source : L. 234-1 / II et V C.R.) ;
 * - inceste : « 222-31-1 » (source : 222-22-3, 222-23-2/222-23-3,
 *   222-29-3, 227-27-2-1) ;
 * - rodéo motorisé : « loi n° 2026-798 » et suppression de l'élément
 *   danger/tranquillité (« sans condition d'atteinte à la sécurité
 *   des usagers… ») ;
 * - défaut d'assurance : « la négligence suffit » (source : conduire
 *   volontairement en sachant que le véhicule n'est pas assuré).
 */
describe('fidélité fascicules — garde globale toutes surfaces publiées (correctif final 2026-12-25)', () => {
  const EXTENSIONS = new Set(['.ts', '.tsx', '.md', '.mdx', '.json']);

  function fichiersPublies(dir: string): string[] {
    const out: string[] = [];
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === '_sources' || entry.name === 'node_modules') continue;
        out.push(...fichiersPublies(full));
      } else if (
        EXTENSIONS.has(path.extname(entry.name)) &&
        !entry.name.includes('.test.')
      ) {
        out.push(full);
      }
    }
    return out;
  }

  const fichiers = [
    ...fichiersPublies(path.join(process.cwd(), 'src/data')),
    ...fichiersPublies(path.join(process.cwd(), 'content')),
    path.join(process.cwd(), 'src/app/sitemap.ts'),
  ];

  const MOTIFS_INTERDITS: { motif: string; normalise?: boolean; raison: string }[] = [
    { motif: '2025-1269', raison: 'décret fantôme du grand excès de vitesse (1A)' },
    { motif: 'des la premiere fois', normalise: true, raison: 'GEV : délit en récidive, pas dès la première fois (1A)' },
    { motif: 'ne plus raisonner en recidive', normalise: true, raison: 'GEV : la récidive est l’élément du délit (1A)' },
    { motif: '237-1', raison: 'ivresse manifeste : article fantôme, source L. 234-1/II et V (1B)' },
    { motif: '222-31-1', raison: 'inceste : article fantôme (1A, Charlie)' },
    { motif: '2026-798', raison: 'rodéo motorisé : loi absente des fascicules (1B)' },
    { motif: 'negligence suffit', normalise: true, raison: 'défaut d’assurance : le moral source exige la conscience (1B)' },
    {
      motif: "sans condition d'atteinte a la securite des usagers",
      normalise: true,
      raison: 'rodéo motorisé : le danger/tranquillité est un élément source (1B)',
    },
  ];

  for (const { motif, normalise, raison } of MOTIFS_INTERDITS) {
    it(`aucune surface publiée ne contient « ${motif} » (${raison})`, () => {
      const fautifs: string[] = [];
      for (const fichier of fichiers) {
        const brut = readFileSync(fichier, 'utf8');
        const texte = normalise ? normalizeForSearch(ap(brut)) : brut;
        if (texte.includes(motif)) fautifs.push(path.relative(process.cwd(), fichier));
      }
      expect(fautifs).toEqual([]);
    });
  }

  it('les surfaces F03 alignées portent le régime source (récidive / L. 234-1)', () => {
    const quiz = readContent('src/data/quiz-questions-f03.ts');
    expect(quiz).toContain('132-11');
    expect(quiz).toContain('L. 234-1 / II et V');
    const flashcards = readContent('src/data/flashcards-f03.ts');
    expect(normalizeForSearch(ap(flashcards))).toContain('recidive');
    expect(flashcards).toContain('L. 234-1 / II et V');
    const essentiel = readContent('src/data/infractions-essentiel-part4.ts');
    expect(essentiel).toContain('L. 234-1 / II et V');
    expect(normalizeForSearch(ap(essentiel))).toContain('la simple negligence ne suffit pas');
  });
});
