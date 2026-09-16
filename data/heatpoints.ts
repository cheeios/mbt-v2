import data from './heatpoints.json';

export type HeatCategory = 'commercial' | 'residential' | 'university';

export interface HeatPoint {
  lat: number;
  lon: number;
  label: string | null;
  category: HeatCategory;
  weight: number;
  // Real 2024 PSA census count, residential points only — `weight` is derived from
  // this (log-scaled into the same 1–3 range the heatmap-weight paint expression
  // already interpolates over), kept alongside it for transparency/future use.
  population?: number;
}

export const HEAT_POINTS: HeatPoint[] = (data as { points: HeatPoint[] }).points;

// Deliberately outside the BRT (7-hue) and existing-rail (5-hue) palettes so a
// heat blob is never mistaken for a line — the old red/blue/violet collided with
// L2, L6/MRT-3, and L7/LRT-2 respectively.
export const CATEGORY_COLORS: Record<HeatCategory, string> = {
  commercial: '#0E7C86', // teal
  residential: '#E0574A', // warm coral — reads as "population heat," distinct from the two cool hues below
  university: '#3F3B8C', // indigo
};
