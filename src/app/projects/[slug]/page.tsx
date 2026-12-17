import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import { Arrow } from "@/components/ui/Primitives";
import { SITE_NAME, SITE_URL, projects } from "@/lib/site-data";
import { getProjectCaseStudyStructuredData } from "@/lib/structured-data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.name} — Case Study`,
    description: `${project.name} (${project.type}): ${project.whatWasBuilt}`,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      type: "article",
      url: `${SITE_URL}/projects/${project.slug}`,
      siteName: SITE_NAME,
      title: `${project.name} Case Study | ${SITE_NAME}`,
      description: project.whatWasBuilt,
      images: [
        {
          url: project.image,
          width: project.width,
          height: project.height,
          alt: `${project.name} — ${project.type}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} Case Study | ${SITE_NAME}`,
      description: project.whatWasBuilt,
      images: [project.image],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    notFound();
  }

  const structuredData = getProjectCaseStudyStructuredData(project);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteShell>
        <article className="mx-auto max-w-[1440px] px-6 py-16 md:px-12 lg:px-20 lg:py-24">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#67646c]"
          >
            <Link href="/" className="hover:text-[#7952d8]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/projects" className="hover:text-[#7952d8]">
              Projects
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-[#25242a]">{project.name}</span>
          </nav>

          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[.18em] text-[#6b49a3]">
                {project.category} · {project.type}
              </p>
              <h1 className="mt-4 text-4xl font-medium tracking-[-.04em] md:text-6xl">
                {project.name}
              </h1>
            </div>
            <Link
              href="/projects"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#d8d4dd] px-5 text-xs transition-colors hover:bg-[#eee8f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
            >
              ← All projects
            </Link>
          </div>

          <div
            className={`mt-10 flex items-center justify-center overflow-hidden rounded-[24px] p-6 md:p-14 ${project.color}`}
          >
            <Image
              src={project.image}
              alt={`${project.name} — ${project.type} storefront preview`}
              width={project.width}
              height={project.height}
              priority
              sizes="(max-width: 768px) 92vw, 1100px"
              className="h-auto w-full max-w-4xl rounded-xl object-contain shadow-2xl"
            />
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            <div className="rounded-[24px] border border-[#ddd5e6] bg-[#fcfaf6] p-7">
              <h2 className="text-xs uppercase tracking-[.18em] text-[#6b49a3]">
                01 / Client Problem
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#4c4654]">
                {project.problem}
              </p>
            </div>
            <div className="rounded-[24px] border border-[#ddd5e6] bg-[#fcfaf6] p-7">
              <h2 className="text-xs uppercase tracking-[.18em] text-[#6b49a3]">
                02 / What Was Built
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#4c4654]">
                {project.whatWasBuilt}
              </p>
            </div>
            <div className="rounded-[24px] border border-[#ddd5e6] bg-[#fcfaf6] p-7">
              <h2 className="text-xs uppercase tracking-[.18em] text-[#6b49a3]">
                03 / Technologies & Outcome
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#d5cddd] px-3 py-1.5 text-xs text-[#513a75]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-xs leading-6 text-[#67646c]">
                <strong className="font-medium text-[#25242a]">Outcome: </strong>
                {project.outcomeNote}
              </p>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-[24px] bg-[#eee9f5] p-7 md:p-10">
            <div>
              <h2 className="text-2xl font-medium tracking-tight md:text-3xl">
                Planning a project like{" "}
                <span className="font-serif italic text-[#7952d8]">
                  {project.name}?
                </span>
              </h2>
              <p className="mt-2 text-sm text-[#655c70]">
                Tell us about your goals and we’ll share a clear plan and
                estimate.
              </p>
            </div>
            <Link
              href="/#contact"
              className="inline-flex min-h-11 items-center gap-3 rounded-full bg-[#7952d8] px-6 text-sm text-white transition-colors hover:bg-[#6039b9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
            >
              Start a conversation <Arrow diagonal className="h-4 w-4" />
            </Link>
          </div>
        </article>
      </SiteShell>
    </>
  );
}
