import { type EnqueteComplete,ENQUETES_PREMIUM_A } from '@/data/enquetes-premium-a';
import { ENQUETES_PREMIUM_B } from '@/data/enquetes-premium-b';

export type { EnqueteActe, EnqueteComplete } from '@/data/enquetes-premium-a';

/** Enquêtes Premium complètes, scénarios fictifs d'entraînement. */
export const ENQUETES_PREMIUM: Record<string, EnqueteComplete> = {
  ...ENQUETES_PREMIUM_A,
  ...ENQUETES_PREMIUM_B,
};

export function getEnqueteComplete(id: string): EnqueteComplete | undefined {
  return ENQUETES_PREMIUM[id];
}
