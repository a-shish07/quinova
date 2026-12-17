export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://quinova-portfolio.vercel.app";

export const SITE_NAME = "Quinova IT Solutions";
export const SITE_SHORT_NAME = "Quinova";
export const SITE_EMAIL = "solutions@quinova.tech";
export const SITE_PHONE_DISPLAY = "+91 63896 00624";
export const SITE_PHONE_HREF = "tel:+916389600624";
export const SITE_WHATSAPP_URL =
  "https://wa.me/916389600624?text=Hello%20Quinova%20IT%20Solutions%2C%20I%20would%20like%20to%20discuss%20a%20project.";
export const SITE_LOCATION = "Lucknow, Uttar Pradesh, India";
export const SITE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Lucknow%2C+Uttar+Pradesh%2C+India";
export const SITE_GEO = {
  latitude: 26.8467,
  longitude: 80.9462,
} as const;

export const SITE_DESCRIPTION =
  "Quinova IT Solutions is a creative technology studio in Lucknow, Uttar Pradesh, India building websites, e-commerce platforms, UI/UX design, web applications, custom software, mobile apps, digital marketing, and website maintenance.";

export interface ProjectItem {
  slug: string;
  name: string;
  image: string;
  width: number;
  height: number;
  type: string;
  category: "Development" | "Branding";
  color: string;
  description: string;
  problem: string;
  whatWasBuilt: string;
  technologies: string[];
  outcomeNote: string;
}

export const projects: ProjectItem[] = [
  {
    slug: "sr-artemore",
    name: "SR Artémore",
    image: "/sr-artemore.webp",
    width: 1400,
    height: 632,
    type: "Fashion & Beauty · E-commerce",
    category: "Development",
    color: "bg-[#e5e1f4]",
    description: "Developed a modern fashion and beauty e-commerce platform...",
    problem:
      "The brand needed a refined digital storefront capable of presenting fashion and beauty collections with intuitive product discovery across mobile and desktop devices.",
    whatWasBuilt:
      "Designed and developed a modern fashion and beauty e-commerce storefront featuring structured category browsing, responsive product presentation, and streamlined checkout flows.",
    technologies: ["Web Development", "E-commerce Architecture", "Responsive UI"],
    outcomeNote:
      "Platform is live and operating; verified client traffic and conversion metrics can be added once supplied by the client.",
  },
  {
    slug: "singh-medicals",
    name: "Singh Medicals",
    image: "/singh-medicals.webp",
    width: 1400,
    height: 626,
    type: "Medical · E-commerce",
    category: "Development",
    color: "bg-[#e5e8db]",
    description: "Developed a medical e-commerce platform...",
    problem:
      "Customers needed a clear, trustworthy online pharmacy and medical storefront to browse healthcare essentials reliably on any device.",
    whatWasBuilt:
      "Built a structured medical e-commerce web application focused on clear product categorization, readable typography, and accessible ordering workflows.",
    technologies: ["Web Development", "E-commerce Platform", "UI/UX Design"],
    outcomeNote:
      "Platform is live and operating; verified order volume and retention metrics can be added once supplied by the client.",
  },
  {
    slug: "snifora",
    name: "Snifora",
    image: "/snifora.webp",
    width: 1400,
    height: 636,
    type: "Pets Accessories · E-commerce",
    category: "Development",
    color: "bg-[#e2e6ef]",
    description: "Built a modern pet accessories e-commerce platform...",
    problem:
      "A growing pet accessories brand required an engaging, fast-loading online store tailored to pet owners shopping from mobile phones.",
    whatWasBuilt:
      "Engineered a modern pet accessories e-commerce platform with clean merchandising layouts, visual product highlights, and mobile-first navigation.",
    technologies: ["Web Development", "E-commerce Storefront", "Mobile UX"],
    outcomeNote:
      "Platform is live and operating; verified sales and performance benchmarks can be added once supplied by the client.",
  },
  {
    slug: "vendrax",
    name: "Vendrax",
    image: "/vendrax.webp",
    width: 1400,
    height: 639,
    type: "Fashion & Lifestyle · E-commerce",
    category: "Branding",
    color: "bg-[#f0ded6]",
    description: "Built a modern fashion and lifestyle e-commerce platform...",
    problem:
      "The fashion and lifestyle label needed a cohesive digital identity and storefront that stood apart in a crowded retail landscape.",
    whatWasBuilt:
      "Crafted a distinctive brand direction alongside a modern fashion and lifestyle e-commerce experience combining editorial visual hierarchy with commerce functionality.",
    technologies: ["Digital Branding", "UI/UX Design", "E-commerce Development"],
    outcomeNote:
      "Platform is live and operating; verified brand and conversion outcomes can be added once supplied by the client.",
  },
];

