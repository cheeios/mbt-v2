// Existing (non-MBT) rail infrastructure — plotted in /test-map/editor as reference/context
// alongside the proposed BRT network, so the two can be pictured together on one map.
export interface RailLine {
  id: string;
  name: string;
  fullName: string;
  color: string;
  built: boolean; // false = under construction/not yet operational (drawn lighter/dashed, same * convention as data/gateways.ts)
  coverageIncluded?: boolean; // count this unbuilt line's walking-distance band in "Existing Rail Coverage" anyway — for lines far enough into construction that treating them as coverage is reasonable, unlike more speculative unbuilt lines
}

export const RAIL_LINES: RailLine[] = [
  { id: 'lrt1', name: 'LRT-1', fullName: 'LRT Line 1', color: '#2D9E5F', built: true },
  { id: 'lrt2', name: 'LRT-2', fullName: 'LRT Line 2', color: '#7B3FA0', built: true },
  { id: 'mrt3', name: 'MRT-3', fullName: 'MRT Line 3', color: '#1E5FA8', built: true },
  { id: 'mmsp', name: 'MMSP', fullName: 'Metro Manila Subway', color: '#C2185B', built: false, coverageIncluded: true },
  { id: 'nscr', name: 'NSCR', fullName: 'North-South Commuter Railway', color: '#F07020', built: false, coverageIncluded: true },
  // Placeholder color, not verified against official branding — swap freely.
  { id: 'mrt7', name: 'MRT-7', fullName: 'MRT Line 7', color: '#4A6670', built: false, coverageIncluded: true },
];

export const RAIL_IDS: string[] = RAIL_LINES.map((r) => r.id);

export function getRailLine(id: string): RailLine | undefined {
  return RAIL_LINES.find((r) => r.id === id);
}
