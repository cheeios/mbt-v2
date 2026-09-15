import { EDITOR_AUTH_COOKIE, sha256Hex } from '@/lib/editor-auth';

// Not middleware-gated (it's how you get past the gate) — validates the PIN
// against EDITOR_PIN and, on success, sets the cookie proxy.ts checks.
export async function POST(request: Request) {
  const pin = process.env.EDITOR_PIN;
  if (!pin) {
    return Response.json({ error: 'EDITOR_PIN is not configured on the server' }, { status: 500 });
  }

  const body = await request.json().catch(() => null);
  const submitted = body?.pin;
  if (typeof submitted !== 'string' || submitted !== pin) {
    return Response.json({ error: 'Incorrect PIN' }, { status: 401 });
  }

  const token = await sha256Hex(pin);
  const res = Response.json({ ok: true });
  const maxAge = 60 * 60 * 24 * 30; // 30 days
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.headers.append(
    'Set-Cookie',
    `${EDITOR_AUTH_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`
  );
  return res;
}
