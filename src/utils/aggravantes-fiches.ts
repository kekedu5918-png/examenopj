import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { buildInfractionSlugMap, plainInfractionName } from '@/utils/infraction-slug';
import { normalizeForSearch } from '@/utils/search-normalize';

/**
 * Liens grille des 27 circonstances aggravantes -> fiches infractions.
 * Exemples curés : chaque exemple vise une fiche réelle du catalogue et
 * une circonstance aggravante de sa référence peines ; la peine aggravée
 * affichée est lue dans les données de la fiche, jamais recopiée ici.
 * La cryptologie n'a pas d'exemple dans les références peines des fiches :
 * elle reste sans lien plutôt qu'avec un exemple inventé.
 */

export type AggravanteFicheExemple = {
  /** Nom public de la fiche. */
  infraction: string;
  /** Slug public de la fiche. */
  slug: string;
  /** Peine aggravée de référence lue dans la fiche. */
  peineAggravee: string;
};

type ExempleCuré = { infraction: string; circonstanceContient: string };

const VIOLENCES_ITT_SUP = 'Les violences ayant entraîné une ITT supérieure à 8 jours';
const VIOLENCES_ITT_INF = 'Les violences ayant entraîné une ITT ≤ 8 jours ou sans ITT';

const EXEMPLES: Record<string, ExempleCuré[]> = {
  'Bande organisée': [
    { infraction: 'Le vol', circonstanceContient: 'commis en bande organisée' },
    { infraction: 'Le blanchiment', circonstanceContient: 'bande organisée' },
  ],
  'Guet-apens': [{ infraction: 'Le meurtre', circonstanceContient: 'guet-apens' }],
  Préméditation: [{ infraction: 'Le meurtre', circonstanceContient: 'Préméditation' }],
  Effraction: [{ infraction: 'Le vol', circonstanceContient: 'effraction' }],
  Escalade: [{ infraction: 'Le vol', circonstanceContient: 'escalade' }],
  'Port ou usage d’une arme': [
    { infraction: 'Le vol', circonstanceContient: "usage ou menace d'une arme" },
    { infraction: 'Le viol', circonstanceContient: "usage ou menace d'une arme" },
  ],
  'Caractère raciste': [
    { infraction: VIOLENCES_ITT_INF, circonstanceContient: 'prétendue race' },
  ],
  'Caractère homophobe ou sexiste': [
    { infraction: VIOLENCES_ITT_INF, circonstanceContient: 'orientation sexuelle' },
  ],
  'Qualité de conjoint, concubin ou partenaire de PACS de la victime': [
    { infraction: 'Le viol', circonstanceContient: 'conjoint, concubin ou partenaire de PACS' },
    { infraction: 'Le meurtre', circonstanceContient: 'conjoint, concubin ou partenaire de PACS' },
  ],
  'Incapacité totale de travail (ITT)': [
    { infraction: 'Le vol', circonstanceContient: 'ITT de plus de huit jours' },
  ],
  'Mutilation ou infirmité permanente': [
    { infraction: 'Le vol', circonstanceContient: 'mutilation ou une infirmité permanente' },
    { infraction: 'Le viol', circonstanceContient: 'mutilation ou infirmité permanente' },
  ],
  'Mort sans intention de la donner': [
    { infraction: 'Le viol', circonstanceContient: 'Mort de la victime' },
    { infraction: 'Le vol', circonstanceContient: 'violences ayant entraîné la mort' },
  ],
  'Minorité de quinze ans de la victime': [
    { infraction: 'Le viol', circonstanceContient: 'mineur de 15 ans' },
    { infraction: VIOLENCES_ITT_SUP, circonstanceContient: 'mineur de 15 ans' },
  ],
  'Particulière vulnérabilité de la victime': [
    { infraction: 'Le viol', circonstanceContient: 'particulièrement vulnérable' },
  ],
  'Victime se livrant à la prostitution': [
    { infraction: 'Le viol', circonstanceContient: 'se livrant à la prostitution' },
  ],
  'Victime dépositaire de l’autorité publique': [
    { infraction: VIOLENCES_ITT_SUP, circonstanceContient: "dépositaire de l'autorité publique" },
  ],
  'Victime parente d’un dépositaire de l’autorité publique': [
    { infraction: VIOLENCES_ITT_SUP, circonstanceContient: 'personne vivant au domicile' },
  ],
  'Victime chargée d’une mission de service public': [
    { infraction: VIOLENCES_ITT_SUP, circonstanceContient: "mission de service public" },
  ],
  'Victime témoin, victime ou partie civile': [
    { infraction: VIOLENCES_ITT_SUP, circonstanceContient: 'témoin, victime ou partie civile' },
  ],
  'Victime ascendante de l’auteur': [
    { infraction: VIOLENCES_ITT_SUP, circonstanceContient: 'ascendant légitime' },
    { infraction: 'Le meurtre', circonstanceContient: 'ascendant ou père/mère adoptifs' },
  ],
  'Auteur dépositaire de l’autorité publique ou chargé d’une mission de service public': [
    { infraction: VIOLENCES_ITT_SUP, circonstanceContient: "par un dépositaire de l'autorité publique" },
    { infraction: 'Le vol', circonstanceContient: "personne dépositaire de l'autorité publique" },
  ],
  'Auteur ascendant de la victime ou ayant autorité sur elle': [
    { infraction: 'Le viol', circonstanceContient: 'ascendant ou une personne ayant autorité' },
  ],
  'Auteur abusant de son autorité': [
    { infraction: 'Le viol', circonstanceContient: "abus de l'autorité" },
  ],
  'Utilisation d’un réseau de communication électronique': [
    { infraction: 'Le viol', circonstanceContient: 'réseau de communication électronique' },
  ],
  'Établissement d’enseignement ou d’éducation, locaux de l’administration': [
    { infraction: VIOLENCES_ITT_SUP, circonstanceContient: "établissement d'enseignement" },
    { infraction: 'Le vol', circonstanceContient: "établissement d'enseignement" },
  ],
  'Auteur en état d’ivresse manifeste ou sous l’emprise manifeste de stupéfiants': [
    { infraction: 'Le viol', circonstanceContient: 'ivresse manifeste' },
    { infraction: 'Le meurtre', circonstanceContient: 'ivresse manifeste' },
  ],
};

/** Exemples de fiches liés à une circonstance, peine aggravée de référence incluse. */
export function exemplesFichesPourAggravante(nom: string): AggravanteFicheExemple[] {
  const exemples = EXEMPLES[nom] ?? [];
  if (exemples.length === 0) return [];
  const catalog = getInfractionsCatalog();
  const slugMap = buildInfractionSlugMap(catalog);
  const out: AggravanteFicheExemple[] = [];
  for (const exemple of exemples) {
    const item = catalog.find(
      (i) => plainInfractionName(i.infraction) === exemple.infraction,
    );
    const aggravante = item?.peines?.aggravantes.find((a) =>
      normalizeForSearch(a.circonstance).includes(
        normalizeForSearch(exemple.circonstanceContient),
      ),
    );
    if (!item || !aggravante) continue;
    out.push({
      infraction: exemple.infraction,
      slug: slugMap.get(item.id) ?? '',
      peineAggravee: aggravante.peine,
    });
  }
  return out;
}
