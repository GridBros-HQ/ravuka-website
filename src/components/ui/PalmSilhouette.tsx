type PalmSilhouetteProps = {
  className?: string;
};

const FROND = "M0 0 C26 -30 78 -34 112 -2 C80 -16 34 -12 0 0 Z";
const FRONDS = [
  "",
  "rotate(-24)",
  "rotate(26)",
  "rotate(56)",
  "scale(-1 1)",
  "scale(-1 1) rotate(-24)",
  "scale(-1 1) rotate(26)",
  "scale(-1 1) rotate(56)",
  "rotate(-52) scale(0.7)",
  "scale(-1 1) rotate(-52) scale(0.7)",
];

export default function PalmSilhouette({ className }: PalmSilhouetteProps) {
  return (
    <svg
      viewBox="0 0 240 340"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="currentColor"
    >
      <path d="M104 340 C110 262 124 190 112 112 L122 112 C136 190 124 264 120 340 Z" />
      <g transform="translate(117 110)">
        {FRONDS.map((t) => (
          <path key={t || "base"} d={FROND} transform={t || undefined} />
        ))}
      </g>
    </svg>
  );
}
