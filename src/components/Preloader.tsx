"use client";

/**
 * Short opening sequence, about 1.7 seconds in total. The column rises, the
 * beam extends, the lime panel is placed, then the screen splits along the
 * slant of the logo to reveal the page.
 *
 * It runs on CSS alone (see "Preloader" in globals.css), so it never waits for
 * JavaScript, images or a slow connection. It is hidden unless the inline
 * script adds data-play. That happens on the first full load of the home page
 * in a browser session, and never for visitors who prefer reduced motion.
 */

// Logo geometry (viewBox 225 x 289), split into the parts that get built.
const OUTLINE = "M0,105 L208,0 L208,77 L73,140 L73,252 L0,289 Z";
const PANEL = "M90,153 L225,84 L225,162 L90,231 Z";
const COLUMN = "0,105 73,68.2 73,252 0,289";
const BEAM = "73,68.2 208,0 208,77 73,140";

// data-play is removed at the end, otherwise the animation would run again
// when the router shows a kept home page after the visitor comes back to it.
const START = `(function(){try{
var el=document.getElementById("preloader");
if(sessionStorage.getItem("fs-intro")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
sessionStorage.setItem("fs-intro","1");
el.addEventListener("animationend",function(e){if(e.animationName==="pre-end")el.removeAttribute("data-play")});
el.setAttribute("data-play","");
}catch(e){}})()`;

export default function Preloader() {
  return (
    <>
      {/* Hidden inline, so the page is never covered if the stylesheet is old or missing */}
      <div
        id="preloader"
        aria-hidden="true"
        suppressHydrationWarning
        className="fixed inset-0 z-[70] text-cream"
        style={{ display: "none" }}
      >
        {/* Two halves that part along the slant of the logo */}
        <div
          className="pre-top blueprint absolute inset-0 bg-ink"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 38.1%, 0 62.1%)" }}
        />
        <div
          className="pre-bottom blueprint absolute inset-0 bg-ink"
          style={{ clipPath: "polygon(0 61.9%, 100% 37.9%, 100% 100%, 0 100%)" }}
        />
        <svg className="pre-seam absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          <line
            x1="0"
            y1="62"
            x2="100"
            y2="38"
            stroke="var(--color-lime)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div className="pre-logo absolute inset-0 flex items-center justify-center gap-4 px-5 md:gap-7">
          <svg viewBox="-14 -14 253 330" className="h-28 w-auto overflow-visible md:h-44">
            <polygon className="pre-column" points={COLUMN} fill="var(--color-cream)" />
            <polygon className="pre-beam" points={BEAM} fill="var(--color-cream)" />
            {/* Seamless whole shape, swapped in once both parts are up */}
            <path className="pre-whole" d={OUTLINE} fill="var(--color-cream)" />
            <path className="pre-panel" d={PANEL} fill="var(--color-lime)" />
          </svg>
          <div className="pre-name">
            <p className="whitespace-nowrap text-[clamp(1.5rem,5.2vw,4.5rem)] font-bold leading-none tracking-[-0.03em]">
              Formscape Global
            </p>
            <p className="mt-2 whitespace-nowrap text-[clamp(0.6rem,1.25vw,1rem)] font-medium tracking-[0.12em] text-cream/75 md:mt-3 md:tracking-[0.28em]">
              Rethinking Structural Engineering
            </p>
          </div>
        </div>
      </div>
      {/* Runs while the HTML is parsed, before the first paint. The type swap
          avoids React's development warning about script tags. */}
      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: START }}
      />
    </>
  );
}
