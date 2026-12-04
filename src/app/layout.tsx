import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Providers from "@/components/Providers";
import SiteChrome from "@/components/SiteChrome";
import { prefsBootScript } from "@/components/ink/boot-script";
import { SITE_URL } from "@/lib/site";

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
    "Muhammad Moaz Munawar (Moaz Munawar, also known as Moaz Malik) is a full stack engineer in Lahore building government and enterprise apps with MERN, Next.js, and TypeScript.",
  keywords: [
    "Moaz",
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
    "Web Developer",
    "Lahore",
    "Pakistan",
    "hire MERN developer",
    "hire Moaz",
    "hire Moaz Munawar",
    "hire Moaz Malik",
    "hire Muhammad Moaz Munawar",
    "hire Muhammad Moaz",
    "hire Full Stack Developer",
    "hire Software Engineer",
    "hire MERN Stack Developer",
    "hire Next.js Developer",
    "hire TypeScript Developer",
    "hire React Developer",
    "hire Node.js Developer",
    "hire MongoDB Developer",
    "hire Web Developer",
    "hire Lahore",
    "hire Pakistan",
    "hire MERN developer Pakistan",
    "hire Moaz developer Pakistan",
    "Next.js developer Pakistan",
    "TypeScript developer Pakistan",
    "React developer Pakistan",
    "Node.js developer Pakistan",
    "MongoDB developer Pakistan",
    "Web developer Pakistan",
    "Lahore developer Pakistan",
    "Pakistan developer",
    "MERN developer Pakistan",
    "Moaz developer Pakistan",
    "Moaz Munawar developer Pakistan",
    "Moaz Malik developer Pakistan",
    "Muhammad Moaz Munawar developer Pakistan",
    "Muhammad Moaz developer Pakistan",
    "Full Stack Developer Pakistan",
    "Software Engineer Pakistan",
    "MERN Stack Developer Pakistan",
    "Next.js Developer Pakistan",
    "TypeScript Developer Pakistan",
    "React Developer Pakistan",
    "Node.js Developer Pakistan",
    "MongoDB Developer Pakistan",
    "Web Developer Pakistan",
    "Lahore Developer Pakistan",
    "Pakistan Developer",
    "MERN developer Pakistan",
    "Moaz developer Pakistan",
    "Moaz Munawar developer Pakistan",
    "Moaz Malik developer Pakistan",
    "Muhammad Moaz Munawar developer Pakistan",
    "Muhammad Moaz developer Pakistan",
    "Full Stack Developer Pakistan",
    "Software Engineer Pakistan",
    "MERN Stack Developer Pakistan",
    "Next.js Developer Pakistan",
    "TypeScript Developer Pakistan",
    "React Developer Pakistan",
    "Node.js Developer Pakistan",
    "MongoDB Developer Pakistan",
    "Web Developer Pakistan",
    "Lahore Developer Pakistan",
    "Pakistan Developer",
    "MERN developer Pakistan",
    "Moaz developer Pakistan",
    "Moaz Munawar developer Pakistan",
    "Moaz Malik developer Pakistan",
    "Muhammad Moaz Munawar developer Pakistan",
    "Muhammad Moaz developer Pakistan",
    "Full Stack Developer Pakistan",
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
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Moaz Munawar Portfolio",
    title: "Moaz Munawar | Full Stack Engineer (MERN, Next.js) in Lahore",
    description:
      "Muhammad Moaz Munawar (Moaz Munawar, also known as Moaz Malik) is a full stack engineer in Lahore building government and enterprise apps with MERN, Next.js, and TypeScript.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Moaz Munawar - Full Stack Software Engineer",
      },
    ],
  },
  applicationName: "Moaz Malik",
  twitter: {
    card: "summary_large_image",
    title: "Moaz Munawar | Full Stack Engineer (MERN, Next.js) in Lahore",
    description:
      "Muhammad Moaz Munawar (Moaz Munawar, also known as Moaz Malik) is a full stack engineer in Lahore building government and enterprise apps with MERN, Next.js, and TypeScript.",
    images: ["/twitter-image"],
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
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Moaz Munawar",
        alternateName: [
          "Moaz Malik",
          "Muhammad Moaz Munawar",
          "Muhammad Moaz",
          "Moaz Malik Munawar",
        ],
        givenName: "Moaz",
        additionalName: "Muhammad",
        familyName: "Munawar",
        jobTitle: "Full Stack Software Engineer",
        description:
          "Full Stack Software Engineer specializing in MERN Stack, Next.js, and TypeScript. Building scalable enterprise web applications.",
        url: SITE_URL,
        image: `${SITE_URL}/portrait.webp`,
        email: "mailto:moaz007malik@gmail.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lahore",
          addressCountry: "PK",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Government College University, Faisalabad",
        },
        knowsAbout: [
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
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "Moaz Malik",
        alternateName: ["Moaz Malik Portfolio", "Moaz Munawar", "Moaz Munawar Portfolio"],
        publisher: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en",
      },
      {
        "@type": "ProfilePage",
        url: `${SITE_URL}/`,
        mainEntity: { "@id": `${SITE_URL}/#person` },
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
