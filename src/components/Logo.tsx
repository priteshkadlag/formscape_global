/** Formscape mark, redrawn from the supplied logo. `tone` sets the large shape's colour. */
export function LogoMark({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <svg viewBox="0 0 225 289" className={className} aria-hidden="true">
      <polygon
        points="0,105 208,0 208,77 73,140 73,252 0,289"
        fill={tone === "light" ? "var(--color-cream)" : "var(--color-slate)"}
      />
      <polygon points="90,153 225,84 225,162 90,231" fill="var(--color-lime)" />
    </svg>
  );
}

export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark tone={tone} className="h-9 w-auto" />
      <span className="flex flex-col leading-none">
        <span className="text-lg font-bold tracking-tight">Formscape Global</span>
        <span className="mt-1 hidden text-[0.6rem] font-medium tracking-[0.28em] opacity-70 sm:block">
          Rethinking Structural Engineering
        </span>
      </span>
    </span>
  );
}
