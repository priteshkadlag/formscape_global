import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import Gallery from "@/components/Gallery";
import PageIntro from "@/components/PageIntro";
import { drawings } from "@/content/company";

export const metadata: Metadata = {
  title: "Sample Drawings",
  description:
    "Sample RCC and structural steel detail drawings prepared by the Formscape Global detailing unit.",
  alternates: { canonical: "/sample-drawings" },
};

export default function SampleDrawingsPage() {
  const rcc = drawings.filter((d) => d.src.includes("rcc"));
  const steel = drawings.filter((d) => !d.src.includes("rcc"));
  const toPhotos = (list: typeof drawings) => list.map((d) => ({ src: d.src, alt: d.title, caption: d.title }));
  return (
    <>
      <PageIntro
        eyebrow="Expertise"
        title="Sample drawings."
        body="A selection of reinforced concrete and structural steel detail sheets from our detailing unit. Select a sheet to view it full screen."
        crumbs={[
          { label: "Methodology", href: "/methodology" },
          { label: "Sample drawings", href: "/sample-drawings" },
        ]}
      />
      <section className="bg-cream text-slate">
        <div className="mx-auto max-w-[1600px] space-y-20 px-5 py-16 md:px-10 md:py-24">
          <div>
            <h2 className="mb-8 text-3xl font-bold tracking-tight">RCC details</h2>
            <Gallery photos={toPhotos(rcc)} aspect="aspect-[1086/768]" contain />
          </div>
          <div>
            <h2 className="mb-8 text-3xl font-bold tracking-tight">Structural steel details</h2>
            <Gallery photos={toPhotos(steel)} aspect="aspect-[1086/768]" contain />
          </div>
        </div>
      </section>
      <CtaBand title="Need drawings for your project?" cta="Request a quote" />
    </>
  );
}
