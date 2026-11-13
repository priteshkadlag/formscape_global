import { nav, services, site } from "@/content/site";
import { LogoMark } from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-[1600px] px-5 pt-20 md:px-10 md:pt-28">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-5">
            <LogoMark className="h-16 w-auto" />
            <p className="mt-6 max-w-xs text-lg leading-relaxed text-cream/70">
              Structural engineers working with architects and builders across India.
            </p>
          </div>
          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-cream/50">Explore</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="link-underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-cream/50">Services</h2>
            <ul className="mt-5 flex flex-col gap-3 text-cream/80">
              {services.slice(0, 5).map((service) => (
                <li key={service.title}>{service.title}</li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-cream/50">Follow</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {site.social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="mt-20 select-none whitespace-nowrap text-[13.2vw] font-bold leading-[0.8] tracking-[-0.045em] text-cream/[0.07] md:mt-28"
        >
          Formscape
        </p>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-2 px-5 py-6 text-sm text-cream/55 sm:flex-row sm:justify-between md:px-10">
          <p>© 2026 Formscape Global. All rights reserved.</p>
          <p>{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
