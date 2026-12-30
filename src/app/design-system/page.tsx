import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { FrequenceMotionDemo } from '@/components/frequence/FrequenceMotionDemo';
import { FrequenceHeader } from '@/components/layout/FrequenceHeader';
import { FrequenceMark, FrequenceSerigraphie } from '@/components/layout/FrequenceMark';
import { FQ_HEX, FQ_MOTION } from '@/lib/frequence';

/**
 * Page interne — Design system « Papier & encre » (light-only).
 *
 * Visible uniquement en dev (`NODE_ENV !== 'production'`) ou si la prod
 * exporte explicitement `ENABLE_DESIGN_SYSTEM=true`. Indexation moteurs
 * désactivée par défaut via `metadata.robots`.
 *
 * Sert à :
 *   - prévisualiser tous les tokens --ij-* (palette claire unique, scope .dark identique)
 *   - servir de cible stable au snapshot Playwright
 *     (`e2e/design-system-snapshot.spec.ts`)
 *   - valider visuellement Inter Tight / JetBrains Mono
 *
 * Aucun composant existant n'est consommé ici (pas de Header/Footer global) :
 * la page reste autosuffisante et utilise du markup nu pour ne pas dépendre
 * du DS legacy.
 */
export const metadata: Metadata = {
  title: 'Design System — Papier & encre',
  robots: { index: false, follow: false },
};

// Le gate ENABLE_DESIGN_SYSTEM doit être évalué à la requête, pas figé
// au build : sans force-dynamic, Next pré-rend le 404 en statique et
// l'env fourni au serveur par playwright.config.ts arrive trop tard.
export const dynamic = 'force-dynamic';

/*
 * Valeurs synchronisées sur globals.css (lot « design — système
 * complet », 2026-12-28) : cette table documentait une ancienne palette
 * bleue qui n'existe plus dans le code. Les hex ci-dessous sont le
 * contenu documentaire de la page — la source de vérité reste
 * globals.css, et `a11y-guard.test.ts` vérifie la synchronisation.
 */
const TOKENS = [
  { name: '--ij-bg', light: '#F7F7F5', dark: '#F7F7F5', role: 'Fond cassé' },
  { name: '--ij-surface', light: '#FFFFFE', dark: '#FFFFFE', role: 'Cartes / panels' },
  { name: '--ij-surface-2', light: '#F0F0EC', dark: '#F0F0EC', role: 'Zones soutenues' },
  { name: '--ij-surface-3', light: '#F1F1EE', dark: '#F1F1EE', role: 'Surface intermédiaire (hover)' },
  { name: '--ij-border', light: '#E6E6E1', dark: '#E6E6E1', role: 'Filets fins' },
  { name: '--ij-border-medium', light: '#C9C9C2', dark: '#C9C9C2', role: 'Filets moyens' },
  { name: '--ij-border-strong', light: '#B8B8B0', dark: '#B8B8B0', role: 'Séparation forte' },
  { name: '--ij-text', light: '#111113', dark: '#111113', role: 'Encre quasi noire (texte)' },
  { name: '--ij-text-muted', light: '#6B6B70', dark: '#6B6B70', role: 'Texte secondaire' },
  { name: '--ij-text-subtle', light: '#5F5F64', dark: '#5F5F64', role: 'Métadonnées' },
  { name: '--ij-primary', light: '#111113', dark: '#111113', role: 'Encre primaire / aplats sombres' },
  { name: '--ij-accent', light: '#1B4D3E', dark: '#1B4D3E', role: 'Accent vert bouteille unique (AA)' },
  { name: '--ij-accent-soft', light: '#E8EFE9', dark: '#E8EFE9', role: 'Teinte accent claire' },
  { name: '--ij-accent-mid', light: '#4A6A5F', dark: '#4A6A5F', role: 'Accent atténué (sélectionné désactivé)' },
  { name: '--ij-success', light: '#1B4D3E', dark: '#1B4D3E', role: 'Validation' },
  { name: '--ij-warning', light: '#92600A', dark: '#92600A', role: 'Alerte' },
  { name: '--ij-warning-soft', light: '#F3ECD9', dark: '#F3ECD9', role: 'Teinte alerte claire' },
  { name: '--ij-warning-deep', light: '#7A5B12', dark: '#7A5B12', role: 'Alerte foncée (texte sur teinte)' },
  { name: '--ij-danger', light: '#991B1B', dark: '#991B1B', role: 'Erreur' },
  { name: '--ij-danger-soft', light: '#F7E8E6', dark: '#F7E8E6', role: 'Teinte erreur claire' },
  { name: '--ij-danger-deep', light: '#8C2B1F', dark: '#8C2B1F', role: 'Erreur foncée (texte sur teinte)' },
  { name: '--ij-disabled-bg', light: '#E9EBE7', dark: '#E9EBE7', role: 'Fond désactivé' },
  { name: '--ij-disabled-text', light: '#3F4A45', dark: '#3F4A45', role: 'Texte désactivé' },
] as const;

