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
  "pmyb-als": "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAADQAQCdASoKAAUAA4BaJYgCsAD0QV+DYAD6mrG63MiSFbaXwB/wUwaq66lkX0NUxzFWQedmAsgAAA==",
  "erp-crm-systems": "data:image/webp;base64,UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoKAAQAA4BaJaQAA3AA/vSdAAA=",
  "university-management-system": "data:image/webp;base64,UklGRi4AAABXRUJQVlA4ICIAAAAwAQCdASoKAAUAA4BaJaQAA3AA/vRH9QXUVgE3OSzcAAAA",
  "stackerra": "data:image/webp;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAIAAAACUFjqAAAACXBIWXMAAAsSAAALEgHS3X78AAABDUlEQVQYlR3QzU7CQBQG0Hlb38W9K59CYyIsFCUKUkEoSqBYoJZSaGgnpT902pl7P6PLsz0iypGUXCiqaqNq3TRGazLERAAghgFPQ/Yk5YqYGWAi1prPJWcJixcPgwDLGD+S3QMHCVcNdI00RuhBtL/yezt+daTlyA9H2svjypfrtZyO48kwF+150Zqfel4xC9PP743jbvZR5iyzgZW+9QvR8c1DoDu7putX413uHcvtoV645n2i+5YRz3t6ivmqry6uT5d3Z1+qICoXaxrY1BuR6Ebc2tPtlm4887ijRUKr0MxcGs3IsknIGlHFm4IPFdIGRYNSIU4Rp5zlLAAwcKopy8q/iH9WylSqAfALF+0R632Po5wAAAAASUVORK5CYII=",
};

