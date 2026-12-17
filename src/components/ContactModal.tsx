"use client";

import { useEffect } from "react";
import { SITE_LOCATION } from "@/lib/site-data";
import ContactForm from "./ContactForm";
import { useContactModal } from "./ui/Primitives";

export default function ContactModal() {
  const { isOpen, defaultService, closeContact } = useContactModal();

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        closeContact();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeContact]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#25202e]/60 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeContact();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-[#d9d0e5] bg-[#f8f7f3] p-6 shadow-2xl md:p-8">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="flex items-center gap-2 text-xs uppercase tracking-[.18em] text-[#6b49a3]">
              <span className="h-2 w-2 rounded-full bg-[#7952d8]" /> Let’s talk
              · {SITE_LOCATION}
            </p>
            <h2
              id="contact-modal-title"
              className="mt-2 text-3xl font-medium tracking-tight text-[#25242a] md:text-4xl"
            >
              Have a bold idea?{" "}
              <span className="font-serif italic text-[#7952d8]">
                Let’s make it real.
              </span>
            </h2>
          </div>
          <button
            type="button"
            onClick={closeContact}
            aria-label="Close contact form"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#cbbadd] text-sm text-[#25242a] transition-colors hover:bg-[#eee7f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
          >
            ✕
          </button>
        </div>

        <ContactForm compact defaultService={defaultService} />
      </div>
    </div>
  );
}
