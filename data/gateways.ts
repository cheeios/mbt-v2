import coords from './gateways.json';

// The 8 provincial bus gateway terminals — see /gateways for the full essay.
// Coordinates live in gateways.json (plotted/edited via /test-map/editor's
// Gateways mode); everything else here is fixed identity, matching the copy
// on /gateways and the GatewayCard entries in app/gateways/page.tsx.
export type GatewayLetter = 'NW' | 'N' | 'NNE' | 'NE' | 'SE' | 'SSE' | 'S' | 'SW';

export interface Gateway {
  letter: GatewayLetter;
  label: string; // "Northwestern gateway"
  name: string; // "MacArthur Highway Terminal*"
  sub: string; // "MacArthur Hwy · Metro Manila northern boundary"
  built: boolean; // false = proposed/unbuilt (marked with * on /gateways)
  lat: number;
  lon: number;
}

export const GATEWAY_LETTERS: GatewayLetter[] = ['NW', 'N', 'NNE', 'NE', 'SE', 'SSE', 'S', 'SW'];

const GATEWAY_META: Record<GatewayLetter, Omit<Gateway, 'letter' | 'lat' | 'lon'>> = {
  NW: {
    label: 'Northwestern gateway',
    name: 'MacArthur Highway Terminal*',
    sub: 'MacArthur Hwy · Metro Manila northern boundary',
    built: false,
  },
  N: {
    label: 'Northern gateway',
    name: 'Valenzuela Gateway Complex',
    sub: 'VGC · Paso de Blas, Valenzuela City',
    built: true,
  },
  NNE: {
    label: 'North-Northeastern gateway',
    name: 'Quirino Highway Terminal*',
    sub: 'Quirino Hwy · North Caloocan / San Jose del Monte, Bulacan',
    built: false,
  },
  NE: {
    label: 'Northeastern gateway',
    name: 'Sumulong Highway Terminal*',
    sub: 'Sumulong Hwy · Antipolo / Marikina boundary',
    built: false,
  },
  SE: {
    label: 'Southeastern gateway',
    name: 'TayTay Rotonda Monumento Terminal*',
    sub: 'Manila East Rd · Taytay, Rizal',
    built: false,
  },
  SSE: {
    label: 'South-Southeastern gateway',
    name: 'Muntinlupa Gateway Complex*',
    sub: 'MGC · SLEX Entrance, Alabang, Muntinlupa City',
    built: false,
  },
  S: {
    label: 'Southern gateway',
    name: 'SM Center Muntinlupa Terminal*',
    sub: 'Pan-Philippine Hwy · Muntinlupa City',
    built: false,
  },
  SW: {
    label: 'Southwestern gateway',
    name: 'Parañaque Integrated Terminal Exchange',
    sub: 'PITX · Dr. A. Santos Ave., Parañaque City',
    built: true,
  },
};

interface StoredGateway {
  letter: GatewayLetter;
  lat: number;
  lon: number;
}

const coordByLetter = new Map(
  (coords as { gateways: StoredGateway[] }).gateways.map((g) => [g.letter, g])
);

export const GATEWAYS: Gateway[] = GATEWAY_LETTERS.map((letter) => {
  const c = coordByLetter.get(letter);
  return { letter, ...GATEWAY_META[letter], lat: c?.lat ?? 0, lon: c?.lon ?? 0 };
});
