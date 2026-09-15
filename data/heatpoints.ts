import data from './heatpoints.json';

export type HeatCategory = 'commercial' | 'residential' | 'university';

export interface HeatPoint {
  lat: number;
  lon: number;
  label: string | null;
  category: HeatCategory;
  weight: number;
}

export const HEAT_POINTS: HeatPoint[] = (data as { points: HeatPoint[] }).points;

// Deliberately outside the BRT (7-hue) and existing-rail (5-hue) palettes so a
// heat blob is never mistaken for a line — the old red/blue/violet collided with
// L2, L6/MRT-3, and L7/LRT-2 respectively.
export const CATEGORY_COLORS: Record<HeatCategory, string> = {
  commercial: '#0E7C86', // teal
  residential: '#4A4845', // gray — matches the site's own --ink2 token
  university: '#3F3B8C', // indigo
};
