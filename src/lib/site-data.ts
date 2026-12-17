export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://quinova-portfolio.vercel.app";

export const SITE_NAME = "Quinova IT Solutions";
export const SITE_SHORT_NAME = "Quinova";
export const SITE_EMAIL = "solutions@quinova.tech";
export const SITE_DESCRIPTION =
  "Quinova IT Solutions is a creative technology studio building high-performance websites, web apps, UI/UX design, mobile apps, AI solutions, and digital brands.";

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
  },
];

export const services = [
  {
    title: "Web development",
    tags: "Websites / Web apps / E-commerce",
    text: "Fast, scalable, and beautifully engineered. We turn ambitious ideas into seamless digital experiences.",
    number: "01",
  },
  {
    title: "UI/UX & digital design",
    tags: "Research / Interfaces / Prototyping",
    text: "Human-centered experiences that feel effortless. We connect your business goals with what your users really need.",
    number: "02",
  },
  {
    title: "App development",
    tags: "iOS / Android / Cross-platform",
    text: "Your ideas, in the palm of their hands. Intuitive mobile experiences built for everyday impact.",
    number: "03",
  },
  {
    title: "AI & intelligent solutions",
    tags: "Automation / AI integration / Analytics",
    text: "Make the complex feel simple. Purpose-built intelligent tools that help your business work smarter.",
    number: "04",
  },
  {
    title: "Branding & digital growth",
    tags: "Identity / Strategy / Digital marketing",
    text: "A brand people remember. We shape distinctive identities and thoughtful strategies that move you forward.",
    number: "05",
  },
];

export const serviceOptions = [
  "Web development",
  "UI/UX & digital design",
  "App development",
  "AI & intelligent solutions",
  "Branding & digital growth",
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
