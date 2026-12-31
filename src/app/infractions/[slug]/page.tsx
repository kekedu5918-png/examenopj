import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';

import { FlashcardRichText } from '@/components/flashcards/flashcard-rich-text';
import { FicheEssentiel } from '@/components/fondamentaux/fiche/FicheEssentiel';
import { FicheAutoTestElements } from '@/components/infractions/FicheAutoTestElements';
import { FicheParCoeurHero } from '@/components/infractions/FicheParCoeurHero';
import { FicheRestitution } from '@/components/infractions/FicheRestitution';
import { FicheSommaireMobile } from '@/components/infractions/FicheSommaireMobile';
import { PeinesAggravantesList } from '@/components/infractions/PeinesAggravantesList';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { PageSommaire } from '@/components/layout/PageSommaire';
import { RecapBulletCell } from '@/components/recapitulatif/RecapBulletCell';
import { GlassCard } from '@/components/ui/GlassCard';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { APP_NAME } from '@/constants/site';
import { getInfractionEssentiel } from '@/data/infractions-essentiel';
import { INFRACTION_FAMILY_OPTIONS } from '@/data/infractions-family-filter';
import { droitVerifieMention } from '@/data/infractions-peines';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { buildElementsRestitutionFiche, buildRestitutionFiche } from '@/data/restitution-fiche';
import { enrichInfractionCatalog } from '@/utils/enrich-infractions-catalog';
import {
  buildInfractionSlugMap,
  plainInfractionName,
  resolveInfractionSlug,
} from '@/utils/infraction-slug';
import { FAMILY_BY_THEME, toPublicInfractionItem } from '@/utils/public-infractions-catalog';
import { infractionSeoDescription, infractionSeoTitle } from '@/utils/seo-description';
import { openGraphForPage } from '@/utils/seo-metadata';
import { getSiteUrl } from '@/utils/site-url';

// Contenu public identique pour tous les visiteurs (aucune lecture de
// session ni de droit d'accès côté serveur sur cette page ; le chrome
// personnalisé est isolé derrière Suspense dans le layout) : ISR 1 h.
export const revalidate = 3600;
function resolveInfraction(slug: string) {
  const catalog = enrichInfractionCatalog(getInfractionsCatalog());
  return resolveInfractionSlug(catalog, slug);
}

