import Link from "next/link";
import PageShell from "@/components/home/PageShell";

export default function NotFound() {
  return (
    <PageShell>
      <div className="flex min-h-[70vh] flex-col justify-center px-5 py-28 md:px-8">
        <p className="label text-muted">Error 404</p>
        <h1 className="display mt-6 max-w-4xl text-[clamp(3rem,12vw,9rem)] leading-[0.9]">
          Page not found
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-foreground/75 md:text-xl">
          This page doesn&apos;t exist — or it moved. Check the URL, or head back home.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/"
            className="label inline-flex h-11 items-center rounded-full bg-foreground px-6 text-background transition-opacity hover:opacity-90"
          >
            Back home →
          </Link>
          <Link
            href="/projects/"
            className="label inline-flex h-11 items-center rounded-full border border-foreground px-6 transition-colors hover:bg-foreground hover:text-background"
          >
            See work
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
