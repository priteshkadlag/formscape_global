import type { Metadata, Viewport } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import FloatingCta from "@/components/FloatingCta";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SmoothScroll from "@/components/SmoothScroll";
import { affiliations, directors } from "@/content/company";
import { services } from "@/content/services";
import { offices, site } from "@/content/site";
import { DEFAULT_IMAGE, SITE_NAME } from "@/lib/seo";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Structural Engineers & Consultants in Goa | Formscape Global",
    template: "%s | Formscape Global",
  },
  description:
    "Structural engineers in Porvorim, Goa: structural design, steel and RCC structures, proof checking and value engineering for villas, hotels and industry.",
  applicationName: SITE_NAME,
  openGraph: { siteName: SITE_NAME, locale: "en_IN", type: "website", images: [DEFAULT_IMAGE] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#1f2a36",
};

// The firm as an entity for search and AI engines: who, where, what, and
// which profiles belong to it. Built from the same content files as the pages.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  slogan: site.tagline,
  description:
    "Structural engineering consultancy in Alto Porvorim, Goa, India: structural design, steel and concrete structures, proof checking, value engineering and fabrication drawings.",
  image: `${site.url}${DEFAULT_IMAGE}`,
  telephone: site.phone,
  email: site.email,
  address: offices.map((o) => ({
    "@type": "PostalAddress",
    streetAddress: o.address.slice(0, -1).join(", ") || undefined,
    addressLocality: o.city === "Goa" ? "Alto Porvorim" : o.city,
    addressRegion: o.city === "Goa" ? "Goa" : o.city === "Mumbai" ? "Maharashtra" : undefined,
    postalCode: o.address.at(-1)?.match(/\d{6}/)?.[0],
    addressCountry: "IN",
  })),
  hasMap: site.mapsHref,
  areaServed: ["Goa", "Maharashtra", "Gujarat", "Andhra Pradesh", "India"].map((name) => ({ "@type": "Place", name })),
  founder: { "@type": "Person", name: directors[0].name, jobTitle: directors[0].role },
  employee: directors.map((d) => ({ "@type": "Person", name: d.name, jobTitle: d.role })),
  memberOf: affiliations.map((a) => ({ "@type": "Organization", name: a.name })),
  knowsAbout: services.map((s) => s.title),
  sameAs: site.social.map((s) => s.href),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} ${geistMono.variable} antialiased`}>
      <body>
        <div className="grain" aria-hidden="true" />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-lime focus:px-4 focus:py-3 focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingCta />
        <SmoothScroll />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
