"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Opening sequence. The logo is built the way a structure is built:
 * set-out lines are drawn, the column rises, the beam extends, the lime panel
 * is placed, then the name is revealed. The screen then splits along the
 * slant of the logo to reveal the film. The counter follows the real loading
 * of the hero film (reported through "fs:progress" events).
 */

// Logo geometry (viewBox 225 x 289), split into the parts that get built.
const OUTLINE = "M0,105 L208,0 L208,77 L73,140 L73,252 L0,289 Z";
const PANEL = "M90,153 L225,84 L225,162 L90,231 Z";
const COLUMN = "0,105 73,68.2 73,252 0,289";
const BEAM = "73,68.2 208,0 208,77 73,140";

const STAGES = ["Setting out", "Raising the column", "Extending the beam", "Placing the panel", "Ready"];

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const stage = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);

    const done = () => {
      document.documentElement.dataset.loaded = "1";
      window.dispatchEvent(new Event("fs:loaded"));
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.display = "none";
      done();
      return;
    }

    const setStage = (i: number) => () => {
      if (stage.current) stage.current.textContent = STAGES[i];
    };

    let built = false;
    let loaded = false;
    let leaving = false;
    const timers: number[] = [];

    // Exit: a lime line is struck along the logo's slant, then the two halves part.
    const leave = () => {
      if (leaving || !built || !loaded) return;
      leaving = true;
      gsap
        .timeline()
        .to(q("[data-content]"), { autoAlpha: 0, duration: 0.45, ease: "power2.in" }, 0.35)
        .fromTo(q("[data-seam]"), { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "power3.inOut" }, 0.35)
        .add(done, 0.95)
        .to(q("[data-seam]"), { autoAlpha: 0, duration: 0.3 }, 0.95)
        .to(q("[data-half='top']"), { yPercent: -100, duration: 1.2, ease: "power4.inOut" }, 0.95)
        .to(q("[data-half='bottom']"), { yPercent: 100, duration: 1.2, ease: "power4.inOut" }, 0.95)
        .set(el, { display: "none" });
    };

    // Build the logo.
    const build = gsap
      .timeline({
        defaults: { ease: "power3.inOut" },
        onComplete: () => {
          built = true;
          leave();
        },
      })
      .call(setStage(0), [], 0)
      .fromTo(q("[data-ground]"), { scaleX: 0 }, { scaleX: 1, duration: 0.7 }, 0.1)
      .fromTo(q("[data-outline]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, stagger: 0.15 }, 0.25)
      .fromTo(q("[data-tick]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, stagger: 0.06 }, 0.7)
      .call(setStage(1), [], 1.15)
      .fromTo(q("[data-column-clip]"), { attr: { y: 289, height: 0 } }, { attr: { y: 60, height: 229 }, duration: 0.75 }, 1.15)
      .call(setStage(2), [], 1.7)
      .fromTo(q("[data-beam-clip]"), { attr: { width: 0 } }, { attr: { width: 136 }, duration: 0.65 }, 1.7)
      .set(q("[data-whole]"), { autoAlpha: 1 }, 2.36)
      .call(setStage(3), [], 2.2)
      .fromTo(
        q("[data-panel]"),
        { x: 70, y: -35.5, autoAlpha: 0 },
        { x: 0, y: 0, autoAlpha: 1, duration: 0.7, ease: "power4.out" },
        2.2,
      )
      .to(q("[data-outline], [data-tick]"), { autoAlpha: 0, duration: 0.4 }, 2.5)
      .fromTo(q("[data-rule]"), { scaleY: 0 }, { scaleY: 1, duration: 0.5 }, 2.55)
      .fromTo(q("[data-name]"), { yPercent: 120 }, { yPercent: 0, duration: 0.8, ease: "power4.out" }, 2.65)
      .fromTo(
        q("[data-tagline]"),
        { autoAlpha: 0, letterSpacing: "0.6em" },
        { autoAlpha: 0.75, letterSpacing: "0.28em", duration: 0.9, ease: "power3.out" },
        2.85,
      )
      .fromTo(q("[data-underline]"), { scaleX: 0 }, { scaleX: 1, duration: 0.6 }, 3.0)
      .call(setStage(4), [], 3.1)
      .to({}, { duration: 0.35 });

    // Counter follows the film loading.
    const shown = { v: 0 };
    const onProgress = (e: Event) => {
      const fraction = (e as CustomEvent<number>).detail;
      gsap.to(shown, {
        v: fraction * 100,
        duration: 0.5,
        ease: "power2.out",
        overwrite: true,
        onUpdate: () => {
          if (count.current) count.current.textContent = String(Math.round(shown.v)).padStart(3, "0");
        },
      });
      gsap.to(q("[data-bar]"), { scaleX: fraction, duration: 0.5, ease: "power2.out", overwrite: true });
      if (fraction >= 1) {
        loaded = true;
        leave();
      }
    };
    window.addEventListener("fs:progress", onProgress);
    // Never trap the visitor behind the curtain on a slow connection.
    timers.push(
      window.setTimeout(() => {
        loaded = true;
        leave();
      }, 9000),
    );

    return () => {
      window.removeEventListener("fs:progress", onProgress);
      timers.forEach((t) => window.clearTimeout(t));
      build.kill();
      gsap.killTweensOf(shown);
    };
  }, []);

  return (
    <div ref={root} id="preloader" aria-hidden="true" className="fixed inset-0 z-[70] text-cream">
      {/* Two halves that part along the slant of the logo */}
      <div
        data-half="top"
        className="blueprint absolute inset-0 bg-ink"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 38.1%, 0 62.1%)" }}
      />
      <div
        data-half="bottom"
        className="blueprint absolute inset-0 bg-ink"
        style={{ clipPath: "polygon(0 61.9%, 100% 37.9%, 100% 100%, 0 100%)" }}
      />
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
        <line
          data-seam
          x1="0"
          y1="62"
          x2="100"
          y2="38"
          stroke="var(--color-lime)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          style={{ transformOrigin: "0 62px", transform: "scaleX(0)" }}
        />
      </svg>

      <div data-content className="absolute inset-0">
        {/* Logo lockup, built piece by piece */}
        <div className="absolute inset-0 flex items-center justify-center px-5">
          <div className="flex items-center gap-4 md:gap-7">
            <svg viewBox="-14 -14 253 330" className="h-28 w-auto overflow-visible md:h-44">
              <defs>
                <clipPath id="fs-pre-column">
                  <rect data-column-clip x="-2" y="289" width="77" height="0" />
                </clipPath>
                <clipPath id="fs-pre-beam">
                  <rect data-beam-clip x="72.5" y="-2" width="0" height="145" />
                </clipPath>
              </defs>

              {/* Ground line and set-out ticks */}
              <line
                data-ground
                x1="-14"
                y1="300"
                x2="239"
                y2="300"
                stroke="var(--color-cream)"
                strokeOpacity="0.35"
                strokeWidth="1"
                style={{ transformOrigin: "-14px 300px", transform: "scaleX(0)" }}
              />
              {[0, 73, 208].map((x) => (
                <line
                  key={x}
                  data-tick
                  x1={x}
                  y1="294"
                  x2={x}
                  y2="306"
                  stroke="var(--color-lime)"
                  strokeWidth="1.5"
                  opacity="0"
                />
              ))}

              {/* Set-out lines */}
              <path
                data-outline
                d={OUTLINE}
                pathLength={1}
                fill="none"
                stroke="var(--color-cream)"
                strokeOpacity="0.55"
                strokeWidth="1"
                strokeDasharray="1"
                strokeDashoffset="1"
              />
              <path
                data-outline
                d={PANEL}
                pathLength={1}
                fill="none"
                stroke="var(--color-lime)"
                strokeOpacity="0.8"
                strokeWidth="1"
                strokeDasharray="1"
                strokeDashoffset="1"
              />

              {/* The built mark */}
              <polygon points={COLUMN} fill="var(--color-cream)" clipPath="url(#fs-pre-column)" />
              <polygon points={BEAM} fill="var(--color-cream)" clipPath="url(#fs-pre-beam)" />
              {/* Seamless whole shape, swapped in once both parts are up */}
              <path data-whole d={OUTLINE} fill="var(--color-cream)" opacity="0" />
              <path data-panel d={PANEL} fill="var(--color-lime)" opacity="0" />
            </svg>

            <div data-rule className="h-24 w-px origin-top scale-y-0 bg-cream/50 md:h-40" />

            <div>
              <div className="-mb-[0.14em] overflow-hidden pb-[0.14em]">
                <p
                  data-name
                  className="whitespace-nowrap text-[clamp(1.5rem,5.2vw,4.5rem)] font-bold leading-none tracking-[-0.03em]"
                >
                  Formscape Global
                </p>
              </div>
              <p
                data-tagline
                className="mt-2 whitespace-nowrap text-[clamp(0.42rem,1.25vw,1rem)] font-medium opacity-0 md:mt-3"
              >
                Rethinking Structural Engineering
              </p>
              <div data-underline className="mt-3 h-0.5 w-2/5 origin-left scale-x-0 bg-lime md:mt-5" />
            </div>
          </div>
        </div>

        {/* Stage label, counter and progress line */}
        <div className="absolute inset-x-5 bottom-8 md:inset-x-10">
          <div className="flex items-end justify-between font-mono text-[0.7rem] uppercase tracking-[0.3em] text-cream/60">
            <span ref={stage}>{STAGES[0]}</span>
            <span ref={count} className="text-4xl tracking-normal text-cream md:text-6xl">
              000
            </span>
          </div>
          <div className="mt-4 h-px bg-cream/15">
            <div data-bar className="h-px origin-left scale-x-0 bg-lime" />
          </div>
        </div>
      </div>
    </div>
  );
}
