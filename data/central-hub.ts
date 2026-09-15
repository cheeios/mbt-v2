import data from './central-hub.json';

// The single unified interchange hub — distinct from the 8 provincial gateways
// (data/gateways.ts). Coordinates live in central-hub.json (plotted/edited via
// /test-map/editor's Central Hub mode); starts at the EDSA–Quezon Ave interchange
// as a placeholder pending precise plotting.
export interface CentralHub {
  name: string;
  lat: number;
  lon: number;
}

export const CENTRAL_HUB: CentralHub = {
  name: (data as { name: string }).name,
  lat: (data as { lat: number }).lat,
  lon: (data as { lon: number }).lon,
};
