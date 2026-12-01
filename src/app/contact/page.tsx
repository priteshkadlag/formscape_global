import type { Metadata } from "next";
import Contact from "@/components/Contact";
import PageIntro from "@/components/PageIntro";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Discuss your project with Formscape Global. Call +91 99219 99974, email, WhatsApp or visit our office at Nova Cidade Complex, Alto Porvorim, Goa.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact us"
        title="Discuss your project."
        body="Connect with our team for engineering solutions that move your project forward. Tell us about your site, structure and stage."
        crumbs={[{ label: "Contact", href: "/contact" }]}
      />
      <Contact />
      <section className="bg-cream pb-20 text-slate md:pb-28">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <h2 className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-slate/60">Our location</h2>
          <iframe
            src={site.mapEmbed}
            title="Map: Formscape Global, Nova Cidade Complex, Alto Porvorim"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[420px] w-full border-0 grayscale"
          />
        </div>
      </section>
    </>
  );
}
