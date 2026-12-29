"use client";

import { type FormEvent } from "react";
import { offices, site } from "@/content/site";
import { Lines, Reveal } from "./Reveal";

const field =
  "h-13 w-full border-b border-slate/30 bg-transparent text-lg text-slate placeholder:text-slate/40 focus:border-slate focus:outline-none";

export default function Contact() {
  // No backend yet: the enquiry opens in WhatsApp, pre-filled, addressed to the office number.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = [
      `Hello Formscape Global, I'm ${data.get("name")}.`,
      data.get("message"),
      `Phone: ${data.get("phone")}`,
      data.get("email") ? `Email: ${data.get("email")}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(
      `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener",
    );
  };

  return (
    <section id="contact" className="bg-cream text-slate">
      <div className="mx-auto grid max-w-[1600px] gap-16 px-5 py-24 md:px-10 md:py-40 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-slate/60">Contact</p>
          <h2 className="text-[clamp(2.6rem,6.2vw,6rem)] font-bold leading-[0.98] tracking-[-0.03em]">
            <Lines lines={["Let's build", "your vision."]} />
          </h2>

          <Reveal>
            <dl className="mt-14 grid gap-10 sm:grid-cols-2">
              {offices.map((office) => (
                <div key={office.city}>
                  <dt className="font-mono text-xs uppercase tracking-[0.25em] text-slate/55">
                    {offices.length > 1 ? office.label : "Office"}
                  </dt>
                  <dd className="mt-3 text-base leading-relaxed">
                    {office.address.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                    {office.address.length === 0 && (
                      <>
                        <span className="block">{office.city}, India</span>
                        <span className="block text-slate/60">Call or email to arrange a meeting.</span>
                      </>
                    )}
                    {office.landmark && <span className="block text-slate/60">{office.landmark}</span>}
                    {office.mapsHref && (
                      <a
                        href={office.mapsHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline mt-3 inline-block font-semibold"
                      >
                        Get directions
                      </a>
                    )}
                  </dd>
                </div>
              ))}
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.25em] text-slate/55">
                  Talk to us
                </dt>
                <dd className="mt-3 flex flex-col items-start gap-1 text-base leading-relaxed">
                  <a href={site.phoneHref} className="link-underline text-xl font-semibold">
                    {site.phone}
                  </a>
                  <a href={`mailto:${site.email}`} className="link-underline break-all">
                    {site.email}
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-5 lg:col-start-8">
          <form onSubmit={onSubmit} className="flex flex-col gap-7">
            <div>
              <label htmlFor="name" className="text-sm font-semibold">
                Name
              </label>
              <input id="name" name="name" required autoComplete="name" className={field} />
            </div>
            <div>
              <label htmlFor="phone" className="text-sm font-semibold">
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                className={field}
              />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-semibold">
                Email <span className="font-normal text-slate/55">(optional)</span>
              </label>
              <input id="email" name="email" type="email" autoComplete="email" className={field} />
            </div>
            <div>
              <label htmlFor="message" className="text-sm font-semibold">
                About the project
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={3}
                placeholder="Type of structure, location, stage"
                className={`${field} h-auto resize-none py-3`}
              />
            </div>
            <button
              type="submit"
              className="mt-2 flex h-14 items-center justify-center bg-slate px-8 font-semibold text-cream transition-colors duration-300 hover:bg-ink"
            >
              Send enquiry on WhatsApp
            </button>
            <p className="text-sm text-slate/60">
              Opens WhatsApp with your message ready to send. Prefer email? Write to{" "}
              <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                {site.email}
              </a>
              .
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
