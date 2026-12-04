import "./load-env";
import { requireDb } from "../src/lib/db";
import { projects, experiences, blogPosts, siteSettings, services } from "../src/lib/db/schema";

const db = requireDb();

const seedProjects = [
  {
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
    blurDataURL: "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADQAQCdASoKAAoAAUAmJYgCdAEO/hOMAAD++O9PvtGcov/LPDP/1fNv/if/xP89/+9ov/we/83/dfbP/6f/h/7IAA==",
    link: "https://pmyp.gov.pk/",
    role: "Full Stack Software Engineer",
    year: "2025",
    featured: true,
    sortOrder: 1,
  },
  {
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
    blurDataURL: "data:image/webp;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAIAAAACUFjqAAAACXBIWXMAAAsSAAALEgHS3X78AAABDUlEQVQYlR3QzU7CQBQG0Hlb38W9K59CYyIsFCUKUkEoSqBYoJZSaGgnpT902pl7P6PLsz0iypGUXCiqaqNq3TRGazLERAAghgFPQ/Yk5YqYGWAi1prPJWcJixcPgwDLGD+S3QMHCVcNdI00RuhBtL/yezt+daTlyA9H2svjypfrtZyO48kwF+150Zqfel4xC9PP743jbvZR5iyzgZW+9QvR8c1DoDu7putX413uHcvtoV645n2i+5YRz3t6ivmqry6uT5d3Z1+qICoXaxrY1BuR6Ebc2tPtlm4887ijRUKr0MxcGs3IsknIGlHFm4IPFdIGRYNSIU4Rp5zlLAAwcKopy8q/iH9WylSqAfALF+0R632Po5wAAAAASUVORK5CYII=",
    link: "https://www.stackerra.com/",
    role: "Full Stack Developer",
    year: "2025",
    featured: true,
    sortOrder: 2,
  },
  {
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
    blurDataURL: "data:image/webp;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAIAAAACUFjqAAAACXBIWXMAAAsSAAALEgHS3X78AAABQUlEQVQYlQE2Acn+APv7+fz8+vv7+fn59vf38/n59/n59/r6+Pr69vn59gDk5OHl5OLp6efo5+Xv7+3m5ePm5uPw7+z8+/j6+fYAlJSRcHBtiouIf4B9kpKPf399bGxqv7+8////8/LvANPSz9va2NHQzdjY1cvLyKSkoZOTkLm5tsjIxb+/vAD///719PLw7+3x8e/z8vHd3dvZ2dfMy8nFxcLIyMUAwsLAxsXEwcHAvb28vL261tXTv769enp5p6emqqqpAE5OT25uboeHh0tLS0tLS62src3My5KSko6OjpKSkgBbW1tQUFBYWFheXl5bW1yfnp7Pz86WlpaCgoJzc3MAMjIyREREQUFBODg4MjIyV1dXqaindHR0YWFhNDQ0ACAgIFVVVXR0dGpqamVlZX18fK2sq3h4eF1dXTw8PLKfxC2s96C4AAAAAElFTkSuQmCC",
    link: "https://gumaan-design-studio.vercel.app/",
    role: "Full Stack Developer",
    year: "2025",
    featured: true,
    sortOrder: 3,
  },
  {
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
    blurDataURL: "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADQAQCdASoKAAoAAUAmJYgCdAEO/hOcAAD++PBQ4P8q/8C8//7P2r/5P/z3/pP/t/85/8X/bf/N/+P/4f+6AA==",
    link: "https://dine-market-moaz007malik.vercel.app/",
    role: "Full Stack Developer",
    year: "2024",
    featured: true,
    sortOrder: 4,
  },
  {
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
    blurDataURL: "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADQAQCdASoKAAoAAUAmJYgCdAEO/hN8AAD++PCw4X/K38C//7Pyr/4//y//pf/s/8x/8H/bf/L/+H/4f+2AA==",
    link: "https://ladydresses.vercel.app/",
    role: "Full Stack Developer",
    year: "2024",
    featured: true,
    sortOrder: 5,
  },
  {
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
    blurDataURL: "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADQAQCdASoKAAoAAUAmJYgCdAEO/hN0AAD++O/w/v9K/8S8/97P2v/5X/03/pf/u/85/8X/bP/N/+P/4f+6AA==",
    link: "https://rsmovers.vercel.app/",
    role: "Full Stack Developer",
    year: "2024",
    featured: true,
    sortOrder: 6,
  },
  {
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
    blurDataURL: "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAADQAQCdASoKAAUAA4BaJYgCsAD0QV+DYAD6mrG63MiSFbaXwB/wUwaq66lkX0NUxzFWQedmAsgAAA==",
    link: "https://pmloans.pmyp.gov.pk/",
    role: "Contributor",
    year: "2025",
    featured: false,
    sortOrder: 7,
  },
  {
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
    blurDataURL: "data:image/webp;base64,UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoKAAQAA4BaJaQAA3AA/vSdAAA=",
    link: "https://frontend-navy-one-23.vercel.app/",
    role: "Full Stack Software Engineer",
    year: "2025",
    featured: false,
    sortOrder: 8,
  },
  {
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
    blurDataURL: "data:image/webp;base64,UklGRi4AAABXRUJQVlA4ICIAAAAwAQCdASoKAAUAA4BaJaQAA3AA/vRH9QXUVgE3OSzcAAAA",
    link: "https://gcuf.vercel.app/",
    role: "Software Engineering Intern",
    year: "2025",
    featured: false,
    sortOrder: 9,
  },
  {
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
    sortOrder: 10,
  },
  {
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
    sortOrder: 11,
  },
  {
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
    sortOrder: 12,
  },
  {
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
    sortOrder: 13,
  },
  {
    slug: "judy",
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
    sortOrder: 14,
  },
  {
    slug: "mr-ays-ecommerce",
    title: "Mr. AYS Ecommerce",
    subtitle: "E-commerce App",
    description:
      "Full-stack e-commerce application with inventory management, user authentication, and payment integration.",
    technologies: ["React", "Node.js", "MongoDB"],
    category: "ecommerce",
    link: null,
    featured: false,
    sortOrder: 15,
  },
  {
    slug: "yz-associates",
    title: "YZ Associates",
    subtitle: "Business Website",
    description:
      "Professional corporate website with modern design, service showcase, and contact functionality.",
    technologies: ["Next.js", "Tailwind CSS"],
    category: "other",
    link: null,
    featured: false,
    sortOrder: 16,
  },
];

