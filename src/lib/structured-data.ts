import {
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_NAME,
  SITE_SHORT_NAME,
  SITE_URL,
  projects,
  services,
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
        description: SITE_DESCRIPTION,
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            email: SITE_EMAIL,
            availableLanguage: ["English"],
          },
        ],
        knowsAbout: [
          "Web Development",
          "E-commerce Development",
          "UI/UX Design",
          "Mobile App Development",
          "AI Integration and Automation",
          "Digital Branding",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: SITE_NAME,
        url: SITE_URL,
        image: `${SITE_URL}/og-image.png`,
        email: SITE_EMAIL,
        description: SITE_DESCRIPTION,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        areaServed: "Worldwide",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Digital Studio Capabilities",
          itemListElement: services.map((s, idx) => ({
            "@type": "Offer",
            position: idx + 1,
            itemOffered: {
              "@type": "Service",
              name: s.title,
              description: s.text,
              serviceType: s.tags,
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
        name: `${SITE_NAME} — Creative Technology Studio`,
        description: SITE_DESCRIPTION,
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: "en",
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
          "Explore Quinova IT Solutions’ featured web development, e-commerce, and digital branding projects including SR Artémore, Singh Medicals, Snifora, and Vendrax.",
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
        name: "Selected Explorations by Quinova",
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.name,
            description: project.description,
            genre: project.type,
            image: `${SITE_URL}${project.image}`,
            creator: {
              "@id": `${SITE_URL}/#organization`,
            },
          },
        })),
      },
    ],
  };
}
