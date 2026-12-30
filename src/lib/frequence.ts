/**
 * FRÉQUENCE — constantes du système (Lot 1 de la refonte, 2026-12-30).
 *
 * Source hexadécimale unique pour tout ce qui ne consomme pas les
 * variables CSS : composants SVG de la marque, routes d'icônes et
 * d'image de partage (`next/og`), scripts de génération d'icônes.
 * Les tokens CSS vivent dans `src/styles/frequence.css` (triplets RGB
 * `--fq-*`) ; `src/styles/__tests__/fq-tokens.test.ts` vérifie que les
 * deux formes restent identiques, valeur par valeur.
 */

/** Palette FRÉQUENCE — mêmes valeurs que les `--fq-*` de frequence.css. */
export const FQ_HEX = {
  n0: '#05080E',
  n1: '#0A0F16',
  n2: '#101825',
  n3: '#182233',
  mission: '#0A1E3C',
  paper: '#F7F3EC',
  paperInk: '#131920',
  encre: '#1B5FD9',
  gyro: '#4D9FFF',
  brassard: '#FF6A00',
  brassardInk: '#0A0C10',
  rouge: '#E8382A',
  ink: '#05080E',
  text: '#F5F8FC',
  text2: '#A9B8CA',
  text3: '#71839B',
} as const;

export type FqColorName = keyof typeof FQ_HEX;

/**
 * Les trois seuls emplois autorisés du brassard `#FF6A00`.
 * Tout nouvel emploi est une décision de système, pas un réflexe de
 * composant : il s'ajoute ici, et le test de garde le compte.
 */
export const FQ_BRASSARD_USAGES = [
  'fiche-par-coeur',
  'parcours-noeud-par-coeur',
  'tampon-fin-session',
] as const;

export type FqBrassardUsage = (typeof FQ_BRASSARD_USAGES)[number];

/** Quotas du système, posés comme règles vérifiables (plan de refonte, règle 8). */
export const FQ_QUOTAS = {
  /** Brassard : ≤ 3 % d'un écran, trois emplois (ci-dessus), pas un de plus. */
  brassardMaxPercent: 3,
  brassardUsages: FQ_BRASSARD_USAGES,
  /** Gyro : ≤ 8 % d'un écran. */
  gyroMaxPercent: 8,
  /** Une seule action primaire par écran — deux primaires = défaut. */
  primairesParEcran: 1,
  /** Un seul panneau mission `#0A1E3C` par écran. */
  panneauxMissionParEcran: 1,
  /** Filet sérigraphie : 5 px, en tête d'écran. */
  filetSerigraphiePx: 5,
} as const;

/**
 * Couples officiels de contraste (planche de la direction, mesurés).
 * Le test `fq-tokens.test.ts` recalcule chaque ratio depuis les tokens
 * CSS et exige la valeur de la planche (± 0,12) : dériver un token casse
 * le test avant de casser un écran.
 */
export const FQ_CONTRAST_PAIRS = [
  { fg: 'text', bg: 'n0', expected: 18.82, label: 'texte principal sur N0' },
  { fg: 'text', bg: 'n1', expected: 18.04, label: 'texte principal sur N1' },
  { fg: 'text', bg: 'n2', expected: 16.72, label: 'texte principal sur N2' },
  { fg: 'text2', bg: 'n0', expected: 9.92, label: 'texte secondaire sur N0' },
  { fg: 'text3', bg: 'n0', expected: 5.18, label: 'texte tertiaire (métadonnées) sur N0' },
  { fg: 'gyro', bg: 'n0', expected: 7.37, label: 'gyro sur fond' },
  { fg: 'ink', bg: 'gyro', expected: 7.37, label: 'encre sur gyro (primaire)' },
  { fg: 'brassardInk', bg: 'brassard', expected: 6.82, label: 'encre sur brassard' },
  { fg: 'paperInk', bg: 'paper', expected: 15.99, label: 'encre papier sur papier' },
  { fg: 'encre', bg: 'paper', expected: 5.15, label: "bleu d'encre sur papier" },
] as const satisfies ReadonlyArray<{
  fg: FqColorName;
  bg: FqColorName;
  expected: number;
  label: string;
}>;

/**
 * Couple interdit du système : blanc `#FFFFFF` sur gyro = 2,72:1,
 * illisible. Le primaire gyro porte toujours du texte encre.
 */
export const FQ_FORBIDDEN_PAIR = {
  fgHex: '#FFFFFF',
  bg: 'gyro',
  expected: 2.72,
  label: 'blanc sur gyro — INTERDIT',
} as const;

/**
 * Système de mouvement FRÉQUENCE (Lot 2 de la refonte, 2026-12-30).
 *
 * Une seule courbe, des durées en tokens, des keyframes limitées à
 * `transform`/`opacity` : ces constantes sont la source lue par les
 * composants (compteur) et par la page `/design-system` ; les tokens
 * CSS correspondants vivent dans `src/styles/frequence.css`
 * (`--fq-dur-*`, `--fq-ease`) et `src/styles/__tests__/fq-motion.test.ts`
 * vérifie que les deux formes restent identiques.
 *
 * Budget de performance, écrit et mesurable (plan de refonte, Lot 2) :
 * - aucune ombre ni aucun flou animés — les keyframes ne déclarent que
 *   `transform` et `opacity` (vérifié par le test de garde) ;
 * - un seul mouvement d'accent par écran (le balayage gyro `fq-sweep`) ;
 * - aucune boucle, hors le point REC `fq-rec-blink`, en session
 *   uniquement (vérifié par le test de garde : c'est le seul keyframe
 *   consommé en `infinite`) ;
 * - `prefers-reduced-motion` : fondus ≤ 150 ms, tout le reste supprimé
 *   (bloc dédié en fin de `frequence.css`, mesuré en E2E).
 */
export const FQ_MOTION = {
  /** Courbe unique du système — identique au token CSS `--fq-ease`. */
  ease: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
  /** Durées en millisecondes — identiques aux tokens CSS `--fq-dur-*`. */
  durations: {
    /** Fondu résiduel autorisé en reduced-motion. */
    fade: 150,
    /** Transition de page (entrée). */
    page: 240,
    /** Pression des boutons du système. */
    press: 180,
    /** Tampon de fin de session (entrée). */
    stamp: 350,
    /** Montée en cascade des écrans (par élément, décalage --fq-i). */
    rise: 500,
    /** Pousse des barres du relevé de semaine. */
    bar: 550,
    /** Balayage gyro unique (mouvement d'accent). */
    sweep: 900,
    /** Montée des compteurs (bilans et synthèses uniquement). */
    count: 900,
  },
  /** Propriétés seules animables par les keyframes du système. */
  keyframeProperties: ['transform', 'opacity'],
  /** Seule boucle autorisée : le point REC, en session uniquement. */
  loopKeyframes: ['fq-rec-blink'],
  /** Plafond des fondus en `prefers-reduced-motion`. */
  reducedMotionFadeMs: 150,
  /** Un seul mouvement d'accent (balayage gyro) par écran. */
  accentMotionsParEcran: 1,
} as const;

export type FqMotionDuration = keyof typeof FQ_MOTION.durations;
