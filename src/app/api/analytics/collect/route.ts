import { NextRequest, NextResponse } from "next/server";
import { requireDb, analyticsEvents } from "@/lib/db";
import { ADMIN_BASE } from "@/lib/admin-path";

type IncomingEvent = {
  type?: string;
  path?: string;
  label?: string;
  href?: string;
  referrer?: string;
  device?: string;
  browser?: string;
  sessionId?: string;
  visitorId?: string;
  meta?: Record<string, unknown>;
};

const ALLOWED = new Set(["pageview", "click", "section_view", "scroll_depth", "outbound"]);

function isOpsPath(path: string) {
  return path === ADMIN_BASE || path.startsWith(`${ADMIN_BASE}/`) || path.startsWith("/api/");
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid body" }, { status: 400 });
    }

    const sessionId = String(body.sessionId || "").slice(0, 80);
    const visitorId = String(body.visitorId || "").slice(0, 80);
    if (!sessionId || !visitorId) {
      return NextResponse.json({ error: "Missing ids" }, { status: 400 });
    }

    const rawEvents: IncomingEvent[] = Array.isArray(body.events) ? body.events : [body];
    const events = rawEvents
      .slice(0, 25)
      .map((event) => {
        const type = String(event.type || "");
        const path = String(event.path || "/").slice(0, 300);
        if (!ALLOWED.has(type) || isOpsPath(path)) return null;
        return {
          sessionId,
          visitorId,
          type,
          path,
          label: event.label ? String(event.label).slice(0, 240) : null,
          href: event.href ? String(event.href).slice(0, 500) : null,
          referrer: event.referrer ? String(event.referrer).slice(0, 500) : null,
          device: event.device ? String(event.device).slice(0, 40) : null,
          browser: event.browser ? String(event.browser).slice(0, 60) : null,
          country: request.headers.get("x-vercel-ip-country") || null,
          meta: event.meta && typeof event.meta === "object" ? event.meta : {},
        };
      })
      .filter(Boolean) as (typeof analyticsEvents.$inferInsert)[];

    if (!events.length) {
      return NextResponse.json({ ok: true, inserted: 0 });
    }

    await requireDb().insert(analyticsEvents).values(events);
    return NextResponse.json({ ok: true, inserted: events.length });
  } catch (error) {
    console.error("Analytics collect error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
