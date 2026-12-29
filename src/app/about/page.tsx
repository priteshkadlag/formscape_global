import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import CtaBand from "@/components/CtaBand";
import { Affiliations, ClientLogos } from "@/components/LogoWall";
import Numbers from "@/components/Numbers";
import Optimisation from "@/components/Optimisation";
import PageIntro from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { affiliations, companyProfile, directors, pillars, story, values, whyChoose } from "@/content/company";
import { projects } from "@/content/projects";
import { sectors } from "@/content/sectors";
import { services } from "@/content/services";
import { offices, track } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "About Us: Structural Engineers in Goa",
  description:
    "Formscape Global is a structural engineering practice in Alto Porvorim, Goa, led by Nayan Jivan Fatania and Lahira Salkar Fatania.",
  path: "/about",
  image: "/images/team/site-team.jpg",
});

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About Formscape Global"
        title="We bring life to your designs."
        body="Structural engineers who work closely with architects and developers, from the first concept to the last drawing."
        crumbs={[{ label: "About", href: "/about" }]}
        image="/images/team/site-team.jpg"
        imageAlt="Formscape Global engineers reviewing drawings on site"
      />

      <section className="bg-cream text-slate">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-slate/60">Our story</p>
            <h2 className="text-[clamp(2.2rem,4.6vw,4.25rem)] font-bold leading-[1] tracking-[-0.03em]">
              Engineering that grew with its clients.
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed lg:col-span-6 lg:col-start-7">
            {story.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <a
              href={companyProfile}
              download
              className="mt-10! inline-flex h-13 items-center bg-slate px-7 font-semibold text-cream transition-colors duration-300 hover:bg-ink"
            >
              Download company profile (PDF)
            </a>
          </div>
        </div>
        <div className="mx-auto grid max-w-[1600px] gap-px bg-slate/15 sm:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title} className="bg-cream px-5 py-10 md:px-10">
              <h3 className="text-3xl font-bold tracking-tight">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-slate/75">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <Optimisation compact />

      <section aria-labelledby="glance" className="bg-cream text-slate pt-20 md:pt-28">
        <div className="mx-auto max-w-[1600px] px-5 pb-20 md:px-10 md:pb-28">
          <h2 id="glance" className="mb-8 font-mono text-xs uppercase tracking-[0.3em] text-slate/60">
            Formscape Global at a glance
          </h2>
          <dl className="grid border-t border-slate/15 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Practice", "Structural engineering consultancy"],
              [
                offices.length > 1 ? "Offices" : "Office",
                offices.map((o) => (o.address.length ? o.address.join(", ") : o.city)).join(" · "),
              ],
              ["Directors", directors.map((d) => `${d.name} (${d.role})`).join(", ")],
              ["Services", services.map((x) => x.title).join(", ")],
              ["Sectors", sectors.map((x) => x.name).join(", ")],
              ["Projects", `${track.completed} completed; ${projects.length} shown on this site`],
              ["States served", "Goa, Maharashtra, Gujarat, Andhra Pradesh"],
              ["Design codes", "IS 456, IS 800, IS 3370, IS 2974"],
              ["Affiliations", affiliations.map((a) => a.name).join(", ")],
            ].map(([k, v]) => (
              <div key={k} className="border-b border-slate/15 py-5 sm:pr-8">
                <dt className="font-mono text-xs uppercase tracking-[0.2em] text-slate/55">{k}</dt>
                <dd className="mt-2 leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="team" className="scroll-mt-20 bg-ink text-cream">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-lime">Meet our directors</p>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/team/directors.jpg"
                alt="Nayan Jivan Fatania and Lahira Salkar Fatania in the Formscape Global office"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="flex flex-col justify-end gap-12 lg:col-span-6 lg:col-start-7">
            {directors.map((d, i) => (
              <Reveal key={d.name} delay={i * 0.1}>
                <div className="border-t border-lime pt-6">
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-cream/60">{d.role}</p>
                  <h3 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">{d.name}</h3>
                  <p className="mt-4 max-w-xl text-lg leading-relaxed text-cream/75">{d.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="mx-auto max-w-[1600px] px-5 pb-20 md:px-10 md:pb-28">
          <div className="relative aspect-[3/2] overflow-hidden md:aspect-[21/9]">
            <Image
              src="/images/team/office-team.jpg"
              alt="The Formscape Global team in the Porvorim office"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.25em] text-cream/55">Our team, Porvorim</p>
        </div>
      </section>

      <section className="bg-cream text-slate">
        <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-slate/60">Why choose us</p>
          <h2 className="max-w-3xl text-[clamp(2.2rem,4.6vw,4.25rem)] font-bold leading-[1] tracking-[-0.03em]">
            Accurate engineering, with your interests in mind.
          </h2>
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.08}>
                <div className="border-t-2 border-slate pt-5">
                  <h3 className="text-xl font-bold">{w.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate/75">{w.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <ul className="mt-16 flex flex-wrap gap-x-10 gap-y-3 border-y border-slate/15 py-6">
            {values.map((v) => (
              <li key={v} className="flex items-center gap-3 text-lg font-semibold">
                <span aria-hidden="true" className="h-2.5 w-4 -skew-y-[26deg] bg-lime" />
                {v}
              </li>
            ))}
          </ul>
          <div className="mt-20">
            <Affiliations />
          </div>
        </div>
      </section>

      <Numbers showTeam={false} />
      <ClientLogos title="Our clients" grouped />
      <CtaBand cta="Connect with our team" />
    </>
  );
}
