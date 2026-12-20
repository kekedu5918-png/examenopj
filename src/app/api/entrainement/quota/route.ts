import { handleEntrainement } from '@/features/entrainement/route-handler';
import { readQuota } from '@/features/entrainement/server';

/**
 * État du quota du jour (Europe/Paris) et couverture de la banque par
 * thème, pour l'écran de lancement. Aucun item de la banque n'est livré
 * ici : compteurs et quota uniquement.
 */
export const dynamic = 'force-dynamic';

export async function GET() {
  return handleEntrainement((actor, deps) => readQuota(actor, deps));
}
