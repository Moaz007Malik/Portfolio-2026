import type { Metadata, Viewport } from "next";
import { Outfit, Syne } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import SiteChrome from "@/components/SiteChrome";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://moazmalik.vercel.app";

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Moaz Munawar | Full Stack Software Engineer — MERN, Next.js, TypeScript",
    template: "%s | Moaz Munawar",
  },
  description:
    "Moaz Munawar is a Full Stack Software Engineer based in Lahore, Pakistan, specializing in MERN Stack, Next.js, and TypeScript. Building scalable enterprise web applications, government platforms, and modern digital solutions.",
  keywords: [
    "Moaz Munawar",
    "Full Stack Developer",
    "Software Engineer",
    "MERN Stack",
    "Next.js",
    "TypeScript",
    "React",
    "Node.js",
    "MongoDB",
    "Web Developer",
    "Lahore",
    "Pakistan",
    "Government College University Faisalabad",
  ],
  authors: [{ name: "Moaz Munawar", url: siteUrl }],
  creator: "Moaz Munawar",
  publisher: "Moaz Munawar",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Moaz Munawar Portfolio",
    title: "Moaz Munawar | Full Stack Software Engineer — MERN, Next.js, TypeScript",
    description:
      "Full Stack Software Engineer based in Lahore, Pakistan. Building scalable enterprise web applications with MERN Stack, Next.js, and TypeScript.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Moaz Munawar - Full Stack Software Engineer",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Moaz Munawar | Full Stack Software Engineer",
    description:
      "Full Stack Software Engineer based in Lahore, Pakistan. MERN Stack, Next.js, TypeScript.",
    images: ["/og-image.png"],
    creator: "@moazmunawar",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon",
    apple: "/apple-icon",
  },
  manifest: "/manifest.webmanifest",
  category: "technology",
};

function JsonLd() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://moazmalik.vercel.app";
  
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: "Moaz Munawar",
    givenName: "Moaz",
    familyName: "Munawar",
    jobTitle: "Full Stack Software Engineer",
    description:
      "Full Stack Software Engineer specializing in MERN Stack, Next.js, and TypeScript. Building scalable enterprise web applications.",
    url: siteUrl,
    email: "mailto:moaz007malik@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lahore",
      addressCountry: "Pakistan",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Government College University",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Faisalabad",
        addressCountry: "Pakistan",
      },
    },
    knowsAbout: [
      "MERN Stack",
      "Next.js",
      "TypeScript",
      "React",
      "Node.js",
      "MongoDB",
      "SQL Server",
      "REST APIs",
      "Enterprise Software Development",
    ],
    sameAs: ["https://www.linkedin.com/in/moaz-munawar/"],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: "Moaz Munawar Portfolio",
    description:
      "Personal portfolio of Moaz Munawar, Full Stack Software Engineer based in Lahore, Pakistan.",
    publisher: {
      "@id": `${siteUrl}/#person`,
    },
    inLanguage: "en-US",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <JsonLd />
      </head>
      <body
        className={`${outfit.variable} ${syne.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <Providers>
          <SiteChrome />
          {children}
        </Providers>
      </body>
    </html>
  );
}
