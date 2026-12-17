"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { projects } from "@/lib/site-data";
import { Arrow, Reveal, Tilt, useContactModal } from "./ui/Primitives";

interface SelectedExplorationsProps {
  headingTag?: "h1" | "h2";
  showFilters?: boolean;
  showViewAllLink?: boolean;
}

const FILTER_OPTIONS = ["All work", "Development", "Branding"] as const;

export default function SelectedExplorations({
  headingTag = "h2",
  showFilters = false,
  showViewAllLink = false,
}: SelectedExplorationsProps) {
  const [filter, setFilter] = useState<(typeof FILTER_OPTIONS)[number]>("All work");
  const [selected, setSelected] = useState<number | null>(null);
  const { openContact } = useContactModal();

  const Heading = headingTag;
  const visibleProjects = projects.filter(
    (p) => filter === "All work" || p.category === filter,
  );

  return (
    <section
      id="work"
      className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 lg:px-20"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-7">
        <div>
          <p className="mb-5 text-xs uppercase tracking-[.18em]">
            03 / Selected explorations
          </p>
          <Heading className="text-4xl font-medium tracking-[-.04em] md:text-5xl">
            Less ordinary.
            <br />
            <span className="font-serif italic text-[#7952d8]">
              More extraordinary.
            </span>
          </Heading>
        </div>

        {showFilters ? (
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter projects"
          >
            {FILTER_OPTIONS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setFilter(t);
                  setSelected(null);
                }}
                aria-pressed={filter === t}
                className={`min-h-11 rounded-full border px-4 text-xs transition-colors focus-visible:ring-2 focus-visible:ring-violet-600 ${
                  filter === t
                    ? "border-[#29262f] bg-[#29262f] text-white"
                    : "border-[#d8d4dd] hover:bg-[#eee8f5]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        ) : showViewAllLink ? (
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#d8d4dd] px-4 text-xs transition-colors hover:bg-[#eee8f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
          >
            View all projects <Arrow diagonal className="h-4 w-4" />
          </Link>
        ) : null}
      </div>

      <div className="grid items-start gap-x-10 gap-y-14 md:grid-cols-2">
        {visibleProjects.map((p, i) => (
          <Reveal
            key={p.slug}
            className={`min-w-0 ${filter === "All work" && i % 2 ? "md:mt-24" : ""}`}
          >
            <article className="group">
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-6 top-5 z-10 text-xs uppercase tracking-[.15em]"
                >
                  Website / 0{i + 1}
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-6 top-5 z-10 text-xs"
                >
                  © QUINOVA
                </span>
                <button
                  type="button"
                  onClick={() => setSelected(selected === i ? null : i)}
                  aria-expanded={selected === i}
                  aria-label={`Explore ${p.name} concept`}
                  className={`relative flex h-[360px] w-full items-center justify-center overflow-hidden rounded-[24px] focus-visible:ring-2 focus-visible:ring-violet-600 md:h-[430px] ${p.color}`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute h-72 w-72 rounded-full border border-black/10 transition-transform duration-1000 group-hover:scale-150"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute h-96 w-96 rounded-full border border-dashed border-black/10 motion-safe:animate-[spin_70s_linear_infinite]"
                  />
                  <Tilt className="relative flex w-full items-center justify-center">
                    <div
                      className="flex w-full items-center justify-center motion-safe:animate-[levitate_8s_ease-in-out_infinite]"
                      style={{ animationDelay: `${i * -2}s` }}
                    >
                      <Image
                        src={p.image}
                        alt={`${p.name} — ${p.type} website screenshot`}
                        width={p.width}
                        height={p.height}
                        priority={showFilters && i < 2}
                        sizes="(max-width: 768px) 90vw, 42vw"
                        className="relative z-[2] h-[85%] w-[90%] rounded-xl object-contain shadow-2xl transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                  </Tilt>
                  <span className="absolute bottom-5 right-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#f8f7f3] text-xs transition-all duration-500 group-hover:rotate-[-15deg] group-hover:bg-[#7952d8] group-hover:text-white">
                    Explore <span aria-hidden="true">↗</span>
                  </span>
                </button>
              </div>
              <div className="mt-5 flex items-start gap-4">
                <span className="pt-1 font-serif text-3xl italic text-[#7952d8]">
                  0{i + 1}
                </span>
                <div className="flex-1">
                  <h3 className="text-2xl font-medium tracking-tight">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#716a76]">{p.type}</p>
                </div>
                <span className="rounded-full border border-[#d5cddd] px-3 py-2 text-xs">
                  {p.category}
                </span>
              </div>
              {selected === i && (
                <div className="mt-5 rounded-2xl bg-[#eee9f5] p-6 text-sm leading-7 motion-safe:animate-[arrive_500ms_ease-out_both]">
                  <span className="mb-2 block text-xs uppercase tracking-wider text-[#6b49a3]">
                    Behind the concept
                  </span>
                  <p>{p.whatWasBuilt}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => {
                        trackEvent("cta_click", {
                          location: `project_${p.slug}`,
                        });
                        openContact(
                          p.category === "Branding"
                            ? "Digital Marketing"
                            : "E-commerce Development",
                        );
                      }}
                      className="flex min-h-11 items-center gap-3 font-medium text-[#6740b2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
                    >
                      Build something like this <Arrow />
                    </button>
                    <Link
                      href={`/projects/${p.slug}`}
                      className="inline-flex min-h-11 items-center text-xs font-medium text-[#513a75] underline decoration-[#bfb3cf] underline-offset-4 hover:text-[#7952d8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
                    >
                      Read case study ↗
                    </Link>
                  </div>
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>

      <p className="mt-8 text-xs text-[#716a76]">
        A glimpse of what’s possible. Featured projects are live and are
        working.
      </p>
    </section>
  );
}
