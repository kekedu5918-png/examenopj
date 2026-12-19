import { type NextRequest, NextResponse } from 'next/server';

import { INFRACTION_LEGACY_REDIRECTS } from '@/data/infraction-legacy-redirects';
import { updateSession } from '@/libs/supabase/supabase-middleware-client';

export async function middleware(request: NextRequest) {
  // Documents Premium : jamais en accès direct, uniquement via /api/premium/docs après vérification du droit.
  if (
    /^\/enquetes\/bravo-[^/]+\.pdf$/.test(request.nextUrl.pathname) ||
    /^\/enquetes\/raster\/bravo-[^/]+\.png$/.test(request.nextUrl.pathname) ||
    request.nextUrl.pathname === '/docs/rapport-synthese-officiel.pdf'
  ) {
    return new NextResponse(null, { status: 404, statusText: 'Not Found' });
  }
  if (request.nextUrl.pathname.startsWith('/cours-texte')) {
    return new NextResponse(null, { status: 404, statusText: 'Not Found' });
  }
  // Anciens slugs codés des fiches infractions -> slug lisible, en 301.
  const infractionMatch = request.nextUrl.pathname.match(/^\/infractions\/([^/]+)$/);
  if (infractionMatch) {
    const readableSlug = INFRACTION_LEGACY_REDIRECTS[decodeURIComponent(infractionMatch[1]!)];
    if (readableSlug) {
      const url = request.nextUrl.clone();
      url.pathname = `/infractions/${readableSlug}`;
      return NextResponse.redirect(url, 301);
    }
  }
  return await updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (images, fonts, etc.)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|woff2?)$).*)',
    '/enquetes/raster/bravo-:path*',
  ],
};
