"use client";

import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { Lines } from "./Reveal";

/** Full-bleed site footage that grows from an inset frame to the full width on scroll. */
export default function Break() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = root.current;
    const v = video.current;
    if (!el || !v) return;
    const q = gsap.utils.selector(el);
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      // Only play while on screen.
      const io = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      });
      io.observe(el);

      gsap.fromTo(
        q("[data-frame]"),
        { clipPath: "inset(16% 14% 16% 14%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 85%", end: "top 5%", scrub: true },
        },
      );
      gsap.fromTo(
        q("[data-footage]"),
        { scale: 1.25 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
      return () => io.disconnect();
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="bg-navy">
      <div data-frame className="relative flex h-svh min-h-[560px] items-end overflow-hidden text-cream">
        <video
          ref={video}
          data-footage
          className="absolute inset-0 h-full w-full object-cover"
          src="/video/site.mp4"
          poster="/_next/image?url=%2Fimages%2Fmvr.jpg&w=1920&q=75"
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/20" />
        <div className="vignette absolute inset-0" />
        <div className="relative mx-auto w-full max-w-[1600px] px-5 pb-14 md:px-10 md:pb-24">
          <h2 className="text-[clamp(2.4rem,6.5vw,6.5rem)] font-bold leading-[0.98] tracking-[-0.03em]">
            <Lines lines={["Some structures", "are calculated.", "Ours are considered."]} />
          </h2>
        </div>
      </div>
    </section>
  );
}
