import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import { Arrow } from "@/components/ui/Primitives";
import { SITE_EMAIL, SITE_PHONE_DISPLAY, SITE_PHONE_HREF } from "@/lib/site-data";

export default function NotFound() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 lg:px-20 lg:py-32">
        <p className="mb-6 flex items-center gap-2 text-xs uppercase tracking-[.18em] text-[#6b49a3]">
          <span className="h-2 w-2 rounded-full bg-[#7952d8]" /> 404 / Page not
          found
        </p>
        <h1 className="max-w-3xl text-5xl font-medium leading-[1.05] tracking-[-.05em] md:text-7xl">
          This page drifted{" "}
          <span className="font-serif italic text-[#7952d8]">
            off the orbit.
          </span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-[#67646c]">
          The page you’re looking for may have moved or doesn’t exist. Explore
          our services, review our selected projects, or get in touch with
          Quinova IT Solutions directly.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-4 rounded-full bg-[#7952d8] px-6 py-3 text-sm text-white transition-colors hover:bg-[#6039b9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
          >
            Back to home <Arrow diagonal className="h-4 w-4" />
          </Link>
          <Link
            href="/#services"
            className="inline-flex min-h-11 items-center rounded-full border border-[#cbbadd] px-6 py-3 text-sm text-[#513a75] transition-colors hover:bg-[#eee7f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
          >
            Explore services
          </Link>
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center rounded-full border border-[#cbbadd] px-6 py-3 text-sm text-[#513a75] transition-colors hover:bg-[#eee7f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
          >
            Selected projects
          </Link>
          <Link
            href="/#contact"
            className="inline-flex min-h-11 items-center rounded-full border border-[#cbbadd] px-6 py-3 text-sm text-[#513a75] transition-colors hover:bg-[#eee7f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
          >
            Contact us
          </Link>
        </div>
        <p className="mt-10 text-xs text-[#67646c]">
          Need immediate help? Email{" "}
          <a
            href={`mailto:${SITE_EMAIL}`}
            className="underline decoration-[#9e8ab8] underline-offset-4"
          >
            {SITE_EMAIL}
          </a>{" "}
          or call{" "}
          <a
            href={SITE_PHONE_HREF}
            className="underline decoration-[#9e8ab8] underline-offset-4"
          >
            {SITE_PHONE_DISPLAY}
          </a>
          .
        </p>
      </section>
    </SiteShell>
  );
}
