import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "outline";
type Size = "md" | "lg";

type SharedProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type ButtonProps = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className" | "type"> & {
    href?: undefined;
  };

type LinkButtonProps = SharedProps & {
  href: string;
};

type Props = ButtonProps | LinkButtonProps;

const variantClasses: Record<Variant, string> = {
  primary: "bg-brand-emerald-dark text-brand-white hover:bg-brand-charcoal",
  secondary: "bg-brand-yellow text-brand-charcoal hover:shadow-md motion-safe:transition-shadow",
  outline:
    "border-2 border-brand-charcoal bg-brand-white text-brand-charcoal hover:bg-brand-mint",
};

function getClasses(variant: Variant, size: Size, className?: string) {
  return cn(
    "inline-flex items-center justify-center rounded-xl font-semibold motion-safe:transition-colors",
    size === "md" ? "min-h-11 px-4 py-2" : "min-h-12 px-6 py-3",
    variantClasses[variant],
    className,
  );
}

export default function Button(props: Props) {
  if ("href" in props && props.href !== undefined) {
    const { href, variant = "primary", size = "md", className, children } = props;
    return (
      <Link href={href} className={getClasses(variant, size, className)}>
        {children}
      </Link>
    );
  }

  const { variant = "primary", size = "md", className, children, ...buttonProps } = props;
  return (
    <button
      {...buttonProps}
      type="button"
      className={cn(
        getClasses(variant, size, className),
        props.disabled && "cursor-not-allowed opacity-50",
      )}
    >
      {children}
    </button>
  );
}