const seedExperiences = [
  {
    slug: "stackerra",
    company: "Stackerra",
    role: null, // No title confirmed yet
    location: "Remote",
    period: "Present",
    description: "Software and web development studio specializing in custom POS systems (web and desktop, offline-first), headless CMS platforms, enterprise/management software, and SEO-first websites.",
    achievements: [
      "Building custom POS systems with offline-first capabilities for web and desktop",
      "Developing headless CMS platforms and enterprise management software",
      "Creating SEO-optimized websites with React, Next.js, and Node.js",
    ],
    technologies: ["React", "Next.js", "Node.js", "TypeScript", "Tailwind CSS"],
    companyUrl: "https://www.stackerra.com/",
    current: true,
    sortOrder: 1,
  },
  {
    slug: "corvit-networks",
    company: "Corvit Networks",
    role: "Full Stack Software Engineer",
    location: "Lahore, Pakistan",
    period: "Oct 2025 — Present",
    description: "Building enterprise-scale applications for government and corporate clients using the MERN stack.",
    achievements: [
      "Built the Digital Youth Hub (Prime Minister Youth Programme) from scratch using the MERN Stack",
      "Enhanced PMYB&ALS by implementing new features, integrating REST APIs, resolving production issues, and optimizing application performance",
      "Developed enterprise ERP and CRM systems featuring RBAC, authentication, dashboards, reporting modules, and workflow automation",
      "Collaborated with cross-functional teams using Agile methodologies to deliver scalable and secure software solutions",
    ],
    technologies: ["Node.js", "Express", "TypeScript", "MongoDB", "SQL Server"],
    current: true,
    sortOrder: 2,
  },
  {
    slug: "netsol-technologies",
    company: "NETSOL Technologies",
    role: "Software Engineering Intern",
    location: "Lahore, Pakistan",
    period: "May 2025 — Jul 2025",
    description: "Worked in the NETSOL Financial Suite department on enterprise software development.",
    achievements: [
      "Developed a University Management System using Angular, .NET Core, SQL Server, and REST APIs",
      "Designed responsive user interfaces and collaborated with senior engineers on production-grade applications",
      "Applied Agile methodologies, Git version control, and software engineering best practices",
    ],
    technologies: ["Angular", ".NET Core", "SQL Server", "REST APIs"],
    companyUrl: "https://www.netsoltech.com/",
    current: false,
    sortOrder: 3,
  },
  {
    slug: "metadiligence",
    company: "MetaDiligence",
    role: "Web Development Instructor",
    location: "Lahore, Pakistan",
    period: "Feb 2025 — Jun 2025",
    description: "Mentored students in full-stack web development with the MERN stack.",
    achievements: [
      "Delivered hands-on training in HTML, CSS, JavaScript, React.js, Node.js, and MongoDB",
      "Mentored students through full-stack MERN projects and modern web development practices",
      "Conducted code reviews, debugging sessions, and career guidance for aspiring developers",
      "Designed practical assignments focused on real-world software engineering concepts",
    ],
    technologies: ["React", "Node.js", "MongoDB", "JavaScript", "HTML/CSS"],
    current: false,
    sortOrder: 4,
  },
  {
    slug: "asplotech",
    company: "Asplotech",
    role: "Web Developer",
    location: "Remote",
    period: "Oct 2024 — Dec 2024",
    description: "Developed responsive web applications using modern JavaScript frameworks.",
    achievements: [
      "Built reusable UI components and integrated REST APIs into production applications",
      "Worked closely with designers and developers to deliver high-quality user experiences",
      "Fixed bugs, improved performance, and contributed to multiple client projects",
    ],
    technologies: ["JavaScript", "React", "REST APIs", "CSS"],
    current: false,
    sortOrder: 5,
  },
];

