import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import About from "@/components/About";
import Break from "@/components/Break";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import { ClientLogos } from "@/components/LogoWall";
import Numbers from "@/components/Numbers";
import Optimisation from "@/components/Optimisation";
import Overview from "@/components/Overview";
import Preloader from "@/components/Preloader";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import Why from "@/components/Why";

export const metadata: Metadata = pageMeta({
  title: "Structural Engineers & Consultants in Goa | Formscape Global",
  absoluteTitle: true,
  description:
    "Structural engineers in Goa and Mumbai. We optimise the architect's plans for fewer columns, more open space and a lower structural cost. RCC, steel and long-span structures.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Preloader />
      <Hero />
      <Overview />
      <About />
      <Optimisation />
      <Services />
      <Why />
      <Projects />
      <Numbers />
      <Break />
      <Testimonials />
      <ClientLogos title="Trusted by" />
      <Contact />
    </>
  );
}
