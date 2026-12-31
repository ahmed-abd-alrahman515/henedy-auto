import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "gold" | "outline" | "ghost";
type Size = "md" | "lg";

const base =
  "sheen inline-flex items-center justify-center gap-2.5 rounded-full font-display font-bold whitespace-nowrap transition-[color,filter,transform] duration-300 ease-[var(--ease-soft)] active:scale-[0.98] select-none";

const variants: Record<Variant, string> = {
  gold: "btn-gold hover:brightness-110",
  outline: "btn-onyx hover:text-gold-light",
  ghost: "text-accent hover:text-paper",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[0.9rem]",
  lg: "h-13 px-7 text-base",
};

export function buttonClass(variant: Variant = "gold", size: Size = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`;
}

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  external?: boolean;
};

export function ButtonLink({ variant, size, icon, external, className = "", children, ...rest }: Props) {
  return (
    <a
      className={buttonClass(variant, size, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {icon}
      <span>{children}</span>
    </a>
  );
}
