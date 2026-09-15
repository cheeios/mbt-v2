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
