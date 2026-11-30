import Image from "next/image";

type RavukaLogoProps = {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
};

const dimensions = {
  sm: { width: 131, height: 36 },
  md: { width: 174, height: 48 },
  lg: { width: 233, height: 64 },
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
