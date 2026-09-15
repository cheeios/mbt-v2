// Existing (non-MBT) rail infrastructure — plotted in /test-map/editor as reference/context
// alongside the proposed BRT network, so the two can be pictured together on one map.
export interface RailLine {
  id: string;
  name: string;
  fullName: string;
  color: string;
}

export const RAIL_LINES: RailLine[] = [
  { id: 'lrt1', name: 'LRT-1', fullName: 'LRT Line 1', color: '#2D9E5F' },
  { id: 'lrt2', name: 'LRT-2', fullName: 'LRT Line 2', color: '#7B3FA0' },
  { id: 'mrt3', name: 'MRT-3', fullName: 'MRT Line 3', color: '#1E5FA8' },
  { id: 'mmsp', name: 'MMSP', fullName: 'Metro Manila Subway', color: '#C2185B' },
  { id: 'nscr', name: 'NSCR', fullName: 'North-South Commuter Railway', color: '#F07020' },
];

export const RAIL_IDS: string[] = RAIL_LINES.map((r) => r.id);

export function getRailLine(id: string): RailLine | undefined {
  return RAIL_LINES.find((r) => r.id === id);
}
