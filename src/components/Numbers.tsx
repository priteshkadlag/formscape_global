"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { numbers, team } from "@/content/site";
import { Lines, Reveal } from "./Reveal";

export default function Numbers({ showTeam = true }: { showTeam?: boolean }) {
  const list = useRef<HTMLDListElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      el.querySelectorAll<HTMLElement>("[data-count]").forEach((node) => {
        const target = Number(node.dataset.count);
        const state = { n: 0 };
        gsap.to(state, {
          n: target,
          duration: 1.8,
          ease: "power2.out",
          onUpdate: () => {
            node.textContent = String(Math.round(state.n));
          },
          scrollTrigger: { trigger: node, start: "top 90%", once: true },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="bg-navy text-cream">
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-40">
        <dl ref={list} className="grid grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-4 lg:gap-x-10">
          {numbers.map((item) => (
            <div key={item.label} className="flex flex-col-reverse border-t border-cream/20 pt-6">
              <dt className="mt-3 max-w-[16rem] text-sm leading-relaxed text-cream/65 md:text-base">
                {item.label}
              </dt>
              <dd className="text-[clamp(3.25rem,8vw,8rem)] font-bold leading-[0.9] tracking-[-0.04em]">
                <span data-count={item.value}>{item.value}</span>
                <span className="text-lime">{item.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>

        {showTeam && (
        <div id="team" className="mt-28 grid scroll-mt-28 gap-12 md:mt-44 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-lime">
              Leadership
            </p>
            <h2 className="text-[clamp(2.4rem,5.2vw,5rem)] font-bold leading-[1] tracking-[-0.03em]">
              <Lines lines={["Two engineers.", "One standard."]} />
            </h2>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7">
            {team.map((person, i) => (
              <Reveal key={person.name} delay={i * 0.1}>
                <div className="relative mb-6 aspect-[4/5] overflow-hidden bg-ink">
                  <Image
                    src={person.photo}
                    alt={person.name}
                    fill
                    sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="border-t border-lime pt-6">
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-cream/60">
                    {person.role}
                  </p>
                  <h3 className="mt-3 text-2xl font-bold tracking-tight md:text-3xl">
                    {person.name}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-cream/70">{person.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