const seedBlogPosts = [
  {
    slug: "building-mern-catering-platform-rbac",
    title: "Building a MERN Catering Platform with Role-Based Access Control",
    excerpt: "A deep dive into architecting a full-stack catering management system with secure RBAC, real-time order tracking, and scalable microservices.",
    content: `# Building a MERN Catering Platform with Role-Based Access Control

In this post, I'll walk through the architecture decisions and implementation details of building a comprehensive catering management platform using the MERN stack.

## The Challenge

The client needed a system that could handle:
- Multiple user roles (Admin, Caterer, Customer, Delivery)
- Real-time order tracking
- Inventory management
- Secure payment processing

## Architecture Overview

We chose a microservices architecture with the following components:

1. **API Gateway** - Kong for routing and rate limiting
2. **Auth Service** - JWT-based authentication with refresh tokens
3. **Order Service** - Real-time order management with Socket.io
4. **Inventory Service** - Stock management and alerts
5. **Payment Service** - Stripe integration

## Role-Based Access Control

The RBAC system uses a hierarchical permission model:

\`\`\`javascript
const permissions = {
  admin: ['read', 'write', 'delete', 'manage-users'],
  caterer: ['read', 'write', 'manage-orders'],
  customer: ['read', 'create-orders'],
  delivery: ['read', 'update-delivery-status']
};
\`\`\`

## Key Takeaways

1. Start with a solid authentication foundation
2. Use middleware for permission checking
3. Implement audit logging for sensitive operations
4. Test edge cases thoroughly

The project is now serving thousands of orders daily with 99.9% uptime.`,
    coverImage: null,
    tags: ["MERN Stack", "RBAC", "Node.js", "MongoDB", "Architecture"],
    author: "Moaz Munawar",
    published: true,
    publishedAt: new Date("2024-11-15"),
    readingTime: 8,
  },
  {
    slug: "nextjs-performance-seo-optimization",
    title: "Next.js Performance & SEO Optimization: A Complete Guide",
    excerpt: "Learn how to optimize your Next.js application for lightning-fast performance and top search engine rankings.",
    content: `# Next.js Performance & SEO Optimization: A Complete Guide

Performance and SEO go hand in hand. In this guide, I'll share the techniques I use to build fast, SEO-friendly Next.js applications.

## Image Optimization

Next.js Image component is powerful, but there's more you can do:

\`\`\`jsx
<Image
  src={image}
  alt={alt}
  fill
  sizes="(max-width: 768px) 100vw, 50vw"
  placeholder="blur"
  blurDataURL={blurUrl}
  priority={aboveFold}
/>
\`\`\`

## Core Web Vitals

Focus on these metrics:

- **LCP** (Largest Contentful Paint) - Optimize images, fonts
- **FID** (First Input Delay) - Minimize JavaScript
- **CLS** (Cumulative Layout Shift) - Reserve space for dynamic content

## SEO Best Practices

1. Use generateMetadata for dynamic pages
2. Implement JSON-LD structured data
3. Create a comprehensive sitemap.ts
4. Add proper Open Graph tags

## Results

After implementing these optimizations:
- Lighthouse Performance: 95+
- SEO Score: 100
- Mobile Speed Index: Under 2 seconds

The key is measuring, iterating, and staying up to date with best practices.`,
    coverImage: null,
    tags: ["Next.js", "SEO", "Performance", "Web Vitals", "Optimization"],
    author: "Moaz Munawar",
    published: true,
    publishedAt: new Date("2024-10-28"),
    readingTime: 6,
  },
  {
    slug: "keep-alive-uptime-monitoring-nodejs",
    title: "Building a Keep-Alive Uptime Monitoring System in Node.js",
    excerpt: "How I built a lightweight uptime monitoring system to keep my hobby projects alive on free-tier hosting.",
    content: `# Building a Keep-Alive Uptime Monitoring System in Node.js

Free-tier hosting platforms often spin down inactive applications. Here's how I built a system to keep them alive.

## The Problem

Services like Render, Railway, and Heroku spin down free apps after 15-30 minutes of inactivity. This results in:
- Slow cold starts (30+ seconds)
- Poor user experience
- Missed webhook deliveries

## The Solution

A lightweight Node.js service that:
1. Pings your endpoints at regular intervals
2. Logs response times and status codes
3. Sends alerts on failures
4. Provides a dashboard for monitoring

## Implementation

\`\`\`javascript
const axios = require('axios');
const cron = require('node-cron');

const endpoints = [
  'https://app1.example.com/health',
  'https://app2.example.com/api/ping',
];

cron.schedule('*/5 * * * *', async () => {
  for (const url of endpoints) {
    const start = Date.now();
    try {
      const res = await axios.get(url, { timeout: 10000 });
      console.log(\`\${url}: \${res.status} in \${Date.now() - start}ms\`);
    } catch (error) {
      console.error(\`\${url}: FAILED - \${error.message}\`);
      // Send alert
    }
  }
});
\`\`\`

## Hosting the Monitor

The irony is you need a host that doesn't sleep. Options:
- GitHub Actions (cron workflow)
- Cloudflare Workers (free tier)
- Always-on VPS ($5/month)

## Results

My free-tier apps now stay warm with consistent sub-second response times.`,
    coverImage: null,
    tags: ["Node.js", "DevOps", "Monitoring", "Uptime", "Free Tier"],
    author: "Moaz Munawar",
    published: true,
    publishedAt: new Date("2024-09-10"),
    readingTime: 5,
  },
];

