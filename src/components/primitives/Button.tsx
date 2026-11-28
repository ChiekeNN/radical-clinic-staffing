import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { IconArrow } from "@/components/Icons";

type Variant = "primary" | "accent" | "outline" | "ghost" | "dark";
type Size = "md" | "lg" | "sm";

const variants: Record<Variant, string> = {
  primary:
    "bg-lime-acid text-ink hover:bg-[#d8ff54] shadow-[0_14px_34px_-16px_rgba(200,245,49,0.85)]",
  accent:
    "bg-magenta-hot text-white hover:bg-[#ff4a90] shadow-[0_14px_34px_-16px_rgba(255,45,126,0.8)]",
  outline:
    "border border-petri-200/70 text-petri-50 hover:border-lime-acid hover:text-lime-acid bg-white/5 backdrop-blur-sm",
  dark: "bg-petri-900 text-paper hover:bg-petri-800 shadow-[0_14px_34px_-18px_rgba(6,59,55,0.9)]",
  ghost: "text-petri-900 hover:text-petri-600 underline-offset-4 hover:underline",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-[0.8rem]",
  md: "px-5 py-2.5 text-[0.9rem]",
  lg: "px-7 py-3.5 text-[0.98rem]",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  withArrow?: boolean;
};

const cls = (variant: Variant, size: Size, className?: string) =>
  [
    "group/btn inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight",
    "transition-[transform,background-color,color,border-color,box-shadow] duration-300",
    "hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-55 disabled:pointer-events-none",
    variants[variant],
    sizes[size],
    className ?? "",
  ].join(" ");

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  children,
  className,
  withArrow,
  ...rest
}: CommonProps & { href: string } & Omit<
    ComponentProps<typeof Link>,
    "href" | "className" | "children"
  >) {
  return (
    <Link href={href} className={cls(variant, size, className)} {...rest}>
      {children}
      {withArrow && (
        <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
      )}
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  children,
  className,
  withArrow,
  ...rest
}: CommonProps & ComponentProps<"button">) {
  return (
    <button className={cls(variant, size, className)} {...rest}>
      {children}
      {withArrow && (
        <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
      )}
    </button>
  );
}