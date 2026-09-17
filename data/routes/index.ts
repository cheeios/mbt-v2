// Auto-generated from data/routes/*.json — see components/RouteEditor.tsx (save-to-/data
// feature) and app/api/save-route/route.ts. Regenerate whenever route files are added.

import r_line1_10 from './line1-10.json';
import r_line1_100 from './line1-100.json';
import r_line1_101 from './line1-101.json';
import r_line1_102 from './line1-102.json';
import r_line1_103 from './line1-103.json';
import r_line1_104 from './line1-104.json';
import r_line1_105 from './line1-105.json';
import r_line1_11 from './line1-11.json';
import r_line1_12 from './line1-12.json';
import r_line1_13 from './line1-13.json';
import r_line1_14 from './line1-14.json';
import r_line1_15 from './line1-15.json';
import r_line1_16 from './line1-16.json';
import r_line1_17 from './line1-17.json';
import r_line1_18 from './line1-18.json';
import r_line1_19 from './line1-19.json';
import r_line1 from './line1.json';
import r_line2_20 from './line2-20.json';
import r_line2_200 from './line2-200.json';
import r_line2_201 from './line2-201.json';
import r_line2_202 from './line2-202.json';
import r_line2_21 from './line2-21.json';
import r_line2_22 from './line2-22.json';
import r_line2_23 from './line2-23.json';
import r_line2_24 from './line2-24.json';
import r_line2_25 from './line2-25.json';
import r_line2_26 from './line2-26.json';
import r_line2_27 from './line2-27.json';
import r_line2_28 from './line2-28.json';
import r_line2_29 from './line2-29.json';
import r_line2 from './line2.json';
import r_line3_30 from './line3-30.json';
import r_line3_300 from './line3-300.json';
import r_line3_301 from './line3-301.json';
import r_line3_302 from './line3-302.json';
import r_line3_303 from './line3-303.json';
import r_line3_31 from './line3-31.json';
import r_line3_32 from './line3-32.json';
import r_line3_33 from './line3-33.json';
import r_line3_34 from './line3-34.json';
import r_line3_35 from './line3-35.json';
import r_line3_36 from './line3-36.json';
import r_line3_37 from './line3-37.json';
import r_line3_38 from './line3-38.json';
import r_line3 from './line3.json';
import r_line4_40 from './line4-40.json';
import r_line4_400 from './line4-400.json';
import r_line4_401 from './line4-401.json';
import r_line4_402 from './line4-402.json';
import r_line4_403 from './line4-403.json';
import r_line4_41 from './line4-41.json';
import r_line4_42 from './line4-42.json';
import r_line4_43 from './line4-43.json';
import r_line4_44 from './line4-44.json';
import r_line4_45 from './line4-45.json';
import r_line4_46 from './line4-46.json';
import r_line4 from './line4.json';
import r_line5_50 from './line5-50.json';
import r_line5_500 from './line5-500.json';
import r_line5_501 from './line5-501.json';
import r_line5_502 from './line5-502.json';
import r_line5_51 from './line5-51.json';
import r_line5_52 from './line5-52.json';
import r_line5_53 from './line5-53.json';
import r_line5_54 from './line5-54.json';
import r_line5_55 from './line5-55.json';
import r_line5_56 from './line5-56.json';
import r_line5_57 from './line5-57.json';
import r_line5_58 from './line5-58.json';
import r_line5_59 from './line5-59.json';
import r_line5 from './line5.json';
import r_line6_60 from './line6-60.json';
import r_line6_600 from './line6-600.json';
import r_line6_601 from './line6-601.json';
import r_line6_61 from './line6-61.json';
import r_line6_62 from './line6-62.json';
import r_line6_63 from './line6-63.json';
import r_line6_64 from './line6-64.json';
import r_line6_65 from './line6-65.json';
import r_line6 from './line6.json';
import r_line7_70 from './line7-70.json';
import r_line7_700 from './line7-700.json';
import r_line7_71 from './line7-71.json';
import r_line7_72 from './line7-72.json';
import r_line7_73 from './line7-73.json';
import r_line7 from './line7.json';
import r_rail_lrt1 from './rail-lrt1.json';
import r_rail_lrt2 from './rail-lrt2.json';
import r_rail_mrt3 from './rail-mrt3.json';
import r_rail_mrt7 from './rail-mrt7.json';
import r_rail_nscr from './rail-nscr.json';
import r_rail_mmsp from './rail-mmsp.json';

