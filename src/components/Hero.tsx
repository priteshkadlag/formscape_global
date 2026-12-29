import Image from "next/image";
import Link from "next/link";
import { hero } from "@/content/site";

// The first screen has to explain the business in a few seconds (client
// feedback, Dec 2026): who we are, what we do, proof, and one clear action.
// Everything is server-rendered and visible at once, with no intro animation.
export default function Hero() {
  const [main, ...rest] = hero.photos;
  return (
    <section id="top" className="relative flex min-h-svh flex-col overflow-hidden bg-ink text-cream">
      {/* Phones: one photo behind the text */}
      <div className="absolute inset-0 lg:hidden" aria-hidden="true">
        <Image src={hero.mobilePhoto} alt="" fill loading="eager" sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/85 to-ink/70" />
      </div>
      <div className="blueprint absolute inset-0" aria-hidden="true" />

      <div className="relative flex flex-1 items-center lg:pr-[46vw]">
        <div className="w-full px-5 pb-5 pt-19 md:px-10 md:pb-10 md:pt-28 lg:pb-6 lg:pl-[max(2.5rem,calc((100vw-1600px)/2+2.5rem))] lg:pr-6 lg:pt-22">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-lime sm:text-xs sm:tracking-[0.24em]">
            {hero.eyebrow}
          </p>
          <h1 className="mt-4 text-[clamp(2.3rem,min(5.2vw,9.2svh),5.5rem)] font-bold leading-[1] tracking-[-0.035em] md:mt-5">
            {hero.title[0]} <span className="text-lime">{hero.title[1]}</span>
          </h1>
          <p className="mt-3 max-w-xl text-[0.92rem] leading-normal text-cream/85 md:mt-6 md:text-lg md:leading-relaxed lg:mt-5">{hero.body}</p>

          <ul aria-label="Main services" className="mt-4 flex flex-wrap gap-2 md:mt-6 lg:mt-5 lg:gap-1.5">
            {hero.services.map((s) => (
              <li key={s.label} className={s.wide ? "max-sm:hidden" : undefined}>
                <Link
                  href={s.href}
                  className="flex min-h-8 items-center border border-cream/35 px-2.5 text-[0.8rem] font-semibold transition-colors duration-300 hover:border-lime hover:text-lime md:min-h-9 md:px-3 md:text-sm lg:px-2.5 lg:text-[0.82rem] 2xl:px-3 2xl:text-sm"
                >
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-3 md:mt-8 lg:mt-6">
            <Link
              href="/contact"
              className="flex h-12 items-center bg-lime px-6 font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5 md:h-13 md:px-7"
            >
              Discuss your project
            </Link>
            <Link
              href="/projects"
              className="hidden h-12 items-center border border-cream/50 sm:flex px-6 font-semibold transition-colors duration-300 hover:bg-cream hover:text-ink md:h-13 md:px-7"
            >
              See our work
            </Link>
          </div>
        </div>
      </div>

      {/* Desktop: our own projects, cut along the slant of the logo */}
      <div className="absolute inset-y-0 right-0 hidden w-[46vw] grid-cols-2 grid-rows-[3fr_2fr] gap-1.5 bg-ink [clip-path:polygon(9%_0,100%_0,100%_100%,0_100%)] lg:grid lg:bottom-24">
        {[main, ...rest].map((p, i) => (
          <Link key={p.href} href={p.href} className={`group relative overflow-hidden ${i === 0 ? "col-span-2" : ""}`}>
            <Image
              src={p.src}
              alt={p.alt}
              fill
              loading="eager"
              fetchPriority={i === 0 ? "high" : "auto"}
              sizes={i === 0 ? "46vw" : "23vw"}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <span
              className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent pb-3 pt-10 text-sm font-semibold ${
                i === 2 ? "pl-4" : "pl-[9%]"
              } pr-4`}
            >
              {p.caption}
            </span>
          </Link>
        ))}
        {/* Keeps the header readable over bright photos */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/85 to-transparent" />
      </div>

      <dl
        aria-label="Track record"
        className="relative grid grid-cols-3 bg-lime text-ink lg:h-24 lg:grid-cols-[repeat(3,1fr)_1.3fr]"
      >
        {hero.stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col-reverse justify-end px-3 py-3 sm:px-5 md:py-5 lg:justify-center lg:px-10 lg:py-0 ${
              i > 0 ? "border-l border-ink/20" : "lg:pl-[max(2.5rem,calc((100vw-1600px)/2+2.5rem))]"
            } ${i === 3 ? "max-lg:hidden" : ""}`}
          >
            <dt className="mt-1 text-xs font-medium leading-tight sm:text-sm">{s.label}</dt>
            <dd className="whitespace-nowrap text-[1.45rem] font-bold leading-none tracking-[-0.03em] sm:text-4xl">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
