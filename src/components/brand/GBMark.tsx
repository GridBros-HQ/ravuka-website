import { useId } from "react";

import {
  B_CLIP_POINTS,
  B_PATH,
  GB_COLORS,
  GB_VIEWBOX,
  G_CLIP_POINTS,
  G_PATH,
  SLANT_TRANSFORM,
  TAIL_POINTS,
} from "./gb-geometry";

export type GBMarkTone = "gradient" | "mono";

type GBMarkProps = {
  /** "gradient" is the official colour mark. "mono" fills with currentColor. */
  tone?: GBMarkTone;
  className?: string;
  /** Accessible name. Pass `decorative` instead when a visible name sits next to the mark. */
  title?: string;
  /** Hide from assistive technology (use when the wordmark already names the brand). */
  decorative?: boolean;
};

/**
 * The GB monogram. The only place the symbol is drawn.
 * Gradient and clip IDs are generated per instance, so many logos can share a page.
 */
export default function GBMark({
  tone = "gradient",
  className,
  title = "GridBroz GB monogram",
  decorative = false,
}: GBMarkProps) {
  const uid = useId().replace(/:/g, "");
  const gGrad = `gb-g-${uid}`;
  const bGrad = `gb-b-${uid}`;
  const gClip = `gb-gclip-${uid}`;
  const bClip = `gb-bclip-${uid}`;
  const mono = tone === "mono";

  return (
    <svg
      viewBox={`0 0 ${GB_VIEWBOX.width} ${GB_VIEWBOX.height}`}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ display: "block", width: "100%", height: "auto" }}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : title}
      aria-hidden={decorative ? true : undefined}
      focusable="false"
    >
      <defs>
        {!mono && (
          <>
            {/* G: neon pink to electric purple */}
            <linearGradient id={gGrad} gradientUnits="userSpaceOnUse" x1="20" y1="60" x2="250" y2="300">
              <stop offset="0" stopColor={GB_COLORS.pink} />
              <stop offset="1" stopColor={GB_COLORS.purple} />
            </linearGradient>
            {/* B: sunset orange to golden yellow */}
            <linearGradient id={bGrad} gradientUnits="userSpaceOnUse" x1="150" y1="300" x2="440" y2="60">
              <stop offset="0" stopColor={GB_COLORS.orange} />
              <stop offset="1" stopColor={GB_COLORS.yellow} />
            </linearGradient>
          </>
        )}
        <clipPath id={gClip}>
          <polygon points={G_CLIP_POINTS} />
        </clipPath>
        <clipPath id={bClip}>
          <polygon points={B_CLIP_POINTS} />
        </clipPath>
      </defs>

      <g clipPath={`url(#${gClip})`}>
        <g transform={SLANT_TRANSFORM}>
          <path d={G_PATH} fill={mono ? "currentColor" : `url(#${gGrad})`} />
        </g>
      </g>

      <g clipPath={`url(#${bClip})`}>
        <g transform={SLANT_TRANSFORM}>
          <path d={B_PATH} fillRule="evenodd" fill={mono ? "currentColor" : `url(#${bGrad})`} />
        </g>
      </g>

      {/* Lightning tail: continues the cut below the baseline */}
      <polygon points={TAIL_POINTS} fill={mono ? "currentColor" : GB_COLORS.orange} />
    </svg>
  );
}
