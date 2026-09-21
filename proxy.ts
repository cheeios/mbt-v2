import { NextRequest, NextResponse } from 'next/server';
import { EDITOR_AUTH_COOKIE, expectedEditorAuthToken } from '@/lib/editor-auth';

// Gates the /test-map/editor tool (and its save endpoints) behind a PIN — it's
// a personal working tool, not something meant for site visitors to find or use.
export const config = {
  matcher: [
    '/test-map/editor',
    '/test-map/editor/:path*',
    '/api/save-route',
    '/api/save-heatpoints',
    '/api/save-gateways',
    '/api/save-transfers',
    '/api/save-central-hub',
  ],
};

export async function proxy(request: NextRequest) {
  const expected = await expectedEditorAuthToken();
  const isApi = request.nextUrl.pathname.startsWith('/api/');

  // No EDITOR_PIN configured on the server — fail closed, not open.
  if (!expected) {
    if (isApi) return NextResponse.json({ error: 'Editor is locked' }, { status: 401 });
    return lockRedirect(request);
  }

  const token = request.cookies.get(EDITOR_AUTH_COOKIE)?.value;
  if (token === expected) return NextResponse.next();

  if (isApi) return NextResponse.json({ error: 'Editor is locked' }, { status: 401 });
  return lockRedirect(request);
}

function lockRedirect(request: NextRequest) {
  const url = new URL('/test-map/lock', request.url);
  url.searchParams.set('next', request.nextUrl.pathname);
  return NextResponse.redirect(url);
}
