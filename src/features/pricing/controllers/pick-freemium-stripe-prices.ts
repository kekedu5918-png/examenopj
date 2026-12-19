import { pickOfferPrices } from '@/features/pricing/offers';
import type { Price, ProductWithPrices } from '@/features/pricing/types';

/**
 * Sélectionne les prix Stripe synchronisés des offres vendues.
 * Délègue à `pickOfferPrices` (montants exacts 4,99 € / 30 €, variants
 * `mensuel` et `examen`/`annuel` pour le Pass). `yearly` est conservé pour
 * compatibilité et vaut le prix du Pass annuel (paiement unique, pas un
 * abonnement annuel) : l'ancien code le calculait mais la page tarifs
 * l'ignorait, d'où le fallback permanent si le variant valait `annuel`.
 */
export function pickFreemiumStripePrices(products: ProductWithPrices[]): {
  monthly: Price | null;
  exam: Price | null;
  yearly: Price | null;
} {
  const { mensuel, pass } = pickOfferPrices(products);
  return { monthly: mensuel, exam: pass, yearly: pass };
}
