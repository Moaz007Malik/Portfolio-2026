import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Moaz Munawar | Full Stack Software Engineer",
  description:
    "Full Stack Software Engineer specializing in MERN Stack, Next.js, and TypeScript. Building scalable web applications and enterprise solutions. Based in Lahore, Pakistan.",
  keywords: [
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
  ],
  authors: [{ name: "Moaz Munawar" }],
  creator: "Moaz Munawar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://moazmunawar.dev",
    title: "Moaz Munawar | Full Stack Software Engineer",
    description:
      "Full Stack Software Engineer specializing in MERN Stack, Next.js, and TypeScript. Building scalable web applications and enterprise solutions.",
    siteName: "Moaz Munawar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Moaz Munawar | Full Stack Software Engineer",
    description:
      "Full Stack Software Engineer specializing in MERN Stack, Next.js, and TypeScript.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        {children}
        <div className="noise-overlay" aria-hidden="true" />
      </body>
    </html>
  );
}