const SHADOWS = [
  { name: 'shadow-ij-soft', label: 'Soft' },
  { name: 'shadow-ij-card', label: 'Card' },
  { name: 'shadow-ij-elevated', label: 'Elevated' },
] as const;

/*
 * FRÉQUENCE (Lot 1 de la refonte, 2026-12-30) : valeurs synchronisées
 * sur `src/lib/frequence.ts` (`FQ_HEX`, source unique recoupée avec les
 * triplets `--fq-*` de `src/styles/frequence.css` par
 * `fq-tokens.test.ts`). Les clés ci-dessous ne reprennent volontairement
 * pas le format `name: '--ij-…', light:` documenté plus haut : ce sont
 * des tokens d’un autre système, la garde `a11y-guard.test.ts` ne
 * doit pas les comparer à globals.css.
 */
const FQ_TOKENS = [
  { token: '--fq-n0', hex: FQ_HEX.n0, role: 'Fond nuit — palier 0' },
  { token: '--fq-n1', hex: FQ_HEX.n1, role: 'Fond nuit — palier 1 (chrome, en-tête)' },
  { token: '--fq-n2', hex: FQ_HEX.n2, role: 'Fond nuit — palier 2 (tuile marque, panneaux)' },
  { token: '--fq-n3', hex: FQ_HEX.n3, role: 'Fond nuit — palier 3 (surfaces neutres)' },
  { token: '--fq-mission', hex: FQ_HEX.mission, role: 'Panneau mission (un seul par écran)' },
  { token: '--fq-paper', hex: FQ_HEX.paper, role: 'Papier document (fiches)' },
  { token: '--fq-paper-ink', hex: FQ_HEX.paperInk, role: 'Encre du papier' },
  { token: '--fq-encre', hex: FQ_HEX.encre, role: 'Bleu d’encre sur papier' },
  { token: '--fq-gyro', hex: FQ_HEX.gyro, role: 'Gyro — action primaire unique' },
  { token: '--fq-brassard', hex: FQ_HEX.brassard, role: 'Brassard — « par cœur », rationné (≤ 3 %)' },
  { token: '--fq-brassard-ink', hex: FQ_HEX.brassardInk, role: 'Encre sur brassard' },
  { token: '--fq-rouge', hex: FQ_HEX.rouge, role: 'Rouge du filet sérigraphie' },
  { token: '--fq-ink', hex: FQ_HEX.ink, role: 'Encre sur gyro (texte du primaire)' },
  { token: '--fq-text', hex: FQ_HEX.text, role: 'Texte principal sur nuit' },
  { token: '--fq-text-2', hex: FQ_HEX.text2, role: 'Texte secondaire sur nuit' },
  { token: '--fq-text-3', hex: FQ_HEX.text3, role: 'Métadonnées sur nuit' },
  { token: '--fq-line', hex: FQ_HEX.text, role: 'Filets sur nuit (texte à 8 % / 16 %)' },
] as const;

/*
 * Mouvement FRÉQUENCE (Lot 2 de la refonte, 2026-12-30) : durées lues
 * depuis `FQ_MOTION` (`src/lib/frequence.ts`), recoupées avec les
 * tokens `--fq-dur-*` de `frequence.css` par `fq-motion.test.ts`.
 */
const FQ_DURATIONS = [
  { token: '--fq-dur-fade', ms: FQ_MOTION.durations.fade, role: 'Fondu résiduel (reduced-motion)' },
  { token: '--fq-dur-page', ms: FQ_MOTION.durations.page, role: 'Transition de page (entrée)' },
  { token: '--fq-dur-press', ms: FQ_MOTION.durations.press, role: 'Pression des boutons' },
  { token: '--fq-dur-stamp', ms: FQ_MOTION.durations.stamp, role: 'Tampon de fin de session' },
  { token: '--fq-dur-rise', ms: FQ_MOTION.durations.rise, role: 'Montée en cascade des écrans' },
  { token: '--fq-dur-bar', ms: FQ_MOTION.durations.bar, role: 'Barres du relevé de semaine' },
  { token: '--fq-dur-sweep', ms: FQ_MOTION.durations.sweep, role: 'Balayage gyro (accent unique)' },
  { token: '--fq-dur-count', ms: FQ_MOTION.durations.count, role: 'Compteurs (bilans, synthèses)' },
] as const;

