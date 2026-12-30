import {
  estimateReadingMinutes,
  extractFasciculeTag,
  isPublicTag,
} from '@/lib/content/course-plan-meta';
import { listMarkdownBasenames, readMarkdownFile, slugFromBasename } from '@/lib/content/markdown';
import {
  essentielSchema,
  type FicheEssentiel,
  parseFicheFrontmatterV3,
} from '@/lib/fondamentaux/fiche-frontmatter-v3';
import { splitMarkdownByH2, stripLeadingH1 } from '@/lib/fondamentaux/split-markdown-h2';

/** Forme publique envoyée au navigateur : aucun code interne de support. */
export type PublicCourseSummary = Omit<CourseSummary, 'fasciculeTag'> & { themeLabel?: string };

export type CourseSummary = {
  slug: string;
  title: string;
  /** Accroche SEO / carte hub (frontmatter V3) */
  description?: string;
  /** Temps de lecture estimé sur le texte affiché (180 mots/min), en minutes */
  dureeLectureMinutes?: number;
  /** Tag fascicule SDCP type `F11` si présent */
  fasciculeTag?: string;
  tags: string[];
  /** I–VI si présent dans le frontmatter */
  partieLabel?: string;
  /** 1–6 pour filtrage (dérivé de `partie` ou d’un entier) */
  partieIndex?: number;
  chapitre?: number;
  loi2025?: boolean;
  /** Essentiel 5 lignes du frontmatter V3, repris tel quel (vue « L'essentiel par thème »). */
  essentiel?: FicheEssentiel;
  /**
   * Sections H2 de la fiche (fiches V3 uniquement : ce sont les
   * accordéons du plan détaillé). `id` = ancre complète de l'accordéon
   * (`fiche-section-…`), pour les liens profonds et l'indexation des
   * sections par la recherche du hub — titres verbatim, rien d'autre
   * que le sommaire déjà visible sur la fiche.
   */
  sections?: Array<{ id: string; title: string }>;
};

const PARTIE_ROMAIN_TO_INDEX: Readonly<Record<string, number>> = {
  I: 1,
  II: 2,
  III: 3,
  IV: 4,
  V: 5,
  VI: 6,
};

const PARTIE_INDEX_TO_ROMAIN: ReadonlyArray<string> = ['I', 'II', 'III', 'IV', 'V', 'VI'];

function parseChapitre(value: unknown): number | undefined {
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) return Math.trunc(value);
  if (typeof value === 'string' && /^\d+$/.test(value.trim())) return Math.trunc(Number(value));
  return undefined;
}

function parsePartieIndex(data: Record<string, unknown>): number | undefined {
  const raw = data.partie;
  if (typeof raw === 'number' && raw >= 1 && raw <= 6 && Number.isInteger(raw)) return raw;
  if (typeof raw === 'string') {
    const t = raw.trim();
    if (/^[1-6]$/.test(t)) return Number(t);
    const u = t.toUpperCase();
    if (u in PARTIE_ROMAIN_TO_INDEX) return PARTIE_ROMAIN_TO_INDEX[u];
  }
  return undefined;
}

function parseLoi2025(data: Record<string, unknown>): boolean | undefined {
  const v = data.loi2025;
  if (v === true) return true;
  if (v === false) return false;
  if (v === 'true' || v === 'True') return true;
  if (v === 'false' || v === 'False') return false;
  return undefined;
}

export async function getCourseSummaries(): Promise<CourseSummary[]> {
  const basenames = await listMarkdownBasenames('cours');
  const out: CourseSummary[] = [];
  for (const base of basenames) {
    const { data: raw, content } = await readMarkdownFile(`cours/${base}.md`);
    const data = raw as Record<string, unknown>;
    const title = typeof data.title === 'string' ? data.title : base.replace(/-/g, ' ');
    const description =
      typeof data.description === 'string' && data.description.trim() ? data.description.trim() : undefined;
    const tags = Array.isArray(data.tags)
      ? data.tags.filter((t): t is string => typeof t === 'string' && isPublicTag(t))
      : [];
    const chapitre = parseChapitre(data.chapitre);
    const partieIndex = parsePartieIndex(data);
    const pl = data.partie;
    const partieLabel =
      typeof pl === 'string'
        ? pl
        : typeof pl === 'number' && Number.isInteger(pl) && pl >= 1 && pl <= 6
          ? PARTIE_INDEX_TO_ROMAIN[pl - 1]
          : undefined;
    const loi2025 = parseLoi2025(data);
    const essentielParsed = essentielSchema.safeParse(data.essentiel);
    const essentiel = essentielParsed.success ? essentielParsed.data : undefined;
    // Sections indexables : seulement si la fiche est au format V3
    // (même condition que le rendu en accordéons de la page fiche —
    // une fiche legacy n'a pas d'ancre `fiche-section-…` à cibler).
    const sections = parseFicheFrontmatterV3(data).success
      ? splitMarkdownByH2(stripLeadingH1(content)).map((s) => ({
          id: `fiche-section-${s.id}`,
          title: s.title,
        }))
      : undefined;
    const dureeLectureMinutes = estimateReadingMinutes(data, content);
    const fasciculeTag = extractFasciculeTag(tags);

    out.push({
      slug: slugFromBasename(base),
      title,
      description,
      dureeLectureMinutes,
      fasciculeTag,
      tags,
      partieLabel,
      partieIndex,
      chapitre,
      loi2025,
      essentiel,
      sections,
    });
  }
  return out.sort((a, b) => {
    const ca = a.chapitre ?? 9999;
    const cb = b.chapitre ?? 9999;
    if (ca !== cb) return ca - cb;
    return a.title.localeCompare(b.title, 'fr');
  });
}

export async function resolveCourseBasename(slug: string): Promise<string | null> {
  const basenames = await listMarkdownBasenames('cours');
  for (const b of basenames) {
    if (slugFromBasename(b) === slug.toLowerCase()) return b;
  }
  return null;
}
