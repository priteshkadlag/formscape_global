import type { Metadata, Viewport } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import FloatingCta from "@/components/FloatingCta";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SmoothScroll from "@/components/SmoothScroll";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://formscapeglobal.com"),
  title: {
    default: "Formscape Global | Rethinking Structural Engineering",
    template: "%s | Formscape Global",
  },
  description:
    "Formscape Global is a structural engineering practice in Goa, India: structural design, fabrication drawings, proof checking, steel structures and value engineering for architects and builders.",
  openGraph: {
    title: "Formscape Global | Rethinking Structural Engineering",
    description:
      "Structural design, fabrication drawings and proof checking for architects and builders.",
    images: ["/images/fab.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1f2a36",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Formscape Global",
  slogan: "Rethinking Structural Engineering",
  telephone: "+91 99219 99974",
  email: "nayan@formscapeglobal.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office No. 113/114, First Floor, Building No. S3, Nova Cidade Complex",
    addressLocality: "Alto Porvorim",
    addressRegion: "Goa",
    postalCode: "403521",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} ${geistMono.variable} antialiased`}>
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
