import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

type Crumb = { label: string; href: string };

// Dark opening band for inner pages. The header is transparent until the page
// scrolls, so every page needs a dark top for the white nav to sit on.
// Breadcrumbs are rendered visibly and as BreadcrumbList structured data.
export default function PageIntro({
  eyebrow,
  title,
  body,
  crumbs,
  image,
  imageAlt = "",
  children,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  crumbs?: Crumb[];
  image?: string;
  imageAlt?: string;
  children?: React.ReactNode;
}) {
  const trail = crumbs ? [{ label: "Home", href: "/" }, ...crumbs] : null;
  const jsonLd = trail && {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: `${site.url}${c.href === "/" ? "" : c.href}`,
    })),
  };

  return (
    <section className="relative overflow-hidden bg-ink text-cream">
      {image && (
        <>
          <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-ink/70" />
          <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/40 to-ink/60" />
        </>
      )}
      <div className="blueprint absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1600px] px-5 pb-16 pt-36 md:px-10 md:pb-24 md:pt-48">
        {trail && (
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs uppercase tracking-[0.18em] text-cream/60">
              {trail.map((c, i) => (
                <li key={c.href} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {i === trail.length - 1 ? (
                    <span aria-current="page" className="text-cream/85">
                      {c.label}
                    </span>
                  ) : (
                    <Link href={c.href} className="link-underline inline-flex min-h-6 items-center hover:text-cream">
                      {c.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-lime">{eyebrow}</p>
        <h1 className="max-w-5xl text-[clamp(2.5rem,6.6vw,6.5rem)] font-bold leading-[0.98] tracking-[-0.03em]">
          {title}
        </h1>
        {body && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-cream/80">{body}</p>}
        {children}
      </div>
      {jsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      )}
    </section>
  );
}
