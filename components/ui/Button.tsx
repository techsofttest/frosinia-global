"use client";

import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

type ButtonVariant = "primary" | "secondary" | "tertiary";
type ButtonTheme = "light" | "dark";
type ButtonSize = "sm" | "md";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: ButtonVariant;
  theme?: ButtonTheme;
  size?: ButtonSize;
  showIcon?: boolean;
  className?: string;
  disabled?: boolean;
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: "gap-2 px-3.5 py-2 text-xs sm:px-4 sm:py-2.5",
  md: "gap-2.5 px-5 py-3 text-xs sm:px-6 sm:py-3.5 sm:text-sm",
};

const variantStyles: Record<ButtonTheme, Record<ButtonVariant, string>> = {
  light: {
    primary:
      "bg-ink !text-white border border-ink hover:border-brand hover:!text-ink",
    secondary:
      "bg-transparent !text-ink border border-ink/75 hover:border-ink hover:!text-white",
    tertiary:
      "bg-black/5 !text-ink border border-transparent hover:!text-white",
  },
  dark: {
    primary:
      "bg-[#D6D3CD] !text-ink border border-[#D6D3CD] hover:border-brand hover:!text-ink",
    secondary:
      "bg-transparent !text-white border border-white/35 hover:border-[#D6D3CD] hover:!text-ink",
    tertiary:
      "bg-white/10 !text-white border border-transparent hover:!text-ink",
  },
};

const hoverFillStyles: Record<ButtonTheme, Record<ButtonVariant, string>> = {
  light: {
    primary: "bg-brand",
    secondary: "bg-ink",
    tertiary: "bg-ink",
  },
  dark: {
    primary: "bg-brand",
    secondary: "bg-[#D6D3CD]",
    tertiary: "bg-[#D6D3CD]",
  },
};

export function Button({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  theme = "light",
  size = "md",
  showIcon = true,
  className = "",
  disabled = false,
}: ButtonProps) {
  const iconSize = size === "sm" ? 18 : 22;

  const classes = `group relative inline-flex items-center justify-center overflow-hidden font-heading font-semibold tracking-wide transition-colors duration-300 ease-out active:scale-[0.98] ${sizeStyles[size]} ${variantStyles[theme][variant]} ${className} ${
    disabled ? "cursor-not-allowed opacity-50 pointer-events-none" : ""
  }`;

  const content = (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0 ${hoverFillStyles[theme][variant]}`}
      />

      {showIcon && (
        <ChevronRight
          size={iconSize}
          strokeWidth={2}
          className="relative z-10 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1"
        />
      )}

      <span className="relative z-10">{children}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={disabled ? undefined : href}
        aria-disabled={disabled}
        className={classes}
        onClick={disabled ? (e) => e.preventDefault() : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {content}
    </button>
  );
}