export async function generateStaticParams() {
  const catalog = getInfractionsCatalog();
  const slugMap = buildInfractionSlugMap(catalog);
  return catalog.map((item) => ({ slug: slugMap.get(item.id)! }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const resolved = resolveInfraction(params.slug);
  if (!resolved) return {};
  const title = infractionSeoTitle(resolved.item);
  const description = infractionSeoDescription(resolved.item);
  const path = `/infractions/${resolved.slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    ...openGraphForPage(path, title, description),
  };
}

export default function InfractionSlugPage({ params }: { params: { slug: string } }) {
  const resolved = resolveInfraction(params.slug);
  if (!resolved) notFound();
  // Filet de sécurité : le middleware répond déjà en 301 pour les anciens slugs codés.
  if (resolved.isLegacy) permanentRedirect(`/infractions/${resolved.slug}`);

  const { item, slug } = resolved;
  const ficheId = item.id;
  const essentiel = getInfractionEssentiel(ficheId);
  const restitution = buildRestitutionFiche(item);
  // Auto-test précoce (chantier 3) : discrimination matériel/moral sur
  // les éléments réels de la fiche, juste après leur lecture.
  const elementsTest = buildElementsRestitutionFiche(item);
  // Segments mot pour mot du bloc « À savoir par cœur » (direction A,
  // 2026-12-29) : SOURCE UNIQUE — le héros consomme le `motPourMot`
  // PUBLIC, exactement celui des cartes de liste et du mode Par cœur
  // (`toPublicInfractionItem`, extraction depuis le catalogue BRUT).
  // Le lot initial extrayait les segments de la fiche ENRICHIE : sur
  // 13 fiches (dont le Vol), le héros affichait d'autres segments que
  // le Par cœur — le candidat apprenait une formulation et s'en faisait
  // tester une autre (écart B1 de l'évaluation du 2026-12-29, corrigé).
  // L'unicité des trois chemins est verrouillée fiche par fiche par
  // `infractions-segments-garde.test.ts`. Aucun contenu réécrit.
  // Couverture mesurée : 166 fiches complètes (matériel + moral),
  // 2 partielles, 0 sans segment.
  const rawItem = getInfractionsCatalog().find((i) => i.id === ficheId);
  const parCoeurSegments = toPublicInfractionItem(item, rawItem).motPourMot;
  const hasParCoeurHero =
    parCoeurSegments.materiel.length > 0 || parCoeurSegments.moral.length > 0;

  // Sommaire unique de la fiche, partagé par la barre mobile sticky
  // (premier écran, chantier 6) et le sommaire latéral desktop.
  const sommaireItems = [
    ...(hasParCoeurHero ? [{ id: 'a-savoir-par-coeur', label: 'À savoir par cœur' }] : []),
    ...(essentiel ? [{ id: 'fiche-essentiel', label: 'Essentiel' }] : []),
    { id: 'element-legal', label: 'Élément légal' },
    { id: 'element-materiel', label: 'Élément matériel' },
    { id: 'element-moral', label: 'Élément moral' },
    ...(elementsTest.length > 0
      ? [{ id: 'auto-test-elements', label: 'Auto-test : les éléments' }]
      : []),
    ...(item.peines && (item.peines.peineSimple || item.peines.aggravantes.length > 0)
      ? [{ id: 'peines', label: 'Peines et circonstances aggravantes' }]
      : []),
    ...(restitution.length > 0
      ? [{ id: 'verifie-que-tu-sais', label: 'Vérifie que tu sais' }]
      : []),
  ];
  const plainTitle = plainInfractionName(item.infraction);
  const familyOption = INFRACTION_FAMILY_OPTIONS.find(
    (opt) => opt.id === FAMILY_BY_THEME[item.fascicule],
  );
  const description = infractionSeoDescription(item);
  const base = getSiteUrl();
  const canonicalUrl = `${base}/infractions/${slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Infractions',
            item: `${base}/infractions`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: plainTitle,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@type': 'Article',
        '@id': `${canonicalUrl}#article`,
        headline: plainTitle,
        description,
        inLanguage: 'fr-FR',
        isPartOf: {
          '@type': 'WebSite',
          name: APP_NAME,
          url: base,
        },
      },
    ],
  };

  return (
    <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.infractions} pad='tight'>
      <script
        type='application/ld+json'
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className='lg:grid lg:grid-cols-[minmax(0,42rem)_13rem] lg:justify-center lg:gap-8 xl:gap-10'>
        {/* Couche document (Lot 3 bis) : la fiche se lit sur papier dans
            le chrome nuit — scope papier sur la colonne de lecture
            (tokens + fond papier). Le panneau définitif (halo, ombre,
            étiquette) reste le Lot 5 ; le sommaire latéral, lui, est du
            chrome : il reste en nuit, hors du panneau. */}
        <div data-fq-paper className='fq-paper-scope min-w-0 rounded-2xl px-4 pb-5 pt-1 sm:px-6 sm:py-6'>
      {/* D5 (audit mobile 2026-12-24) : le fil d'Ariane ne répète plus le
          titre complet (3 lignes sur les titres longs) — retour
          « Infractions » + famille seulement, sur une ligne. */}
      <nav aria-label="Fil d'Ariane" className='mb-3 font-ij-sans text-sm text-ij-text-subtle'>
        <Link href='/infractions' className='text-ij-accent hover:underline'>
          Infractions
        </Link>
        <span aria-hidden className='mx-2'>
          /
        </span>
        {familyOption ? (
          <Link
            href={`/infractions?famille=${familyOption.id}`}
            className='text-ij-text hover:underline'
          >
            {familyOption.label}
          </Link>
        ) : (
          <span className='text-ij-text'>{item.groupTitle}</span>
        )}
      </nav>

      <SectionTitle
        badge='ÉPREUVE 1'
        badgeClassName='text-ij-danger'
        title={plainTitle}
        titleAs='h1'
        subtitle={`${item.groupTitle} — élément légal, matériel et moral de l'infraction.`}
        className='mb-3 [&>span]:hidden sm:mb-5 [&>h1]:text-2xl [&>h1]:leading-snug sm:[&>h1]:text-4xl'
      />

      {/* Direction A (2026-12-29) : le bloc « À savoir par cœur » ouvre
          la fiche, dans le premier écran — les deux éléments étiquetés,
          en segments restituables, avec les deux actions de révision.
          Le sommaire met donc ce bloc en avant ; l'auto-test reste
          atteignable en un tap depuis le bloc lui-même. */}
      {/* Lot « chrome partagé » (2026-12-30) : l'écart sous le bloc
          est réduit sur mobile (mb-2) pour dégager le sommaire de la
          bande de navigation basse au chargement ; rythme d'origine
          dès sm. */}
      <div className={hasParCoeurHero ? 'mb-2 sm:mb-4' : undefined}>
        <FicheParCoeurHero
          materielSegments={parCoeurSegments.materiel}
          moralSegments={parCoeurSegments.moral}
          parCoeurHref={`/infractions?vue=mot-pour-mot&focus=${encodeURIComponent(slug)}`}
          hasAutoTest={elementsTest.length > 0}
        />
      </div>

      <FicheSommaireMobile
        items={sommaireItems}
        highlightId={
          hasParCoeurHero
            ? 'a-savoir-par-coeur'
            : elementsTest.length > 0
              ? 'auto-test-elements'
              : restitution.length > 0
                ? 'verifie-que-tu-sais'
                : undefined
        }
      />

      {essentiel ? (
        <div id='fiche-essentiel' className='scroll-mt-[7.75rem] lg:scroll-mt-24 [&>section]:mt-0'>
          {/* Avec le bloc par cœur, l'essentiel ne garde que Définition,
              Tentative et Repère : la ligne « Éléments » est reprise par
              le bloc (étiquetée, segmentée) et la ligne « Peine » part
              dans le bloc de référence replié — aucun doublon. */}
          <FicheEssentiel
            essentiel={essentiel}
            cles={hasParCoeurHero ? ['quoi', 'delai', 'piege'] : undefined}
          />
        </div>
      ) : null}

      <GlassCard padding='p-6' className={`${essentiel ? 'mt-5 ' : ''}space-y-6 text-base text-ij-text-subtle`}>
        <section id='element-legal' className='scroll-mt-[7.75rem] lg:scroll-mt-24'>
          <h2 className='[font-family:Georgia,serif] text-base font-bold uppercase leading-snug tracking-wide text-ij-accent'>
            Élément légal
          </h2>
          <div className='mt-2 text-base text-ij-text'>
            <FlashcardRichText text={item.legal} inline />
          </div>
        </section>
        <section id='element-materiel' className='scroll-mt-[7.75rem] lg:scroll-mt-24'>
          <h2 className='[font-family:Georgia,serif] text-base font-bold uppercase leading-snug tracking-wide text-ij-accent'>
            Élément matériel
          </h2>
          <div className='mt-2'>
            <RecapBulletCell text={item.materiel} />
          </div>
        </section>
        <section id='element-moral' className='scroll-mt-[7.75rem] lg:scroll-mt-24'>
          <h2 className='[font-family:Georgia,serif] text-base font-bold uppercase leading-snug tracking-wide text-ij-accent'>
            Élément moral
          </h2>
          <div className='mt-2'>
            <RecapBulletCell text={item.moral} />
          </div>
        </section>
      </GlassCard>

      {/* Chantier 3 : première production tôt — l'auto-test des
          éléments suit immédiatement leur lecture, avant les peines. */}
      <FicheAutoTestElements infractionId={ficheId} items={elementsTest} />

      <GlassCard padding='p-6' className='mt-5 space-y-6 text-base text-ij-text-subtle'>
        {item.peines && (item.peines.peineSimple || item.peines.aggravantes.length > 0) ? (
          <section id='peines' className='scroll-mt-[7.75rem] lg:scroll-mt-24'>
            {/* Direction A (2026-12-29), règle de Kevin : les peines ne
                sont PAS à apprendre par cœur — elles sortent du premier
                écran et vivent dans un bloc de référence REPLIÉ, peine
                simple et circonstances aggravantes ensemble, comme la
                prévisualisation validée. La peine simple n'apparaît
                qu'ici (une seule fois dans la fiche) : l'essentiel ne
                la porte plus quand le bloc par cœur est présent.
                Contenu inchangé, seule la place change. */}
            <details className='rounded-xl border border-ij-border bg-ij-bg'>
              <summary className='flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-ij-text-subtle [&::-webkit-details-marker]:hidden'>
                <span>
                  Peine et circonstances aggravantes
                  {item.peines.aggravantes.length > 0
                    ? ` (${item.peines.aggravantes.length})`
                    : ''}{' '}
                  — référence, pas par cœur
                </span>
                <span aria-hidden className='shrink-0 text-ij-text-subtle'>
                  ▾
                </span>
              </summary>
              <div className='border-t border-ij-border px-4 py-3'>
                {item.peines.peineSimple ? (
                  <p className='break-words text-ij-text'>
                    <span className='font-semibold'>Peine simple : </span>
                    {item.peines.peineSimple}
                  </p>
                ) : null}
                {item.peines.aggravantes.length > 0 ? (
                  <div className={item.peines.peineSimple ? 'mt-3' : undefined}>
                    <h3 className='text-sm font-semibold text-ij-text'>
                      Circonstances aggravantes ({item.peines.aggravantes.length})
                    </h3>
                    <div className='mt-2 text-sm'>
                      <PeinesAggravantesList aggravantes={item.peines.aggravantes} />
                    </div>
                  </div>
                ) : null}
              </div>
            </details>
          </section>
        ) : null}
        <p className='border-t border-ij-border pt-4 text-xs leading-relaxed text-ij-text-subtle'>
          {droitVerifieMention(item.peines)}
        </p>
      </GlassCard>

      <FicheRestitution infractionId={ficheId} items={restitution} />

      <p className='mt-8'>
        <Link
          href={`/infractions?inf=${encodeURIComponent(slug)}`}
          className='inline-flex items-center gap-2 rounded-xl bg-ij-accent-soft px-5 py-3 text-sm font-semibold text-ij-accent ring-1 ring-ij-accent/40 transition hover:bg-ij-accent-soft'
        >
          Ouvrir dans le référentiel interactif
        </Link>
      </p>
        </div>
        <PageSommaire items={sommaireItems} />
      </div>
    </InteriorPageShell>
  );
}
