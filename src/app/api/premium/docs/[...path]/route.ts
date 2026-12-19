import { NextResponse } from 'next/server';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { hasPremiumAccess } from '@/features/account/controllers/has-premium-access';

/**
 * Documents Premium (PDF et fac-similés Bravo, modèle rapport de synthèse)
 * servis uniquement après vérification du droit Premium.
 * L'accès direct aux fichiers est bloqué par le middleware ; seule cette route les sert.
 */
export const dynamic = 'force-dynamic';

const ALLOWED = new Set([
  'enquetes/bravo-sujet.pdf',
  'enquetes/bravo-articulation.pdf',
  'enquetes/bravo-articulation-suite.pdf',
  'enquetes/bravo-rapport.pdf',
  'docs/rapport-synthese-officiel.pdf',
]);

function isAllowed(rel: string): boolean {
  if (ALLOWED.has(rel)) return true;
  return /^enquetes\/raster\/bravo-[a-z-]+\.png$/.test(rel);
}

export async function GET(_req: Request, { params }: { params: { path: string[] } }) {
  const rel = params.path.join('/');
  if (!isAllowed(rel)) {
    return NextResponse.json({ error: 'not_found' }, { status: 404, headers: { 'Cache-Control': 'no-store, private' } });
  }
  if (!(await hasPremiumAccess())) {
    return NextResponse.json({ error: 'premium_required' }, { status: 403, headers: { 'Cache-Control': 'no-store, private' } });
  }
  const file = path.join(process.cwd(), 'public', rel);
  try {
    const data = await readFile(file);
    return new NextResponse(data, {
      headers: {
        'Content-Type': rel.endsWith('.pdf') ? 'application/pdf' : 'image/png',
        'Cache-Control': 'no-store, private',
      },
    });
  } catch {
    return NextResponse.json({ error: 'not_found' }, { status: 404, headers: { 'Cache-Control': 'no-store, private' } });
  }
}
