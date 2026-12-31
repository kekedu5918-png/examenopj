import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import type { ReactNode } from 'react';

/**
 * « Les trois gestes » du hub /entrainement (Lot 3 du plan
 * « mécaniques Duolingo, forme Apple », 2026-12-29) : le hub cesse de
 * seulement nommer ses outils centraux — il les montre, par des
 * fragments réels du produit, dans la grammaire de la scène de
 * l'accueil (mais statiques : la scène animée reste cantonnée à
 * l'accueil, règle de performance/accessibilité du plan).
 *
 * - Par cœur : le bloc « À savoir par cœur » d'une vraie fiche,
 *   segments mot pour mot calculés côté serveur depuis le catalogue
 *   public (`getMotPourMot`, même source que la fiche et le mode
 *   Par cœur — aucune recopie).
 * - Chaîne : le schéma anti-fuite (maillons « Qn » et leur état,
 *   trait vert seulement entre deux maillons résolus) et le fait réel
 *   du maillon en cours — la question posée, jamais le corrigé.
 * - Essentiel : les vrais thèmes de /essentiel et leurs compteurs,
 *   calculés depuis les mêmes sections que la page elle-même.
 *
 * Les trois gestes vivent dans une seule carte, en trois chapitres :
 * c'est la fusion qui compense leur ajout — avec le catalogue passé
 * en cartes compactes, la hauteur totale du hub n'augmente pas
 * (critère du lot, mesuré avant/après).
 *
 * Chaque chapitre est une entrée directe (un geste = une
 * destination), avec son format réel : durée quand le produit en
 * annonce une (Par cœur ≈ 3 min, grammaire de la mission), format
 * sinon — aucun chiffre inventé.
 *
 * Refonte FRÉQUENCE (Lot 3, 2026-12-30) : chapitres en panneaux nuit,
 * et le fragment Par cœur devient un vrai panneau papier du système
 * (fond papier, encre, étiquette brassard) — la fiche se lit sur
 * papier dans le chrome nuit, ici comme sur sa page (Lot 5).
 */

export type HubGestesProps = {
  parCoeur: {
    titre: string;
    article: string;
    materiel: string[];
    moral: string[];
  };
  chaineFait: string | null;
  essentiel: {
    total: number;
    themes: { titre: string; count: number }[];
  };
};

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fq-gyro/60';
const kickClass = 'fq-mono text-[9px] text-fq-gyro';

function SegmentLines({ segments }: { segments: string[] }) {
  return (
    <ul className='text-[12px] leading-[1.32] [word-spacing:0.06em]'>
      {segments.map((segment) => (
        <li key={segment} className='font-bold text-fq-paper-ink'>
          {segment}
        </li>
      ))}
    </ul>
  );
}

