"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap, MOTION_OK, ScrollTrigger } from "@/lib/gsap";
import { sectors, services } from "@/content/site";

// One backdrop per item, in the same order as `services` in content/site.ts.
const backdrops = [
  "/images/wada.jpg",
  "/images/fab.jpg",
  "/images/banda.jpeg",
  "/images/sd.jpeg",
  "/images/serraulim.jpeg",
];

export default function Services() {
  const scene = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // The scene pins and scrolling steps through the services one at a time.
  useEffect(() => {
    const el = scene.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: `+=${services.length * 45}%`,
        pin: true,
        onUpdate: (self) => {
          const i = Math.min(services.length - 1, Math.floor(self.progress * services.length));
          setActive((prev) => (prev === i ? prev : i));
        },
      });
    });
    return () => mm.revert();
  }, []);

  const backdrop = active % backdrops.length;

  return (
    <section id="services" className="bg-ink text-cream">
      <div ref={scene} className="relative h-svh min-h-[620px] overflow-hidden">
        {backdrops.map((src, i) => (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
              i === backdrop ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image src={src} alt="" fill sizes="100vw" className="kenburns object-cover" />
          </div>
        ))}
        <div className="absolute inset-0 bg-ink/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/40 to-transparent" />
        <div className="vignette absolute inset-0" />

        <div className="relative mx-auto flex h-full max-w-[1600px] flex-col px-5 pb-8 pt-24 md:px-10 md:pb-12 md:pt-28">
          <div className="flex items-baseline justify-between font-mono text-xs uppercase tracking-[0.3em]">
            <h2 className="text-lime">What we do</h2>
            <p className="text-cream/60" aria-live="polite">
              <span className="text-cream">{String(active + 1).padStart(2, "0")}</span> /{" "}
              {String(services.length).padStart(2, "0")}
            </p>
          </div>

          <div className="mt-6 grid flex-1 content-between gap-6 lg:mt-0 lg:grid-cols-12 lg:content-center lg:items-end lg:gap-10">
            <ol className="lg:col-span-8">
              {services.map((service, i) => {
                const on = i === active;
                return (
                  <li key={service.title}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-current={on ? "true" : undefined}
                      className={`flex items-center whitespace-nowrap text-left text-[min(6svh,6.5vw)] font-bold leading-[1.42] lg:leading-[1.24] tracking-[-0.03em] transition-all duration-500 ease-out lg:text-[min(7svh,3.7vw)] ${
                        on ? "text-cream" : "text-cream/25 hover:text-cream/55"
                      }`}
                    >
                      <span
                        className={`inline-block h-[0.34em] -skew-y-[26deg] bg-lime transition-all duration-500 ease-out ${
                          on ? "mr-[0.4em] w-[0.7em]" : "mr-0 w-0"
                        }`}
                      />
                      {service.title}
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="relative min-h-[7.5rem] lg:col-span-4 lg:min-h-[11rem]">
              {services.map((service, i) => (
                <p
                  key={service.title}
                  aria-hidden={i !== active}
                  className={`absolute inset-x-0 top-0 max-w-md border-t border-lime pt-5 text-base leading-relaxed text-cream/85 transition-all duration-500 ease-out md:text-xl md:leading-relaxed lg:bottom-0 lg:top-auto ${
                    i === active ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                  }`}
                >
                  {service.body}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Slow band of the kinds of structures the practice designs */}
      <div className="overflow-hidden border-y border-cream/10 py-6 md:py-8" aria-hidden="true">
        <div className="marquee flex w-max whitespace-nowrap">
          {[...sectors, ...sectors].map((sector, i) => (
            <span
              key={i}
              className="flex items-center text-[clamp(2rem,5vw,4.5rem)] font-bold tracking-[-0.02em] text-cream/25"
            >
              {sector}
              <span className="mx-8 inline-block h-3 w-6 -skew-y-[26deg] bg-lime md:mx-12" />
            </span>
          ))}
        </div>
      </div>
      <p className="sr-only">Structures we design: {sectors.join(", ")}.</p>
    </section>
  );
}
