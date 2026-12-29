/** Dérivations purement UI pour le tableau / flashcards — sans modifier les données source. */

export type MoralKind = 'intentionnel' | 'non-intentionnel' | 'les-deux';

export type PeineTier = 'contravention' | 'delit-le3' | 'delit-gt3' | 'crime';

export function stripMdBold(s: string): string {
  return s.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1');
}

export function classifyMoral(moral: string): MoralKind {
  const m = stripMdBold(moral);
  const hasNon = /NON\s+INTENTIONNEL|IMPRUDENCE|NÉGLIGENCE|NEGLIGENCE|ABSENCE.*INTENTION|FAUTE\s+NON/i.test(m);
  const hasInt =
    /INTENTIONNEL(?:\s|$)|\bDOLO\b|DOL\s*:|VOLONTÉ\s+DE|CONSCIENCE.*VOLONTÉ|VOLONTÉ\s+MANIFESTE/i.test(m);
  if (hasNon && hasInt) return 'les-deux';
  if (hasNon) return 'non-intentionnel';
  return 'intentionnel';
}

/**
 * Forme courte d'un segment « mot pour mot » pour les cartes de liste
 * (direction A, ajustement validé par Kevin le 2026-12-29 : cartes
 * abrégées comme la prévisualisation, mot pour mot complet réservé à
 * la fiche et au mode Par cœur). Dérivation purement mécanique depuis
 * le segment public — la source de données ne change pas :
 * minuscules, incise entre deux virgules retirée (ex. « , MÊME
 * MOMENTANÉMENT, »), proposition relative finale coupée quand le
 * segment reste long. L'inventaire des segments est conservé à
 * l'identique (même nombre, même ordre) : un test de garde compare la
 * forme carte à la source unique (héros + Par cœur) sur les 168 fiches.
 */
export function abbreviateCardSegment(segment: string): string {
  let s = stripMdBold(segment).replace(/\s+/g, ' ').trim();
  // Incise : exactement deux virgules et un segment intercalé court,
  // sans conjonction — sinon c'est une énumération, on n'y touche pas.
  const commaIdx = [...s].reduce<number[]>((acc, ch, i) => (ch === ',' ? [...acc, i] : acc), []);
  if (commaIdx.length === 2) {
    const [first, last] = commaIdx as [number, number];
    const incise = s.slice(first + 1, last).trim();
    if (incise.length > 0 && incise.length <= 24 && !/\b(ET|OU)\b/.test(incise)) {
      s = `${s.slice(0, first)} ${s.slice(last + 1)}`.replace(/\s+/g, ' ').trim();
    }
  }
  // Relative finale : seulement si le segment reste long et que la
  // tête conservée reste substantielle.
  if (s.length > 56) {
    const rel = s.search(/\s(qui|que|dont|où)\s/i);
    if (rel >= 18) s = s.slice(0, rel).trim();
  }
  // Dernier recours : troncature au mot près, jamais en plein mot.
  if (s.length > 76) {
    const cut = s.lastIndexOf(' ', 74);
    if (cut >= 18) s = `${s.slice(0, cut)}…`;
  }
  return s.toLocaleLowerCase('fr-FR').replace(/[;.]\s*$/, '');
}

export function abbreviateCardSegments(segments: string[]): string[] {
  return segments.map(abbreviateCardSegment);
}

export function condenseMaterielKeys(materiel: string): string {
  const raw = stripMdBold(materiel);
  const parts = raw
    .split('/')
    .map((s) => s.trim())
    .filter(Boolean);
  const words = parts
    .slice(0, 3)
    .map((p) => (p.length > 42 ? `${p.slice(0, 40)}…` : p));
  return words.length > 0 ? words.join(' · ') : '—';
}

const EURO_RE = /(\d[\d\s\u00a0]{0,12})\s*€/i;
const YEAR_RE = /(\d{1,2})\s*ans/i;

export const PEINE_NON_RENSEIGNEE_LABEL = 'Peine non renseignée';

export function derivePeineFromLegal(legal: string): { label: string; tier: PeineTier } {
  const t = legal.toLowerCase();
  if (/contravention|classe\s*[1-5]\b/i.test(legal)) {
    return { label: 'Contravention', tier: 'contravention' };
  }
  if (/\bréclusion\b|crime\b|criminelle\b|sans\s+circonstance.*réclusion/i.test(t)) {
    return { label: 'Crime', tier: 'crime' };
  }
  const yb = legal.match(YEAR_RE);
  const years = yb ? parseInt(yb[1]!, 10) : null;
  const euroM = legal.match(EURO_RE);
  const euro = euroM ? euroM[1]!.replace(/[\s\u00a0]/g, '') : null;

  if (years != null) {
    const label = euro ? `${years} ans / ${euro} €` : `${years} ans`;
    return { label, tier: years > 3 ? 'delit-gt3' : 'delit-le3' };
  }
  if (euro) {
    return { label: `${euro.replace(/\s/g, '')} €`, tier: 'delit-le3' };
  }
  if (/amende\s+de/i.test(t)) {
    return { label: 'Amende', tier: 'delit-le3' };
  }
  return { label: PEINE_NON_RENSEIGNEE_LABEL, tier: 'delit-le3' };
}

export function moralKindLabel(k: MoralKind): string {
  switch (k) {
    case 'intentionnel':
      return 'Intentionnel';
    case 'non-intentionnel':
      return 'Non intentionnel';
    default:
      return 'Les deux';
  }
}

export function moralKindBadgeClass(k: MoralKind): string {
  switch (k) {
    case 'intentionnel':
      return 'bg-ij-accent text-ij-bg';
    case 'non-intentionnel':
      return 'bg-ij-accent text-ij-bg';
    default:
      return 'bg-ij-accent text-ij-bg';
  }
}

export function peineTierTextClass(tier: PeineTier): string {
  switch (tier) {
    case 'contravention':
      return 'text-ij-text';
    case 'crime':
      return 'text-ij-accent font-bold';
    case 'delit-gt3':
      return 'text-ij-accent';
    default:
      return 'text-ij-accent';
  }
}