export const projects: Project[] = [
  {
    id: 1,
    slug: "digital-youth-hub",
    title: "Digital Youth Hub",
    subtitle: "Prime Minister Youth Programme",
    description:
      "End-to-end platform for Pakistan's Digital Youth Hub, built from scratch on the MERN stack: secure authentication, dashboards, REST APIs, and a scalable frontend/backend architecture designed for real government traffic and workflows.",
    fullDescription: {
      overview: "Prime Minister Youth Programme — built from scratch on the MERN stack at Corvit Networks.",
      approach: "Auth flows, role-aware dashboards, API design, and production-ready MERN architecture — from empty repo to a live national programme platform at Corvit Networks.",
      features: [
        "Secure authentication and auth flows",
        "Role-aware dashboards",
        "REST APIs",
        "Scalable frontend and backend architecture",
      ],
    },
    technologies: ["React", "JavaScript", "TypeScript", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    category: "government",
    image: "/projects/digital-youth-hub.webp",
    blurDataURL: blurDataURLs["digital-youth-hub"],
    link: "https://pmyp.gov.pk/",
    role: "Full Stack Software Engineer",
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
    subtitle: "Streetwear storefront with promos, collections, and checkout flow",
    description:
      "Full e-commerce shopping experience — product categories, promotional campaigns, newsletter signup, and a modern industrial streetwear aesthetic.",
    fullDescription: {
      overview: "Streetwear storefront with promos, collections, and checkout flow.",
      features: [
        "Product categories",
        "Promotional campaigns",
        "Newsletter signup",
        "Checkout flow",
      ],
    },
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js"],
    category: "ecommerce",
    image: "/projects/dine-market.webp",
    blurDataURL: blurDataURLs["dine-market"],
    link: "https://dine-market-moaz007malik.vercel.app/",
    role: "Full Stack Developer",
    year: "2024",
    featured: true,
  },
  {
    id: 5,
    slug: "maham-fashion-stores",
    title: "Maham Fashion Stores",
    subtitle: "Fashion retail storefront for dresses and apparel",
    description:
      "Responsive shopping site for Maham Fashion Stores — product browsing and a clean retail presentation tailored for apparel customers.",
    fullDescription: {
      overview: "Fashion retail storefront for dresses and apparel.",
      features: [
        "Product browsing",
        "Responsive shopping experience",
        "Clean retail presentation for apparel customers",
      ],
    },
    technologies: ["Next.js", "React", "JavaScript", "Tailwind CSS", "Node.js"],
    category: "ecommerce",
    image: "/projects/maham-fashion.webp",
    blurDataURL: blurDataURLs["maham-fashion"],
    link: "https://ladydresses.vercel.app/",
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
      "Lead-gen experience for moving services — quote comparison, social proof, and partner CTA flows for consumers and moving companies.",
    fullDescription: {
      overview: "Compare moving quotes and connect with top-rated movers.",
      features: [
        "Quote comparison",
        "Social proof",
        "Partner CTA flows for consumers and moving companies",
      ],
    },
    technologies: ["Next.js", "React", "JavaScript", "Tailwind CSS", "Node.js"],
    category: "other",
    image: "/projects/rs-movers.webp",
    blurDataURL: blurDataURLs["rs-movers"],
    link: "https://rsmovers.vercel.app/",
    role: "Full Stack Developer",
    year: "2024",
    featured: true,
  },
  {
    id: 7,
    slug: "pmyb-als",
    title: "PMYB&ALS",
    subtitle: "Prime Minister's Youth Business & Agriculture Loan Scheme",
    description:
      "Contributed to the Prime Minister's Youth Business & Agriculture Loan Scheme platform with feature work, REST API integrations, production bug fixes, and performance improvements that made the loan-scheme application more reliable for end users and operators.",
    fullDescription: {
      overview: "PMYB&ALS is the Prime Minister's Youth Business & Agriculture Loan Scheme. I contributed to this live government system rather than building it from scratch.",
      approach: "Worked on feature work, tightened REST API integrations, resolved production issues, and improved performance without disrupting ongoing loan workflows.",
      features: [
        "Feature work on a live government system",
        "REST API integrations",
        "Production bug fixes",
        "Performance improvements",
      ],
    },
    technologies: ["ASP.NET", "React", "TypeScript", "JavaScript", "SQL Server"],
    category: "government",
    image: "/projects/pmyb-als/cover.webp",
    blurDataURL: blurDataURLs["pmyb-als"],
    link: "https://pmybals.pmyp.gov.pk/",
    role: "Contributor",
    year: "2025",
    featured: false,
  },
  {
    id: 8,
    slug: "erp-crm-systems",
    title: "ERP & CRM Systems",
    subtitle: "Enterprise Software",
    description:
      "Enterprise ERP/CRM solutions featuring dashboards, authentication, role-based access control, reporting modules, workflow automation, and API integrations for real business operations.",
    fullDescription: {
      overview: "Enterprise ERP/CRM with RBAC, reporting, and workflows, built to stay maintainable in Agile delivery cycles at Corvit Networks.",
      features: [
        "Secure authentication",
        "Role-based access control (RBAC)",
        "Operational dashboards",
        "Reporting modules",
        "Workflow automation",
        "API integrations",
      ],
    },
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express", ".NET Core", "MongoDB", "SQL Server"],
    category: "enterprise",
    image: "/projects/erp-crm-systems/cover.webp",
    blurDataURL: blurDataURLs["erp-crm-systems"],
    link: "https://frontend-navy-one-23.vercel.app/",
    role: "Full Stack Software Engineer",
    year: "2025",
    featured: false,
  },
  {
    id: 9,
    slug: "university-management-system",
    title: "University Management System",
    subtitle: "NETSOL Technologies",
    description:
      "Academic operations platform for students, faculty, courses, and more, built during my NETSOL Financial Suite internship: responsive Angular UIs backed by .NET Core REST APIs and SQL Server.",
    fullDescription: {
      overview: "A university management system developed during my internship at NETSOL Technologies as part of the Financial Suite department.",
      approach: "Collaborated with senior engineers on production-grade enterprise software, applying Agile practices and Git workflows in a real team environment.",
      features: [
        "Student, faculty, course, and academic management modules",
        "Responsive Angular user interfaces",
        ".NET Core REST APIs",
        "SQL Server data layer",
      ],
    },
    technologies: ["Angular", "TypeScript", ".NET Core", "C#", "SQL Server"],
    category: "enterprise",
    image: "/projects/university-management-system/cover.webp",
    blurDataURL: blurDataURLs["university-management-system"],
    link: "https://gcuf.vercel.app/",
    role: "Software Engineering Intern",
    year: "2025",
    featured: false,
  },
  {
    id: 10,
    slug: "tubetone",
    title: "Tubetone",
    subtitle: "Windows Media Toolkit",
    description:
      "A subscription Windows app with a license API, public website, and admin. Downloads and conversion run on the PC via yt-dlp and ffmpeg — paste links from YouTube, Spotify, SoundCloud and more, save MP3/MP4, convert folders, and keep everything local with no cloud upload.",
    fullDescription: {
      overview:
        "Tubetone (also presented on the marketing site as YTMP) is a local media toolkit for Windows. The product path is a Windows desktop app plus a license API, public website, and admin dashboard. Media download and conversion run on the user's machine rather than in the cloud.",
      approach:
        "The SaaS path is three Next.js apps (website, admin, and a Prisma license API) and a Windows launcher/installer. Production uses Postgres for the license API. An older optional yt-dlp media server exists separately from the license product.",
      features: [
        "Windows app for pasting YouTube, Spotify, and SoundCloud links and saving MP3/MP4 offline",
        "Local conversion with yt-dlp and ffmpeg — no cloud upload of media files",
        "Online license activation (subscribe, install, then create exports on the machine)",
        "Public marketing site with pricing, docs, and download",
        "Admin dashboard for marking orders paid and issuing license keys",
      ],
    },
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Python", "yt-dlp"],
    category: "saas",
    image: "/projects/tubetone/cover.webp",
    blurDataURL: "data:image/webp;base64,UklGRjAAAABXRUJQVlA4ICQAAACQAQCdASoKAAUAA4BaJZwAAp0LKOAA/vXXKrE2Zd38Dsl4AAA=",
    link: "https://tubetone.vercel.app",
    repoLink: "https://github.com/Moaz007Malik/Tubetone",
    featured: false,
  },
  {
    id: 11,
    slug: "vrok",
    title: "Vrok",
    subtitle: "Social Publishing Platform",
    description:
      "Hybrid multimedia social publishing platform with an Electron desktop app and cloud SaaS. Publish from your disk and keep the files local — the desktop app stores file paths rather than video binaries, and the cloud receives upload logs and account state, not the video files themselves.",
    fullDescription: {
      overview:
        "Vrok is a hybrid social publishing platform: an Electron desktop app for local media and a cloud SaaS for accounts, billing, licenses, and admin. The product tagline on the marketing site is 'Publish from your disk. Keep the files local.'",
      approach:
        "A monorepo with an Electron + React desktop app (Prisma and SQLite locally), an Express API with MongoDB, a Next.js landing site, and a React admin dashboard. Shared TypeScript contracts live in a workspace package. Social OAuth covers YouTube, Facebook, Instagram, TikTok, X, LinkedIn, Threads, and Pinterest.",
      features: [
        "Electron desktop app with local library, folder watcher, and upload queue",
        "Social OAuth connections and publishing to major platforms",
        "Local-first media: videos stay on disk; the cloud stores upload logs and account state",
        "Subscriptions, licenses, coupons, and plans",
        "Marketing site and admin dashboard for users, access grants, payments, and support",
      ],
    },
    technologies: ["Electron", "React", "Next.js", "Express", "MongoDB", "TypeScript", "Tailwind CSS"],
    category: "saas",
    image: "/projects/vrok/cover.webp",
    blurDataURL: "data:image/webp;base64,UklGRjYAAABXRUJQVlA4ICoAAACQAQCdASoKAAUAA4BaJZV2ARgAiwAA/vLBr8tt7Wf0GLwVLkyzDJ8AAAA=",
    link: "https://vrok-site-delta.vercel.app",
    featured: false,
  },
  {
    id: 12,
    slug: "freehits",
    title: "FreeHits",
    subtitle: "Keep-Alive & Uptime Monitoring",
    description:
      "A keep-alive monitoring service for developers and indie hackers. It sends periodic HTTP hits to keep free-tier cloud servers awake (Render, Railway, Supabase, Glitch, Fly.io, and custom APIs) and reduce container cold starts, with uptime analytics and downtime alerts.",
    fullDescription: {
      overview:
        "FreeHits is a keep-alive and uptime monitoring engine built as a Next.js 14 app with a background worker and SQLite. The product is aimed at keeping free-tier backends from sleeping after idle timeouts.",
      features: [
        "Scheduled keep-alive pings on flexible intervals, including custom ones",
        "Freemium limits: one free monitor per user, with Pro for more monitors and faster hits",
        "Cloud presets for Render, Railway, Supabase, Glitch, Fly.io, and custom REST APIs",
        "Live test-hit console for latency, status codes, headers, and payload previews",
        "cURL importer, latency and uptime analytics, and hit logs",
        "Discord, Slack, and custom webhook alerts, plus public status pages",
      ],
    },
    technologies: ["Next.js", "Tailwind CSS", "SQLite", "Node.js"],
    category: "saas",
    image: "/projects/freehits/cover.webp",
    blurDataURL: "data:image/webp;base64,UklGRjAAAABXRUJQVlA4ICQAAACwAQCdASoKAAUAA4BaJZwAAu18OOEAAP73uf6CYHzsncKwAAA=",
    images: ["/projects/freehits/gallery-1.webp"],
    link: "https://freehits-9ygi.onrender.com",
    featured: false,
  },
  {
    id: 13,
    slug: "catering-management-system",
    title: "Catering Management System",
    subtitle: "Catering Management Solution",
    description:
      "A MERN stack enterprise application for catering operations, covering meal counting, waste management, nutrition tracking, delivery, menus, surveys, station ordering, QR systems, lounge screens, and analytics.",
    fullDescription: {
      overview:
        "Catering Management Solution is a production-oriented MERN application for catering operations. Authentication uses JWT with role-based access control. The API is serverless-compatible and uses REST polling rather than WebSockets.",
      features: [
        "Meal count dashboard with breakfast/lunch counts and department stats",
        "Waste recording, categorization, and cost analysis",
        "Ingredients, recipes, and nutritional calculations",
        "Delivery orders, tracking, and driver management",
        "Digital menus, surveys, station ordering, and QR pickup/menu display",
        "Allergy and nutrition warnings, plus lounge screen playlists",
      ],
    },
    technologies: ["React", "Vite", "Tailwind CSS", "Redux", "Node.js", "Express", "MongoDB", "Mongoose"],
    category: "enterprise",
    image: "/projects/catering-management-system/cover.webp",
    blurDataURL: "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAAAQAgCdASoKAAYAA4BaJbACdAEUog0jLBoAAP7tDwxbIIVMqy+ur7VAkQLh+dAxr0+jMhf4eOdm5eYI7P09fVurExMg2aVAAAA=",
    link: "https://catering-frontend-roan.vercel.app",
    repoLink: "https://github.com/Moaz007Malik/Catering-Management-System",
    featured: false,
  },
  {
    id: 14,
    slug: "judy",
    repoLink: "https://github.com/Moaz007Malik/Judy",
    title: "Judy",
    subtitle: "Executive AI Partner & Desktop Assistant",
    description:
      "A local-first executive desktop assistant and autonomous partner for Windows, built with Python and PySide6. It includes wake-word listening, a lead finder, outreach tools, desktop automation, and local file search.",
    fullDescription: {
      overview:
        "Judy is a high-performance, local-first executive desktop assistant for Windows. Settings and databases live in the Windows user profile, and cloud API keys and SMTP passwords are stored in Windows Credential Manager.",
      features: [
        "Continuous wake-word listening for 'Judy' or 'Hey Judy,' plus push-to-talk and local Windows SAPI5 text-to-speech",
        "Lead Finder Studio for discovering businesses and extracting contacts into a local SQLite lead database",
        "Outreach studio with AI-drafted pitches, templates, direct SMTP sending, or opening the default Windows mail client",
        "Desktop automation: system diagnostics, a PowerShell runner, app launcher, screenshots, and web search",
        "Local file intelligence with an SQLite FTS5 index over PDF, DOCX, TXT, Markdown, CSV, and log files",
      ],
    },
    technologies: ["Python", "PySide6", "SQLite"],
    category: "other",
    image: "/projects/judy/cover.webp",
    blurDataURL: "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAACwAQCdASoKAAUAA4BaJaACdADW0jEAAM47coP9aeYUkbVeXv1mKrGb/ACRK7n0M2Wpc+Vq0GYAAA==",
    link: null,
    featured: false,
  },
  {
    id: 15,
    slug: "mr-ays-ecommerce",
    title: "Mr. AYS Ecommerce",
    subtitle: "E-commerce App",
    description:
      "Full-stack e-commerce application with inventory management, user authentication, and payment integration.",
    technologies: ["React", "Node.js", "MongoDB"],
    category: "ecommerce",
    link: null,
    featured: false,
  },
  {
    id: 16,
    slug: "yz-associates",
    title: "YZ Associates",
    subtitle: "Business Website",
    description:
      "Professional corporate website with modern design, service showcase, and contact functionality.",
    technologies: ["Next.js", "Tailwind CSS"],
    category: "other",
    link: null,
    featured: false,
  },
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
