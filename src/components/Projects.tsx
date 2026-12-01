"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { projects } from "@/content/site";
import { Lines } from "./Reveal";

/** Full-height filmstrip: on desktop the section pins and scrolling moves the strip sideways. */
export default function Projects() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = section.current;
    const t = track.current;
    if (!s || !t) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => t.scrollWidth - window.innerWidth;
      const tween = gsap.to(t, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: s,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      // Each photo drifts inside its frame while the strip moves.
      t.querySelectorAll<HTMLElement>("[data-drift]").forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -7 },
          {
            xPercent: 7,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          },
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={section}
      id="projects"
      className="overflow-hidden bg-ink text-cream motion-reduce:overflow-x-auto lg:h-svh lg:min-h-[620px]"
    >
      <div ref={track} className="flex flex-col gap-2 lg:h-full lg:w-max lg:flex-row lg:gap-3">
        <div className="flex flex-col justify-center px-5 py-24 md:px-10 lg:w-[42vw] lg:shrink-0 lg:py-0">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-lime">Selected work</p>
          <h2 className="text-[clamp(2.6rem,5.6vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.03em]">
            <Lines lines={["Built across", "Goa and", "beyond."]} />
          </h2>
          <p className="mt-8 max-w-sm text-base leading-relaxed text-cream/70 md:text-lg">
            Villas and mansions, factories and sheds, stack towers at an airport and a port. A few
            of the structures we have designed.
          </p>
        </div>

        {projects.map((project, i) => (
          <article
            key={project.name}
            className="relative flex aspect-[4/5] items-end overflow-hidden sm:aspect-[16/11] lg:aspect-auto lg:h-full lg:w-[70vw] lg:shrink-0"
          >
            <div data-drift className="absolute inset-y-0 -inset-x-[8%]">
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(min-width: 1024px) 82vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/30" />
            <span
              aria-hidden="true"
              className="outline-number absolute right-4 top-20 text-[clamp(5rem,13vw,13rem)] font-bold leading-none tracking-[-0.05em] md:right-8 lg:top-24"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="relative w-full p-5 md:p-10">
              <span className="inline-block bg-lime px-3 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-ink">
                {project.type}
              </span>
              <h3 className="mt-4 text-[clamp(2rem,4.2vw,4.25rem)] font-bold leading-[1] tracking-[-0.03em]">
                <Link href={`/projects/${project.slug}`} className="link-underline after:absolute after:inset-0">
                  {project.name}
                </Link>
              </h3>
              <div className="mt-4 flex flex-col gap-1 md:flex-row md:items-baseline md:gap-8">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-cream/70">
                  {project.place}
                </p>
                <p className="max-w-md text-base leading-relaxed text-cream/80">{project.detail}</p>
              </div>
            </div>
          </article>
        ))}

        <div className="flex items-center px-5 py-24 md:px-10 lg:w-[46vw] lg:shrink-0 lg:justify-center lg:py-0">
          <div className="flex flex-col gap-10">
            <Link href="/projects" className="group inline-flex flex-col gap-4">
              <span className="text-[clamp(2.4rem,4.6vw,4.75rem)] font-bold leading-[1] tracking-[-0.03em]">
                All <span className="text-lime">projects</span>
              </span>
              <span className="flex items-center gap-3 font-semibold">
                Explore our work
                <span className="inline-block h-px w-10 bg-cream transition-all duration-500 group-hover:w-20" />
              </span>
            </Link>
            <Link href="/contact" className="group inline-flex flex-col gap-4">
              <span className="text-[clamp(2.4rem,4.6vw,4.75rem)] font-bold leading-[1] tracking-[-0.03em]">
                Your project
                <br />
                could be <span className="text-lime">next.</span>
              </span>
              <span className="flex items-center gap-3 font-semibold">
                Talk to an engineer
                <span className="inline-block h-px w-10 bg-cream transition-all duration-500 group-hover:w-20" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
