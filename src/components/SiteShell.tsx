"use client";

import dynamic from "next/dynamic";
import { useCallback, useMemo, useState } from "react";
import type { ReactNode } from "react";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import { ContactModalContext, MotionContext } from "./ui/Primitives";

const ContactModal = dynamic(() => import("./ContactModal"), { ssr: false });

export default function SiteShell({ children }: { children: ReactNode }) {
  const [motion, setMotion] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [defaultService, setDefaultService] = useState("");

  const openContact = useCallback((service = "") => {
    setDefaultService(service);
    setModalOpen(true);
  }, []);

  const closeContact = useCallback(() => {
    setModalOpen(false);
  }, []);

  const contactContextValue = useMemo(
    () => ({
      isOpen: modalOpen,
      defaultService,
      openContact,
      closeContact,
    }),
    [modalOpen, defaultService, openContact, closeContact],
  );

  return (
    <MotionContext.Provider value={motion}>
      <ContactModalContext.Provider value={contactContextValue}>
        <div
          className={`overflow-x-hidden bg-[#f8f7f3] font-sans text-[#25242a] selection:bg-[#d9cdfa] ${motion ? "" : "[&_*]:!animate-none [&_*]:!transition-none"}`}
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#7952d8] focus:px-4 focus:py-2 focus:text-xs focus:text-white focus:shadow-lg"
          >
            Skip to main content
          </a>

          <button
            type="button"
            onClick={() => setMotion(!motion)}
            aria-pressed={!motion}
            className="fixed bottom-4 right-4 z-40 min-h-11 rounded-full border border-[#c7b7df] bg-[#f8f7f3]/95 px-4 text-xs text-[#513a75] shadow-lg backdrop-blur focus-visible:ring-2 focus-visible:ring-violet-600"
          >
            {motion ? "Ⅱ Pause motion" : "▷ Enable motion"}
          </button>

          <SiteHeader />

          <main id="main-content">{children}</main>

          <SiteFooter />
          {modalOpen && <ContactModal />}
        </div>
      </ContactModalContext.Provider>
    </MotionContext.Provider>
  );
}
