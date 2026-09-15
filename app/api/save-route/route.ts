import { mkdir, writeFile } from 'fs/promises';
import path from 'path';
import { RAIL_IDS } from '@/data/rail-lines';

const ROUTE_CODE_RE = /^[0-9]{1,4}$/;
const RAIL_ID_SET = new Set(RAIL_IDS);

// Dev-only tool: lets the /test-map/editor page write a plotted line's
// anchors/road-snapped geometry straight into the repo instead of
// requiring manual copy-paste. Never runs in production — there is no
// writable filesystem to persist to on a deployed serverless instance.
export async function POST(request: Request) {
  if (process.env.NODE_ENV === 'production') {
    return Response.json({ error: 'Not available in production' }, { status: 403 });
  }

  const body = await request.json();
  const { lineId, routeCode, routeName, tertiary, railId, from, to, anchors, gps } = body ?? {};

  const isRail = railId !== undefined && railId !== null;

  if (isRail) {
    if (typeof railId !== 'string' || !RAIL_ID_SET.has(railId)) {
      return Response.json({ error: 'Invalid railId' }, { status: 400 });
    }
  } else {
    if (!Number.isInteger(lineId) || lineId < 1 || lineId > 7) {
      return Response.json({ error: 'Expected lineId to be an integer 1-7' }, { status: 400 });
    }
    if (routeCode !== undefined && routeCode !== null && !ROUTE_CODE_RE.test(routeCode)) {
      return Response.json({ error: 'Invalid routeCode' }, { status: 400 });
    }
  }
  if (!Array.isArray(anchors) || anchors.length < 2) {
    return Response.json({ error: 'Expected anchors: Anchor[] (>= 2)' }, { status: 400 });
  }

  const dir = path.join(process.cwd(), 'data', 'routes');
  await mkdir(dir, { recursive: true });

  const fileBase = isRail ? `rail-${railId}` : routeCode ? `line${lineId}-${routeCode}` : `line${lineId}`;
  const relPath = path.join('data', 'routes', `${fileBase}.json`);
  const filePath = path.join(process.cwd(), relPath);

  const payload = isRail
    ? { railId, from, to, anchors, gps, savedAt: new Date().toISOString() }
    : {
        lineId,
        routeCode: routeCode ?? null,
        routeName: routeName ?? null,
        tertiary: !!tertiary,
        from,
        to,
        anchors,
        gps,
        savedAt: new Date().toISOString(),
      };

  await writeFile(filePath, JSON.stringify(payload, null, 2) + '\n', 'utf-8');

  return Response.json({ path: relPath });
}
