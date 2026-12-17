"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import LogoIcon from "./LogoIcon";
import { Arrow, useContactModal } from "./ui/Primitives";

export default function SiteHeader() {
  const [menu, setMenu] = useState(false);
  const pathname = usePathname();
  const { openContact } = useContactModal();

  const linkClass =
    "min-h-11 inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600";

  return (
    <header className="relative z-20 mx-auto flex max-w-[1440px] items-center justify-between px-4 py-5 md:px-12 lg:px-20">
      <Link href="/" className={`${linkClass} gap-0`}>
        <div className="flex h-14 w-12 items-center justify-start">
          <LogoIcon
            width={40}
            height={40}
            className="text-black"
            aria-hidden="true"
          />
        </div>

        <div className="flex min-h-[46px] flex-col justify-center leading-none">
          <span className="text-[27px] font-bold tracking-[0.5px] text-black">
            QUINOVA
          </span>
          <span className="mt-[3px] text-[10px] font-medium tracking-[3.5px] text-[#7852dc]">
            IT SOLUTIONS
          </span>
        </div>
        <span className="sr-only"> — Home</span>
      </Link>

      <nav
        aria-label="Main navigation"
        className="hidden items-center gap-8 text-sm md:flex"
      >
        <Link
          className={`${linkClass} transition-colors hover:text-violet-700`}
          href="/#about"
        >
          About
        </Link>
        <Link
          className={`${linkClass} transition-colors hover:text-violet-700`}
          href="/#services"
        >
          Services
        </Link>
        <Link
          className={`${linkClass} transition-colors hover:text-violet-700 ${
            pathname?.startsWith("/projects") ? "font-medium text-[#7952d8]" : ""
          }`}
          href="/projects"
        >
          Our work
        </Link>
        <Link
          className={`${linkClass} transition-colors hover:text-violet-700`}
          href="/#testimonials"
        >
          Testimonials
        </Link>
      </nav>

      <button
        type="button"
        onClick={() => {
          trackEvent("cta_click", { location: "navbar_desktop" });
          openContact();
        }}
        className={`${linkClass} hidden gap-2 rounded-full border border-[#bebbc5] px-2 text-sm transition-colors hover:border-[#7952d8] hover:text-[#7952d8] md:flex md:gap-7 md:px-5`}
      >
        Let’s talk <Arrow diagonal />
      </button>

      <button
        type="button"
        aria-expanded={menu}
        onClick={() => setMenu(!menu)}
        className={`${linkClass} px-3 text-sm md:hidden`}
      >
        {menu ? "Close −" : "Menu +"}
        <span className="sr-only"> navigation</span>
      </button>

      {menu && (
        <nav
          className="absolute left-0 right-0 top-full flex flex-col border-b border-black/10 bg-[#f8f7f3] p-6 shadow-lg md:hidden"
          aria-label="Mobile navigation"
        >
          <Link
            className={linkClass}
            href="/#about"
            onClick={() => setMenu(false)}
          >
            About
          </Link>
          <Link
            className={linkClass}
            href="/#services"
            onClick={() => setMenu(false)}
          >
            Services
          </Link>
          <Link
            className={linkClass}
            href="/projects"
            onClick={() => setMenu(false)}
          >
            Work
          </Link>
          <Link
            className={linkClass}
            href="/#testimonials"
            onClick={() => setMenu(false)}
          >
            Testimonials
          </Link>
          <button
            type="button"
            className={`${linkClass} text-left font-medium text-[#7952d8]`}
            onClick={() => {
              setMenu(false);
              trackEvent("cta_click", { location: "navbar_mobile" });
              openContact();
            }}
          >
            Let’s talk ↗
          </button>
        </nav>
      )}
    </header>
  );
}
