import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/home/PageShell";
import PageHero from "@/components/home/PageHero";
import { SITE_URL } from "@/lib/site";
import { getProjectBySlug, getServices, getSiteSettings } from "@/lib/content";
import { faqPageJsonLd, type FaqItem } from "@/lib/faq";

export const metadata: Metadata = {
  title: "Hire a Full Stack Developer in Lahore, Pakistan",
  description:
    "Hire Moaz Munawar, a full stack developer in Lahore, for Next.js, MERN, and TypeScript. Government and enterprise experience, clear process, remote-friendly.",
  keywords: [
    "full stack developer Lahore",
    "Next.js developer Pakistan",
    "hire MERN developer",
    "React developer Lahore",
    "TypeScript developer Pakistan",
    "freelance full stack engineer",
    "hire full stack developer Pakistan",
  ],
  alternates: { canonical: `${SITE_URL}/services/` },
  openGraph: {
    title: "Hire a Full Stack Developer in Lahore, Pakistan | Moaz Munawar",
    description:
      "Hire Moaz Munawar, a full stack developer in Lahore, for Next.js, MERN, and TypeScript. Government and enterprise experience, clear process, remote-friendly.",
    url: `${SITE_URL}/services/`,
  },
};

const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Express",
  "MongoDB",
  "SQL Server",
  "PostgreSQL",
  "Tailwind CSS",
  "REST APIs",
];

const steps = [
  {
    n: "01",
    title: "Scope",
    body: "We align on goals, constraints, and success metrics. You get a clear outline of what ships and what can wait.",
  },
  {
    n: "02",
    title: "Build",
    body: "I design the architecture, ship in small vertical slices, and keep you in the loop with working demos — not slide decks.",
  },
  {
    n: "03",
    title: "Ship & support",
    body: "Deploy, document the handoff, and tighten what production teaches us. Optional retainers for iteration after launch.",
  },
];

const resultSlugs = ["digital-youth-hub", "pmyb-als"] as const;

function servicesFaqs(email: string): FaqItem[] {
  return [
    {
      question: "How do I hire a full stack developer in Lahore or remotely?",
      answer: `Email ${email} with a short brief: the product, your stack if you have one, the timeline, and any live links. I'll reply with whether it's a fit, a suggested shape for the work, and a quote. I'm based in Lahore and work with clients in Pakistan and remotely.`,
    },
    {
      question: "Do you take freelance and remote work outside Pakistan?",
      answer:
        "Yes. I work remotely from Lahore (UTC+5), which fully overlaps with the Gulf and overlaps well with the UK and Europe. A few overlapping hours with North America are easy to arrange if we agree on them at the start.",
    },
    {
      question: "What's the difference between hiring you and hiring on Upwork or through an agency?",
      answer:
        "You work directly with me, not with a bench of unknown contractors. I'm a fit when you want one engineer to own a Next.js or MERN product end to end. An agency suits you better if you need a large team or a project manager from day one.",
    },
    {
      question: "Which stacks do you actually use?",
      answer:
        "Next.js, React, TypeScript, Node.js, Express and MongoDB (the MERN stack), plus SQL Server or PostgreSQL when a project needs a relational database.",
    },
    {
      question: "Have you built government or enterprise systems?",
      answer:
        "Yes. I built the Digital Youth Hub for the Prime Minister Youth Programme from scratch on the MERN stack, and I worked on the Prime Minister's Youth Business & Agriculture Loan Scheme platform: new features, API integrations and production fixes. Both are covered in the case studies on this site.",
    },
    {
      question: "How much does it cost to hire you?",
      answer:
        "There's no single public rate, because a marketing site, a full product and a cleanup of an existing app are different jobs. Send me a short brief and I'll tell you whether it's a fit, then quote either a fixed scope or a weekly or monthly arrangement.",
    },
    {
      question: "How long does a typical project take?",
      answer:
        "Once we agree on the first version, I'll give you a written outline of what ships and when. I build in small working pieces and share demos as I go. A focused build often takes a few weeks, and a larger platform is planned in milestones.",
    },
    {
      question: "Do you offer support after launch, and who owns the code?",
      answer:
        "You own the repository, hosting, domain and accounts from day one. I document the handoff and can stay on a retainer for fixes and new features.",
    },
  ];
}

