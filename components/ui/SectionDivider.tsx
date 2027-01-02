interface SectionDividerProps {
  fillClass: string;
}

export function SectionDivider({ fillClass }: SectionDividerProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-[-1px] left-0 right-0 z-20 overflow-hidden leading-none"
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className={`block h-8 w-full sm:h-12 lg:h-14 ${fillClass}`}
      >
        <polygon points="0,-1 1440,56 0,56" />
      </svg>
    </div>
  );
}
