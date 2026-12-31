import { faqGroups, faqs } from "@/content/company";

// Native <details> so answers open without JavaScript and stay in the HTML
// for search engines. FAQPage structured data mirrors the visible text.
export default function Faq({ title = "Frequently asked questions" }: { title?: string }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section id="faq" className="scroll-mt-18 bg-cream text-slate">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-slate/60">FAQ</p>
          <h2 className="text-[clamp(2.2rem,4.6vw,4.25rem)] font-bold leading-[1] tracking-[-0.03em]">{title}</h2>
        </div>
        <div className="space-y-16 lg:col-span-7 lg:col-start-6">
          {faqGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-6 text-2xl font-bold tracking-tight">{group.title}</h3>
              <div className="divide-y divide-slate/15 border-y border-slate/15">
                {group.items.map((f) => (
                  <details key={f.q} className="group py-2">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-bold leading-snug [&::-webkit-details-marker]:hidden">
                      <h4>{f.q}</h4>
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center border border-slate/30 text-xl leading-none transition-transform duration-300 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="max-w-2xl pb-5 text-base leading-relaxed text-slate/80">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
