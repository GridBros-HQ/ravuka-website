import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "outline" | "outlineGreen" | "dark";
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
    type?: "button" | "submit" | "reset";
  };

type LinkButtonProps = SharedProps & {
  href: string;
  target?: string;
  rel?: string;
  "aria-label"?: string;
};

type Props = ButtonProps | LinkButtonProps;

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-brand-cognac text-white hover:bg-brand-cognac-light hover:text-brand-ink active:brightness-95",
  secondary:
    "bg-brand-cream text-brand-green hover:bg-white active:brightness-95",
  outline:
    "border-2 border-white/30 bg-transparent text-white hover:border-brand-cognac-light hover:text-brand-cognac-light active:bg-white/5",
  outlineGreen:
    "border-2 border-brand-green/40 bg-transparent text-brand-green hover:border-brand-cognac hover:text-brand-cognac active:bg-brand-green/5",
  dark: "bg-brand-green-deep text-white hover:bg-white hover:text-brand-green-deep active:brightness-95",
};

function getClasses(variant: Variant, size: Size, className?: string) {
  return cn(
    "inline-flex items-center justify-center rounded-md font-semibold motion-safe:transition-colors motion-safe:transition-shadow",
    size === "md" ? "min-h-11 px-4 py-2" : "min-h-12 px-6 py-3",
    variantClasses[variant],
    className,
  );
}

export default function Button(props: Props) {
  if ("href" in props && props.href !== undefined) {
    const {
      href,
      variant = "primary",
      size = "md",
      className,
      children,
      target,
      rel,
      "aria-label": ariaLabel,
    } = props;
    return (
      <Link
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        className={getClasses(variant, size, className)}
      >
        {children}
      </Link>
    );
  }

  const {
    variant = "primary",
    size = "md",
    className,
    children,
    type = "button",
    ...buttonProps
  } = props;
  return (
    <button
      {...buttonProps}
      type={type}
      className={cn(
        getClasses(variant, size, className),
        props.disabled && "cursor-not-allowed opacity-50",
      )}
    >
      {children}
    </button>
  );
}
