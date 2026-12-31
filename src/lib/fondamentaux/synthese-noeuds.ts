import type {
  FicheFrontmatterV3,
  FicheSchemaMemo,
} from '@/lib/fondamentaux/fiche-frontmatter-v3';

/**
 * Greffe C (revue générale 2026-12-23, chantier 5) — dérivation
 * déterministe de la « Synthèse en un écran » des fiches fondamentaux.
 *
 * Source des nœuds (aucune réécriture, aucun contenu inventé) :
 * - les 5 lignes de l'`essentiel` V3 (quoi / quand / pouvoirs / delai /
 *   piege), chacune avec l'étiquette propre à la fiche : ce sont les
 *   phrases auto-suffisantes écrites pour tenir en 70–90 mots au total ;
 * - un nœud « Mémo » dérivé de `blocs.memo` (phrase) et de `schemaMemo`
 *   (détail : lignes du tableau / cartes de l'acronyme, en texte brut).
 *
 * Détail déplié sur place : `blocs.definition` pour le nœud Quoi,
 * `blocs.piege` pour le nœud Piège, et pour les autres lignes un extrait
 * (premier paragraphe en texte brut, borné) de la section H2 du cours la
 * mieux appariée par recouvrement de mots — avec le lien d'ancre vers la
 * section complète de l'accordéon existant (`#fiche-section-<id>`).
 *
 * Pastilles Par cœur / Référence — niveau le plus fin que le modèle de
 * contenu existant fournit : le frontmatter ne porte aucun statut par
 * section. Le statut est donc dérivé de la COUCHE du modèle dont le nœud
 * provient, selon le tri qui alimente déjà le mode Par cœur :
 * - « Par cœur » : la définition (quoi — reprise mot pour mot par les
 *   flashcards), les délais et seuils chiffrés (delai — l'auto-test
 *   existant les nomme « délais et seuils par cœur ») et la couche mémo
 *   (`blocs.memo` + `schemaMemo`, le contenu à réciter du mode Par cœur) ;
 * - « Référence » : conditions (quand), pouvoirs/droits détaillés
 *   (pouvoirs) et piège — des repères à retrouver dans le cours, dont le
 *   détail complet vit dans les sections.
 * Ce découpage est une approximation documentée, pas une re-décision
 * fiche par fiche : une relecture humaine peut l'affiner fiche par fiche.
 *
 * Frise des délais : extraite de la seule ligne `essentiel.delai` quand
 * elle contient au moins 2 valeurs en heures/jours convertibles en
 * heures. Échelle LINÉAIRE VRAIE : position % = heures / max × 100
 * (même principe que `frisePourcent` du comparateur GAV validé). Les
 * fiches dont les délais sont en mois/années (prescription, peines…)
 * n'ont pas de frise : une échelle en heures y serait fausse ou vide de
 * sens. Les repères de régimes spéciaux (criminalité organisée,
 * terrorisme, exceptionnel) portent la pastille Référence, comme dans la
 * prévisualisation C corrigée.
 *
 * Repli : retourne `null` si l'essentiel est absent ou incomplet — la
 * page affiche alors l'ancien bloc Essentiel, jamais une synthèse
 * partielle.
 */

export type SyntheseGenre = 'par-coeur' | 'reference';

export type SyntheseNoeud = {
  id: string;
  titre: string;
  phrase: string;
  genre: SyntheseGenre;
  /** Détail affiché quand le nœud est déplié (texte brut, borné). */
  detail?: string;
  /** Lignes de détail supplémentaires (nœud Mémo : lignes du schéma). */
  detailLignes?: string[];
  /** Section du cours appariée : ancre `#fiche-section-<id>`. */
  sectionId?: string;
  sectionTitre?: string;
};

export type SyntheseRepereDelai = {
  heures: number;
  /** Libellé court affiché sur la frise, ex. « 24 h ». */
  label: string;
  /** Clause de la ligne délai d'où le repère est extrait. */
  legende: string;
  genre: SyntheseGenre;
};

export type SyntheseFrise = {
  maxHeures: number;
  reperes: SyntheseRepereDelai[];
};

export type SyntheseFiche = {
  noeuds: SyntheseNoeud[];
  frise: SyntheseFrise | null;
};

/** Position sur la frise, en % — échelle linéaire vraie, jamais d'intervalles égaux. */
export function friseSynthesePourcent(heures: number, maxHeures: number): number {
  if (maxHeures <= 0) return 0;
  return Math.min(100, Math.max(0, (heures / maxHeures) * 100));
}

const CLES_ESSENTIEL = ['quoi', 'quand', 'pouvoirs', 'delai', 'piege'] as const;
type CleEssentiel = (typeof CLES_ESSENTIEL)[number];

