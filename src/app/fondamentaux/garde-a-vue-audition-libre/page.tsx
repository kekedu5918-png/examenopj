import type { Metadata } from 'next';
import Link from 'next/link';

import { ComparatifPleinEcran } from '@/components/content/ComparatifPleinEcran';
import { comparatifFromRows, ComparatifTable } from '@/components/content/ComparatifTable';
import { GavAutoTest } from '@/components/fondamentaux/gav/GavAutoTest';
import { GavComparateur } from '@/components/fondamentaux/gav/GavComparateur';
import { GavFriseDelais } from '@/components/fondamentaux/gav/GavFriseDelais';
import { GavMobileSommaire } from '@/components/fondamentaux/gav/GavMobileSommaire';
import { ReadingProgressTracker } from '@/components/fondamentaux/ReadingProgress';
import { SyntheseAccordion } from '@/components/fondamentaux/synthese/SyntheseAccordion';
import { SyntheseEssentiel } from '@/components/fondamentaux/synthese/SyntheseEssentiel';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { PageSommaire } from '@/components/layout/PageSommaire';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import {
  GAV_AUDITION_LIBRE,
  GAV_COMPARATIF_GAV_AL,
  GAV_CONTROLE,
  GAV_DROITS,
  GAV_DUREES,
  GAV_FAITS_DISTINCTS,
  GAV_FOUILLE,
  GAV_LIENS,
  GAV_LIMITES,
  GAV_MAJEUR_PROTEGE,
  GAV_MINEURS,
  GAV_MINEURS_DETAIL,
  GAV_OBJECTIFS_62_2,
  GAV_PIEGES,
  GAV_PLACEMENT,
  GAV_SECTIONS,
  GAV_SOURCE,
  GAV_STATS,
  GAV_TIMELINE,
} from '@/data/gav-audition-libre';
import {
  flashcardIndexForCritere,
  GAV_CRITERES,
  GAV_ENTRAINEMENT,
  GAV_REGIMES_FRISE,
} from '@/data/gav-comparateur';
import { flashcardPublicId } from '@/features/entrainement/server';
import { openGraphForPage } from '@/utils/seo-metadata';

/**
 * Identifiants publics opaques des flashcards « comparatif » : une erreur
 * d'entraînement note la carte du critère raté dans le Par cœur SM-2
 * existant (voir GavComparateur). Calculés côté serveur, comme partout.
 */
const GAV_SM2_CARD_IDS: Record<string, string> = Object.fromEntries(
  GAV_ENTRAINEMENT.map((q) => {
    const index = flashcardIndexForCritere(q.critere);
    return [q.critere, index ? flashcardPublicId(`fc-proc-comp-${index}`) : ''];
  }).filter(([, id]) => id !== ''),
);

