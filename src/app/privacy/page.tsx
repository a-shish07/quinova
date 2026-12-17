import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import {
  SITE_EMAIL,
  SITE_LOCATION,
  SITE_NAME,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_HREF,
  SITE_URL,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_NAME} (${SITE_LOCATION}) explaining how project inquiry data is collected, used, and protected.`,
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <SiteShell>
      <article className="mx-auto max-w-4xl px-6 py-16 md:px-12 lg:py-24">
        <p className="text-xs uppercase tracking-[.18em] text-[#6b49a3]">
          Legal · Privacy Policy
        </p>
        <h1 className="mt-4 text-4xl font-medium tracking-[-.04em] md:text-5xl">
          Privacy{" "}
          <span className="font-serif italic text-[#7952d8]">Policy</span>
        </h1>
        <p className="mt-4 text-xs text-[#67646c]">
          Last updated: December 18, 2026 · {SITE_NAME}, {SITE_LOCATION}
        </p>

        <div className="mt-10 space-y-8 text-sm leading-7 text-[#4c4654]">
          <section>
            <h2 className="text-xl font-medium text-[#25242a]">
              1. Who We Are
            </h2>
            <p className="mt-2">
              This website ({SITE_URL}) is operated by {SITE_NAME}, based in{" "}
              {SITE_LOCATION}. For privacy questions or data requests, contact{" "}
              <a
                href={`mailto:${SITE_EMAIL}`}
                className="text-[#7952d8] underline underline-offset-2"
              >
                {SITE_EMAIL}
              </a>{" "}
              or{" "}
              <a
                href={SITE_PHONE_HREF}
                className="text-[#7952d8] underline underline-offset-2"
              >
                {SITE_PHONE_DISPLAY}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-[#25242a]">
              2. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit a project inquiry through our website or navbar
              contact form, we collect the information you provide: your name,
              email address, optional phone number, selected service category,
              and project brief. A draft copy may also be stored locally in
              your browser’s <code>localStorage</code> so your input is not
              lost.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-[#25242a]">
              3. How We Use Your Information
            </h2>
            <p className="mt-2">
              We process inquiry details solely to review your project request,
              prepare an estimate or proposal, and communicate with you about
              your inquiry. We do not sell or rent your personal data to third
              parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-[#25242a]">
              4. Analytics & Cookies
            </h2>
            <p className="mt-2">
              Non-essential analytics scripts (if enabled by configuration) are
              loaded only after you explicitly accept analytics consent. You can
              clear your consent preference anytime via your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium text-[#25242a]">
              5. Your Rights (India DPDP Act, 2023)
            </h2>
            <p className="mt-2">
              In line with applicable data protection principles including
              India’s Digital Personal Data Protection Act, 2023 (DPDP Act),
              you may request access to, correction of, or deletion of personal
              data you shared with us by emailing{" "}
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
