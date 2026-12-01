import type Lenis from "lenis";

// The active Lenis instance (set by SmoothScroll), so other components can
// scroll without fighting the smooth-scroll loop.
let current: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  current = instance;
}

export function scrollToTop() {
  if (current) {
    current.scrollTo(0, { duration: 1.4 });
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}
