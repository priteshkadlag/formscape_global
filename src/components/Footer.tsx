import Link from "next/link";
import { associates } from "@/content/associates";
import { offices, site } from "@/content/site";
import BackToTop from "./BackToTop";
import { LogoMark } from "./Logo";
import SocialIcons from "./SocialIcons";

// Short footer: the key pages only. The full service list lives on /services.
const columns = [
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Projects", href: "/projects" },
      ...(associates.published ? [{ label: "Business associates", href: "/associates" }] : []),
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Expertise",
    links: [
      { label: "Services", href: "/services" },
      { label: "Design methodology", href: "/methodology" },
      { label: "FAQ", href: "/services#faq" },
      { label: "Independent review", href: "/independent-review" },
    ],
  },
];

const heading = "font-mono text-xs uppercase tracking-[0.25em] text-cream/50";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-x-6 gap-y-12 px-5 py-16 md:px-10 md:py-20 lg:grid-cols-12 lg:gap-10">
        <div className="col-span-2 lg:col-span-4">
          <Link href="/" aria-label="Formscape Global, home">
            <LogoMark className="h-12 w-auto" />
          </Link>
          <p className="mt-5 max-w-xs leading-relaxed text-cream/70">
            Structural engineers working with architects and developers across India.
          </p>
          <div className="mt-6 flex flex-col items-start gap-1">
            <a href={site.phoneHref} className="link-underline text-lg font-semibold">
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="link-underline text-cream/80">
              {site.email}
            </a>
          </div>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="lg:col-span-2">
            <h2 className={heading}>{col.title}</h2>
            <ul className="mt-5 flex flex-col gap-3 text-cream/85">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link-underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="col-span-2 lg:col-span-4">
          <h2 className={heading}>{offices.length > 1 ? "Offices" : "Office"}</h2>
          <div className="mt-5 grid gap-6">
            {offices.map((office) => (
              <address key={office.city} className="not-italic leading-relaxed text-cream/75">
                {offices.length > 1 && <span className="block font-semibold text-cream">{office.city}</span>}
                {office.address.join(", ")}
                {office.mapsHref && (
                  <a
                    href={office.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline mt-1 block w-fit py-1.5 text-sm font-semibold text-lime"
                  >
                    Get directions
                  </a>
                )}
              </address>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-4 px-5 py-6 text-sm text-cream/55 pb-24 md:flex-row md:items-center md:justify-between md:px-10">
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <span>© 2026 Formscape Global</span>
            <Link href="/privacy" className="link-underline inline-block py-1 hover:text-cream">
              Privacy
            </Link>
          </p>
          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            <SocialIcons />
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
