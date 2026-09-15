import { writeFile } from 'fs/promises';
import path from 'path';

// Dev-only tool: lets the /test-map/editor page (Central Hub mode) write the
// single unified-hub coordinate straight into the repo. One point, overwritten
// wholesale each save — same pattern as save-gateways and save-heatpoints.
export async function POST(request: Request) {
  if (process.env.NODE_ENV === 'production') {
    return Response.json({ error: 'Not available in production' }, { status: 403 });
  }

  const body = await request.json();
  const { name, lat, lon } = body ?? {};

  if (typeof name !== 'string' || !name.trim()) {
    return Response.json({ error: 'Expected a non-empty name' }, { status: 400 });
  }
  if (typeof lat !== 'number' || typeof lon !== 'number') {
    return Response.json({ error: 'Expected numeric lat/lon' }, { status: 400 });
  }

  const relPath = path.join('data', 'central-hub.json');
  const filePath = path.join(process.cwd(), relPath);

  const payload = { name, lat, lon, savedAt: new Date().toISOString() };

  await writeFile(filePath, JSON.stringify(payload, null, 2) + '\n', 'utf-8');

  return Response.json({ path: relPath });
}
