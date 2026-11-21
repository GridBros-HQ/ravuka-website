/**
 * GB monogram geometry: the single source of truth for the GridBroz symbol.
 *
 * Every logo variant (icon, horizontal, stacked, light, dark, monochrome) renders
 * from these constants. Do not redraw or copy these paths anywhere else.
 *
 * Construction
 *  - G and B are drawn upright, then slanted together with one skew (SLANT_DEG).
 *  - A single diagonal "lightning cut" (the seam) interlocks them: the G is
 *    clipped to the left of the seam, the B to the right, with a thin gap between.
 *  - The B continues below its baseline as a tapering tail (the lightning tip).
 */

/** Brand gradient stops. Do not add colours to the logo without approval. */
export const GB_COLORS = {
  pink: "#FF168F",
  purple: "#7426D9",
  orange: "#FF9D35",
  yellow: "#FFD400",
  navy: "#090B20",
  white: "#FFFFFF",
} as const;

export const GB_VIEWBOX = { width: 470, height: 350 } as const;

/** One skew applied to G and B together. Shift keeps the artwork inside the viewBox. */
export const SLANT_DEG = 12;
export const SLANT_TRANSFORM = "translate(40 0) skewX(-12)";

/**
 * G, drawn upright. Outer pill with an open upper right, a crossbar and a lower arm.
 * Thickness 52, height 250 (y 50 to 300).
 */
export const G_PATH =
  "M300 50 H125 A125 125 0 0 0 125 300 H300 V156 H150 V210 H248 V248 H125 " +
  "A73 73 0 0 1 125 102 H300 Z";

/**
 * B, drawn upright, as one path: outer double lobe plus two counters (use evenodd).
 * The B's left edge is the seam, so its body starts well left of the cut.
 */
export const B_PATH =
  "M110 50 H360 A60 60 0 0 1 420 110 V120 Q420 158 390 172 Q440 190 440 236 " +
  "A64 64 0 0 1 376 300 H110 Z " +
  // upper counter
  "M252 98 H346 A24 24 0 0 1 346 146 H252 Z " +
  // lower counter
  "M230 198 H354 A30 30 0 0 1 354 258 H230 Z";

/** Seam: a straight line from SEAM_TOP to SEAM_TIP, in final (slanted) space. */
export const SEAM_TOP = { x: 296, y: 30 } as const;
export const SEAM_TIP = { x: 122, y: 346 } as const;
/** Half of the visible gap between G and B. */
export const SEAM_GAP = 4;

/** x of the seam line at a given y (works beyond the end points). */
export function seamX(y: number): number {
  const t = (y - SEAM_TOP.y) / (SEAM_TIP.y - SEAM_TOP.y);
  return SEAM_TOP.x + (SEAM_TIP.x - SEAM_TOP.x) * t;
}

const Y0 = -20;
const Y1 = 380;

/** Clip polygon for the G: everything left of the seam, minus the gap. */
export const G_CLIP_POINTS = [
  [-80, Y0],
  [seamX(Y0) - SEAM_GAP, Y0],
  [seamX(Y1) - SEAM_GAP, Y1],
  [-80, Y1],
]
  .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
  .join(" ");

/** Clip polygon for the B: everything right of the seam, plus the gap. */
export const B_CLIP_POINTS = [
  [seamX(Y0) + SEAM_GAP, Y0],
  [560, Y0],
  [560, Y1],
  [seamX(Y1) + SEAM_GAP, Y1],
]
  .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
  .join(" ");

/**
 * The lightning tail: a thin triangle that continues the seam below the B's baseline.
 * Final-space coordinates, not slanted again.
 */
const TAIL_Y = 296;
export const TAIL_POINTS = [
  [seamX(TAIL_Y) + SEAM_GAP, TAIL_Y],
  [SEAM_TIP.x + SEAM_GAP, SEAM_TIP.y],
  [seamX(TAIL_Y) + SEAM_GAP + 26, TAIL_Y],
]
  .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
  .join(" ");
