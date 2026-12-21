import { NextResponse } from 'next/server';
import { z } from 'zod';

import { getExamenBlancSujet, toCorrection } from '@/data/examen-blanc';
import { getSession } from '@/features/account/controllers/get-session';
import { hasPremiumAccess } from '@/features/account/controllers/has-premium-access';
import { createSupabaseServerClient } from '@/libs/supabase/supabase-server-client';
import type { Database } from '@/libs/supabase/types';
import type { SupabaseClient } from '@supabase/supabase-js';

/**
 * Examen blanc Premium — copies et corrigé.
 *
 * - Le sujet est transmis en props par la page serveur aux seuls comptes
 *   Premium, sans grille ni corrigé (voir `toPublicSujet`).
 * - Cette route sauvegarde la rédaction sur le compte (table
 *   `examen_blanc_copies`, RLS propriétaire) et ne livre la grille, le
 *   corrigé type, l'auto-évaluation et les attendus du jury qu'en réponse
 *   à une soumission explicite de la copie.
 * - Si la table n'existe pas encore (migration non appliquée) ou en cas
 *   d'erreur, la sauvegarde compte est signalée indisponible et le client
 *   conserve sa copie locale : jamais de perte silencieuse.
 */
export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'no-store, private' } as const;

/** Longueur minimale (rédaction + réponses au jury) pour soumettre. */
const SUBMIT_MIN_CHARS = 100;

const bodySchema = z.object({
  action: z.enum(['save', 'submit']),
  sujetId: z.string().min(1).max(80),
  redaction: z.string().max(60000),
  reponsesJury: z.record(z.string().max(80), z.string().max(8000)).default({}),
  /** Faux après « nouvelle tentative » : efface la soumission côté compte. */
  submitted: z.boolean().default(true),
});

function copiesDb(supabase: Awaited<ReturnType<typeof createSupabaseServerClient>>) {
  return supabase as unknown as SupabaseClient<Database>;
}

async function saveCopy(
  userId: string,
  sujetId: string,
  redaction: string,
  reponsesJury: Record<string, string>,
  submittedAt: string | null | undefined,
): Promise<boolean> {
  const supabase = copiesDb(await createSupabaseServerClient());
  const { error } = await supabase.from('examen_blanc_copies').upsert(
    {
      user_id: userId,
      sujet_id: sujetId,
      redaction,
      reponses_jury: reponsesJury,
      ...(submittedAt !== undefined ? { submitted_at: submittedAt } : {}),
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id,sujet_id' },
  );
  if (error) {
    console.error('[examen-blanc] sauvegarde compte indisponible', error.message);
    return false;
  }
  return true;
}

export async function GET(request: Request) {
  if (!(await hasPremiumAccess())) {
    return NextResponse.json({ error: 'Abonnement Premium requis.' }, { status: 403, headers: NO_STORE });
  }
  const sujetId = new URL(request.url).searchParams.get('sujetId') ?? '';
  if (!getExamenBlancSujet(sujetId)) {
    return NextResponse.json({ error: 'Sujet inconnu.' }, { status: 404, headers: NO_STORE });
  }
  const session = await getSession();
  if (!session?.user?.id) {
    return NextResponse.json({ copy: null, account: false }, { headers: NO_STORE });
  }
  const supabase = copiesDb(await createSupabaseServerClient());
  const { data, error } = await supabase
    .from('examen_blanc_copies')
    .select('redaction, reponses_jury, submitted_at, updated_at')
    .eq('user_id', session.user.id)
    .eq('sujet_id', sujetId)
    .maybeSingle();
  if (error) {
    console.error('[examen-blanc] lecture compte indisponible', error.message);
    return NextResponse.json({ copy: null, account: true, accountUnavailable: true }, { headers: NO_STORE });
  }
  return NextResponse.json(
    {
      account: true,
      copy: data
        ? {
            redaction: data.redaction,
            reponsesJury: data.reponses_jury ?? {},
            submittedAt: data.submitted_at,
            updatedAt: data.updated_at,
          }
        : null,
    },
    { headers: NO_STORE },
  );
}

export async function POST(request: Request) {
  if (!(await hasPremiumAccess())) {
    return NextResponse.json({ error: 'Abonnement Premium requis.' }, { status: 403, headers: NO_STORE });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: 'JSON invalide' }, { status: 400, headers: NO_STORE });
  }
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Paramètres invalides' }, { status: 400, headers: NO_STORE });
  }
  const { action, sujetId, redaction, reponsesJury, submitted } = parsed.data;
  const sujet = getExamenBlancSujet(sujetId);
  if (!sujet) {
    return NextResponse.json({ error: 'Sujet inconnu.' }, { status: 404, headers: NO_STORE });
  }

  const session = await getSession();
  const userId = session?.user?.id ?? null;

  if (action === 'save') {
    const savedAccount = userId
      ? await saveCopy(userId, sujetId, redaction, reponsesJury, submitted ? undefined : null)
      : false;
    return NextResponse.json({ savedAccount, account: Boolean(userId) }, { headers: NO_STORE });
  }

  // Soumission : le corrigé n'est livré qu'ici, contre une copie réelle.
  const totalChars =
    redaction.trim().length +
    Object.values(reponsesJury).reduce((sum, reponse) => sum + reponse.trim().length, 0);
  if (totalChars < SUBMIT_MIN_CHARS) {
    return NextResponse.json(
      {
        error: `Copie trop courte pour être soumise : rédige au moins ${SUBMIT_MIN_CHARS} caractères avant de révéler le corrigé.`,
      },
      { status: 422, headers: NO_STORE },
    );
  }
  const submittedAt = new Date().toISOString();
  const savedAccount = userId ? await saveCopy(userId, sujetId, redaction, reponsesJury, submittedAt) : false;
  return NextResponse.json(
    { correction: toCorrection(sujet), savedAccount, account: Boolean(userId), submittedAt },
    { headers: NO_STORE },
  );
}
