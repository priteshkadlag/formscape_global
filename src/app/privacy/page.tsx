import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageIntro from "@/components/PageIntro";
import { site } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Privacy Notice",
  description: "How Formscape Global handles the personal information you share through this website.",
  path: "/privacy",
  noindex: true,
});

// DRAFT: needs legal review before launch (brief: References and QA sheet).
export default function PrivacyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Legal"
        title="Privacy notice."
        crumbs={[{ label: "Privacy", href: "/privacy" }]}
      />
      <section className="bg-cream text-slate">
        <div className="mx-auto max-w-3xl space-y-8 px-5 py-16 text-lg leading-relaxed md:py-24">
          <div>
            <h2 className="text-2xl font-bold">What we collect</h2>
            <p className="mt-3">
              When you send an enquiry, we receive the details you enter: your name, phone number, email address (if
              given) and your message about the project. The enquiry form opens WhatsApp with your message ready to
              send; nothing is sent until you choose to send it.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">How we use it</h2>
            <p className="mt-3">
              We use these details only to respond to your enquiry and to discuss your project. We do not sell or
              share your information with third parties for marketing.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">Your choices</h2>
            <p className="mt-3">
              You can ask us to correct or delete the information you have shared by writing to{" "}
              <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                {site.email}
              </a>
              .
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">Contact</h2>
            <p className="mt-3">
              {site.name}, {site.address.join(", ")}. Phone {site.phone}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
