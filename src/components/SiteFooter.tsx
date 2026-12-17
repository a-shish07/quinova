"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics";
import {
  SITE_EMAIL,
  SITE_LOCATION,
  SITE_MAPS_URL,
  SITE_NAME,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_HREF,
  SITE_WHATSAPP_URL,
} from "@/lib/site-data";
import { Arrow, Reveal, useContactModal } from "./ui/Primitives";

export default function SiteFooter() {
  const { openContact } = useContactModal();
  const linkClass =
    "min-h-11 inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300";

  return (
    <footer className="relative overflow-hidden bg-[#25202e] px-6 pb-24 pt-16 text-[#efecf4] md:px-12 md:pb-20 lg:px-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-60 left-1/2 h-[550px] w-[850px] -translate-x-1/2 rounded-[50%] bg-[#7952d8]/25 blur-[100px] motion-safe:animate-[breathe_10s_ease-in-out_infinite]"
      />
      <div className="relative mx-auto max-w-[1280px]">
        <div className="grid gap-10 border-b border-[#51445f] pb-10 md:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-xs uppercase tracking-[.2em] text-[#d1b8ec]">
              End of the page. Start of something.
            </p>
            <h2 className="mt-5 text-3xl leading-tight tracking-tight md:text-4xl">
              The next extraordinary thing
              <br />
              could start with{" "}
              <a
                href={`mailto:${SITE_EMAIL}`}
                onClick={() => trackEvent("email_click", { location: "footer_cta" })}
                className="group relative inline-block min-h-11 font-serif text-4xl italic text-[#d1b1ff] focus-visible:ring-2 focus-visible:ring-violet-300"
              >
                a hello.
                <span className="absolute bottom-0 left-0 h-px w-full origin-left bg-[#b699dc] transition-transform duration-300 group-hover:scale-x-75" />
              </a>
            </h2>
            <address className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs not-italic text-slate-300">
              <span>{SITE_NAME}</span>
              <a
                href={SITE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#6f5d84] underline-offset-4 hover:text-[#d1b8ec]"
              >
                {SITE_LOCATION}
              </a>
              <a
                href={SITE_PHONE_HREF}
                onClick={() => trackEvent("phone_click", { location: "footer" })}
                className="underline decoration-[#6f5d84] underline-offset-4 hover:text-[#d1b8ec]"
              >
                {SITE_PHONE_DISPLAY}
              </a>
              <a
                href={SITE_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { location: "footer" })}
                className="underline decoration-[#6f5d84] underline-offset-4 hover:text-[#d1b8ec]"
              >
                WhatsApp
              </a>
              <a
                href={`mailto:${SITE_EMAIL}`}
                onClick={() => trackEvent("email_click", { location: "footer_nap" })}
                className="underline decoration-[#6f5d84] underline-offset-4 hover:text-[#d1b8ec]"
              >
                {SITE_EMAIL}
              </a>
            </address>
          </div>
          <div className="flex flex-wrap justify-between gap-8 md:pl-10">
            <nav
              aria-label="Footer navigation"
              className="grid grid-cols-2 gap-x-10 gap-y-1 text-sm"
            >
              <Link
                href="/#about"
                className={`${linkClass} group justify-between gap-3 text-slate-300 transition-colors hover:text-[#d1b8ec]`}
              >
                The studio
                <span className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                  ↗
                </span>
              </Link>
              <Link
                href="/#services"
                className={`${linkClass} group justify-between gap-3 text-slate-300 transition-colors hover:text-[#d1b8ec]`}
              >
                Our capabilities
                <span className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                  ↗
                </span>
              </Link>
              <Link
                href="/projects"
                className={`${linkClass} group justify-between gap-3 text-slate-300 transition-colors hover:text-[#d1b8ec]`}
              >
                Selected work
                <span className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                  ↗
                </span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  trackEvent("cta_click", { location: "footer_say_hello" });
                  openContact();
                }}
                className={`${linkClass} group justify-between gap-3 text-slate-300 transition-colors hover:text-[#d1b8ec]`}
              >
                Say hello
                <span className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                  ↗
                </span>
              </button>
            </nav>
            <button
              type="button"
              onClick={() => {
                trackEvent("cta_click", { location: "footer_circle" });
                openContact();
              }}
              aria-label="Start something extraordinary"
              className="group flex h-24 w-24 items-center justify-center rounded-full border border-[#8d70aa] bg-[#3c2d4d] text-[#dac3f8] transition-all duration-500 hover:rotate-45 hover:bg-[#7952d8] focus-visible:ring-2 focus-visible:ring-violet-300"
            >
              <Arrow diagonal className="h-9 w-9" />
            </button>
          </div>
        </div>
        <Reveal className="relative py-10">
          <span className="mb-3 block text-xs uppercase tracking-[.25em] text-[#cbb8dd]">
            Independent minds. Infinite possibility.
          </span>
          <a
            href="#"
            aria-label="quinova back to top"
            className="group flex items-center justify-between text-[clamp(56px,17vw,245px)] font-medium leading-[.95] tracking-[-.075em] focus-visible:ring-2 focus-visible:ring-violet-300"
          >
            <span className="inline-flex">
              {"quinova".split("").map((letter, i) => (
                <span
                  key={i}
                  className="inline-block origin-bottom transition-all duration-500 hover:-translate-y-5 hover:rotate-[-8deg] hover:text-[#c8a5ff] motion-safe:animate-[letter-drift_7s_ease-in-out_infinite]"
                  style={{ animationDelay: `${i * -0.3}s` }}
                >
                  {letter}
                </span>
              ))}
            </span>
            <span
              aria-hidden="true"
              className="ml-2 inline-block text-[.7em] text-[#bca0ff] motion-safe:animate-[spin_35s_linear_infinite]"
            >
              ✳
            </span>
          </a>
          <div className="mt-8 h-px w-full bg-gradient-to-r from-[#80619d] via-[#c5a6ee] to-[#80619d]" />
        </Reveal>
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-300">
          <span suppressHydrationWarning>
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </span>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/privacy"
              className="inline-flex min-h-11 items-center hover:text-[#d1b8ec] focus-visible:ring-2 focus-visible:ring-violet-300"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="inline-flex min-h-11 items-center hover:text-[#d1b8ec] focus-visible:ring-2 focus-visible:ring-violet-300"
            >
              Terms of Service
            </Link>
          </div>
          <a
            href="#"
            className="inline-flex min-h-11 items-center gap-3 focus-visible:ring-2 focus-visible:ring-violet-300"
          >
            Back to the possibilities ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
