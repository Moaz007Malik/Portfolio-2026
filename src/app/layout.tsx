import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Providers from "@/components/Providers";
import SiteChrome from "@/components/SiteChrome";
import { prefsBootScript } from "@/components/ink/boot-script";
import { SITE_URL } from "@/lib/site";
import { DEFAULT_OG_IMAGE, jsonLdScript } from "@/lib/seo";

const uncutSans = localFont({
  variable: "--font-uncut",
  display: "swap",
  src: [
    { path: "../../node_modules/@fontsource/uncut-sans/files/uncut-sans-latin-300-normal.woff2", weight: "300" },
    { path: "../../node_modules/@fontsource/uncut-sans/files/uncut-sans-latin-400-normal.woff2", weight: "400" },
    { path: "../../node_modules/@fontsource/uncut-sans/files/uncut-sans-latin-500-normal.woff2", weight: "500" },
    { path: "../../node_modules/@fontsource/uncut-sans/files/uncut-sans-latin-600-normal.woff2", weight: "600" },
  ],
});

export const viewport: Viewport = {
  themeColor: "#e9e9e6",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Moaz Munawar | Full Stack Engineer (MERN, Next.js) in Lahore",
    template: "%s | Moaz Munawar",
  },
  description:
    "Moaz Munawar, also known as Moaz Malik, is a full stack engineer in Lahore building government and enterprise apps with Next.js, MERN and TypeScript.",
  keywords: [
    "Moaz Munawar",
    "Moaz Malik",
    "Muhammad Moaz Munawar",
    "Muhammad Moaz",
    "Full Stack Developer",
    "Software Engineer",
    "MERN Stack",
    "Next.js",
    "TypeScript",
    "React",
    "Node.js",
    "MongoDB",
    "Lahore",
    "Pakistan",
    "Next.js developer Pakistan",
    "Full Stack Developer Pakistan",
    "MERN developer Pakistan",
    "hire MERN developer",
    "hire full stack developer Lahore",
  ],
  authors: [{ name: "Moaz Munawar", url: SITE_URL }],
  creator: "Moaz Munawar",
  publisher: "Moaz Munawar",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: "Moaz Munawar Portfolio",
    title: "Moaz Munawar | Full Stack Engineer (MERN, Next.js) in Lahore",
    description:
      "Moaz Munawar, also known as Moaz Malik, is a full stack engineer in Lahore building government and enterprise apps with Next.js, MERN and TypeScript.",
    images: [DEFAULT_OG_IMAGE],
  },
  applicationName: "Moaz Malik",
  twitter: {
    card: "summary_large_image",
    title: "Moaz Munawar | Full Stack Engineer (MERN, Next.js) in Lahore",
    description:
      "Moaz Munawar, also known as Moaz Malik, is a full stack engineer in Lahore building government and enterprise apps with Next.js, MERN and TypeScript.",
    images: [DEFAULT_OG_IMAGE.url],
    creator: "@MoazMalik12",
    site: "@MoazMalik12",
  },
  verification: {
    other: {
      "msvalidate.01": "14DEB44EABA905D41067F3438ED99D41",
      "ahrefs-site-verification":
        "0ce293dfe66803cc3460f7a7952af679a5c99ce557fed0f92196c61fc4347dec",
    },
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
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
  category: "technology",
};

function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Moaz Munawar",
        alternateName: ["Moaz Malik", "Muhammad Moaz Munawar"],
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon.png`,
          width: 512,
          height: 512,
        },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#stackerra`,
        name: "Stackerra",
        url: "https://www.stackerra.com/",
        logo: `${SITE_URL}/projects/stackerra.webp`,
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Moaz Munawar",
        alternateName: [
          "Moaz Malik",
          "Muhammad Moaz Munawar",
          "Muhammad Moaz",
        ],
        givenName: "Moaz",
        additionalName: "Muhammad",
        familyName: "Munawar",
        jobTitle: "Full Stack Software Engineer",
        description:
          "Moaz Munawar, also known as Moaz Malik, is a full stack software engineer based in Lahore, Pakistan. He builds web applications with Next.js, React, Node.js, MongoDB and TypeScript. He currently works at Stackerra and takes on freelance client websites.",
        url: `${SITE_URL}/`,
        mainEntityOfPage: { "@id": `${SITE_URL}/#profile` },
        image: `${SITE_URL}/portrait.webp`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lahore",
          addressCountry: "PK",
        },
        homeLocation: {
          "@type": "Place",
          name: "Lahore, Pakistan",
        },
        nationality: {
          "@type": "Country",
          name: "Pakistan",
        },
        worksFor: { "@id": `${SITE_URL}/#stackerra` },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Government College University, Faisalabad",
        },
        knowsAbout: [
          "Full stack web development",
          "Government and enterprise web applications",
          "MERN Stack",
          "Next.js",
          "TypeScript",
          "React",
          "Node.js",
          "MongoDB",
        ],
        sameAs: [
          "https://www.linkedin.com/in/moaz-munawar/",
          "https://github.com/Moaz007Malik",
          "https://devpost.com/moaz007malik",
          "https://x.com/MoazMalik12",
        ],
        subjectOf: [
          {
            "@type": "CreativeWork",
            name: "Digital Youth Hub",
            url: `${SITE_URL}/projects/digital-youth-hub/`,
          },
          {
            "@type": "CreativeWork",
            name: "PMYB&ALS",
            url: `${SITE_URL}/projects/pmyb-als/`,
          },
          {
            "@type": "CreativeWork",
            name: "Hire a Full Stack Developer",
            url: `${SITE_URL}/services/`,
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "Moaz Munawar",
        alternateName: ["Moaz Malik", "Moaz Munawar Portfolio"],
        publisher: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en",
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: `${SITE_URL}/`,
        name: "Moaz Munawar, Full Stack Software Engineer",
        description:
          "Profile of Moaz Munawar, also known as Moaz Malik, a full stack software engineer based in Lahore, Pakistan.",
        dateModified: "2026-12-05",
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: prefsBootScript }} />
        <JsonLd />
      </head>
      <body className={`${uncutSans.variable} antialiased`} suppressHydrationWarning>
        <Providers>
          {children}
          <Suspense fallback={null}>
            <SiteChrome />
          </Suspense>
        </Providers>
      </body>
    </html>
  );
}