/**
 * Swatch épuré : la vignette colorée n'embarque AUCUN texte (évite les
 * violations axe color-contrast sur les couleurs neutres comme `--ij-border`).
 * Les métadonnées (token, hex, rôle) sont rendues en dessous, sur le fond du
 * conteneur qui hérite de `--ij-text` (contraste AA garanti).
 */
function Swatch({ hex, token, role }: { hex: string; token: string; role: string }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      <div
        aria-hidden='true'
        style={{
          background: hex,
          border: '1px solid rgb(var(--ij-border))',
          borderRadius: 8,
          height: 64,
        }}
      />
      <div>
        <div
          className='font-ij-mono'
          style={{ fontSize: 11, color: 'rgb(var(--ij-text))', wordBreak: 'break-word' }}
        >
          {token}
        </div>
        <div
          className='font-ij-mono'
          style={{ fontSize: 10, color: 'rgb(var(--ij-text-muted))', marginTop: 2 }}
        >
          {hex}
        </div>
        <div
          className='font-ij-sans'
          style={{ fontSize: 10, color: 'rgb(var(--ij-text-muted))', marginTop: 4 }}
        >
          {role}
        </div>
      </div>
    </div>
  );
}

function Mockup({
  bg,
  text,
  muted,
  border,
  surface,
  accent,
  accentText,
  scheme,
}: {
  bg: string;
  text: string;
  muted: string;
  border: string;
  surface: string;
  accent: string;
  accentText: string;
  scheme: 'light' | 'dark';
}) {
  return (
    <div
      style={{
        background: bg,
        color: text,
        border: `1px solid ${border}`,
        borderRadius: 12,
        padding: '28px 32px',
      }}
      className='shadow-ij-soft'
    >
      <div className='font-ij-display' style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.01em' }}>
        Articulation de procédure
      </div>
      <div className='font-ij-sans' style={{ fontSize: 13, color: muted, marginTop: 4 }}>
        PV 2026/0042 — Vol simple par M. Dupont
      </div>
      <hr style={{ border: 0, borderTop: `1px solid ${border}`, margin: '16px 0' }} />
      <p
        className='font-ij-sans'
        style={{ fontSize: 14.5, lineHeight: 1.6, marginTop: 0, marginBottom: 0 }}
      >
        L&apos;officier de police judiciaire a procédé aux constatations sur les lieux à 11&nbsp;h&nbsp;00
        en présence du plaignant. Les éléments matériels ont été saisis et placés sous scellés conformément
        à l&apos;article 56 du CPP.
      </p>
      <div style={{ marginTop: 22, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        {/*
          `--ij-accent` (#1B4D3E, vert bouteille DA H) atteint le ratio AA
          standard (≥ 4.5:1) sur fond clair : tailles UI standard
          (13-14px) acceptées sur les CTA accent.
        */}
        <button
          type='button'
          className='font-ij-sans'
          style={{
            background: accent,
            color: accentText,
            border: 'none',
            padding: '10px 18px',
            borderRadius: 6,
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: '0.01em',
            cursor: 'default',
          }}
        >
          Valider la côte
        </button>
        <button
          type='button'
          className='font-ij-sans'
          style={{
            background: 'transparent',
            color: text,
            border: `1px solid ${border}`,
            padding: '10px 18px',
            borderRadius: 6,
            fontSize: 13,
            fontWeight: 500,
            cursor: 'default',
          }}
        >
          Imprimer / PDF
        </button>
        <span
          className='font-ij-mono'
          style={{
            fontSize: 11,
            padding: '4px 8px',
            borderRadius: 4,
            background: surface,
            border: `1px solid ${border}`,
            color: muted,
          }}
        >
          art. 56 CPP — {scheme}
        </span>
      </div>
    </div>
  );
}

export default function DesignSystemPage() {
  const enabled =
    process.env.NODE_ENV !== 'production' || process.env.ENABLE_DESIGN_SYSTEM === 'true';
  if (!enabled) notFound();

  return (
    <div
      style={{
        background: 'rgb(var(--ij-bg))',
        color: 'rgb(var(--ij-text))',
        minHeight: '100vh',
        padding: '40px 32px 80px',
      }}
    >
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <header style={{ marginBottom: 32 }}>
          <h1
            className='font-ij-display'
            style={{ fontSize: 38, fontWeight: 600, letterSpacing: '-0.015em', margin: 0 }}
          >
            Direction artistique « Papier & encre »
          </h1>
          <p
            className='font-ij-sans'
            style={{
              color: 'rgb(var(--ij-text-muted))',
              maxWidth: 720,
              lineHeight: 1.55,
              fontSize: 15,
              marginTop: 8,
            }}
          >
            Light-only — preview des tokens <code className='font-ij-mono'>--ij-*</code> &amp; des fontes
            (Inter Tight / JetBrains Mono). Page interne non indexée, accessible
            uniquement en développement.
          </p>
        </header>

        <section
          aria-labelledby='palette-light'
          style={{ marginTop: 40, paddingTop: 24, borderTop: '1px solid rgb(var(--ij-border))' }}
        >
          <h2
            id='palette-light'
            className='font-ij-display'
            style={{ fontSize: 24, fontWeight: 600, margin: '0 0 12px' }}
          >
            Palette principale — clair
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
              gap: 12,
              marginBottom: 24,
            }}
            data-testid='ij-swatches-light'
          >
            {TOKENS.map((t) => (
              <Swatch key={`light-${t.name}`} hex={t.light} token={t.name} role={t.role} />
            ))}
          </div>
          <Mockup
            bg='#F7F7F5'
            text='#111113'
            muted='#6B6B70'
            border='#E6E6E1'
            surface='#FFFFFE'
            accent='#1B4D3E'
            accentText='#F7F7F5'
            scheme='light'
          />
        </section>

        <section
          aria-labelledby='palette-dark'
          style={{ marginTop: 40, paddingTop: 24, borderTop: '1px solid rgb(var(--ij-border))' }}
        >
          <h2
            id='palette-dark'
            className='font-ij-display'
            style={{ fontSize: 24, fontWeight: 600, margin: '0 0 12px' }}
          >
            Palette principale — scope .dark (identique, light-only)
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
              gap: 12,
              marginBottom: 24,
            }}
            data-testid='ij-swatches-dark'
          >
            {TOKENS.map((t) => (
              <Swatch key={`dark-${t.name}`} hex={t.dark} token={t.name} role={t.role} />
            ))}
          </div>
          <Mockup
            bg='#F7F7F5'
            text='#111113'
            muted='#6B6B70'
            border='#E6E6E1'
            surface='#FFFFFE'
            accent='#1B4D3E'
            accentText='#F7F7F5'
            scheme='dark'
          />
        </section>

        <section
          aria-labelledby='typo'
          style={{ marginTop: 40, paddingTop: 24, borderTop: '1px solid rgb(var(--ij-border))' }}
        >
          <h2
            id='typo'
            className='font-ij-display'
            style={{ fontSize: 24, fontWeight: 600, margin: '0 0 16px' }}
          >
            Typographie
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            <div>
              <p className='font-ij-mono' style={{ fontSize: 11, color: 'rgb(var(--ij-text-subtle))', margin: 0 }}>
                font-ij-display — Inter Tight
              </p>
              <p className='font-ij-display' style={{ fontSize: 32, fontWeight: 600, margin: '4px 0 0', letterSpacing: '-0.015em' }}>
                Procédure pénale
              </p>
              <p className='font-ij-display' style={{ fontSize: 16, fontStyle: 'italic', margin: '4px 0 0', color: 'rgb(var(--ij-text-muted))' }}>
                Code de procédure pénale, art. 56
              </p>
            </div>
            <div>
              <p className='font-ij-mono' style={{ fontSize: 11, color: 'rgb(var(--ij-text-subtle))', margin: 0 }}>
                font-ij-sans — Inter Tight
              </p>
              <p className='font-ij-sans' style={{ fontSize: 18, fontWeight: 600, margin: '4px 0 0' }}>
                Officier de police judiciaire
              </p>
              <p className='font-ij-sans' style={{ fontSize: 14, margin: '4px 0 0', color: 'rgb(var(--ij-text-muted))' }}>
                Texte courant pour l&apos;UI et les paragraphes — lecture confortable sur écran.
              </p>
            </div>
            <div>
              <p className='font-ij-mono' style={{ fontSize: 11, color: 'rgb(var(--ij-text-subtle))', margin: 0 }}>
                font-ij-mono — JetBrains Mono
              </p>
              <p className='font-ij-mono' style={{ fontSize: 14, margin: '4px 0 0' }}>
                art. 311-1 CP — Le vol
              </p>
              <p className='font-ij-mono' style={{ fontSize: 12, margin: '4px 0 0', color: 'rgb(var(--ij-text-muted))' }}>
                Code, références, badges
              </p>
            </div>
          </div>
        </section>

        <section
          aria-labelledby='shadows'
          style={{ marginTop: 40, paddingTop: 24, borderTop: '1px solid rgb(var(--ij-border))' }}
        >
          <h2
            id='shadows'
            className='font-ij-display'
            style={{ fontSize: 24, fontWeight: 600, margin: '0 0 16px' }}
          >
            Ombres douces
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
            {SHADOWS.map((s) => (
              <div
                key={s.name}
                className={s.name}
                style={{
                  background: 'rgb(var(--ij-surface))',
                  border: '1px solid rgb(var(--ij-border))',
                  borderRadius: 10,
                  padding: 24,
                  textAlign: 'center',
                }}
              >
                <div className='font-ij-mono' style={{ fontSize: 11, color: 'rgb(var(--ij-text-muted))' }}>
                  {s.name}
                </div>
                <div className='font-ij-sans' style={{ fontSize: 14, fontWeight: 600, marginTop: 6 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          aria-labelledby='frequence-systeme'
          style={{ marginTop: 40, paddingTop: 24, borderTop: '1px solid rgb(var(--ij-border))' }}
        >
          <h2
            id='frequence-systeme'
            className='font-ij-display'
            style={{ fontSize: 24, fontWeight: 600, margin: '0 0 12px' }}
          >
            FRÉQUENCE — système nuit
          </h2>
          <p
            className='font-ij-sans'
            style={{
              color: 'rgb(var(--ij-text-muted))',
              maxWidth: 720,
              lineHeight: 1.55,
              fontSize: 15,
              margin: '0 0 16px',
            }}
          >
            Lot 1 de la refonte : tokens <code className='font-ij-mono'>--fq-*</code>, marque et
            primitives d&apos;en-tête à primaire unique, construites et testées mais non montées
            sur les pages publiques. Contrastes du bloc ci-dessous vérifiés AA sur leur fond
            (texte 18,8:1, text-2 9,9:1, text-3 5,18:1 sur N0/N1 ; encre sur brassard 6,82:1 ;
            encre sur gyro 7,37:1 — jamais de blanc sur gyro).
          </p>

          <div className='bg-fq-n0' style={{ borderRadius: 16, padding: '28px 32px' }}>
            <FrequenceSerigraphie />
            <h3 className='fq-display text-fq-text' style={{ fontSize: 26, margin: '20px 0 0' }}>
              La révision prend le service
            </h3>
            <p className='fq-mono text-fq-text-3' style={{ fontSize: 11, margin: '8px 0 0' }}>
              Filet sérigraphie 5 px — gyro → blanc → rouge
            </p>

            <h4 className='fq-mono text-fq-text-2' style={{ fontSize: 12, margin: '32px 0 12px' }}>
              Tokens --fq-*
            </h4>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th scope='col' className='fq-mono text-fq-text-3' style={{ fontSize: 11, textAlign: 'left', padding: '6px 12px 6px 0' }}>
                      Token
                    </th>
                    <th scope='col' className='fq-mono text-fq-text-3' style={{ fontSize: 11, textAlign: 'left', padding: '6px 12px' }}>
                      Hex
                    </th>
                    <th scope='col' className='fq-mono text-fq-text-3' style={{ fontSize: 11, textAlign: 'left', padding: '6px 0 6px 12px' }}>
                      Rôle
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {FQ_TOKENS.map((t) => (
                    <tr key={t.token} style={{ borderTop: '1px solid rgb(var(--fq-line) / 0.08)' }}>
                      <td className='fq-mono text-fq-text' style={{ fontSize: 12, padding: '8px 12px 8px 0', whiteSpace: 'nowrap' }}>
                        {t.token}
                      </td>
                      <td className='fq-mono text-fq-text-2' style={{ fontSize: 12, padding: '8px 12px', whiteSpace: 'nowrap' }}>
                        {t.hex}
                      </td>
                      <td className='text-fq-text-2' style={{ fontSize: 13, padding: '8px 0 8px 12px' }}>
                        {t.role}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h4 className='fq-mono text-fq-text-2' style={{ fontSize: 12, margin: '32px 0 12px' }}>
              Marque — trois tailles
            </h4>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 28, flexWrap: 'wrap' }}>
              {[
                { size: 56, label: '56 px' },
                { size: 32, label: '32 px' },
                { size: 20, label: '20 px' },
              ].map((m) => (
                <figure key={m.size} style={{ margin: 0, textAlign: 'center' }}>
                  <FrequenceMark size={m.size} />
                  <figcaption className='fq-mono text-fq-text-3' style={{ fontSize: 10, marginTop: 8 }}>
                    {m.label}
                  </figcaption>
                </figure>
              ))}
            </div>

            <h4 className='fq-mono text-fq-text-2' style={{ fontSize: 12, margin: '32px 0 12px' }}>
              Étiquette brassard — emploi verrouillé n° 1
            </h4>
            <span className='fq-brassard-tag'>À savoir par cœur</span>

            <h4 className='fq-mono text-fq-text-2' style={{ fontSize: 12, margin: '32px 0 12px' }}>
              Panneau papier — fiche
            </h4>
            <div className='fq-paper' style={{ padding: 24, maxWidth: 560 }}>
              <p className='fq-mono' style={{ fontSize: 11, margin: 0 }}>
                art. 311-1 CP — Le vol
              </p>
              <p style={{ fontSize: 14.5, lineHeight: 1.6, margin: '10px 0 0' }}>
                Le document se lit sur papier, enchâssé dans le chrome nuit : c&apos;est la seule
                surface claire du système, et la seule ombre autorisée.
              </p>
            </div>

            <h4 className='fq-mono text-fq-text-2' style={{ fontSize: 12, margin: '32px 0 12px' }}>
              En-tête — démonstration, état neutre (anonyme)
            </h4>
            <div style={{ border: '1px solid rgb(var(--fq-line) / 0.16)', borderRadius: 12, overflow: 'hidden' }}>
              <FrequenceHeader
                homeHref='/'
                isLoggedIn={false}
                primaryHref='/entrainement/quiz'
                primaryLabel='Prendre le service'
                navItems={[
                  { href: '/infractions', label: 'Infractions' },
                  { href: '/fondamentaux', label: 'Fondamentaux' },
                  { href: '/entrainement/quiz', label: 'Quiz' },
                  { href: '/entrainement/flashcards', label: 'Flashcards' },
                ]}
              />
            </div>

            <h3 className='fq-display text-fq-text' style={{ fontSize: 22, margin: '40px 0 0' }}>
              Mouvement — système complet (Lot 2)
            </h3>
            <p className='text-fq-text-2' style={{ fontSize: 14, lineHeight: 1.55, maxWidth: 720, margin: '8px 0 4px' }}>
              Courbe unique <code className='fq-mono' style={{ fontSize: 12 }}>{FQ_MOTION.ease}</code>,
              keyframes limitées à transform/opacity, un seul mouvement d’accent (le balayage gyro),
              une seule boucle (le point REC, en session). Reduced-motion : fondus ≤ 150 ms, tout le
              reste supprimé. Primitives prouvées ici ; les lots surfaces (3 à 7) les consommeront.
            </p>

            <h4 className='fq-mono text-fq-text-2' style={{ fontSize: 12, margin: '24px 0 12px' }}>
              Durées --fq-dur-*
            </h4>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <tbody>
                  {FQ_DURATIONS.map((d) => (
                    <tr key={d.token} style={{ borderTop: '1px solid rgb(var(--fq-line) / 0.08)' }}>
                      <td className='fq-mono text-fq-text' style={{ fontSize: 12, padding: '8px 12px 8px 0', whiteSpace: 'nowrap' }}>
                        {d.token}
                      </td>
                      <td className='fq-mono text-fq-text-2' style={{ fontSize: 12, padding: '8px 12px', whiteSpace: 'nowrap' }}>
                        {d.ms} ms
                      </td>
                      <td className='text-fq-text-2' style={{ fontSize: 13, padding: '8px 0 8px 12px' }}>
                        {d.role}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <FrequenceMotionDemo />
          </div>
        </section>
      </div>
    </div>
  );
}
