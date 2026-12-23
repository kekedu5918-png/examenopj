/**
 * Descriptions SEO propres : pas de markdown en clair, pas de troncature
 * en plein mot avec « … », pas de doublon générique.
 */

export function cleanSeoText(raw: string): string {
  return raw
    .replace(/\*\*/g, '')
    .replace(/\*/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Ramène un texte à `max` caractères maximum en coupant à la fin d'une
 * phrase si possible, sinon à une frontière de mot, sans points de
 * suspension. Les descriptions sources doivent rester sous la limite :
 * ceci n'est qu'un filet de sécurité.
 */
export function fitSeoDescription(raw: string, max = 160): string {
  const text = cleanSeoText(raw).replace(/…+$/, '').trim();
  if (text.length <= max) return text;
  const window = text.slice(0, max);
  const sentenceEnd = Math.max(window.lastIndexOf('. '), window.lastIndexOf(' ! '), window.lastIndexOf(' ? '));
  if (sentenceEnd >= 80) return window.slice(0, sentenceEnd + 1).trim();
  const wordEnd = window.lastIndexOf(' ');
  const cut = (wordEnd > 0 ? window.slice(0, wordEnd) : window).replace(/[\s,;:—-]+$/, '');
  return /[.!?]$/.test(cut) ? cut : `${cut}.`;
}

type InfractionSeoSource = {
  infraction: string;
  legal: string;
};

/** Référence d'article en tête de l'élément légal (« Art. 223-6 al. 2 C.P. »). */
export function legalArticleReference(legal: string): string | null {
  const head = cleanSeoText(legal)
    .split('—')[0]
    ?.replace(/\([^)]*\)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!head || head.length > 48) return null;
  return /^(art\.|article)/i.test(head) ? head : null;
}

/**
 * Description unique par infraction, construite sur son nom et son article,
 * raccourcie par retrait de segments entiers plutôt que par troncature.
 */
export function infractionSeoDescription(item: InfractionSeoSource): string {
  const name = cleanSeoText(item.infraction);
  const article = legalArticleReference(item.legal);
  const head = article ? `${name} (${article})` : name;
  const candidates = [
    `${head} : élément légal, matériel et moral, peines et repères pour l'examen OPJ.`,
    `${head} : élément légal, matériel et moral à connaître pour l'examen OPJ.`,
    `${head} : élément légal, matériel et moral.`,
    `${head}.`,
    `${name}.`,
  ];
  return candidates.find((c) => c.length <= 160) ?? fitSeoDescription(name);
}

/**
 * Titre SEO d'une fiche infraction (lot cap-9, A-S3) : nom, article quand
 * il tient, et suffixe de session « ExamenOPJ 2027 » — une seule marque,
 * jamais le gabarit du layout en plus (la page utilise `absolute`).
 * Ex. : « Le meurtre — Art. 221-1 C.P. | ExamenOPJ 2027 ».
 */
export function infractionSeoTitle(item: InfractionSeoSource): string {
  const name = cleanSeoText(item.infraction);
  const article = legalArticleReference(item.legal);
  const candidates = [
    article ? `${name} — ${article} | ExamenOPJ 2027` : null,
    `${name} | ExamenOPJ 2027`,
    name,
  ].filter((c): c is string => c !== null);
  return candidates.find((c) => c.length <= 70) ?? name;
}
