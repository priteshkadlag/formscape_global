import Link from "next/link";

export default function NotFound() {
  return (
    <section className="blueprint flex min-h-svh items-center bg-ink text-cream">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-40 md:px-10">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-lime">Error 404</p>
        <h1 className="text-[clamp(2.6rem,7vw,7rem)] font-bold leading-[0.98] tracking-[-0.03em]">
          This page doesn&apos;t stand here.
        </h1>
        <p className="mt-8 max-w-xl text-lg text-cream/75">
          The page may have moved when our website was rebuilt. Try one of these instead.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="flex h-13 items-center bg-lime px-7 font-semibold text-ink">
            Home
          </Link>
          <Link href="/projects" className="flex h-13 items-center border border-cream/40 px-7 font-semibold hover:bg-cream hover:text-ink">
            Projects
          </Link>
          <Link href="/services" className="flex h-13 items-center border border-cream/40 px-7 font-semibold hover:bg-cream hover:text-ink">
            Services
          </Link>
          <Link href="/contact" className="flex h-13 items-center border border-cream/40 px-7 font-semibold hover:bg-cream hover:text-ink">
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
