import { site } from "@/content/site";

// Inline brand glyphs (24×24), keyed by the label used in site.social.
const icons: Record<string, React.ReactNode> = {
  LinkedIn: (
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
  ),
  Instagram: (
    <>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.6" cy="6.4" r="1.3" />
    </>
  ),
  Facebook: (
    <path d="M13.5 21.9v-7.4h2.5l.4-2.9h-2.9V9.8c0-.84.24-1.42 1.45-1.42h1.55V5.8a20.7 20.7 0 0 0-2.26-.12c-2.24 0-3.77 1.37-3.77 3.88v2.04H8v2.9h2.47v7.4h3.03Z" />
  ),
  X: (
    <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.18h1.7L7.4 4.73H5.58l11.09 14.45Z" />
  ),
};

export default function SocialIcons() {
  return (
    <ul className="flex items-center gap-2">
      {site.social.map((item) => (
        <li key={item.label}>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Formscape Global on ${item.label}`}
            title={item.label}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-colors duration-300 hover:border-lime hover:bg-lime hover:text-ink"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px]" fill="currentColor">
              {icons[item.label]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
