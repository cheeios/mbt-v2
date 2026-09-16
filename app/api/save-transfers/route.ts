import { writeFile } from 'fs/promises';
import path from 'path';

const VALID_KINDS = new Set(['main', 'sub', 'rail']);

// Dev-only tool: lets the /test-map/editor page (Transfer mode) write the full set of
// interchange points straight into the repo. One shared list, saved as a full overwrite
// each time — same pattern as save-heatpoints.
export async function POST(request: Request) {
  if (process.env.NODE_ENV === 'production') {
    return Response.json({ error: 'Not available in production' }, { status: 403 });
  }

  const body = await request.json();
  const { transfers } = body ?? {};

  if (!Array.isArray(transfers) || transfers.length === 0) {
    return Response.json({ error: 'Expected transfers: Transfer[] (>= 1)' }, { status: 400 });
  }
  for (const t of transfers) {
    if (typeof t?.lat !== 'number' || typeof t?.lon !== 'number') {
      return Response.json({ error: 'Each transfer needs numeric lat/lon' }, { status: 400 });
    }
    if (!Array.isArray(t.refs) || t.refs.length < 2) {
      return Response.json(
        { error: 'Each transfer needs refs: TransferRef[] (>= 2 routes)' },
        { status: 400 }
      );
    }
    for (const ref of t.refs) {
      if (!VALID_KINDS.has(ref?.kind)) {
        return Response.json({ error: "Each ref needs kind: 'main' | 'sub' | 'rail'" }, { status: 400 });
      }
    }
  }

  const relPath = path.join('data', 'transfers.json');
  const filePath = path.join(process.cwd(), relPath);

  await writeFile(
    filePath,
    JSON.stringify({ transfers, savedAt: new Date().toISOString() }, null, 2) + '\n',
    'utf-8'
  );

  return Response.json({ path: relPath });
}
