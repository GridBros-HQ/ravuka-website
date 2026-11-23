import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "outline" | "dark";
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
};

type Props = ButtonProps | LinkButtonProps;

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-brand-pink text-brand-navy hover:brightness-110 hover:shadow-lg hover:shadow-brand-pink/40 active:brightness-95",
  secondary:
    "bg-brand-cyan text-brand-navy hover:brightness-110 hover:shadow-lg hover:shadow-brand-cyan/40 active:brightness-95",
  outline:
    "border-2 border-white/30 bg-transparent text-white hover:border-brand-cyan hover:text-brand-cyan active:bg-white/5",
  dark: "bg-brand-navy text-white hover:bg-white hover:text-brand-navy active:brightness-95",
};

function getClasses(variant: Variant, size: Size, className?: string) {
  return cn(
    "inline-flex items-center justify-center rounded-xl font-semibold motion-safe:transition-colors motion-safe:transition-shadow",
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