const TITLE = 'Garde à vue et audition libre — synthèse';
const DESCRIPTION =
  'Synthèse : placement, durées par régime, droits avec délais et autorités, mineurs, audition libre et auto-test pour l’oral OPJ.';

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Fondamentaux | ExamenOPJ` },
  description: DESCRIPTION,
  alternates: { canonical: '/fondamentaux/garde-a-vue-audition-libre' },
  ...openGraphForPage('/fondamentaux/garde-a-vue-audition-libre', TITLE, DESCRIPTION),
};

function Module({
  id,
  titre,
  children,
}: {
  id: string;
  titre: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className='scroll-mt-32 space-y-4'>
      <h2 className='font-ij-display text-2xl font-semibold tracking-tight text-ij-text'>
        {titre}
      </h2>
      {children}
    </section>
  );
}

function Table({ titre, rows }: { titre: string; rows: Array<Record<string, string>> }) {
  const { colonnes, lignes } = comparatifFromRows(rows);
  return <ComparatifTable titre={titre} colonnes={colonnes} lignes={lignes} />;
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className='inline-flex rounded-full bg-ij-accent-soft px-3 py-1 text-xs font-semibold text-ij-accent'>
      {children}
    </span>
  );
}

/** Titre de module verbatim (GAV_SECTIONS), pour les déclencheurs du plan détaillé. */
function titreModule(id: string): string {
  return GAV_SECTIONS.find((s) => s.id === id)?.titre ?? id;
}

export default function GavAuditionLibrePage() {
  return (
    <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.fondamentaux} pad='tight'>
      <ReadingProgressTracker slug='garde-a-vue-audition-libre' title='Garde à vue et audition libre' kind='Synthèse' />
      <div className='lg:grid lg:grid-cols-[minmax(0,42rem)_13rem] lg:justify-center lg:gap-8 xl:gap-10'>
      <div className='min-w-0'>
      <nav className='mb-3 text-sm text-ij-text-muted'>
        <Link href='/fondamentaux' className='text-ij-accent'>
          Fondamentaux
        </Link>
        <span className='mx-2' aria-hidden>
          /
        </span>
        <span>Synthèse</span>
      </nav>

      <SectionTitle
        badge='Oral et procédure'
        title='Garde à vue et audition libre'
        subtitle='L’essentiel en modules courts : délais, autorités et pièges d’abord, détail repliable ensuite.'
        titleAs='h1'
      />
      <p className='mt-3 text-xs text-ij-text-subtle'>Source : {GAV_SOURCE}.</p>

      <div className='mt-5 grid grid-cols-2 gap-2.5 md:grid-cols-4'>
        {GAV_STATS.map((s) => (
          <div key={s.label} className='rounded-xl border border-ij-border/50 bg-ij-surface p-4'>
            <p className='font-ij-display text-2xl font-semibold text-ij-text'>{s.valeur}</p>
            <p className='mt-1 text-xs leading-snug text-ij-text-muted'>{s.label}</p>
          </div>
        ))}
      </div>

      <GavMobileSommaire items={GAV_SECTIONS.map((s) => ({ id: s.id, label: s.label }))} />

      {/* Essentiel en tête, au gabarit des fiches chapitres : une carte
          par module. La phrase d'un module n'apparaît qu'à un endroit :
          dans sa carte si le module est replié dans le plan détaillé,
          dans le module lui-même s'il reste visible (comparatif). Les
          modules sans phrase d'essentiel dans les données (durées,
          droits, mineurs, pièges) valent sommaire : aucun texte inventé. */}
      <SyntheseEssentiel
        items={[
          { id: 'comparatif', titre: 'Comparer' },
          { id: 'placement', titre: 'Placement', essentiel: GAV_PLACEMENT.essentiel },
          { id: 'durees', titre: 'Durées' },
          { id: 'droits', titre: 'Droits' },
          { id: 'mineurs', titre: 'Mineurs' },
          { id: 'audition-libre', titre: 'Audition libre', essentiel: GAV_AUDITION_LIBRE.essentiel },
          { id: 'pieges', titre: 'Pièges d’oral' },
        ]}
      />

      <div className='mt-10 space-y-10'>
        <Module id='comparatif' titre={titreModule('comparatif')}>
          <p className='leading-relaxed text-ij-text-muted'>
            Tous les critères qui distinguent les deux statuts, avant le détail module par module :
            contrainte, autorité, droits, enregistrement, mineurs, bascule et nullité.
          </p>
          <ComparatifPleinEcran
            id='comparatif-gav-audition-libre-plein-ecran'
            titre='Garde à vue contre audition libre'
            essentiel='Contrainte, durée, avocat, mineurs, bascule, nullité : tableau entier, différences en gras.'
            {...comparatifFromRows(GAV_COMPARATIF_GAV_AL)}
          />
          <GavComparateur
            criteres={GAV_CRITERES}
            questions={GAV_ENTRAINEMENT}
            sm2CardIds={GAV_SM2_CARD_IDS}
          />
        </Module>

        <section aria-labelledby='gav-plan-title'>
          <h2
            id='gav-plan-title'
            className='font-ij-display text-2xl font-semibold tracking-tight text-ij-text'
          >
            Plan détaillé
          </h2>
          <SyntheseAccordion
            className='mt-4'
            items={[
              {
                id: 'placement',
                title: titreModule('placement'),
                content: (
                  <div className='space-y-4 pt-2'>
                    <ul className='list-disc space-y-2 pl-5 text-ij-text-muted'>
                      {GAV_PLACEMENT.conditions.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                    <div className='rounded-xl border border-ij-border/50 bg-ij-surface p-4'>
                      <h3 className='font-semibold text-ij-text'>Les 6 objectifs de l’art. 62-2 — un seul suffit</h3>
                      <ol className='mt-3 list-decimal space-y-2 pl-5 text-sm text-ij-text-muted'>
                        {GAV_OBJECTIFS_62_2.map((o) => (
                          <li key={o}>{o}</li>
                        ))}
                      </ol>
                    </div>
                    <details className='rounded-xl border border-ij-border/50 bg-ij-surface p-4'>
                      <summary className='min-h-[44px] cursor-pointer font-semibold text-ij-text'>
                        Avis au magistrat, point de départ, cas limites
                      </summary>
                      <div className='mt-3 space-y-3 text-sm leading-relaxed text-ij-text-muted'>
                        <p>{GAV_PLACEMENT.avisMagistrat}</p>
                        <p>{GAV_PLACEMENT.pointDepart}</p>
                        <ul className='list-disc space-y-2 pl-5'>
                          {GAV_PLACEMENT.casLimites.map((c) => (
                            <li key={c}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    </details>
                  </div>
                ),
              },
              {
                id: 'durees',
                title: titreModule('durees'),
                content: (
                  <div className='space-y-4 pt-2'>
                    <ol className='space-y-3'>
                      {GAV_TIMELINE.map((t) => (
                        <li
                          key={t.moment}
                          className='flex gap-3 rounded-xl border border-ij-border/50 bg-ij-surface p-4'
                        >
                          <span className='shrink-0 font-ij-display font-semibold text-ij-accent'>
                            {t.moment}
                          </span>
                          <span className='text-sm leading-relaxed text-ij-text-muted'>{t.texte}</span>
                        </li>
                      ))}
                    </ol>
                    <GavFriseDelais regimes={GAV_REGIMES_FRISE} />
                    <Table titre='Plafond, autorité, condition' rows={GAV_DUREES} />
                  </div>
                ),
              },
              {
                id: 'droits',
                title: titreModule('droits'),
                content: (
                  <div className='space-y-4 pt-2'>
                    <div className='space-y-3'>
                      {GAV_DROITS.map((d) => (
                        <article
                          key={d.droit}
                          className='rounded-xl border border-ij-border/50 bg-ij-surface p-4'
                        >
                          <div className='flex flex-wrap items-center gap-2'>
                            <h3 className='font-semibold text-ij-text'>{d.droit}</h3>
                            <Badge>Art. {d.article}</Badge>
                          </div>
                          <p className='mt-2 text-sm leading-relaxed text-ij-text'>{d.essentiel}</p>
                          <div className='mt-3 flex flex-wrap gap-2'>
                            <Badge>Délai : {d.delai}</Badge>
                            <Badge>Autorité : {d.autorite}</Badge>
                            {d.sanction !== '—' ? <Badge>Sanction : {d.sanction}</Badge> : null}
                          </div>
                          <details className='mt-2'>
                            <summary className='flex min-h-[44px] cursor-pointer items-center text-sm font-semibold text-ij-accent'>
                              Détail et exceptions
                            </summary>
                            <p className='pb-2 text-sm leading-relaxed text-ij-text-muted'>{d.detail}</p>
                          </details>
                        </article>
                      ))}
                    </div>
                    <div className='rounded-xl border border-ij-border/50 bg-ij-surface p-4'>
                      <h3 className='font-semibold text-ij-text'>Contrôle, fin de mesure, fouille</h3>
                      <ul className='mt-3 list-disc space-y-2 pl-5 text-sm text-ij-text-muted'>
                        {GAV_CONTROLE.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                        {GAV_FOUILLE.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                      <p className='mt-3 text-sm leading-relaxed text-ij-text-muted'>{GAV_FAITS_DISTINCTS}</p>
                      <p className='mt-2 text-sm leading-relaxed text-ij-text-muted'>{GAV_MAJEUR_PROTEGE}</p>
                    </div>
                  </div>
                ),
              },
              {
                id: 'mineurs',
                title: titreModule('mineurs'),
                content: (
                  <div className='space-y-4 pt-2'>
                    <Table titre='Retenue et garde à vue du mineur' rows={GAV_MINEURS} />
                    <ul className='list-disc space-y-2 pl-5 text-sm text-ij-text-muted'>
                      {GAV_MINEURS_DETAIL.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                ),
              },
              {
                id: 'audition-libre',
                title: titreModule('audition-libre'),
                content: (
                  <div className='space-y-4 pt-2'>
                    <div className='rounded-xl border border-ij-border/50 bg-ij-surface p-4'>
                      <h3 className='font-semibold text-ij-text'>Droits notifiés avant l’audition (art. 61-1)</h3>
                      <ol className='mt-3 list-decimal space-y-2 pl-5 text-sm text-ij-text-muted'>
                        {GAV_AUDITION_LIBRE.droits.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ol>
                    </div>
                    <p className='text-sm leading-relaxed text-ij-text-muted'>{GAV_AUDITION_LIBRE.avocat}</p>
                    <p className='text-sm leading-relaxed text-ij-text-muted'>{GAV_AUDITION_LIBRE.bascule}</p>
                  </div>
                ),
              },
              {
                id: 'pieges',
                title: titreModule('pieges'),
                content: (
                  <ul className='space-y-2 pt-2'>
                    {GAV_PIEGES.map((p) => (
                      <li
                        key={p}
                        className='rounded-xl border border-ij-warning/40 bg-ij-surface p-4 text-sm leading-relaxed text-ij-text'
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                ),
              },
            ]}
          />
        </section>

        <Module id='auto-test' titre={titreModule('auto-test')}>
          <GavAutoTest />
        </Module>

        <section className='space-y-4'>
          <h2 className='font-ij-display text-2xl font-semibold tracking-tight text-ij-text'>
            Continuer
          </h2>
          <div className='grid gap-3 sm:grid-cols-2'>
            {GAV_LIENS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className='flex min-h-[44px] items-center rounded-xl border border-ij-border/50 bg-ij-surface px-4 py-3 font-semibold text-ij-text'
              >
                {l.label}
              </Link>
            ))}
          </div>
          <details className='rounded-xl border border-ij-border/50 bg-ij-surface p-4'>
            <summary className='min-h-[44px] cursor-pointer text-sm font-semibold text-ij-text-muted'>
              Ce que cette synthèse ne couvre pas
            </summary>
            <ul className='mt-2 list-disc space-y-1 pl-5 text-sm text-ij-text-muted'>
              {GAV_LIMITES.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </details>
        </section>
      </div>
      </div>
      <PageSommaire
        items={GAV_SECTIONS.map((s) => ({ id: s.id, label: s.label }))}
      />
      </div>
    </InteriorPageShell>
  );
}