function linkifyEmail(text: string, email: string) {
  if (!email || !text.includes(email)) return text;
  const parts = text.split(email);
  return parts.flatMap((part, i) =>
    i < parts.length - 1
      ? [
          part,
          <a key={i} href={`mailto:${email}`} className="hover-line text-foreground">
            {email}
          </a>,
        ]
      : [part]
  );
}

function ServicesJsonLd({ faqs }: { faqs: FaqItem[] }) {
  const faqLd = faqPageJsonLd(faqs);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/services/#service`,
        name: "Full Stack Web Development",
        description:
          "Hire Moaz Munawar for Next.js, MERN, and TypeScript development — government and enterprise web apps with a clear process.",
        provider: { "@id": `${SITE_URL}/#person` },
        url: `${SITE_URL}/services/`,
        areaServed: [
          {
            "@type": "City",
            name: "Lahore",
            containedInPlace: {
              "@type": "Country",
              name: "Pakistan",
            },
          },
          {
            "@type": "Place",
            name: "Remote",
          },
        ],
        serviceType: [
          "Full stack development",
          "Next.js development",
          "MERN stack development",
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${SITE_URL}/services/`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqLd.mainEntity,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default async function ServicesPage() {
  const [settings, offerings, ...resultProjects] = await Promise.all([
    getSiteSettings(),
    getServices(),
    ...resultSlugs.map((slug) => getProjectBySlug(slug)),
  ]);
  const faqs = servicesFaqs(settings.email);
  const results = resultProjects.flatMap((project) => (project ? [project] : []));

  return (
    <PageShell>
      <ServicesJsonLd faqs={faqs} />
      <PageHero
        title="Hire a Full Stack Developer"
        size="lg"
        back={{ href: "/", label: "Home" }}
        eyebrow="Lahore, Pakistan · Remote"
      >
        <p className="max-w-2xl text-lg leading-relaxed text-foreground/75 md:text-xl">
          Looking for a <strong className="font-medium text-foreground">full stack developer in Lahore</strong>, a{" "}
          <strong className="font-medium text-foreground">Next.js developer in Pakistan</strong>, or someone to{" "}
          <strong className="font-medium text-foreground">hire for MERN</strong>? I build production web systems —
          research first, ship clean, and leave code you can keep.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${settings.email}?subject=Project%20inquiry`}
            className="label inline-flex h-11 items-center rounded-full bg-foreground px-6 text-background transition-opacity hover:opacity-90"
          >
            Start a project →
          </a>
          <Link
            href="/projects/"
            className="label inline-flex h-11 items-center rounded-full border border-foreground px-6 transition-colors hover:bg-foreground hover:text-background"
          >
            See selected work
          </Link>
        </div>
      </PageHero>

      <div className="px-5 md:px-8">
        <section className="mt-20 border-t border-border pt-10 md:mt-28 md:pt-14">
          <p className="label text-muted">What I build</p>
          <h2 className="mt-4 max-w-3xl text-3xl leading-tight md:text-5xl">
            Product-ready software for teams that need reliability, not prototypes that stall.
          </h2>
          <ul className="mt-14 grid gap-10 md:grid-cols-2 md:gap-x-16 md:gap-y-14">
            {offerings.map((item) => (
              <li key={item.slug} className="border-t border-border pt-6">
                <h3 className="text-xl md:text-2xl">
                  {item.icon ? <span className="mr-2">{item.icon}</span> : null}
                  {item.title}
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-foreground/75">{item.description}</p>
                {item.features.length > 0 && (
                  <ul className="mt-4 space-y-2 text-foreground/70">
                    {item.features.map((feature) => (
                      <li key={feature} className="text-base">
                        — {feature}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </section>

        {results.length > 0 && (
          <section className="mt-24 border-t border-border pt-10 md:mt-32 md:pt-14">
            <p className="label text-muted">Selected results</p>
            <h2 className="mt-4 max-w-3xl text-3xl leading-tight md:text-5xl">
              Government platforms I&apos;ve shipped and strengthened
            </h2>
            <ul className="mt-14 grid gap-8 md:grid-cols-2 md:gap-12">
              {results.map((project) => (
                <li key={project.slug} className="border-t border-border pt-6">
                  <Link href={`/projects/${project.slug}/`} className="group block">
                    <h3 className="text-xl transition-colors duration-500 group-hover:text-muted md:text-2xl">
                      {project.title}
                    </h3>
                    {project.subtitle && (
                      <p className="label mt-3 text-muted">{project.subtitle}</p>
                    )}
                    <p className="mt-4 text-lg leading-relaxed text-foreground/75">
                      {project.description}
                    </p>
                    <span className="label mt-6 inline-block">View case study →</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-24 border-t border-border pt-10 md:mt-32 md:pt-14">
          <p className="label text-muted">Stack</p>
          <h2 className="mt-4 max-w-2xl text-3xl leading-tight md:text-5xl">Tools I use every week</h2>
          <p className="mt-6 max-w-xl text-lg text-foreground/75">
            MERN and Next.js are the core. TypeScript by default. The database follows the product — MongoDB when
            document flexibility wins, SQL when the domain demands it.
          </p>
          <ul className="mt-10 flex flex-wrap gap-2">
            {stack.map((tech) => (
              <li key={tech} className="label inline-flex h-9 items-center rounded-full border border-border px-4">
                {tech}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-24 border-t border-border pt-10 md:mt-32 md:pt-14">
          <p className="label text-muted">Process</p>
          <h2 className="mt-4 max-w-2xl text-3xl leading-tight md:text-5xl">How engagements usually run</h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-12">
            {steps.map((step) => (
              <li key={step.n} className="border-t border-border pt-6">
                <span className="label text-muted">{step.n}</span>
                <h3 className="mt-4 text-xl md:text-2xl">{step.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-foreground/75">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-24 border-t border-border pt-10 md:mt-32 md:pt-14" aria-labelledby="services-faq">
          <p className="label text-muted">FAQ</p>
          <h2 id="services-faq" className="mt-4 max-w-3xl text-3xl leading-tight md:text-5xl">
            Frequently asked questions
          </h2>
          <dl className="mt-14 space-y-0">
            {faqs.map((faq) => (
              <div key={faq.question} className="border-t border-border py-8 last:border-b">
                <dt className="text-xl md:text-2xl">{faq.question}</dt>
                <dd className="mt-4 max-w-3xl text-lg leading-relaxed text-foreground/75">
                  {linkifyEmail(faq.answer, settings.email)}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-24 border-t border-border py-16 md:mt-32 md:py-24">
          <p className="label text-muted">Based in Lahore · Open to remote</p>
          <h2 className="mt-6 max-w-3xl text-[clamp(2.4rem,7vw,5.5rem)] leading-[0.95]">
            Ready to hire a MERN / Next.js developer who ships?
          </h2>
          <p className="mt-6 max-w-xl text-lg text-foreground/75">
            Send a short brief — goals, timeline, and links if you have them. I&apos;ll tell you quickly whether I&apos;m
            the right fit.
          </p>
          <a
            href={`mailto:${settings.email}?subject=Project%20inquiry`}
            className="label mt-10 inline-flex h-12 items-center rounded-full bg-foreground px-7 text-background transition-opacity hover:opacity-90"
          >
            Email {settings.email} →
          </a>
        </section>
      </div>
    </PageShell>
  );
}
