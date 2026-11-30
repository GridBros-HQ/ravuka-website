import Image from "next/image";

type RavukaLogoProps = {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
};

const dimensions = {
  sm: { width: 166, height: 36 },
  md: { width: 222, height: 48 },
  lg: { width: 296, height: 64 },
} as const;

export default function RavukaLogo({
  variant = "dark",
  size = "md",
  className,
}: RavukaLogoProps) {
  const { width, height } = dimensions[size];

  return (
    <Image
      src={`/brand/ravuka-logo-${variant}.svg`}
      width={width}
      height={height}
      alt="Ravuka Technologies"
      priority={false}
      className={className}
    />
  );
}
