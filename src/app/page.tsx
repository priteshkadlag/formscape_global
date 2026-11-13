import About from "@/components/About";
import Break from "@/components/Break";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Preloader from "@/components/Preloader";
import Numbers from "@/components/Numbers";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <>
      <Preloader />
      <noscript>
        <style>{"#preloader{display:none}"}</style>
      </noscript>
      <div className="grain" aria-hidden="true" />
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-lime focus:px-4 focus:py-3 focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Numbers />
        <Break />
        <Contact />
      </main>
      <Footer />
      <SmoothScroll />
    </>
  );
}
