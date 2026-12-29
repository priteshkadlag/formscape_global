import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Old WordPress URLs on formscapeglobal.com, so existing links and search
  // results land on the matching new page (roadmap task 2).
  async redirects() {
    return [
      { source: "/home1", destination: "/", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/our-team", destination: "/about#team", permanent: true },
      { source: "/bespoke-services", destination: "/services", permanent: true },
      { source: "/single-service", destination: "/services", permanent: true },
      { source: "/structural-design-methodology", destination: "/methodology", permanent: true },
      { source: "/sample-drawing", destination: "/sample-drawings", permanent: true },
      { source: "/our-projects", destination: "/projects", permanent: true },
      { source: "/ongoing-projects", destination: "/projects", permanent: true },
      { source: "/completed-projects", destination: "/projects", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/get-in-touch", destination: "/contact", permanent: true },
      { source: "/faq", destination: "/services#faq", permanent: true },
      { source: "/coming-soon-page", destination: "/", permanent: true },
      { source: "/working-environment", destination: "/about", permanent: true },
      // Sector pages were removed (client feedback, Dec 2026); projects can still be filtered by sector.
      { source: "/sectors", destination: "/projects", permanent: true },
      { source: "/sectors/:slug", destination: "/projects", permanent: true },
      { source: "/wp-content/uploads/2024/09/Formscape-Global-Company-Profile.pdf", destination: "/downloads/formscape-global-company-profile.pdf", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
