import Link from "next/link";
import { companyProfile } from "@/content/company";
import { site } from "@/content/site";

// Closing call to action used at the foot of inner pages.
export default function CtaBand({
  title = "Start building your vision today.",
  body = "Tell us about your site, structure and stage. An engineer will review it and get back to you.",
  cta = "Discuss your project",
}: {
  title?: string;
  body?: string;
  cta?: string;
}) {
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello Formscape Global, I'd like to discuss a project.")}`;
  return (
    <section className="bg-lime text-ink">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.3em] text-ink/60">Get in touch</p>
          <h2 className="text-[clamp(2.2rem,5vw,4.75rem)] font-bold leading-[1] tracking-[-0.03em]">
            {title}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
          <Link
            href="/contact"
            className="flex h-14 items-center bg-ink px-7 font-semibold text-cream transition-transform duration-300 hover:-translate-y-0.5"
          >
            {cta}
          </Link>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-14 items-center border border-ink/40 px-7 font-semibold transition-colors duration-300 hover:bg-ink hover:text-cream"
          >
            WhatsApp
          </a>
          <a
            href={site.phoneHref}
            className="flex h-14 items-center border border-ink/40 px-7 font-semibold transition-colors duration-300 hover:bg-ink hover:text-cream"
          >
            Call {site.phone}
          </a>
          <a
            href={companyProfile}
            download
            className="flex h-14 items-center border border-ink/40 px-7 font-semibold transition-colors duration-300 hover:bg-ink hover:text-cream"
          >
            Download brochure
          </a>
        </div>
      </div>
    </section>
  );
}
