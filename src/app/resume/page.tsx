import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/home/PageShell";
import PageHero from "@/components/home/PageHero";
import { getSiteSettings } from "@/lib/content";
import { RESUME_PUBLIC_PATH } from "@/lib/resume-storage";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume | Moaz Munawar — Full Stack Software Engineer",
  description:
    "View and download Moaz Munawar’s résumé — Full Stack Software Engineer (MERN, Next.js, TypeScript) based in Lahore, Pakistan.",
  alternates: { canonical: `${SITE_URL}/resume` },
  openGraph: {
    title: "Resume | Moaz Munawar",
    description: "View or download the latest résumé PDF.",
    url: `${SITE_URL}/resume`,
  },
};

function resumeDownloadHref(resumeUrl: string) {
  const version = resumeUrl.includes("?v=") ? resumeUrl.split("?v=")[1] : "";
  return version ? `/api/resume/download?v=${version}` : "/api/resume/download";
}

export default async function ResumePage() {
  const settings = await getSiteSettings();
  const hasResume = Boolean(settings.resume);
  const resumeSrc = settings.resume || RESUME_PUBLIC_PATH;
  const downloadSrc = resumeDownloadHref(resumeSrc);

  return (
    <PageShell>
      <PageHero title="Resume" size="lg" back={{ href: "/", label: "Home" }} eyebrow="PDF">
        {hasResume ? (
          <>
            <p className="max-w-2xl text-lg leading-relaxed text-foreground/75 md:text-xl">
              Latest résumé — view in the browser or download a PDF copy.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={downloadSrc}
                className="label inline-flex h-11 items-center rounded-full bg-foreground px-6 text-background transition-opacity hover:opacity-90"
              >
                Download PDF ↓
              </a>
              <a
                href={resumeSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="label inline-flex h-11 items-center rounded-full border border-foreground px-6 transition-colors hover:bg-foreground hover:text-background"
              >
                Open in new tab
              </a>
              <Link
                href={`mailto:${settings.email}?subject=Resume%20%2F%20opportunity`}
                className="label inline-flex h-11 items-center rounded-full border border-foreground px-6 transition-colors hover:bg-foreground hover:text-background"
              >
                Get in touch
              </Link>
            </div>
          </>
        ) : (
          <p className="max-w-2xl text-lg leading-relaxed text-foreground/75 md:text-xl">
            Résumé PDF isn’t published yet. Check back soon.
          </p>
        )}
      </PageHero>

      {hasResume && (
        <div className="mt-12 px-5 pb-20 md:mt-16 md:px-8">
          <div className="overflow-hidden rounded-[1.25rem] border border-border bg-background shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)]">
            <iframe
              title="Moaz Munawar resume"
              src={`${resumeSrc}#view=FitH`}
              className="h-[min(85vh,1100px)] w-full bg-white"
            />
          </div>
        </div>
      )}
    </PageShell>
  );
}
