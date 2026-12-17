"use client";

import Link from "next/link";
import { useEffect } from "react";
import { SITE_EMAIL } from "@/lib/site-data";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log sanitized reference without exposing internal details in UI
    console.error("Application error boundary triggered", {
      digest: error.digest,
    });
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f8f7f3] px-6 py-24 text-center font-sans text-[#25242a]">
      <p className="text-xs uppercase tracking-[.18em] text-[#6b49a3]">
        Unexpected interruption
      </p>
      <h1 className="mt-4 text-4xl font-medium tracking-tight md:text-5xl">
        Something went{" "}
        <span className="font-serif italic text-[#7952d8]">slightly wrong.</span>
      </h1>
      <p className="mt-4 max-w-md text-sm leading-6 text-[#67646c]">
        Please try refreshing this view. If the issue continues, reach us at{" "}
        <a href={`mailto:${SITE_EMAIL}`} className="underline">
          {SITE_EMAIL}
        </a>
        .
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="min-h-11 rounded-full bg-[#7952d8] px-6 text-sm text-white hover:bg-[#6039b9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
        >
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-full border border-[#cbbadd] px-6 text-sm text-[#513a75] hover:bg-[#eee7f5]"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
