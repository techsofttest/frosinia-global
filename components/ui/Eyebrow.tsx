import type { ReactNode } from "react";

interface EyebrowProps {
  children: ReactNode;
  theme?: "light" | "dark";
  className?: string;
}

export function Eyebrow({
  children,
  theme = "light",
  className = "",
}: EyebrowProps) {
  const colorClass = theme === "dark" ? "text-white" : "text-muted";

  return (
    <p
      className={`text-xs font-bold tracking-[0.1em] ${colorClass} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`mr-2 ${theme === "dark" ? "text-brand" : "text-brand-dark"}`}
      >
        {"//"}
      </span>
      {children}
    </p>
  );
}
