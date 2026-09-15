// Shared between middleware.ts (Edge runtime) and the editor-auth/save-* route
// handlers (Node runtime) — both environments expose Web Crypto globally, so
// this works in either without a Node-only `crypto` import.
export const EDITOR_AUTH_COOKIE = 'mbt_editor_auth';

export async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

// The cookie never carries the PIN itself — only a hash of it, so a leaked
// cookie can't be used to recover the actual PIN.
export async function expectedEditorAuthToken(): Promise<string | null> {
  const pin = process.env.EDITOR_PIN;
  if (!pin) return null;
  return sha256Hex(pin);
}
