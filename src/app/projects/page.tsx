import type { Metadata } from "next";
import SelectedExplorations from "@/components/SelectedExplorations";
import SiteShell from "@/components/SiteShell";
import { SITE_NAME, SITE_URL } from "@/lib/site-data";
import { getProjectsStructuredData } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Projects — Selected Explorations",
  description:
    "Explore selected web development, e-commerce, and digital branding projects crafted by Quinova IT Solutions, including SR Artémore, Singh Medicals, Snifora, and Vendrax.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/projects`,
    siteName: SITE_NAME,
    title: `Selected Explorations & Projects | ${SITE_NAME}`,
    description:
      "Explore selected web development, e-commerce, and digital branding projects crafted by Quinova IT Solutions.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — Selected Explorations`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Selected Explorations & Projects | ${SITE_NAME}`,
    description:
      "Explore selected web development, e-commerce, and digital branding projects crafted by Quinova IT Solutions.",
    images: ["/og-image.png"],
  },
};

export default function ProjectsPage() {
  const structuredData = getProjectsStructuredData();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteShell>
        <SelectedExplorations headingTag="h1" showFilters />
      </SiteShell>
    </>
  );
}
