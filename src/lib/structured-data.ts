import type { ProjectItem } from "./site-data";
import {
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_GEO,
  SITE_MAPS_URL,
  SITE_NAME,
  SITE_SHORT_NAME,
  SITE_URL,
  catalogServices,
  faqs,
  projects,
} from "./site-data";

export function getHomeStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: SITE_SHORT_NAME,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo.png`,
          width: 1024,
          height: 1024,
        },
        image: `${SITE_URL}/og-image.png`,
        email: SITE_EMAIL,
        telephone: "+91-63896-00624",
        description: SITE_DESCRIPTION,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lucknow",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            email: SITE_EMAIL,
            telephone: "+91-63896-00624",
            areaServed: ["IN", "Worldwide"],
            availableLanguage: ["English", "Hindi"],
          },
        ],
        knowsAbout: [
          "Website Development",
          "E-commerce Development",
          "UI/UX Design",
          "Web Applications",
          "Custom Software",
          "Mobile App Development",
          "Digital Marketing",
          "Website Maintenance",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#localbusiness`,
        name: SITE_NAME,
        url: SITE_URL,
        image: `${SITE_URL}/og-image.png`,
        email: SITE_EMAIL,
        telephone: "+91-63896-00624",
        description: SITE_DESCRIPTION,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lucknow",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: SITE_GEO.latitude,
          longitude: SITE_GEO.longitude,
        },
        hasMap: SITE_MAPS_URL,
        areaServed: [
          { "@type": "City", name: "Lucknow" },
          { "@type": "State", name: "Uttar Pradesh" },
          { "@type": "Country", name: "India" },
        ],
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Quinova IT Solutions Services",
          itemListElement: catalogServices.map((s, idx) => ({
            "@type": "Offer",
            position: idx + 1,
            itemOffered: {
              "@type": "Service",
              name: s.name,
              description: s.description,
              provider: { "@id": `${SITE_URL}/#organization` },
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: "en",
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: `${SITE_NAME} — Creative Technology Studio in Lucknow, India`,
        description: SITE_DESCRIPTION,
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: "en",
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export function getProjectsStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/projects#webpage`,
        url: `${SITE_URL}/projects`,
        name: `Selected Explorations & Projects | ${SITE_NAME}`,
        description:
          "Explore selected web development, e-commerce, and digital branding projects crafted by Quinova IT Solutions, including SR Artémore, Singh Medicals, Snifora, and Vendrax.",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${SITE_URL}/projects`,
          },
        ],
      },
      {
        "@type": "ItemList",
        name: "Selected Explorations by Quinova IT Solutions",
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${SITE_URL}/projects/${project.slug}`,
          item: {
            "@type": "CreativeWork",
            name: project.name,
            description: project.whatWasBuilt,
            genre: project.type,
            image: `${SITE_URL}${project.image}`,
            url: `${SITE_URL}/projects/${project.slug}`,
            creator: {
              "@id": `${SITE_URL}/#organization`,
            },
          },
        })),
      },
    ],
  };
}

export function getProjectCaseStudyStructuredData(project: ProjectItem) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/projects/${project.slug}#webpage`,
        url: `${SITE_URL}/projects/${project.slug}`,
        name: `${project.name} Case Study | ${SITE_NAME}`,
        description: project.whatWasBuilt,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${SITE_URL}/projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.name,
            item: `${SITE_URL}/projects/${project.slug}`,
          },
        ],
      },
      {
        "@type": "CreativeWork",
        name: project.name,
        headline: `${project.name} — ${project.type}`,
        description: project.whatWasBuilt,
        genre: project.type,
        keywords: project.technologies.join(", "),
        image: `${SITE_URL}${project.image}`,
        url: `${SITE_URL}/projects/${project.slug}`,
        creator: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };
}