function GestureChapter({
  kick,
  title,
  desc,
  children,
  footerLeft,
  cta,
}: {
  kick: string;
  title: string;
  desc: string;
  children: ReactNode;
  footerLeft: string;
  cta: { href: string; label: string };
}) {
  return (
    <div className='px-4 py-3.5'>
      {/* Titre et CTA sur la même rangée (la cible tactile de 44 px
          porte la rangée) ; la durée passe sur la ligne de description.
          C'est la compacité qui permet aux trois gestes de tenir dans
          le hub sans l'allonger. */}
      <div className='flex items-center justify-between gap-3'>
        <div className='min-w-0'>
          <p className={kickClass}>{kick}</p>
          <h3 className='mt-1 font-fq-display text-[19px] font-extrabold leading-tight tracking-tight text-fq-text'>
            {title}
          </h3>
        </div>
        <Link
          href={cta.href}
          className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-fq-gyro ${focusRing}`}
        >
          {cta.label}
          <ArrowRight className='size-4' aria-hidden />
        </Link>
      </div>
      <p className='mt-1 flex items-baseline justify-between gap-3 text-[13px] leading-snug text-fq-text-2'>
        <span>{desc}</span>
        <span className='whitespace-nowrap text-xs font-medium tabular-nums text-fq-text-3'>{footerLeft}</span>
      </p>
      <div className='mt-2.5'>{children}</div>
    </div>
  );
}

export function HubGestes({ parCoeur, chaineFait, essentiel }: HubGestesProps) {
  return (
    <section aria-labelledby='hub-gestes' className='mt-10'>
      <h2 id='hub-gestes' className='fq-display mb-3 text-[26px] text-fq-text'>
        Les trois gestes
      </h2>

      <div className='fq-panel divide-y divide-fq-line/10 lg:grid lg:grid-cols-3 lg:divide-x lg:divide-y-0'>
        {/* ——— Par cœur : le bloc d'une vraie fiche, sur papier ——— */}
        <GestureChapter
          kick='Écrit 1 · Définitions'
          title='Le Par cœur'
          desc='Mot pour mot, récités de mémoire au lieu d’être relus.'
          footerLeft='≈ 3 min par définition'
          cta={{ href: '/infractions?vue=mot-pour-mot', label: 'Réviser en Par cœur' }}
        >
          {/* Le bloc Par cœur de la fiche, repris tel quel : le titre
              de la fiche ouvre le bloc (comme le héros de fiche), les
              étiquettes passent au-dessus des segments — dans la carte
              étroite du hub, les segments gardent toute la largeur et
              tiennent en une ligne la plupart du temps. Le mot pour
              mot, lui, ne change pas. */}
          <div className='fq-paper p-3'>
            <p className='text-[14px] font-bold leading-snug text-fq-paper-ink'>
              {parCoeur.titre} — {parCoeur.article}
            </p>
            <div className='mt-2'>
              <span className='fq-brassard-tag text-[9px]'>À savoir par cœur</span>
              <p className='fq-mono mt-2.5 text-[9px] text-fq-encre'>Matériel</p>
              <div className='mt-1'>
                <SegmentLines segments={parCoeur.materiel} />
              </div>
              <p className='fq-mono mt-2 border-t border-dashed border-fq-paper-ink/25 pt-2 text-[9px] text-fq-encre'>
                Moral
              </p>
              <div className='mt-1'>
                <SegmentLines segments={parCoeur.moral} />
              </div>
            </div>
          </div>
        </GestureChapter>

        {/* ——— Chaîne : le schéma anti-fuite et le fait du maillon en cours ——— */}
        <GestureChapter
          kick='Écrit 1'
          title='La chaîne de qualification'
          desc='Tu qualifies maillon par maillon, corrigé à la fin seulement.'
          footerLeft='6 micro-sujets'
          cta={{ href: '/entrainement/chaine', label: 'Essayer une chaîne' }}
        >
          <div className='fq-panel-2 p-3'>
            <div className='flex items-start' aria-hidden>
              {[
                { done: true, current: false, bubble: 'check', label: 'résolu' },
                { done: true, current: false, bubble: 'check', label: 'résolu' },
                { done: false, current: true, bubble: 'Q3', label: 'à qualifier' },
                { done: false, current: false, bubble: 'Q4', label: 'verrouillé' },
              ].map((node, i, arr) => (
                <div key={node.bubble + node.label + i} className='contents'>
                  <div className='flex-1 text-center'>
                    <div
                      className={`mx-auto flex size-8 items-center justify-center rounded-full border-2 text-[12px] font-bold ${
                        node.done
                          ? 'border-fq-gyro bg-fq-gyro text-fq-ink'
                          : node.current
                            ? 'border-fq-gyro bg-fq-n3 text-fq-gyro'
                            : 'border-fq-line/20 bg-fq-n2 text-fq-text-3'
                      }`}
                    >
                      {node.bubble === 'check' ? (
                        <Check className='size-4' strokeWidth={3} aria-hidden />
                      ) : (
                        node.bubble
                      )}
                    </div>
                    <small
                      className={`mt-1 block whitespace-nowrap text-[11px] leading-snug ${
                        node.done ? 'font-semibold text-fq-text' : 'text-fq-text-3'
                      }`}
                    >
                      {node.label}
                    </small>
                  </div>
                  {i < arr.length - 1 ? (
                    <div
                      className={`mt-[15px] h-0.5 w-4 shrink-0 ${
                        // Gyro seulement entre deux maillons résolus :
                        // même règle anti-fuite que la scène de l'accueil.
                        node.done && arr[i + 1].done ? 'bg-fq-gyro' : 'bg-fq-line/15'
                      }`}
                    />
                  ) : null}
                </div>
              ))}
            </div>
            <div className='mt-2 rounded-lg border border-fq-line/10 bg-fq-n1 p-2'>
              <p className='fq-mono text-[10px] text-fq-text'>Maillon Q3 · à qualifier</p>
              {chaineFait ? (
                <p className='mt-1 text-[13px] font-medium leading-snug text-fq-text'>{chaineFait}</p>
              ) : null}
              <ol
                className='mt-2 flex flex-nowrap items-center gap-1'
                aria-label='Les quatre temps de qualification d’un maillon'
              >
                {['Matériel', 'Moral', 'Légal', 'PRQC'].map((step, i, arr) => (
                  <li key={step} className='contents'>
                    <span className='whitespace-nowrap rounded-full border border-fq-line/20 bg-fq-n2 px-2 py-0.5 text-[11px] font-semibold leading-none text-fq-text-2'>
                      {step}
                    </span>
                    {i < arr.length - 1 ? (
                      <ArrowRight className='size-3 shrink-0 text-fq-text-3' aria-hidden />
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </GestureChapter>

        {/* ——— Essentiel : les vrais thèmes et leurs compteurs ——— */}
        <GestureChapter
          kick='Toutes épreuves'
          title="L'essentiel par thème"
          desc='Chaque fiche en 5 lignes, rangée par thème.'
          footerLeft={`${essentiel.total} cartes`}
          cta={{ href: '/essentiel', label: "Lire l'essentiel" }}
        >
          <div className='fq-panel-2 p-3'>
            <ul className='divide-y divide-fq-line/10'>
              {essentiel.themes.map((theme) => (
                <li key={theme.titre} className='flex items-baseline justify-between gap-3 py-1.5 first:pt-0 last:pb-0'>
                  <span className='min-w-0 text-[13px] font-medium leading-snug text-fq-text'>{theme.titre}</span>
                  <span className='whitespace-nowrap text-xs font-semibold tabular-nums text-fq-gyro'>
                    {theme.count} fiches
                  </span>
                </li>
              ))}
            </ul>
            <p className='mt-2 border-t border-dashed border-fq-line/10 pt-2 text-[12px] leading-snug text-fq-text-3'>
              … et les fondamentaux, rangés par partie du programme.
            </p>
          </div>
        </GestureChapter>
      </div>
    </section>
  );
}
