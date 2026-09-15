import { writeFile } from 'fs/promises';
import path from 'path';

const VALID_CATEGORIES = new Set(['commercial', 'residential', 'university']);

// Dev-only tool: lets the /test-map/editor page (Heat Points mode) write the full
// set of density points straight into the repo. There's no per-line target here —
// it's one shared point cloud, saved as a full overwrite each time (mirrors how a
// BRT/rail session's full current state is saved wholesale).
export async function POST(request: Request) {
  if (process.env.NODE_ENV === 'production') {
    return Response.json({ error: 'Not available in production' }, { status: 403 });
  }

  const body = await request.json();
  const { points } = body ?? {};

  if (!Array.isArray(points) || points.length === 0) {
    return Response.json({ error: 'Expected points: HeatPoint[] (>= 1)' }, { status: 400 });
  }
  for (const p of points) {
    if (typeof p?.lat !== 'number' || typeof p?.lon !== 'number') {
      return Response.json({ error: 'Each point needs numeric lat/lon' }, { status: 400 });
    }
    if (!VALID_CATEGORIES.has(p.category)) {
      return Response.json(
        { error: "Each point needs category: 'commercial' | 'residential' | 'university'" },
        { status: 400 }
      );
    }
  }

  const relPath = path.join('data', 'heatpoints.json');
  const filePath = path.join(process.cwd(), relPath);

  await writeFile(
    filePath,
    JSON.stringify({ points, savedAt: new Date().toISOString() }, null, 2) + '\n',
    'utf-8'
  );

  return Response.json({ path: relPath });
}
