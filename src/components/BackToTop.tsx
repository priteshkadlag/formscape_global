"use client";

import { scrollToTop } from "@/lib/scroll";

export default function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        scrollToTop();
        // Move keyboard focus back to the top of the page too.
        document.querySelector<HTMLElement>("header a")?.focus({ preventScroll: true });
      }}
      className="group flex h-11 items-center gap-3 border border-cream/20 pl-4 pr-1.5 text-sm font-semibold text-cream transition-colors duration-300 hover:border-lime"
    >
      Back to top
      <span className="flex h-8 w-8 items-center justify-center bg-lime text-ink transition-transform duration-300 group-hover:-translate-y-0.5">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </span>
    </button>
  );
}
