import "./load-env";
import { requireDb } from "../src/lib/db";
import { services } from "../src/lib/db/schema";

const seedServices = [
  {
    slug: "full-stack-web-apps",
    title: "Full-stack web apps",
    description:
      "End-to-end product builds — auth, dashboards, APIs, and UIs that stay maintainable after launch. Suitable for startups, internal tools, and public platforms.",
    features: [] as string[],
    sortOrder: 0,
  },
  {
    slug: "nextjs-mern-builds",
    title: "Next.js & MERN builds",
    description:
      "Production Next.js frontends and MERN backends with TypeScript, clean architecture, and performance habits that help SEO and Core Web Vitals.",
    features: [] as string[],
    sortOrder: 1,
  },
  {
    slug: "enterprise-government",
    title: "Enterprise & government systems",
    description:
      "Role-based access, reporting, and high-trust workflows. Prior work includes national programme platforms serving real users at scale.",
    features: [] as string[],
    sortOrder: 2,
  },
  {
    slug: "apis-integrations",
    title: "APIs, integrations & hardening",
    description:
      "REST APIs, third-party integrations, bug fixes, and performance passes on existing codebases when you need a reliable engineer, not a rewrite for its own sake.",
    features: [] as string[],
    sortOrder: 3,
  },
];

async function main() {
  const db = requireDb();
  const existing = await db.select().from(services);
  console.log(`Existing services: ${existing.length}`);

  if (existing.length > 0) {
    for (const row of existing) {
      console.log(`  - ${row.slug}`);
    }
    return;
  }

  for (const service of seedServices) {
    await db.insert(services).values(service);
    console.log(`  ✓ ${service.title}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