const seedServices = [
  {
    slug: "full-stack-web-apps",
    title: "Full-stack web apps",
    description:
      "End-to-end product builds — auth, dashboards, APIs, and UIs that stay maintainable after launch. Suitable for startups, internal tools, and public platforms.",
    features: [],
    sortOrder: 0,
  },
  {
    slug: "nextjs-mern-builds",
    title: "Next.js & MERN builds",
    description:
      "Production Next.js frontends and MERN backends with TypeScript, clean architecture, and performance habits that help SEO and Core Web Vitals.",
    features: [],
    sortOrder: 1,
  },
  {
    slug: "enterprise-government",
    title: "Enterprise & government systems",
    description:
      "Role-based access, reporting, and high-trust workflows. Prior work includes national programme platforms serving real users at scale.",
    features: [],
    sortOrder: 2,
  },
  {
    slug: "apis-integrations",
    title: "APIs, integrations & hardening",
    description:
      "REST APIs, third-party integrations, bug fixes, and performance passes on existing codebases when you need a reliable engineer, not a rewrite for its own sake.",
    features: [],
    sortOrder: 3,
  },
];

const seedSettings = [
  { key: "heroTitle", value: "Moaz Munawar" },
  { key: "heroSubtitle", value: "Full Stack Software Engineer" },
  { key: "heroDescription", value: "MERN • Next.js • TypeScript • Node.js" },
  {
    key: "introText",
    value:
      "I build products after doing the research, and I use modern tools to ship faster without letting the quality slip. Right now I'm crafting full-stack experiences with the MERN stack, Next.js, and TypeScript — from government platforms and enterprise dashboards to the side projects I ship for fun. I care about clean architecture, fast interfaces, and systems that still feel good to use months later.",
  },
  { key: "portrait", value: "/portrait.webp" },
  { key: "aboutText", value: "I'm Moaz Munawar (Muhammad Moaz Munawar), a Full Stack Software Engineer based in Lahore, Pakistan, also known as Moaz Malik. With expertise in the MERN stack, Next.js, and TypeScript, I transform complex requirements into elegant digital solutions. Currently at Stackerra, I've built enterprise systems serving thousands of users, including the Digital Youth Hub for the Prime Minister Youth Programme (built at Corvit Networks).\n\nWhen I'm not working, I'm usually reading, sketching ideas, or experimenting with new frameworks and side projects." },
  { key: "email", value: "moazmalik.dev@gmail.com" },
  { key: "linkedIn", value: "https://www.linkedin.com/in/moaz-malik-dev/" },
  { key: "github", value: "https://github.com/Moaz007Malik" },
  { key: "location", value: "Lahore, Pakistan" },
  { key: "footerText", value: "© 2025 Moaz Munawar. All rights reserved." },
];