const GENRE_PAR_CLE: Record<CleEssentiel, SyntheseGenre> = {
  quoi: 'par-coeur',
  quand: 'reference',
  pouvoirs: 'reference',
  delai: 'par-coeur',
  piege: 'reference',
};

const ETIQUETTES_DEFAUT = ['Quoi', 'Repère', 'À retenir', 'Chiffres', 'Piège'] as const;

/* ── Texte brut depuis le markdown ─────────────────────────────────── */

function texteBrut(markdown: string): string {
  return markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(\*|_)(.*?)\1/g, '$2')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Premier paragraphe significatif d'une section, borné à ~320 caractères. */
export function extraitSection(bodyMd: string, max = 320): string | undefined {
  const paragraphes = bodyMd
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p && !p.startsWith('|') && !p.startsWith('#') && !p.startsWith('!['));
  for (const p of paragraphes) {
    const brut = texteBrut(p);
    if (brut.length < 40) continue;
    if (brut.length <= max) return brut;
    const coupe = brut.slice(0, max);
    const dernierePhrase = Math.max(coupe.lastIndexOf('. '), coupe.lastIndexOf(' ; '));
    return (dernierePhrase > 120 ? coupe.slice(0, dernierePhrase + 1) : coupe.trimEnd()) + '…';
  }
  return undefined;
}

/* ── Appariement ligne d'essentiel ↔ section du cours ──────────────── */

const MOTS_VIDES = new Set([
  'avec', 'pour', 'dans', 'sont', 'cette', 'celui', 'celle', 'entre', 'leurs', 'leur',
  'plus', 'moins', 'tous', 'toute', 'toutes', 'fait', 'être', 'avoir', 'elle', 'elles',
  'alors', 'aussi', 'ainsi', 'selon', 'lors', 'dont', 'quel', 'quelle', 'cours',
]);

function motsCles(texte: string): Set<string> {
  const norm = texte
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
  const mots = norm.match(/[a-z]{4,}/g) ?? [];
  return new Set(mots.filter((m) => !MOTS_VIDES.has(m)));
}

function meilleureSection(
  phrase: string,
  etiquette: string,
  sections: Array<{ id: string; title: string; bodyMd: string }>,
  dejaPrises: Set<string>,
): { id: string; title: string; bodyMd: string } | undefined {
  const cible = motsCles(`${etiquette} ${phrase}`);
  if (cible.size === 0) return undefined;
  let meilleur: { section: (typeof sections)[number]; score: number } | undefined;
  for (const section of sections) {
    if (section.id === 'intro' || dejaPrises.has(section.id)) continue;
    const titreMots = motsCles(section.title);
    const corpsMots = motsCles(section.bodyMd.slice(0, 900));
    let score = 0;
    for (const mot of cible) {
      if (titreMots.has(mot)) score += 3;
      else if (corpsMots.has(mot)) score += 1;
    }
    if (score > 0 && (!meilleur || score > meilleur.score)) meilleur = { section, score };
  }
  return meilleur && meilleur.score >= 3 ? meilleur.section : undefined;
}

/* ── Nœud Mémo : détail depuis le schéma mémo ──────────────────────── */

function lignesSchemaMemo(schema: FicheSchemaMemo): string[] {
  if (schema.type === 'acronyme') {
    return (schema.cards ?? []).slice(0, 8).map((c) => `${c.lettre} — ${c.mot} : ${c.desc}`);
  }
  const rows = 'rows' in schema ? schema.rows ?? [] : [];
  return rows.slice(0, 8).map((row) =>
    Object.entries(row)
      .filter(([cle]) => cle !== '#')
      .map(([cle, val]) => `${cle} : ${val}`)
      .join(' · '),
  );
}

/* ── Frise des délais ──────────────────────────────────────────────── */

const REGIME_SPECIAL = /organis|terroris|sp[ée]cial|exceptionn|d[ée]rogat/i;

/**
 * Extrait les repères horaires de la ligne délai. Heures et jours
 * uniquement (1 jour = 24 h) ; mois/années → pas de frise (null).
 */
