import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/home/PageShell";
import PageHero from "@/components/home/PageHero";
import { SITE_URL } from "@/lib/site";
import { getServices, getSiteSettings } from "@/lib/content";
import { faqPageJsonLd, type FaqItem } from "@/lib/faq";

export const metadata: Metadata = {
  title: "Services | Hire a Full Stack / Next.js / MERN Developer in Lahore, Pakistan",
  description:
    "Hire Moaz Munawar — a full stack developer in Lahore, Pakistan — for Next.js, MERN, TypeScript, and enterprise web apps. Clear process, production-ready delivery, government and startup experience.",
  keywords: [
    "full stack developer Lahore",
    "Next.js developer Pakistan",
    "hire MERN developer",
    "React developer Lahore",
    "TypeScript developer Pakistan",
    "freelance full stack engineer",
  ],
  alternates: { canonical: `${SITE_URL}/services` },
  openGraph: {
    title: "Services | Moaz Munawar — Full Stack Developer Lahore",
    description:
      "Next.js, MERN, and TypeScript development for products that need to ship clean and scale. Based in Lahore, open to remote.",
    url: `${SITE_URL}/services`,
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

function servicesFaqs(email: string): FaqItem[] {
  return [
    {
      question: "Do you work with clients outside Lahore?",
      answer:
        "Yes. I am based in Lahore, Pakistan, and work remotely with teams worldwide.",
    },
    {
      question: "What stacks do you specialize in?",
      answer:
        "Next.js, React, TypeScript, Node.js, and the broader MERN stack, plus SQL databases when the product needs them.",
    },
    {
      question: "How do I hire you?",
      answer: `Email ${email} with a short brief. I reply with fit, timeline, and next steps.`,
    },
    {
      question: "How much does a project cost?",
      answer: `Pricing depends on the scope: what needs to be built, what already exists, and how you want to work together after launch. I do not use a single public rate, because a landing page, a full product, and a hardening pass on an existing codebase are different jobs. Email ${email} with a short brief and I will come back with whether it is a fit, a timeline, and a quote.`,
    },
    {
      question: "How long does a typical project take?",
      answer:
        "Timelines also depend on scope and on how quickly we can agree on the first version. After we align on goals, constraints and what can wait, I give a clear outline of what ships and when. I build in small vertical slices and share working demos as we go, so you see progress in the product rather than waiting until the end.",
    },
    {
      question: "How do you work with international clients and time zones?",
      answer:
        "I am based in Lahore, Pakistan (UTC+5) and work remotely with teams worldwide. That time zone overlaps well with the Gulf and Europe, and a few overlapping hours with North America are usually easy to arrange if we agree on them at the start. We can keep a shared board and regular demo calls so progress stays visible across time zones.",
    },
    {
      question: "Do you offer maintenance and support after launch?",
      answer:
        "Yes. After we deploy, I document the handoff so you can keep the codebase, and we can tighten what production teaches us. Optional retainers are available if you want ongoing iteration, fixes and improvements after launch. Even without a retainer, the handoff should include documentation, environment setup and access to the accounts you own.",
    },
    {
      question: "How does payment and the process work?",
      answer: `Engagements usually run in three stages: we scope the work, I build and demo in slices, then we ship and optionally support the product. We agree the outline and commercial terms before serious build work starts, and payment is tied to that agreed plan rather than an open-ended arrangement. To start, email ${email} with a short brief.`,
    },
  ];
}

function ServicesJsonLd({ email, faqs }: { email: string; faqs: FaqItem[] }) {
  const faqLd = faqPageJsonLd(faqs);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Full Stack Web Development",
        provider: { "@id": `${SITE_URL}/#person` },
        areaServed: ["Lahore", "Pakistan", "Remote"],
        serviceType: [
          "Full stack development",
          "Next.js development",
          "MERN stack development",
        ],
        url: `${SITE_URL}/services`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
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
  const [settings, offerings] = await Promise.all([getSiteSettings(), getServices()]);
  const faqs = servicesFaqs(settings.email);

  return (
    <PageShell>
      <ServicesJsonLd email={settings.email} faqs={faqs} />
      <PageHero
        title="Services"
        size="lg"
        back={{ href: "/", label: "Home" }}
        eyebrow="Hire a full stack developer"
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
            href="/projects"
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
                <dd className="mt-4 max-w-3xl text-lg leading-relaxed text-foreground/75">{faq.answer}</dd>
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
