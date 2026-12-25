import type { MetadataRoute } from 'next';

import { ENQUETES } from '@/data/enquetes-data';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { listMarkdownBasenames, readMarkdownFile, slugFromBasename } from '@/lib/content/markdown';
import { buildInfractionSlugMap } from '@/utils/infraction-slug';
import { getSiteUrl } from '@/utils/site-url';

function priorityForPath(path: string): number {
  if (path === '') return 1;
  if (path === '/fondamentaux' || path === '/infractions' || path === '/enquetes' || path === '/entrainement') return 0.9;
  if (path === '/pricing' || path.startsWith('/epreuves')) return 0.8;
  if (path === '/methodologie' || path.startsWith('/methodologie/')) return 0.85;
  if (path.startsWith('/entrainement')) return 0.65;
  if (path.startsWith('/fondamentaux/')) return 0.75;
  if (path.startsWith('/infractions/')) return 0.72;
  if (path.startsWith('/enquetes/')) return 0.75;
  return 0.7;
}

/**
 * `lastmod` du sitemap — politique (revue générale 2026-12-23, chantier 8) :
 * on n'annonce une date que si elle est réelle et propre au contenu.
 * Jamais la date du jour : un `lastModified` qui bouge à chaque crawl est
 * ignoré par les moteurs. Quand les données ne portent aucune date réelle
 * pour un type d'URL, on omet `lastModified` pour ce type.
 *
 * - Pages statiques, hub et enquêtes : aucune date de modification fiable
 *   dans les données → `lastModified` omis.
 * - Fiches fondamentaux : date du frontmatter `derniereMiseAJour` de chaque
 *   fichier Markdown — sauf la valeur `2025-12-01`, apposée en masse sur
 *   44 fiches sur 46 (c'est la version du programme officiel, pas une date
 *   de modification propre à la fiche) : traitée comme fictive, jamais émise.
 * - Fiches infractions : le catalogue (`recapitulatif-data`) ne porte aucune
 *   date par fiche → `lastModified` omis, sauf les deux fiches réellement
 *   mises à jour le 20/12/2026 (homicide routier : fusion du doublon ;
 *   grand excès de vitesse : alignement sur le fascicule F03 —
 *   délit constitué en état de récidive, art. 132-11 C.P.), documentées
 *   ci-dessous.
 */
const BULK_PLACEHOLDER_DATE_ISO = '2025-12-01';
const INFRACTIONS_UPDATED_2026_12_20 = new Set(['homicide-routier', 'grand-exces-de-vitesse']);
const INFRACTIONS_UPDATED_DATE = new Date('2026-12-20T00:00:00Z');

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();

  /** `/premium` est volontairement omis (redirection 301 vers `/pricing`). */
  const mainPages = ['', '/pricing', '/a-propos', '/contact', '/cgv', '/mentions-legales', '/politique-de-confidentialite'];

  const pillarPages = [
    '/fondamentaux',
    '/fondamentaux/garde-a-vue-audition-libre',
    '/fondamentaux/libertes-publiques',
    '/fondamentaux/juridictions-execution',
    '/fondamentaux/circonstances-aggravantes',
    '/fondamentaux/police-judiciaire-actes',
    '/fondamentaux/classifications-armes-stupefiants',
    '/enquetes',
  ];

  const epreuvesPages = ['/epreuves', '/epreuves/epreuve-1', '/epreuves/epreuve-2', '/epreuves/epreuve-3'];

  /** Rubrique méthodologie (lots 1-2) : lecture gratuite et indexable, comme les pages épreuves. */
  const methodologiePages = [
    '/methodologie',
    '/methodologie/parcours',
    '/methodologie/diagnostic',
    '/methodologie/epreuve-1',
    '/methodologie/epreuve-2',
    '/methodologie/epreuve-3',
    '/methodologie/erreurs',
    '/methodologie/grilles',
    '/methodologie/jour-j',
    '/methodologie/exercices',
    '/methodologie/copies-annotees',
    '/methodologie/plan-hebdomadaire',
  ];

  /**
   * Atterrissage entraînement indexable : le hub `/entrainement` surcharge
   * `robots: { index: true, follow: true }` malgré le layout noindex hérité
   * par les outils (quiz, flashcards, parcours, examen blanc…), qui restent
   * exclus du sitemap. Les deux ateliers surchargent aussi en indexable.
   */
  const entrainementPages = ['/entrainement', '/entrainement/redaction-pv', '/entrainement/rapport-synthese'];

  const infractionsPages = ['/infractions', '/essentiel'];

  const allStaticPaths = [
    ...mainPages,
    ...pillarPages,
    ...epreuvesPages,
    ...methodologiePages,
    ...entrainementPages,
    ...infractionsPages,
  ];

  // Pas de date de modification fiable pour les pages statiques : on omet
  // `lastModified` plutôt que d'annoncer la date du jour.
  const staticEntries: MetadataRoute.Sitemap = allStaticPaths.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: priorityForPath(path),
  }));

  const coursBasenames = await listMarkdownBasenames('cours');
  const fondamentauxFicheEntries: MetadataRoute.Sitemap = await Promise.all(
    coursBasenames.map(async (b) => {
      const slug = slugFromBasename(b);
      const p = `/fondamentaux/${slug}`;
      const { data } = await readMarkdownFile(`cours/${b}.md`);
      const rawDate = data.derniereMiseAJour;
      const lastModified =
        typeof rawDate === 'string' &&
        /^\d{4}-\d{2}-\d{2}$/.test(rawDate) &&
        rawDate !== BULK_PLACEHOLDER_DATE_ISO
          ? new Date(`${rawDate}T00:00:00Z`)
          : undefined;
      return {
        url: `${base}${p}`,
        ...(lastModified ? { lastModified } : {}),
        changeFrequency: 'monthly' as const,
        priority: priorityForPath(p),
      };
    }),
  );

  const infractionsCatalog = getInfractionsCatalog();
  const infractionSlugMap = buildInfractionSlugMap(infractionsCatalog);
  const infractionSlugEntries: MetadataRoute.Sitemap = infractionsCatalog.map((row) => {
    const slug = infractionSlugMap.get(row.id);
    const p = `/infractions/${slug}`;
    const lastModified = slug && INFRACTIONS_UPDATED_2026_12_20.has(slug) ? INFRACTIONS_UPDATED_DATE : undefined;
    return {
      url: `${base}${p}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: 'monthly' as const,
      priority: priorityForPath(p),
    };
  });

  /** Enquêtes dynamiques — chaque scénario a une URL canonique indexable. */
  const enqueteEntries: MetadataRoute.Sitemap = ENQUETES.map((e) => {
    const p = `/enquetes/${e.id}`;
    return {
      url: `${base}${p}`,
      changeFrequency: 'monthly' as const,
      priority: priorityForPath(p),
    };
  });

  return [...staticEntries, ...fondamentauxFicheEntries, ...infractionSlugEntries, ...enqueteEntries];
}
