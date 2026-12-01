import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import CtaBand from "@/components/CtaBand";
import PageIntro from "@/components/PageIntro";
import { site } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Careers",
  description:
    "Work with Formscape Global, a structural engineering practice in Alto Porvorim, Goa. Send us your CV for structural engineering and detailing roles.",
  path: "/careers",
  image: "/images/team/office-team.jpg",
});

const qualities = [
  {
    title: "Real projects, early",
    body: "Villas, resorts, industrial plants and stack towers. You work on live projects and see them built.",
  },
  {
    title: "Design and detailing",
    body: "Structural analysis and design alongside a detailing unit that produces the drawings sites build from.",
  },
  {
    title: "Close to site",
    body: "Engineers visit site and stay with a project from concept through construction support.",
  },
];

// No vacancies are listed until the client approves them (brief: "Approved vacancies").
const openings: { title: string; type: string; body: string }[] = [];

export default function CareersPage() {
  const subject = encodeURIComponent("Application: Formscape Global");
  return (
    <>
      <PageIntro
        eyebrow="Careers"
        title="Build your career in structural engineering."
        body="We are a growing team of structural engineers and detailers in Porvorim, Goa. If you care about structures that are safe, efficient and buildable, we would like to hear from you."
        crumbs={[{ label: "Careers", href: "/careers" }]}
        image="/images/team/office-team.jpg"
        imageAlt="The Formscape Global team in the Porvorim office"
      />
      <section className="bg-cream text-slate">
        <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
          <div className="grid gap-10 md:grid-cols-3">
            {qualities.map((q) => (
              <div key={q.title} className="border-t-2 border-slate pt-5">
                <h2 className="text-2xl font-bold">{q.title}</h2>
                <p className="mt-3 text-lg leading-relaxed text-slate/75">{q.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold leading-none tracking-[-0.03em]">Openings</h2>
            </div>
            <div className="lg:col-span-7">
              {openings.length === 0 ? (
                <div className="border-y border-slate/15 py-8">
                  <p className="text-lg leading-relaxed">
                    There are no open positions listed right now, but we are always glad to hear from structural
                    engineers and draughtspersons. Send your CV and a short note about the projects you have worked on.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-slate/15 border-y border-slate/15">
                  {openings.map((o) => (
                    <li key={o.title} className="py-6">
                      <h3 className="text-xl font-bold">{o.title}</h3>
                      <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate/60">{o.type}</p>
                      <p className="mt-3 leading-relaxed">{o.body}</p>
                    </li>
                  ))}
                </ul>
              )}
              <a
                href={`mailto:${site.email}?subject=${subject}`}
                className="mt-8 inline-flex h-13 items-center bg-slate px-7 font-semibold text-cream transition-colors duration-300 hover:bg-ink"
              >
                Email your CV
              </a>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
