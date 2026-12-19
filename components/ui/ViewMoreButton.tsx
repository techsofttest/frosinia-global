"use client";

import { Button } from "./Button";

interface ViewMoreButtonProps {
  expanded: boolean;
  onClick: () => void;
  variant?: "light" | "surface";
  theme?: "light" | "dark";
  size?: "sm" | "md";
  className?: string;
}

export function ViewMoreButton({
  expanded,
  onClick,
  theme = "light",
  size = "sm",
  className = "",
}: ViewMoreButtonProps) {
  return (
    <Button
      variant="secondary"
      theme={theme}
      size={size}
      onClick={onClick}
      className={className}
    >
      {expanded ? "Show Less" : "View More"}
    </Button>
  );
}
