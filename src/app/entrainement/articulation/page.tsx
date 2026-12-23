import type { Metadata } from 'next';

import { ArticulationModeleBravo, ArticulationModeleIncidente } from '@/components/entrainement/ArticulationModelesPremium';
import { ArticulationModesShell } from '@/components/entrainement/ArticulationModesShell';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { getArticulationReferenceModel } from '@/data/articulation-reference-models';
import { getEnqueteById } from '@/data/enquetes-data';
import { getContentAccess } from '@/features/access/get-content-access';

export const metadata: Metadata = {
  title: 'Exercice Articulation — Épreuve 2 OPJ',
  description:
    "Construis ton articulation de procédure cartouche par cartouche, comme le jour de l’épreuve. Entraînement épreuve 2 de l’examen OPJ.",
};

/** Accès selon la session : modèles Premium servis uniquement après vérification du droit. */
export const dynamic = 'force-dynamic';

type Props = { searchParams?: { ref?: string } };

function suggestedTitreFromRef(ref: string | undefined): string | undefined {
  if (!ref) return undefined;
  const e = getEnqueteById(ref);
  if (!e) return undefined;
  return `ARTICULATION DE PROCÉDURE — Enquête ${e.code} — ${e.procedure} — ${e.qualification}`;
}

export default async function EntrainementArticulationPage({ searchParams }: Props) {
  const ref = searchParams?.ref?.toLowerCase();
  const suggestedTitre = suggestedTitreFromRef(ref);
  const access = await getContentAccess();
  const premium = access.tier === 'full';
  // Alpha est l'exemple gratuit ; le corrigé Bravo suit le droit Premium.
  const referenceModel = ref === 'alpha' || premium ? getArticulationReferenceModel(ref) : null;
  return (
    <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.articulation} pad='default'>
      <ArticulationModesShell
        referenceEnqueteId={ref}
        suggestedTitre={suggestedTitre}
        referenceModel={referenceModel}
        bravoContent={premium ? <ArticulationModeleBravo /> : null}
        incidenteContent={premium ? <ArticulationModeleIncidente /> : null}
      />
    </InteriorPageShell>
  );
}
