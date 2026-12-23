import { ENQUETES_ALPHA_BRAVO } from '@/data/enquetes-alpha-bravo';
import { type EnqueteComplete,ENQUETES_PREMIUM_A } from '@/data/enquetes-premium-a';
import { ENQUETES_PREMIUM_B } from '@/data/enquetes-premium-b';

export type { EnqueteActe, EnqueteComplete } from '@/data/enquetes-premium-a';

/** Enquêtes complètes : couche pédagogique du même gabarit pour les dix enquêtes du catalogue. */
export const ENQUETES_PREMIUM: Record<string, EnqueteComplete> = {
  ...ENQUETES_ALPHA_BRAVO,
  ...ENQUETES_PREMIUM_A,
  ...ENQUETES_PREMIUM_B,
};

export function getEnqueteComplete(id: string): EnqueteComplete | undefined {
  return ENQUETES_PREMIUM[id];
}
