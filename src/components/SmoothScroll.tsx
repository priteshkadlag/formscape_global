"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, MOTION_OK } from "@/lib/gsap";
import { setLenis } from "@/lib/scroll";

// Lives in the root layout, after the page content, so its effects run after
// every section on the current page has registered its ScrollTriggers.
export default function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const instance = new Lenis({ anchors: true, lerp: 0.09 });
      lenis.current = instance;
      setLenis(instance);
      instance.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => instance.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(tick);
        instance.destroy();
        lenis.current = null;
        setLenis(null);
      };
    });
    return () => mm.revert();
  }, []);

  // On every page change: jump to the top (or the hash target) and re-measure
  // the triggers the new page registered.
  useEffect(() => {
    const hash = window.location.hash;
    const target = hash ? document.querySelector(hash) : null;
    if (lenis.current) {
      lenis.current.scrollTo(target instanceof HTMLElement ? target : 0, { immediate: true, force: true });
    }
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}
