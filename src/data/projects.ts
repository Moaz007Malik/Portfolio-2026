export interface Project {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  fullDescription?: {
    overview?: string;
    problem?: string;
    approach?: string;
    features?: string[];
    results?: string;
  };
  technologies: string[];
  category: "enterprise" | "ecommerce" | "portfolio" | "saas" | "government" | "other";
  image?: string;
  blurDataURL?: string;
  images?: string[];
  link: string | null;
  repoLink?: string | null;
  role?: string;
  year?: string;
  featured: boolean;
}

const blurDataURLs: Record<string, string> = {
  "digital-youth-hub": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADQAQCdASoKAAoAAUAmJYgCdAEO/hOMAAD++O9PvtGcov/LPDP/1fNv/if/xP89/+9ov/we/83/dfbP/6f/h/7IAA==",
  "dine-market": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADQAQCdASoKAAoAAUAmJYgCdAEO/hOcAAD++PBQ4P8q/8C8//7P2r/5P/z3/pP/t/85/8X/bf/N/+P/4f+6AA==",
  "maham-fashion": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADQAQCdASoKAAoAAUAmJYgCdAEO/hN8AAD++PCw4X/K38C//7Pyr/4//y//pf/s/8x/8H/bf/L/+H/4f+2AA==",
  "rs-movers": "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADQAQCdASoKAAoAAUAmJYgCdAEO/hN0AAD++O/w/v9K/8S8/97P2v/5X/03/pf/u/85/8X/bP/N/+P/4f+6AA==",
  "gumaan-design-studio": "data:image/webp;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAIAAAACUFjqAAAACXBIWXMAAAsSAAALEgHS3X78AAABQUlEQVQYlQE2Acn+APv7+fz8+vv7+fn59vf38/n59/n59/r6+Pr69vn59gDk5OHl5OLp6efo5+Xv7+3m5ePm5uPw7+z8+/j6+fYAlJSRcHBtiouIf4B9kpKPf399bGxqv7+8////8/LvANPSz9va2NHQzdjY1cvLyKSkoZOTkLm5tsjIxb+/vAD///719PLw7+3x8e/z8vHd3dvZ2dfMy8nFxcLIyMUAwsLAxsXEwcHAvb28vL261tXTv769enp5p6emqqqpAE5OT25uboeHh0tLS0tLS62src3My5KSko6OjpKSkgBbW1tQUFBYWFheXl5bW1yfnp7Pz86WlpaCgoJzc3MAMjIyREREQUFBODg4MjIyV1dXqaindHR0YWFhNDQ0ACAgIFVVVXR0dGpqamVlZX18fK2sq3h4eF1dXTw8PLKfxC2s96C4AAAAAElFTkSuQmCC",
  "stackerra": "data:image/webp;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAIAAAACUFjqAAAACXBIWXMAAAsSAAALEgHS3X78AAABDUlEQVQYlR3QzU7CQBQG0Hlb38W9K59CYyIsFCUKUkEoSqBYoJZSaGgnpT902pl7P6PLsz0iypGUXCiqaqNq3TRGazLERAAghgFPQ/Yk5YqYGWAi1prPJWcJixcPgwDLGD+S3QMHCVcNdI00RuhBtL/yezt+daTlyA9H2svjypfrtZyO48kwF+150Zqfel4xC9PP743jbvZR5iyzgZW+9QvR8c1DoDu7putX413uHcvtoV645n2i+5YRz3t6ivmqry6uT5d3Z1+qICoXaxrY1BuR6Ebc2tPtlm4887ijRUKr0MxcGs3IsknIGlHFm4IPFdIGRYNSIU4Rp5zlLAAwcKopy8q/iH9WylSqAfALF+0R632Po5wAAAAASUVORK5CYII=",
};

