"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

// Persistent "Discuss your project" + WhatsApp buttons (roadmap task 13).
// The enquiry button hides on /contact, where the form is already on screen.
export default function FloatingCta() {
  const pathname = usePathname();
  const onContact = pathname === "/contact";
  // The home page's first screen has its own call to action, so these wait
  // until the visitor scrolls and don't cover the figures on a phone.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);
  const hidden = pathname === "/" && !scrolled;
  const waText = encodeURIComponent("Hello Formscape Global, I'd like to discuss a project.");

  return (
    <div data-testid="floating-cta" className={`pointer-events-none fixed bottom-4 right-4 z-40 flex items-center gap-3 transition-[opacity,visibility] duration-300 md:bottom-6 md:right-6 ${hidden ? "invisible opacity-0" : ""}`}>
      {!onContact && (
        <Link
          href="/contact"
          className="pointer-events-auto flex h-12 items-center bg-lime px-5 text-sm font-semibold text-ink shadow-lg shadow-black/25 transition-transform duration-300 hover:-translate-y-0.5"
        >
          Discuss your project
        </Link>
      )}
      <a
        href={`https://wa.me/${site.whatsapp}?text=${waText}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Formscape Global on WhatsApp"
        className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg shadow-black/25 transition-transform duration-300 hover:-translate-y-0.5"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 fill-current">
          <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35ZM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.43 9.43 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.2-4.24 9.43-9.45 9.43Zm8.04-17.47A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.7l6.1-1.6a11.33 11.33 0 0 0 5.37 1.37h.01c6.26 0 11.36-5.1 11.36-11.36 0-3.03-1.18-5.89-3.33-8.03Z" />
        </svg>
      </a>
    </div>
  );
}