export interface SavedRouteAnchor {
  lat: number;
  lon: number;
  label: string;
}

export interface SavedRoute {
  lineId?: number; // BRT only
  routeCode?: string | null; // BRT only — null/absent = the line's main route
  routeName?: string | null;
  tertiary?: boolean;
  railId?: string; // existing-rail only, e.g. 'lrt1'
  from: string | null;
  to: string | null;
  anchors: SavedRouteAnchor[];
  gps: [number, number][]; // [lat, lon], road-snapped (BRT) or straight (rail) — see components/RouteEditor.tsx
  savedAt: string;
}

const ALL_ROUTES = [
  r_line1_10,
  r_line1_100,
  r_line1_101,
  r_line1_102,
  r_line1_103,
  r_line1_104,
  r_line1_105,
  r_line1_11,
  r_line1_12,
  r_line1_13,
  r_line1_14,
  r_line1_15,
  r_line1_16,
  r_line1_17,
  r_line1_18,
  r_line1_19,
  r_line1,
  r_line2_20,
  r_line2_200,
  r_line2_201,
  r_line2_202,
  r_line2_21,
  r_line2_22,
  r_line2_23,
  r_line2_24,
  r_line2_25,
  r_line2_26,
  r_line2_27,
  r_line2_28,
  r_line2_29,
  r_line2,
  r_line3_30,
  r_line3_300,
  r_line3_301,
  r_line3_302,
  r_line3_303,
  r_line3_31,
  r_line3_32,
  r_line3_33,
  r_line3_34,
  r_line3_35,
  r_line3_36,
  r_line3_37,
  r_line3_38,
  r_line3,
  r_line4_40,
  r_line4_400,
  r_line4_401,
  r_line4_402,
  r_line4_403,
  r_line4_41,
  r_line4_42,
  r_line4_43,
  r_line4_44,
  r_line4_45,
  r_line4_46,
  r_line4,
  r_line5_50,
  r_line5_500,
  r_line5_501,
  r_line5_502,
  r_line5_51,
  r_line5_52,
  r_line5_53,
  r_line5_54,
  r_line5_55,
  r_line5_56,
  r_line5_57,
  r_line5_58,
  r_line5_59,
  r_line5,
  r_line6_60,
  r_line6_600,
  r_line6_601,
  r_line6_61,
  r_line6_62,
  r_line6_63,
  r_line6_64,
  r_line6_65,
  r_line6,
  r_line7_70,
  r_line7_700,
  r_line7_71,
  r_line7_72,
  r_line7_73,
  r_line7,
  r_rail_lrt1,
  r_rail_lrt2,
  r_rail_mrt3,
  r_rail_mrt7,
  r_rail_nscr,
  r_rail_mmsp,
] as SavedRoute[];

// Main line geometry (one per L1-L7), keyed by lineId — same shape used by /test-map/editor's
// "Main Line" option and by RouteMap's fallback.
export const MAIN_ROUTES: Record<number, SavedRoute> = Object.fromEntries(
  ALL_ROUTES.filter((r) => r.lineId !== undefined && !r.routeCode).map((r) => [r.lineId!, r])
);

// Every plotted BRT feeder/tertiary route, across all lines.
export const SUB_ROUTES: SavedRoute[] = ALL_ROUTES.filter(
  (r) => r.lineId !== undefined && !!r.routeCode
);

// Existing (non-MBT) rail lines — see data/rail-lines.ts.
export const RAIL_ROUTES: SavedRoute[] = ALL_ROUTES.filter((r) => r.railId !== undefined);

