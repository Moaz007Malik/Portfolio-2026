"use client";

import { usePathname } from "next/navigation";
import InkCursor from "@/components/ink/InkCursor";
import { ThemeToggle } from "@/components/ink/Toggles";

export default function SiteChrome() {
  const pathname = usePathname();
  return (
    <>
      <InkCursor />
      {!pathname?.startsWith("/admin") && <ThemeToggle />}
    </>
  );
}
