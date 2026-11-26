export interface Experience {
  id: number;
  slug: string;
  // TODO: Update title when confirmed by Moaz
  title: string;
  company: string;
  companyDescription?: string;
  period: string;
  startDate?: string;
  endDate?: string;
  location?: string;
  type?: "full-time" | "part-time" | "contract" | "internship";
  description: string[];
  technologies: string[];
  link?: string;
  isCurrent: boolean;
}

export const experiences: Experience[] = [
  {
    id: 1,
    slug: "stackerra",
    // TODO: Confirm exact job title with Moaz - displaying as company name only for now
    title: "Stackerra — Software & Web Studio",
    company: "Stackerra",
    companyDescription: "Software and web development studio specializing in custom POS systems (web and desktop, offline-first), headless CMS platforms, enterprise/management software, and SEO-first websites.",
    period: "Present",
    // TODO: Add start date when confirmed
    startDate: undefined,
    endDate: undefined,
    location: "Remote",
    type: "full-time",
    description: [
      "Building custom POS systems with offline-first capabilities for web and desktop",
      "Developing headless CMS platforms and enterprise management software",
      "Creating SEO-optimized websites with React, Next.js, and Node.js",
    ],
    technologies: ["React", "Next.js", "Node.js", "TypeScript", "Tailwind CSS"],
    link: "https://www.stackerra.com/",
    isCurrent: true,
  },
  {
    id: 2,
    slug: "corvit-networks",
    title: "Full Stack Software Engineer",
    company: "Corvit Networks",
    period: "Oct 2025 - Present",
    startDate: "2025-10",
    location: "Lahore, Pakistan",
    type: "full-time",
    description: [
      "Built the Digital Youth Hub (Prime Minister Youth Programme) from scratch using the MERN Stack.",
      "Enhanced PMYB&ALS by implementing new features, integrating REST APIs, resolving production issues, and optimizing application performance.",
      "Developed enterprise ERP and CRM systems featuring RBAC, authentication, dashboards, reporting modules, and workflow automation.",
      "Collaborated with cross-functional teams using Agile methodologies to deliver scalable and secure software solutions.",
    ],
    technologies: ["Node.js", "Express", "TypeScript", "MongoDB", "SQL Server"],
    isCurrent: true,
  },
  {
    id: 3,
    slug: "netsol-technologies",
    title: "Software Engineering Intern",
    company: "NETSOL Technologies",
    period: "May 2025 - Jul 2025",
    startDate: "2025-05",
    endDate: "2025-07",
    location: "Lahore, Pakistan",
    type: "internship",
    description: [
      "Worked in the NETSOL Financial Suite department on enterprise software development.",
      "Developed a University Management System using Angular, .NET Core, SQL Server, and REST APIs.",
      "Designed responsive user interfaces and collaborated with senior engineers on production-grade applications.",
      "Applied Agile methodologies, Git version control, and software engineering best practices.",
    ],
    technologies: ["Angular", ".NET Core", "SQL Server", "REST APIs"],
    link: "https://www.netsoltech.com/",
    isCurrent: false,
  },
  {
    id: 4,
    slug: "metadiligence",
    title: "Web Development Instructor",
    company: "MetaDiligence",
    period: "Feb 2025 - Jun 2025",
    startDate: "2025-02",
    endDate: "2025-06",
    location: "Lahore, Pakistan",
    type: "part-time",
    description: [
      "Delivered hands-on training in HTML, CSS, JavaScript, React.js, Node.js, and MongoDB.",
      "Mentored students through full-stack MERN projects and modern web development practices.",
      "Conducted code reviews, debugging sessions, and career guidance for aspiring developers.",
      "Designed practical assignments focused on real-world software engineering concepts.",
    ],
    technologies: ["React", "Node.js", "MongoDB", "JavaScript", "HTML/CSS"],
    isCurrent: false,
  },
  {
    id: 5,
    slug: "asplotech",
    title: "Web Developer",
    company: "Asplotech",
    period: "Oct 2024 - Dec 2024",
    startDate: "2024-10",
    endDate: "2024-12",
    location: "Remote",
    type: "full-time",
    description: [
      "Developed responsive web applications using modern JavaScript frameworks.",
      "Built reusable UI components and integrated REST APIs into production applications.",
      "Worked closely with designers and developers to deliver high-quality user experiences.",
      "Fixed bugs, improved performance, and contributed to multiple client projects.",
    ],
    technologies: ["JavaScript", "React", "REST APIs", "CSS"],
    isCurrent: false,
  },
];

export function getExperienceBySlug(slug: string): Experience | undefined {
  return experiences.find((e) => e.slug === slug);
}

export function getAllExperienceSlugs(): string[] {
  return experiences.map((e) => e.slug);
}

export function getCurrentExperiences(): Experience[] {
  return experiences.filter((e) => e.isCurrent);
}
