"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { ADMIN_BASE } from "@/lib/admin-path";

const VISITOR_KEY = "mm_vid";
const SESSION_KEY = "mm_sid";

type QueuedEvent = {
  type: string;
  path: string;
  label?: string;
  href?: string;
  referrer?: string;
  device?: string;
  browser?: string;
  meta?: Record<string, unknown>;
};

function uid() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `id_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function getOrCreate(key: string, ttlMs?: number) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw) as { id: string; exp?: number };
      if (!parsed.exp || parsed.exp > Date.now()) return parsed.id;
    }
    const id = uid();
    localStorage.setItem(
      key,
      JSON.stringify({ id, exp: ttlMs ? Date.now() + ttlMs : undefined })
    );
    return id;
  } catch {
    return uid();
  }
}

function detectDevice() {
  const ua = navigator.userAgent;
  if (/Mobi|Android|iPhone|iPad/i.test(ua)) {
    return /iPad|Tablet/i.test(ua) ? "tablet" : "mobile";
  }
  return "desktop";
}

function detectBrowser() {
  const ua = navigator.userAgent;
  if (ua.includes("Edg/")) return "Edge";
  if (ua.includes("Chrome/")) return "Chrome";
  if (ua.includes("Firefox/")) return "Firefox";
  if (ua.includes("Safari/") && !ua.includes("Chrome/")) return "Safari";
  return "Other";
}

function cleanLabel(text: string) {
  return text.replace(/\s+/g, " ").trim().slice(0, 120);
}

export default function AnalyticsBeacon() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queue = useRef<QueuedEvent[]>([]);
  const seenSections = useRef<Set<string>>(new Set());
  const scrollMarks = useRef<Set<number>>(new Set());
  const flushTimer = useRef<number | null>(null);

  useEffect(() => {
    if (!pathname || pathname === ADMIN_BASE || pathname.startsWith(`${ADMIN_BASE}/`)) {
      return;
    }

    const visitorId = getOrCreate(VISITOR_KEY);
    const sessionId = getOrCreate(SESSION_KEY, 1000 * 60 * 30);
    const device = detectDevice();
    const browser = detectBrowser();
    const referrer = document.referrer || "";

    const flush = () => {
      if (!queue.current.length) return;
      const events = queue.current.splice(0, queue.current.length);
      const payload = JSON.stringify({ visitorId, sessionId, events });
      if (navigator.sendBeacon) {
        const blob = new Blob([payload], { type: "application/json" });
        navigator.sendBeacon("/api/analytics/collect", blob);
      } else {
        void fetch("/api/analytics/collect", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true,
        });
      }
    };

    const enqueue = (event: QueuedEvent) => {
      queue.current.push({
        ...event,
        device,
        browser,
        referrer: event.referrer ?? referrer,
      });
      if (flushTimer.current) window.clearTimeout(flushTimer.current);
      flushTimer.current = window.setTimeout(flush, 1200);
    };

    seenSections.current = new Set();
    scrollMarks.current = new Set();

    const search = searchParams?.toString();
    enqueue({
      type: "pageview",
      path: search ? `${pathname}?${search}` : pathname,
    });

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const el = target.closest("a,button,[data-track]") as HTMLElement | null;
      if (!el) return;
      const label =
        el.getAttribute("data-track") ||
        cleanLabel(el.textContent || el.getAttribute("aria-label") || el.tagName);
      const href = el instanceof HTMLAnchorElement ? el.href : el.getAttribute("href") || undefined;
      const outbound = Boolean(href && !href.startsWith(window.location.origin) && href.startsWith("http"));
      enqueue({
        type: outbound ? "outbound" : "click",
        path: pathname,
        label: label || "click",
        href: href || undefined,
      });
    };

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      const pct = Math.round((window.scrollY / max) * 100);
      for (const mark of [25, 50, 75, 100]) {
        if (pct >= mark && !scrollMarks.current.has(mark)) {
          scrollMarks.current.add(mark);
          enqueue({
            type: "scroll_depth",
            path: pathname,
            label: `${mark}%`,
            meta: { depth: mark },
          });
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || entry.intersectionRatio < 0.45) continue;
          const id = (entry.target as HTMLElement).id || "";
          if (!id || seenSections.current.has(id)) continue;
          seenSections.current.add(id);
          enqueue({
            type: "section_view",
            path: pathname,
            label: id,
          });
        }
      },
      { threshold: [0.45] }
    );

    document.querySelectorAll<HTMLElement>("section[id], main [id]").forEach((node) => {
      if (node.id) observer.observe(node);
    });

    document.addEventListener("click", onClick, { capture: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pagehide", flush);

    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pagehide", flush);
      observer.disconnect();
      if (flushTimer.current) window.clearTimeout(flushTimer.current);
      flush();
    };
  }, [pathname, searchParams]);

  return null;
}