export function extraireFriseDelais(delai: string): SyntheseFrise | null {
  const clauses = delai.split(/[;;]/).map((c) => c.trim()).filter(Boolean);
  const parHeures = new Map<number, SyntheseRepereDelai>();
  const motif = /(\d{1,3})\s*(heures?|h|jours?)\b/gi;
  for (const clause of clauses.length ? clauses : [delai]) {
    const matches = [...clause.matchAll(motif)];
    matches.forEach((m, idx) => {
      const valeur = Number.parseInt(m[1]!, 10);
      if (!Number.isFinite(valeur) || valeur <= 0) return;
      const heures = /jour/i.test(m[2]!) ? valeur * 24 : valeur;
      if (heures > 24 * 366 || parHeures.has(heures)) return;
      // Légende : le segment de clause propre à ce repère (entre le
      // repère précédent et le suivant), pas toute la clause partagée.
      const debut = idx === 0 ? 0 : (matches[idx - 1]!.index ?? 0) + matches[idx - 1]![0].length;
      const fin = idx + 1 < matches.length ? matches[idx + 1]!.index ?? clause.length : clause.length;
      const segment = clause
        .slice(debut, fin)
        // Séparateurs en tête : ponctuation, plus le mot « et » entier
        // quand il relie deux repères. Jamais de classe [et] : elle
        // mangeait le « e » initial de « en criminalité organisée »
        // (légende du repère 144 h de la frise GAV rendue « n
        // criminalité… », constaté au lot correctif immédiat
        // 2026-12-31, point 5).
        .replace(/^[\s,;]+(?:et[\s,;]+)?/i, '')
        .replace(/[\s,;.]+$/, '')
        .trim();
      const legendeBrute = segment || clause;
      parHeures.set(heures, {
        heures,
        label: heures % 24 === 0 && heures >= 48 ? `${heures / 24} j (${heures} h)` : `${heures} h`,
        legende: legendeBrute.length > 90 ? legendeBrute.slice(0, 89).trimEnd() + '…' : legendeBrute,
        genre: REGIME_SPECIAL.test(legendeBrute) ? 'reference' : 'par-coeur',
      });
    });
  }
  const valeurs = [...parHeures.values()].sort((a, b) => a.heures - b.heures);
  if (valeurs.length < 2 || valeurs.length > 6) return null;
  const max = valeurs[valeurs.length - 1]!.heures;
  // Garde-fou anti-frise trompeuse : tous les repères doivent être des
  // durées ≥ 24 h et le plafond ≥ 48 h. En dessous, la ligne mélange
  // vraisemblablement des horaires d'ouverture ou des repères hétérogènes
  // (ex. fiche entraînement : « perquisitions de 6 à 21 heures » à côté
  // de « flagrance 16 jours ») — mieux vaut pas de frise qu'une fausse.
  if (max < 48 || valeurs.some((v) => v.heures < 24)) return null;
  const reperes: SyntheseRepereDelai[] = [
    { heures: 0, label: '0 h', legende: 'Début', genre: 'par-coeur' },
    ...valeurs,
  ];
  return { maxHeures: max, reperes };
}

/* ── Dérivation complète ───────────────────────────────────────────── */

export function deriveSynthese(
  data: FicheFrontmatterV3,
  sections: Array<{ id: string; title: string; bodyMd: string }>,
): SyntheseFiche | null {
  const { essentiel, blocs, schemaMemo } = data;
  if (!essentiel || CLES_ESSENTIEL.some((cle) => !essentiel[cle] || essentiel[cle].length < 20)) {
    return null;
  }
  const etiquettes = essentiel.etiquettes ?? ETIQUETTES_DEFAUT;
  const prises = new Set<string>();
  const noeuds: SyntheseNoeud[] = CLES_ESSENTIEL.map((cle, i) => {
    const phrase = essentiel[cle];
    const base: SyntheseNoeud = {
      id: `synthese-${cle}`,
      titre: etiquettes[i]!,
      phrase,
      genre: GENRE_PAR_CLE[cle],
    };
    if (cle === 'quoi') return { ...base, detail: blocs.definition };
    if (cle === 'piege') return { ...base, detail: blocs.piege };
    const section = meilleureSection(phrase, etiquettes[i]!, sections, prises);
    if (section) {
      prises.add(section.id);
      const extrait = extraitSection(section.bodyMd);
      if (extrait) {
        return { ...base, detail: extrait, sectionId: section.id, sectionTitre: section.title };
      }
      return { ...base, sectionId: section.id, sectionTitre: section.title };
    }
    if (cle === 'delai') {
      // Repli du nœud Délai : les 4 chiffres clés de la fiche (stats du
      // frontmatter, non affichés ailleurs dans le panneau) — un détail
      // factuel et sourcé plutôt qu'un nœud mort non dépliable.
      return {
        ...base,
        detailLignes: data.stats.map((s) => `${s.num} — ${s.label}`),
      };
    }
    return base;
  });

  const lignes = lignesSchemaMemo(schemaMemo);
  noeuds.push({
    id: 'synthese-memo',
    titre: 'Mémo',
    phrase: blocs.memo,
    genre: 'par-coeur',
    detailLignes: lignes.length ? lignes : undefined,
    detail: lignes.length ? undefined : blocs.pointCle,
  });

  return { noeuds, frise: extraireFriseDelais(essentiel.delai) };
}
