"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import InkCursor from "@/components/ink/InkCursor";
import { ThemeToggle } from "@/components/ink/Toggles";
import AnalyticsBeacon from "@/components/AnalyticsBeacon";
import { isAdminPathname } from "@/lib/admin-path";

export default function SiteChrome() {
  const pathname = usePathname();
  const isOps = isAdminPathname(pathname) || pathname?.startsWith("/admin");
  return (
    <>
      <InkCursor />
      {!isOps && <ThemeToggle />}
      {!isOps && (
        <Suspense fallback={null}>
          <AnalyticsBeacon />
        </Suspense>
      )}
    </>
  );
}
