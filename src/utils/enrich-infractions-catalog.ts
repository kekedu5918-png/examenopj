import type { Flashcard } from '@/data/flashcards-data';
import { flashcardsData } from '@/data/flashcards-data';
import { getInfractionsOfficielles } from '@/data/infractions-officielles-registry';
import type { InfractionCatalogItem } from '@/data/recapitulatif-data';
import type { InfractionOfficielleRecord } from '@/types/infractions-officielles';
import {
  formatMaterielFromOfficialRecord,
  formatMoralFromOfficialRecord,
  normalizeInfractionTitleKey,
  shouldUseOfficialElements,
} from '@/utils/official-infraction-elements';

function stripBold(s: string): string {
  return s.replace(/\*\*/g, '').trim();
}

function findOfficialForCatalogItem(
  infractionTitle: string,
  records: InfractionOfficielleRecord[],
): InfractionOfficielleRecord | undefined {
  const key = normalizeInfractionTitleKey(infractionTitle);
  if (!key) return undefined;
  const candidates = records.filter((r) => shouldUseOfficialElements(r));
  // 1. Correspondance exacte du titre normalisé.
  const exact = candidates.find((r) => normalizeInfractionTitleKey(r.titre) === key);
  if (exact) return exact;
  // 2. Préfixe, dans un sens ou dans l'autre : le titre du catalogue
  //    DÉBUTE par le titre de l'enregistrement (« LE MEURTRE… » pour
  //    l'assassinat, « LE VIOL… » pour le viol sur mineur ou incestueux),
  //    ou l'inverse. JAMAIS d'inclusion libre (`includes`) : elle
  //    appliquait l'enregistrement « LE VIOL » à la fiche « L'agression
  //    sexuelle (autre que le viol) » (`f01-p1-r11`), dont la clé
  //    contient « leviol » en suffixe de parenthèse — les éléments du
  //    viol écrasaient alors ceux, corrects, de l'agression sexuelle
  //    (prouvé et corrigé le 2026-12-29 ; balayage des 168 fiches :
  //    ce changement de règle ne modifie aucun autre appariement).
  //    À préfixes multiples, le titre d'enregistrement le plus long
  //    (le plus spécifique) gagne.
  const prefixMatches = candidates
    .map((r) => ({ record: r, rk: normalizeInfractionTitleKey(r.titre) }))
    .filter(({ rk }) => rk.length > 0 && (key.startsWith(rk) || rk.startsWith(key)))
    .sort((a, b) => b.rk.length - a.rk.length);
  return prefixMatches[0]?.record;
}

/**
 * Associe une ligne récap à une flashcard (même catégorie) pour afficher tentative / complicité quand disponibles.
 * Si une entrée `reference/audit/infractions_officielles.json` est marquée complète et correspond au titre,
 * les éléments matériel et moral du fascicule (audit) remplacent ceux du récap TypeScript.
 */
export function enrichInfractionCatalog(items: InfractionCatalogItem[]): InfractionCatalogItem[] {
  const official = getInfractionsOfficielles();

  return items.map((item) => {
    let next: InfractionCatalogItem = item;

    const match = findOfficialForCatalogItem(item.infraction, official);
    if (match) {
      const materiel = formatMaterielFromOfficialRecord(match);
      const moral = formatMoralFromOfficialRecord(match);
      const fromAudit = !!(materiel || moral);
      next = {
        ...next,
        ...(materiel ? { materiel } : {}),
        ...(moral ? { moral } : {}),
        ...(fromAudit ? { elementsSource: 'fascicule_audit' as const } : {}),
      };
    }

    if (!next.flashcardsCat) return next;

    const title = stripBold(next.infraction);
    const pool = flashcardsData.filter((c) => c.categorieSlug === next.flashcardsCat);

    const exact = pool.filter((c) => c.nom === title);
    let fc: Flashcard | undefined =
      exact.find((c) => c.tentative != null && c.tentative !== '') ?? exact[0];

    if (!fc) {
      const long = pool.filter((c) => c.nom.length >= 10);
      fc = long.find((c) => title.includes(c.nom));
    }
    if (!fc) {
      fc = pool.find((c) => c.nom.length >= 6 && (title.includes(c.nom) || c.nom.includes(title)));
    }

    const tentative = fc?.tentative;
    const complicite = fc?.complicite;
    if (!tentative?.trim() && !complicite?.trim()) {
      return next;
    }

    return {
      ...next,
      ...(tentative?.trim() ? { tentative: tentative.trim() } : {}),
      ...(complicite?.trim() ? { complicite: complicite.trim() } : {}),
    };
  });
}
