import type { Metadata } from "next";

export const SITE_NAME = "Formscape Global";
export const DEFAULT_IMAGE = "/images/projects/kia-motors-showroom-verna/01.jpg";

/** Shortens text to fit a search-result snippet, ending on a whole word. */
export function clip(text: string, max = 155) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "")}…`;
}

/**
 * Per-page metadata: title, description, canonical URL, and matching Open
 * Graph / Twitter tags. Child pages in Next replace the parent's openGraph
 * object rather than merging it, so every page sets its own.
 */
export function pageMeta({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
  absoluteTitle = false,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  absoluteTitle?: boolean;
  noindex?: boolean;
}): Metadata {
  const desc = clip(description);
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description: desc,
      url: path,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: desc, images: [image] },
    ...(noindex ? { robots: { index: false } } : {}),
  };
}
