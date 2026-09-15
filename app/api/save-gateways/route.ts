import { writeFile } from 'fs/promises';
import path from 'path';
import { GATEWAY_LETTERS } from '@/data/gateways';

const VALID_LETTERS = new Set<string>(GATEWAY_LETTERS);

// Dev-only tool: lets the /test-map/editor page (Gateways mode) write the 8
// gateway coordinates straight into the repo. Like save-heatpoints, this is one
// shared point set, saved as a full overwrite each time — not per-line sessions.
export async function POST(request: Request) {
  if (process.env.NODE_ENV === 'production') {
    return Response.json({ error: 'Not available in production' }, { status: 403 });
  }

  const body = await request.json();
  const { gateways } = body ?? {};

  if (!Array.isArray(gateways) || gateways.length !== GATEWAY_LETTERS.length) {
    return Response.json(
      { error: `Expected gateways: Gateway[] (exactly ${GATEWAY_LETTERS.length})` },
      { status: 400 }
    );
  }
  const seen = new Set<string>();
  for (const g of gateways) {
    if (typeof g?.letter !== 'string' || !VALID_LETTERS.has(g.letter)) {
      return Response.json({ error: `Invalid gateway letter: ${g?.letter}` }, { status: 400 });
    }
    if (typeof g?.lat !== 'number' || typeof g?.lon !== 'number') {
      return Response.json({ error: 'Each gateway needs numeric lat/lon' }, { status: 400 });
    }
    seen.add(g.letter);
  }
  if (seen.size !== GATEWAY_LETTERS.length) {
    return Response.json({ error: 'Duplicate or missing gateway letter' }, { status: 400 });
  }

  const relPath = path.join('data', 'gateways.json');
  const filePath = path.join(process.cwd(), relPath);

  const payload = {
    gateways: gateways.map((g) => ({ letter: g.letter, lat: g.lat, lon: g.lon })),
    savedAt: new Date().toISOString(),
  };

  await writeFile(filePath, JSON.stringify(payload, null, 2) + '\n', 'utf-8');

  return Response.json({ path: relPath });
}
