import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import {
  SITE_EMAIL,
  SITE_LOCATION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service governing the use of the ${SITE_NAME} website and digital services.`,
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsOfServicePage() {
  return (
    <SiteShell>
      <article className="mx-auto max-w-4xl px-6 py-16 md:px-12 lg:py-24">
        <p className="text-xs uppercase tracking-[.18em] text-[#6b49a3]">
          Legal · Terms of Service
        </p>
        <h1 className="mt-4 text-4xl font-medium tracking-[-.04em] md:text-5xl">
          Terms of{" "}
          <span className="font-serif italic text-[#7952d8]">Service</span>
        </h1>
        <p className="mt-4 text-xs text-[#67646c]">
          Last updated: December 18, 2026 · {SITE_NAME}, {SITE_LOCATION}
        </p>

        <div className="mt-10 space-y-8 text-sm leading-7 text-[#4c4654]">
          <section>
            <h2 className="text-xl font-medium text-[#25242a]">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2">
              By accessing {SITE_URL}, you agree to these Terms of Service and
              applicable laws. If you do not agree, please discontinue use of
              this website.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-[#25242a]">
              2. Services & Project Agreements
            </h2>
            <p className="mt-2">
              Descriptions of services (Website Development, E-commerce
              Development, UI/UX Design, Web Applications, Custom Software,
              Mobile App Development, Digital Marketing, and Website
              Maintenance) on this website are informational. Specific project
              timelines, deliverables, pricing, and intellectual property
              ownership are governed by individual written client agreements.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-[#25242a]">
              3. Intellectual Property
            </h2>
            <p className="mt-2">
              The Quinova name, brand marks, visual design, and site content
              belong to {SITE_NAME} unless otherwise stated. You may not copy,
              reproduce, or redistribute site materials for commercial purposes
              without prior written consent.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-[#25242a]">
              4. Limitation of Liability
            </h2>
            <p className="mt-2">
              This website is provided on an “as is” basis without warranties of
              uninterrupted availability. {SITE_NAME} is not liable for indirect
              or consequential damages arising from use of this website.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-[#25242a]">
              5. Governing Law & Contact
            </h2>
            <p className="mt-2">
              These terms are governed by the laws of India, with jurisdiction
              in Lucknow, Uttar Pradesh. Questions may be sent to{" "}
              <a
                href={`mailto:${SITE_EMAIL}`}
                className="text-[#7952d8] underline underline-offset-2"
              >
                {SITE_EMAIL}
              </a>
              .
            </p>
          </section>

          <div className="border-t border-[#ddd5e6] pt-6">
            <Link
              href="/"
              className="text-sm font-medium text-[#7952d8] hover:underline"
            >
              ← Back to {SITE_NAME}
            </Link>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
