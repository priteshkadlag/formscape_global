import About from "@/components/About";
import Break from "@/components/Break";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import { ClientLogos } from "@/components/LogoWall";
import Numbers from "@/components/Numbers";
import Preloader from "@/components/Preloader";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Preloader />
      <noscript>
        <style>{"#preloader{display:none}"}</style>
      </noscript>
      <Hero />
      <About />
      <Services />
      <Projects />
      <Numbers />
      <Break />
      <Testimonials />
      <ClientLogos title="Trusted by" />
      <Contact />
    </>
  );
}