async function seed() {
  console.log("🌱 Seeding database...\n");

  try {
    // Clear existing data
    console.log("Clearing existing data...");
    await db.delete(projects);
    await db.delete(experiences);
    await db.delete(blogPosts);
    await db.delete(services);
    await db.delete(siteSettings);

    // Seed projects
    console.log("Seeding projects...");
    for (const project of seedProjects) {
      await db.insert(projects).values(project);
      console.log(`  ✓ ${project.title}`);
    }

    // Seed experiences
    console.log("\nSeeding experiences...");
    for (const exp of seedExperiences) {
      await db.insert(experiences).values(exp);
      console.log(`  ✓ ${exp.company}`);
    }

    // Seed blog posts
    console.log("\nSeeding blog posts...");
    for (const post of seedBlogPosts) {
      await db.insert(blogPosts).values(post);
      console.log(`  ✓ ${post.title}`);
    }

    // Seed services
    console.log("\nSeeding services...");
    for (const service of seedServices) {
      await db.insert(services).values(service);
      console.log(`  ✓ ${service.title}`);
    }

    // Seed site settings
    console.log("\nSeeding site settings...");
    for (const setting of seedSettings) {
      await db.insert(siteSettings).values(setting);
      console.log(`  ✓ ${setting.key}`);
    }

    console.log("\n✅ Database seeded successfully!");
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
}

seed();
