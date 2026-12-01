import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = pageMeta({
  title: "Independent Structural Design Review",
  description:
    "Already have a structural consultant? Get independent proof checking and value engineering of your structural design, with a written report.",
  path: "/independent-review",
  image: "/images/drawings/rcc-1.jpg",
});

const reviews = [
  {
    title: "Proof checking",
    body: "Calculations, specifications and drawings checked for compliance with Indian design standards and the tender documents, and for consistency between calculations and drawings.",
  },
  {
    title: "Value engineering review",
    body: "Alternative structural systems and materials compared to find the same performance at a lower cost, with the reasoning set out for your consultant to evaluate.",
  },
  {
    title: "Constructability review",
    body: "Detailing and drawing clarity checked for ease of execution on site, before the drawings reach the contractor.",
  },
];

const steps = [
  "You share the drawings, calculations and the scope you want reviewed.",
  "We confirm the scope, timeline and fee in writing.",
  "We review and issue a written report with observations.",
  "We discuss the findings with you and, if you wish, your design consultant.",
];

export default function IndependentReviewPage() {
  return (
    <>
      <PageIntro
        eyebrow="Independent review"
        title="Already have a structural consultant?"
        body="Keep them. We can add an independent second look, with proof checking and value engineering alongside your design team."
        crumbs={[{ label: "Independent review", href: "/independent-review" }]}
        image="/images/drawings/rcc-1.jpg"
      >
        <Link
          href="/contact"
          className="mt-10 inline-flex h-13 items-center bg-lime px-7 font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5"
        >
          Request an independent review
        </Link>
      </PageIntro>

      <section className="bg-cream text-slate">
        <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
          <h2 className="max-w-3xl text-[clamp(2.2rem,4.6vw,4.25rem)] font-bold leading-[1] tracking-[-0.03em]">
            What a review covers.
          </h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {reviews.map((r) => (
              <div key={r.title} className="border-t-2 border-slate pt-5">
                <h3 className="text-2xl font-bold">{r.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-slate/75">{r.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-14 max-w-3xl text-lg leading-relaxed">
            Independent scrutiny is standard practice for projects designed by the contractor and for projects of
            critical importance. It is also a sensible check before committing to a large structural budget.
          </p>
        </div>
      </section>

      <section className="bg-ink text-cream">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-lime">How it works</p>
            <h2 className="text-[clamp(2.2rem,4.6vw,4.25rem)] font-bold leading-[1] tracking-[-0.03em]">
              An agreed scope, confidential handling and a written report.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-cream/75">
              Documents you share are used only for the review. We work within the permissions agreed with you, and
              with your design consultant where you choose to involve them.
            </p>
          </div>
          <ol className="space-y-6 lg:col-span-6 lg:col-start-7">
            {steps.map((s, i) => (
              <li key={s} className="flex gap-6 border-t border-cream/15 pt-6 text-lg">
                <span className="font-mono text-lime">{String(i + 1).padStart(2, "0")}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title="Get a second opinion before you build."
        body="Tell us what stage the project is at and whether a design review is authorised. We will confirm the scope before any work starts."
        cta="Request an independent review"
      />
    </>
  );
}
