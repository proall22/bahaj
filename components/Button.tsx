import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "outline" | "dark" | "teal";
  icon?: ReactNode;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

const VARIANTS: Record<string, string> = {
  primary: "bg-gold text-bg hover:bg-gold-light shadow-soft",
  outline: "bg-transparent text-white border border-white/25 hover:border-gold hover:text-gold",
  dark: "bg-surface text-text border border-muted/20 hover:bg-[#1a2333]",
  teal: "bg-surface text-text border border-muted/20 hover:bg-[#1a2333]",
};

export default function Button({
  children,
  href,
  variant = "primary",
  icon,
  className = "",
  type = "button",
  onClick,
  disabled,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold tracking-wide transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed";
  const classes = `${base} ${VARIANTS[variant]} ${className}`;

  if (href) {
    const isExternal = href.startsWith("http");
    if (isExternal) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {icon}
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {icon}
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {icon}
      {children}
    </button>
  );
}