export const projects: Project[] = [
  {
    id: 1,
    slug: "digital-youth-hub",
    title: "Digital Youth Hub",
    subtitle: "Prime Minister Youth Programme",
    description:
      "Enterprise-scale web application built from scratch for Pakistan's Prime Minister Youth Programme. Features complex user flows, dashboard analytics, and secure authentication serving thousands of users.",
    fullDescription: {
      overview: "The Digital Youth Hub is a comprehensive platform developed for the Prime Minister Youth Programme, designed to empower Pakistani youth through digital services and opportunities.",
      problem: "The government needed a scalable, secure platform to manage youth programs, track applications, and provide services to thousands of users across Pakistan.",
      approach: "Built using the MERN stack with TypeScript for type safety, implementing role-based access control, real-time dashboards, and optimized database queries for handling high traffic.",
      features: [
        "User authentication with multi-role access control",
        "Real-time dashboard analytics",
        "Application tracking and management",
        "Document upload and verification system",
        "Notification system for updates",
      ],
      results: "Successfully deployed and serving thousands of users with high availability and secure data handling.",
    },
    technologies: ["MERN Stack", "TypeScript", "MongoDB", "Node.js", "Express"],
    category: "government",
    image: "/projects/digital-youth-hub.webp",
    blurDataURL: blurDataURLs["digital-youth-hub"],
    link: null,
    role: "Full Stack Developer",
    year: "2025",
    featured: true,
  },
  {
    id: 2,
    slug: "stackerra",
    title: "Stackerra",
    subtitle: "Software & Web Development Studio",
    description:
      "Official website for Stackerra, a software development studio specializing in custom POS systems (web and desktop, offline-first), headless CMS platforms, enterprise management software, and SEO-first websites.",
    fullDescription: {
      overview: "Stackerra is a software and web development studio that builds bespoke digital solutions with a focus on performance, security, and SEO optimization.",
      approach: "Built with Next.js and React, featuring smooth animations, SEO-optimized architecture, and a clean, professional design that reflects the studio's expertise.",
      features: [
        "SEO-optimized architecture",
        "Smooth scroll animations",
        "Service showcase with pricing",
        "Client testimonials carousel",
        "Contact and inquiry forms",
      ],
    },
    technologies: ["Next.js", "React", "Tailwind CSS", "Node.js"],
    category: "portfolio",
    image: "/projects/stackerra.webp",
    blurDataURL: blurDataURLs["stackerra"],
    link: "https://www.stackerra.com/",
    role: "Full Stack Developer",
    year: "2025",
    featured: true,
  },
  {
    id: 3,
    slug: "gumaan-design-studio",
    title: "Gumaan Design Studio",
    subtitle: "Architecture & Design Portfolio",
    description:
      "Elegant portfolio website for an interdisciplinary architecture and interior design practice. Features a monochrome aesthetic with sophisticated typography and immersive project galleries showcasing residential villas in Lahore.",
    fullDescription: {
      overview: "Gumaan Design Studio is an interdisciplinary design practice operating at the intersection of spatial architecture, visual identity, and material permanence.",
      approach: "Developed with a focus on visual storytelling, featuring a monographic clarity that translates spatial design seamlessly into digital media.",
      features: [
        "Immersive project galleries",
        "Sophisticated typography",
        "Monochrome aesthetic",
        "Smooth page transitions",
        "Contact form integration",
      ],
    },
    technologies: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    category: "portfolio",
    image: "/projects/gumaan-design-studio.webp",
    blurDataURL: blurDataURLs["gumaan-design-studio"],
    link: "https://gumaan-design-studio.vercel.app/",
    role: "Full Stack Developer",
    year: "2025",
    featured: true,
  },
  {
    id: 4,
    slug: "dine-market",
    title: "Dine Market",
    subtitle: "E-commerce Platform",
    description:
      "Full-featured e-commerce platform with product catalog, shopping cart, secure checkout, and order management. Built with modern React patterns and optimized for performance.",
    fullDescription: {
      overview: "Dine Market is a comprehensive e-commerce solution designed for retail businesses, offering a seamless shopping experience.",
      features: [
        "Product catalog with filtering",
        "Shopping cart functionality",
        "Secure checkout process",
        "Order management system",
        "Responsive design",
      ],
    },
    technologies: ["Next.js", "React", "Tailwind CSS", "API Integration"],
    category: "ecommerce",
    image: "/projects/dine-market.webp",
    blurDataURL: blurDataURLs["dine-market"],
    link: null,
    role: "Full Stack Developer",
    year: "2024",
    featured: true,
  },
  {
    id: 5,
    slug: "maham-fashion-stores",
    title: "Maham Fashion Stores",
    subtitle: "E-commerce Platform",
    description:
      "Complete e-commerce solution for a fashion retail brand. Features product filtering, wishlist, responsive design, and seamless user experience across all devices.",
    fullDescription: {
      overview: "Maham Fashion Stores is an online fashion retail platform offering a curated collection of clothing and accessories.",
      features: [
        "Product filtering and search",
        "Wishlist functionality",
        "Responsive mobile-first design",
        "Size and color variants",
        "Order tracking",
      ],
    },
    technologies: ["React", "Node.js", "MongoDB", "Express"],
    category: "ecommerce",
    image: "/projects/maham-fashion.webp",
    blurDataURL: blurDataURLs["maham-fashion"],
    link: null,
    role: "Full Stack Developer",
    year: "2024",
    featured: true,
  },
  {
    id: 6,
    slug: "rs-movers",
    title: "RS Movers",
    subtitle: "Lead Generation Platform",
    description:
      "Professional lead generation website for a moving company. Optimized for conversions with quote request forms, service listings, and contact management.",
    fullDescription: {
      overview: "RS Movers is a lead generation website designed to help a moving company acquire new customers through an optimized online presence.",
      features: [
        "Quote request forms",
        "Service listings",
        "Contact management",
        "SEO optimization",
        "Mobile-responsive design",
      ],
    },
    technologies: ["Next.js", "Tailwind CSS", "API Integration"],
    category: "other",
    image: "/projects/rs-movers.webp",
    blurDataURL: blurDataURLs["rs-movers"],
    link: "https://rsmovers.vercel.app",
    role: "Full Stack Developer",
    year: "2024",
    featured: true,
  },
  {
    id: 7,
    slug: "pmyb-als",
    title: "PMYB&ALS",
    subtitle: "Government Platform",
    description:
      "Enhanced the Prime Minister Youth Business & Agriculture Loan Scheme platform with new features, REST API integrations, resolving production issues, and optimizing application performance.",
    fullDescription: {
      overview: "PMYB&ALS is a government initiative providing loans to young entrepreneurs and farmers across Pakistan.",
      approach: "Worked on enhancing the existing platform with new features, API integrations, and performance optimizations.",
      features: [
        "REST API integrations",
        "Performance optimization",
        "Bug fixes and improvements",
        "New feature development",
      ],
    },
    technologies: ["MERN Stack", "TypeScript", "MongoDB"],
    category: "government",
    link: null,
    role: "Full Stack Developer",
    year: "2025",
    featured: false,
  },
  {
    id: 8,
    slug: "erp-crm-systems",
    title: "ERP & CRM Systems",
    subtitle: "Enterprise Software",
    description:
      "Enterprise resource planning and customer relationship management systems with RBAC, authentication, dashboards, reporting modules, and workflow automation.",
    fullDescription: {
      overview: "Custom enterprise software solutions for business process management and customer relationship tracking.",
      features: [
        "Role-based access control (RBAC)",
        "Dashboard analytics",
        "Reporting modules",
        "Workflow automation",
        "User authentication",
      ],
    },
    technologies: ["Node.js", "Express", "SQL Server"],
    category: "enterprise",
    link: null,
    role: "Full Stack Developer",
    year: "2025",
    featured: false,
  },
  {
    id: 9,
    slug: "university-management-system",
    title: "University Management System",
    subtitle: "NETSOL Technologies",
    description:
      "Comprehensive university management solution developed during internship, featuring student records, course management, and administrative dashboards.",
    fullDescription: {
      overview: "A university management system built during internship at NETSOL Technologies as part of the Financial Suite department.",
      features: [
        "Student records management",
        "Course management",
        "Administrative dashboards",
        "REST API integration",
        "Responsive UI",
      ],
    },
    technologies: ["Angular", ".NET Core", "SQL Server", "REST APIs"],
    category: "enterprise",
    link: null,
    role: "Software Engineering Intern",
    year: "2025",
    featured: false,
  },
  // TODO: Add these projects when URLs and screenshots are provided:
  // - Catering Management System
  // - FreeHits
  // - Vrok
  // - Tubetone/YTMP
  // - Judy
];

export const projectCategories = [
  { value: "all", label: "All Projects" },
  { value: "enterprise", label: "Enterprise" },
  { value: "ecommerce", label: "E-commerce" },
  { value: "portfolio", label: "Portfolio" },
  { value: "government", label: "Government" },
  { value: "saas", label: "SaaS" },
  { value: "other", label: "Other" },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getOtherProjects(): Project[] {
  return projects.filter((p) => !p.featured);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
