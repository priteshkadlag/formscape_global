import Image from "next/image";
import Link from "next/link";
import { optimisation } from "@/content/site";
import { Lines, Reveal } from "./Reveal";

// The practice's main strength: design and cost optimisation of the architect's
// plans. Lime so it stands apart from every other section on the page.
export default function Optimisation({ compact = false }: { compact?: boolean }) {
  const o = optimisation;
  return (
    <section id="optimisation" aria-labelledby="optimisation-title" className="relative z-10 bg-lime text-ink">
      <div className={`mx-auto max-w-[1600px] px-5 md:px-10 ${compact ? "py-20 md:py-28" : "py-24 md:py-36"}`}>
        <p className="mb-8 font-mono text-xs uppercase tracking-[0.3em] text-ink/65">{o.eyebrow}</p>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <h2
            id="optimisation-title"
            className="text-[clamp(2.4rem,5.6vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.03em] lg:col-span-7"
          >
            <Lines lines={o.title} />
          </h2>
          <Reveal className="flex flex-col justify-end lg:col-span-5">
            <p className="text-lg leading-relaxed text-ink/80 md:text-xl md:leading-relaxed">{o.intro}</p>
            <div className="mt-10 flex items-end gap-5 border-t-2 border-ink pt-6">
              <span className="text-[clamp(4rem,8vw,7rem)] font-bold leading-[0.8] tracking-[-0.04em]">
                {o.experience.value}
              </span>
              <span className="pb-1 text-lg font-semibold leading-tight">{o.experience.label}</span>
            </div>
            <p className="mt-4 leading-relaxed text-ink/75">{o.experience.body}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[16/9] overflow-hidden bg-white">
              <Image
                src={o.image.src}
                alt={o.image.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </Reveal>
          <div className="grid gap-8 lg:col-span-6">
            {o.points.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="flex gap-6 border-t border-ink/25 pt-5">
                  <span className="font-mono text-sm text-ink/60">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-xl font-bold md:text-2xl">{p.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink/75">{p.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {!compact && (
          <Reveal className="mt-14 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="flex h-13 items-center bg-ink px-7 font-semibold text-cream transition-transform duration-300 hover:-translate-y-0.5"
            >
              Get your plans optimised
            </Link>
            <Link
              href="/services/value-engineering"
              className="flex h-13 items-center border border-ink/40 px-7 font-semibold transition-colors duration-300 hover:bg-ink hover:text-cream"
            >
              How value engineering works
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