export const services = [
  {
    title: "Web & e-commerce development",
    tags: "Website Development / E-commerce / Web Applications",
    text: "Fast, scalable websites, e-commerce stores, and web applications engineered to turn ambitious ideas into dependable digital experiences.",
    number: "01",
  },
  {
    title: "UI/UX & digital design",
    tags: "UI/UX Design / Interfaces / Prototyping",
    text: "Human-centered experiences that feel effortless. We connect your business goals with what your users really need.",
    number: "02",
  },
  {
    title: "App & custom software",
    tags: "Mobile App Development / Custom Software / Cross-platform",
    text: "Intuitive mobile apps and tailored software built for everyday business impact across iOS, Android, and web.",
    number: "03",
  },
  {
    title: "AI & intelligent solutions",
    tags: "Automation / AI integration / Analytics",
    text: "Make the complex feel simple. Purpose-built intelligent tools that help your business work smarter.",
    number: "04",
  },
  {
    title: "Digital growth & maintenance",
    tags: "Digital Marketing / Branding / Website Maintenance",
    text: "Distinctive brand identities, measurable digital marketing, and ongoing website maintenance that keep your platform fast and secure.",
    number: "05",
  },
];

export const catalogServices = [
  {
    name: "Website Development",
    description:
      "Fast, responsive, SEO-ready business and portfolio websites engineered with modern web frameworks.",
  },
  {
    name: "E-commerce Development",
    description:
      "Custom online storefronts with clear product discovery, mobile-friendly checkout, and scalable catalog architecture.",
  },
  {
    name: "UI/UX Design",
    description:
      "User research, wireframing, interactive prototyping, and accessible interface design systems.",
  },
  {
    name: "Web Applications",
    description:
      "Interactive, full-stack web applications tailored to complex workflows and customer portals.",
  },
  {
    name: "Custom Software",
    description:
      "Bespoke business software and workflow automation built around your operational requirements.",
  },
  {
    name: "Mobile App Development",
    description:
      "iOS, Android, and cross-platform mobile applications designed for reliability and everyday usability.",
  },
  {
    name: "Digital Marketing",
    description:
      "Technical SEO, brand positioning, and digital growth strategies designed to attract qualified leads.",
  },
  {
    name: "Website Maintenance",
    description:
      "Ongoing security updates, performance monitoring, uptime checks, backups, and feature iterations.",
  },
] as const;

export const serviceOptions = [
  "Website Development",
  "E-commerce Development",
  "UI/UX Design",
  "Web Applications",
  "Custom Software",
  "Mobile App Development",
  "Digital Marketing",
  "Website Maintenance",
  "Other / General inquiry",
] as const;

export const quotes = [
  {
    quote:
      "Great digital work doesn’t just look different. It makes a real difference to the people using it.",
    name: "The Quinova approach",
    role: "Thoughtful design. Meaningful impact.",
  },
  {
    quote:
      "The best partnerships start with a conversation, grow through collaboration, and end with something extraordinary.",
    name: "Built together",
    role: "Your vision. Our shared ambition.",
  },
  {
    quote:
      "We believe every ambitious idea deserves the right mix of creativity, care, and beautifully written code.",
    name: "Our commitment",
    role: "From the first sketch to the final launch.",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "How much does a website or custom software project cost?",
    answer:
      "Project pricing depends on scope, features, integrations, and design complexity. After an initial discovery conversation, Quinova IT Solutions provides a transparent fixed-scope or milestone-based proposal tailored to your goals—contact us at solutions@quinova.tech or +91 63896 00624 for an estimate.",
  },
  {
    question: "How long does it take to design and launch a website or app?",
    answer:
      "A focused company website typically takes 2 to 4 weeks from discovery to launch, while full e-commerce platforms, web applications, mobile apps, or custom software generally span 4 to 12+ weeks depending on requirements and review cycles.",
  },
  {
    question: "What does Quinova’s development process look like?",
    answer:
      "We work in four transparent stages: Discover (understanding your users and goals), Imagine (UX architecture and visual direction), Create (iterative design and engineering with your feedback), and Launch (testing, SEO hardening, deployment, and handover).",
  },
  {
    question: "Do you provide ongoing website maintenance and support after launch?",
    answer:
      "Yes. We offer ongoing Website Maintenance covering security updates, Core Web Vitals optimization, uptime and error monitoring, content updates, and incremental feature enhancements.",
  },
  {
    question: "Who owns the source code and intellectual property after completion?",
    answer:
      "Upon full milestone completion and final payment as agreed in the project contract, clients receive ownership of the custom project deliverables and source code.",
  },
  {
    question: "Does Quinova IT Solutions work with clients outside Lucknow?",
    answer:
      "Yes. While Quinova IT Solutions is based in Lucknow, Uttar Pradesh, India, we collaborate with businesses across India and internationally through structured remote discovery and delivery workflows.",
  },
];
