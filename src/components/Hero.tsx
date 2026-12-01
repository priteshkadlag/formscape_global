"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { hero } from "@/content/site";

// The hero is a film: 216 frames in /public/seq/hero, drawn to a canvas and
// scrubbed forwards and backwards by scroll position. Replace the frames to
// change the film; keep the numbering (0001.webp ...) and update FRAMES.
const FRAMES = 216;
// The film opens a little after the first frame, once the sun has cleared the horizon.
const FIRST = 16;
const frameSrc = (n: number) => `/seq/hero/${String(n).padStart(4, "0")}.webp`;
// Frames that must be ready before the preloader lifts.
const NEEDED = 36;

const display = "font-bold leading-[0.96] tracking-[-0.035em]";
const caption =
  "mb-5 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-lime sm:text-xs sm:tracking-[0.3em]";
// Each headline line sits in a mask and slides up into it, then up out of it.
const mask = "-mb-[0.14em] block overflow-hidden pb-[0.14em]";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const readout = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    const cv = canvas.current;
    const c2d = cv?.getContext("2d");
    if (!el || !cv || !c2d) return;

    const q = gsap.utils.selector(el);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768;

    // Phones load every second frame; reduced motion loads a single still.
    const numbers: number[] = [];
    if (reduce) numbers.push(170);
    else for (let n = FIRST; n <= FRAMES; n += small ? 2 : 1) numbers.push(n);
    const images: HTMLImageElement[] = new Array(numbers.length);
    const last = numbers.length - 1;
    let target = 0;
    let cancelled = false;

    const ready = (i: number) => images[i] && images[i].complete && images[i].naturalWidth > 0;

    const draw = () => {
      // Use the wanted frame, or the nearest earlier one that has arrived.
      let i = target;
      while (i >= 0 && !ready(i)) i--;
      if (i < 0) return;
      const img = images[i];
      const scale = Math.max(cv.width / img.naturalWidth, cv.height / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      // Portrait screens keep the left-of-centre subject in view.
      const focus = cv.width < cv.height ? 0.36 : 0.5;
      c2d.drawImage(img, (cv.width - w) * focus, (cv.height - h) / 2, w, h);
      if (readout.current) readout.current.textContent = String(numbers[i]).padStart(4, "0");
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      cv.width = Math.round(cv.clientWidth * dpr);
      cv.height = Math.round(cv.clientHeight * dpr);
      draw();
    };

    // Load frames in order, a few at a time, and report progress to the preloader.
    let next = 0;
    let loaded = 0;
    const need = Math.min(numbers.length, NEEDED);
    const report = () =>
      window.dispatchEvent(new CustomEvent("fs:progress", { detail: Math.min(1, loaded / need) }));
    const pump = () => {
      if (cancelled || next > last) return;
      const i = next++;
      const img = new Image();
      img.decoding = "async";
      const settle = () => {
        loaded++;
        report();
        if (i <= target) draw();
        pump();
      };
      img.onload = settle;
      img.onerror = settle;
      img.src = frameSrc(numbers[i]);
      images[i] = img;
    };
    for (let k = 0; k < 6; k++) pump();

    resize();
    window.addEventListener("resize", resize);

    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set(q("[data-beat='1']"), { display: "none" });
        gsap.set(q("[data-beat='4']"), { autoAlpha: 1 });
        return;
      }

      const beatEl = (n: number) => q(`[data-beat='${n}']`);
      const lines = (n: number) => q(`[data-beat='${n}'] [data-l]`);
      const extras = (n: number) => q(`[data-beat='${n}'] [data-x]`);
      gsap.set(lines(1), { yPercent: 130 });
      gsap.set(extras(1), { autoAlpha: 0 });

      // Opening: the letterbox bars open and the first line comes into focus.
      let started = false;
      const start = () => {
        if (started) return;
        started = true;
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .to(q("[data-bar]"), { scaleY: 0, duration: 1.6, ease: "power3.inOut" }, 0)
          .fromTo(cv, { scale: 1.18 }, { scale: 1, duration: 2.6, ease: "power2.out" }, 0)
          .to(lines(1), { yPercent: 0, duration: 1.3, stagger: 0.12, ease: "power4.out" }, 0.5)
          .to(extras(1), { autoAlpha: 1, duration: 1 }, 0.9)
          .from(q("[data-chrome]"), { autoAlpha: 0, duration: 1 }, 1.2);
      };
      if (document.documentElement.dataset.loaded) start();
      else window.addEventListener("fs:loaded", start, { once: true });

      // Scroll: scrub the film and bring each line in and out of focus.
      const film = { f: 0 };
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top top", end: "+=520%", pin: true, scrub: 0.9 },
      });
      const show = (n: number, at: number) => {
        tl.set(beatEl(n), { autoAlpha: 1 }, at)
          .fromTo(lines(n), { yPercent: 130 }, { yPercent: 0, duration: 0.9, stagger: 0.12, ease: "power3.out" }, at)
          .fromTo(extras(n), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power2.out" }, at + 0.25);
      };
      const hide = (n: number, at: number) => {
        tl.to(lines(n), { yPercent: -130, duration: 0.7, stagger: 0.08, ease: "power3.in" }, at)
          .to(extras(n), { autoAlpha: 0, duration: 0.4, ease: "power2.in" }, at)
          .set(beatEl(n), { autoAlpha: 0 }, at + 0.95);
      };

      tl.to(
        film,
        {
          f: 1,
          duration: 10,
          ease: "none",
          onUpdate: () => {
            const i = Math.round(film.f * last);
            if (i !== target) {
              target = i;
              draw();
            }
          },
        },
        0,
      )
        .fromTo(q("[data-progress]"), { scaleX: 0 }, { scaleX: 1, duration: 10, ease: "none" }, 0)
        .to(q("[data-cue]"), { autoAlpha: 0, duration: 0.5 }, 0.2);
      hide(1, 1.2);
      show(2, 2.3);
      hide(2, 3.8);
      show(3, 5.0);
      hide(3, 6.5);
      show(4, 8.0);
      tl.to({}, { duration: 0.9 }, 10);
    }, el);

    return () => {
      cancelled = true;
      ctx.revert();
      window.removeEventListener("resize", resize);
    };
  }, []);

  const beat = "invisible absolute inset-0 flex flex-col justify-end px-5 pb-24 opacity-0 md:px-10 md:pb-28";

  return (
    <section ref={root} id="top" className="relative h-svh min-h-[620px] overflow-hidden bg-black text-cream">
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden="true" />

      {/* Grade: tint, darker lower-left for the titles, lens vignette */}
      <div className="pointer-events-none absolute inset-0 bg-ink/10" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-ink/90 via-ink/25 to-transparent" />
      <div className="vignette pointer-events-none absolute inset-0" />

      {/* Letterbox bars that open at the start */}
      <div data-bar className="pointer-events-none absolute inset-x-0 top-0 h-[14svh] origin-top bg-black" />
      <div data-bar className="pointer-events-none absolute inset-x-0 bottom-0 h-[14svh] origin-bottom bg-black" />

      <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1600px]">
        <div data-beat="1" className={beat} style={{ visibility: "visible", opacity: 1 }}>
          <p data-x className={caption}>{hero.caption}</p>
          <p className={`text-[clamp(2.8rem,8.4vw,8.5rem)] ${display}`}>
            {hero.one.map((line) => (
              <span key={line} className={mask}>
                <span data-l className="block">
                  {line}
                </span>
              </span>
            ))}
          </p>
        </div>

        <div data-beat="2" className={beat}>
          <p className={`text-[clamp(2.8rem,8.4vw,8.5rem)] ${display}`}>
            {hero.two.map((line, i) => (
              <span key={line} className={mask}>
                <span data-l className={`block ${i === hero.two.length - 1 ? "text-lime" : ""}`}>
                  {line}
                </span>
              </span>
            ))}
          </p>
        </div>

        <div data-beat="3" className={beat}>
          <p className={`text-[clamp(2.8rem,8.4vw,8.5rem)] ${display}`}>
            {hero.three.map((line, i) => (
              <span key={line} className={mask}>
                <span data-l className={`block ${i === hero.three.length - 1 ? "text-lime" : ""}`}>
                  {line}
                </span>
              </span>
            ))}
          </p>
        </div>

        <div data-beat="4" className={beat}>
          <p data-x className={caption}>{hero.four.caption}</p>
          <h1 className={`text-[clamp(3rem,9.5vw,9.5rem)] ${display}`}>
            <span className="sr-only">Formscape Global, structural engineers in Goa: </span>
            {hero.four.lines.map((line) => (
              <span key={line} className={mask}>
                <span data-l className="block">
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <p data-x className="mt-6 max-w-md text-base leading-relaxed text-cream/80 md:text-lg">
            {hero.four.body}
          </p>
          <div data-x className="pointer-events-auto mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="flex h-13 items-center bg-lime px-7 font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5"
            >
              Discuss your project
            </Link>
            <Link
              href="/projects"
              className="flex h-13 items-center border border-cream/50 px-7 font-semibold transition-colors duration-300 hover:bg-cream hover:text-ink"
            >
              Explore our work
            </Link>
          </div>
        </div>

        {/* Film chrome: scroll cue, frame counter, progress line */}
        <div data-chrome className="absolute inset-x-5 bottom-6 md:inset-x-10">
          <div className="flex items-end justify-between font-mono text-[0.7rem] uppercase tracking-[0.3em] text-cream/70">
            <span data-cue className="flex items-center gap-3">
              <span className="scroll-cue relative block h-8 w-px overflow-hidden bg-cream/25" />
              Scroll to explore
            </span>
            <span aria-hidden="true">
              <span ref={readout} className="text-lime">
                0001
              </span>{" "}
              / {String(FRAMES).padStart(4, "0")}
            </span>
          </div>
          <div className="mt-3 h-px bg-cream/20">
            <div data-progress className="h-px origin-left scale-x-0 bg-lime" />
          </div>
        </div>
      </div>
    </section>
  );
}
