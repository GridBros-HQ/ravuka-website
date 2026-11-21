import type { CSSProperties } from "react";

import GBMark from "./GBMark";
import { GB_COLORS } from "./gb-geometry";

export type GridBrozLogoVariant = "horizontal" | "stacked" | "icon";
export type GridBrozLogoTheme = "dark" | "light";
export type GridBrozLogoSize = "sm" | "md" | "lg";

type GridBrozLogoProps = {
  /** horizontal: navbar and footer. stacked: hero, cover, splash. icon: GB symbol only. */
  variant?: GridBrozLogoVariant;
  /** "dark" is for dark backgrounds (white "Grid"). "light" is for white backgrounds (navy "Grid"). */
  theme?: GridBrozLogoTheme;
  /** One flat colour taken from `currentColor`. Use for single-colour printing, stamps, embossing. */
  monochrome?: boolean;
  /** Show "Build Beyond Boundaries." (stacked and horizontal). */
  showTagline?: boolean;
  /** sm, md, lg set the overall scale. Everything inside is sized in em, so it scales together. */
  size?: GridBrozLogoSize;
  className?: string;
};

const SIZE_REM: Record<GridBrozLogoSize, string> = {
  sm: "1.35rem",
  md: "1.85rem",
  lg: "3rem",
};

const WORDMARK_FONT = "var(--font-oxanium), 'Oxanium', 'Arial Black', Arial, sans-serif";
const UI_FONT = "var(--font-inter), 'Inter', Arial, sans-serif";

const BROZ_GRADIENT = `linear-gradient(100deg, ${GB_COLORS.pink} 0%, ${GB_COLORS.purple} 45%, ${GB_COLORS.orange} 100%)`;

export default function GridBrozLogo({
  variant = "horizontal",
  theme = "dark",
  monochrome = false,
  showTagline = false,
  size = "md",
  className = "",
}: GridBrozLogoProps) {
  const rootStyle: CSSProperties = { fontSize: SIZE_REM[size] };
  const markTone = monochrome ? "mono" : "gradient";
  const textColor = monochrome ? "currentColor" : theme === "dark" ? GB_COLORS.white : GB_COLORS.navy;
  // At the smallest size "TECHNOLOGIES" would be under 8px tall, so it is dropped there.
  const showTechnologies = size !== "sm";

  if (variant === "icon") {
    return (
      <span className={className} style={{ ...rootStyle, display: "inline-block", width: "3.2em", lineHeight: 0 }}>
        <GBMark tone={markTone} title="GridBroz" />
      </span>
    );
  }

  const wordmark = (
    <Wordmark
      centered={variant === "stacked"}
      monochrome={monochrome}
      showTagline={showTagline}
      showTechnologies={showTechnologies}
      textColor={textColor}
    />
  );

  if (variant === "stacked") {
    return (
      <span
        className={className}
        style={{
          ...rootStyle,
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          color: textColor,
          gap: "0.5em",
        }}
      >
        <span style={{ display: "block", width: "4.2em", lineHeight: 0 }}>
          <GBMark tone={markTone} decorative />
        </span>
        {wordmark}
      </span>
    );
  }

  return (
    <span
      className={className}
      style={{
        ...rootStyle,
        display: "inline-flex",
        alignItems: "center",
        color: textColor,
        gap: "0.45em",
      }}
    >
      <span style={{ display: "block", width: "2.6em", flexShrink: 0, lineHeight: 0 }}>
        <GBMark tone={markTone} decorative />
      </span>
      <span
        aria-hidden="true"
        style={{
          width: "1px",
          height: "2.1em",
          flexShrink: 0,
          background: textColor,
          opacity: 0.45,
        }}
      />
      {wordmark}
    </span>
  );
}

function Wordmark({
  centered,
  monochrome,
  showTagline,
  showTechnologies,
  textColor,
}: {
  centered: boolean;
  monochrome: boolean;
  showTagline: boolean;
  showTechnologies: boolean;
  textColor: string;
}) {
  const brozStyle: CSSProperties = monochrome
    ? {}
    : {
        backgroundImage: BROZ_GRADIENT,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: GB_COLORS.pink, // fallback when gradient text is unsupported
      };

  return (
    <span
      style={{
        display: "flex",
        flexDirection: "column",
        whiteSpace: "nowrap",
        alignItems: centered ? "center" : "flex-start",
        color: textColor,
      }}
    >
      <span
        style={{
          fontFamily: WORDMARK_FONT,
          fontWeight: 800,
          fontStyle: "italic",
          letterSpacing: "-0.01em",
          lineHeight: 1,
          fontSize: "1em",
        }}
      >
        <span>Grid</span>
        <span style={brozStyle}>Broz</span>
      </span>

      {showTechnologies && (
        <span
          style={{
            marginTop: "0.28em",
            fontFamily: UI_FONT,
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.5em",
            marginRight: "-0.5em", // cancel the trailing letter-space so centring is true
            fontSize: "0.3em",
            lineHeight: 1,
          }}
        >
          Technologies
        </span>
      )}

      {showTagline && (
        <span
          style={{
            marginTop: "0.7em",
            fontFamily: UI_FONT,
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: "0.34em",
            lineHeight: 1.2,
          }}
        >
          Build Beyond Boundaries.
        </span>
      )}
    </span>
  );
}
