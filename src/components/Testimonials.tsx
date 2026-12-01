import { testimonials } from "@/content/company";
import { Reveal } from "./Reveal";

export default function Testimonials() {
  return (
    <section className="bg-navy text-cream">
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-lime">Testimonials</p>
        <h2 className="max-w-3xl text-[clamp(2.4rem,5vw,4.75rem)] font-bold leading-[1] tracking-[-0.03em]">
          What our clients say.
        </h2>
        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col border-t border-lime pt-6">
                <blockquote className="flex-1 text-lg leading-relaxed text-cream/85">
                  <span aria-hidden="true" className="mb-2 block text-5xl leading-none text-lime">
                    &ldquo;
                  </span>
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 font-mono text-xs uppercase tracking-[0.25em] text-cream/60">
                  {t.name}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
