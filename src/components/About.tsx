"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { about } from "@/content/site";

export default function About() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      // The giant word rises into place while the photo inside it travels.
      const word = { trigger: q("[data-bigword]")[0], start: "top bottom", end: "bottom 15%", scrub: true };
      gsap.fromTo(q("[data-bigword]"), { yPercent: 40 }, { yPercent: 0, ease: "none", scrollTrigger: { ...word, end: "top 55%" } });
      gsap.fromTo(q("[data-word-photo]"), { attr: { y: -120 } }, { attr: { y: -500 }, ease: "none", scrollTrigger: word });
      // Statement words light up one by one.
      gsap.fromTo(
        q("[data-word]"),
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: q("[data-statement]")[0], start: "top 82%", end: "bottom 50%", scrub: true },
        },
      );
      // Pillar cards wipe open in sequence, then their photos drift.
      gsap.fromTo(
        q("[data-card]"),
        { clipPath: "inset(100% 0% 0% 0%)", y: 80 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          y: 0,
          duration: 1.4,
          stagger: 0.14,
          ease: "power4.inOut",
          scrollTrigger: { trigger: q("[data-cards]")[0], start: "top 80%", once: true },
        },
      );
      gsap.fromTo(
        q("[data-card-photo]"),
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: q("[data-cards]")[0], start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="about" className="slant-top relative z-10 -mt-[5vw] bg-cream text-slate">
      <div className="mx-auto max-w-[1600px] px-5 pb-24 pt-[calc(5vw+4rem)] md:px-10 md:pb-40 md:pt-[calc(5vw+7rem)]">
        {/* Giant word with a site photo showing through the letters (SVG clip, so it
            renders the same in every browser). */}
        <div className="overflow-hidden">
          <svg data-bigword viewBox="0 0 1000 126" className="block w-full" aria-hidden="true">
            <defs>
              <clipPath id="fs-word">
                <text
                  x="0"
                  y="123"
                  textLength="1000"
                  fontSize="170"
                  fontWeight="800"
                  style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
                >
                  FORMSCAPE
                </text>
              </clipPath>
            </defs>
            <g clipPath="url(#fs-word)">
              <rect width="1000" height="126" fill="var(--color-slate)" />
              <image
                data-word-photo
                href="/_next/image?url=%2Fimages%2Fmvr.jpg&w=1920&q=75"
                x="0"
                y="-300"
                width="1000"
                height="750"
                preserveAspectRatio="xMidYMid slice"
              />
              {/* Tint so the letters stay readable where the photo is bright sky */}
              <rect width="1000" height="126" fill="var(--color-slate)" opacity="0.42" />
            </g>
          </svg>
        </div>

        <p className="mb-8 mt-20 font-mono text-xs uppercase tracking-[0.3em] text-slate/60 md:mt-32">
          {about.eyebrow}
        </p>
        <h2 className="sr-only">About Formscape Global</h2>
        <p
          data-statement
          className="max-w-6xl text-[clamp(1.75rem,4.3vw,4.25rem)] font-semibold leading-[1.12] tracking-[-0.02em]"
        >
          {about.statement.split(" ").map((word, i) => (
            <span key={i} data-word>
              {word}{" "}
            </span>
          ))}
        </p>

        <div data-cards className="mt-20 grid gap-4 md:mt-32 md:grid-cols-3 md:gap-5">
          {about.pillars.map((pillar, i) => (
            <article
              key={pillar.title}
              data-card
              className="group relative flex aspect-[4/5] items-end overflow-hidden bg-slate text-cream md:aspect-[3/4]"
            >
              <div data-card-photo className="absolute -inset-y-[10%] inset-x-0">
                <Image
                  src={pillar.image}
                  alt={pillar.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/10" />
              <span className="absolute left-5 top-5 font-mono text-xs text-lime md:left-7 md:top-7">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="relative p-5 md:p-7">
                <h3 className="text-3xl font-bold tracking-tight md:text-4xl">{pillar.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-cream/80">{pillar.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
