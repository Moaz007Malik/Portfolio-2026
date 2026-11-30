import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { requireDb, analyticsEvents } from "@/lib/db";
import { and, gte, sql, desc } from "drizzle-orm";

function daysAgo(days: number) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - days);
  return d;
}

export async function GET(request: NextRequest) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const rangeDays = Math.min(
      90,
      Math.max(1, Number(request.nextUrl.searchParams.get("days") || 30))
    );
    const since = daysAgo(rangeDays - 1);
    const db = requireDb();
    const inRange = gte(analyticsEvents.createdAt, since);

    const [
      totals,
      daily,
      topPages,
      topClicks,
      topSections,
      devices,
      browsers,
      referrers,
      recent,
    ] = await Promise.all([
      db
        .select({
          pageviews: sql<number>`count(*) filter (where ${analyticsEvents.type} = 'pageview')`,
          clicks: sql<number>`count(*) filter (where ${analyticsEvents.type} = 'click')`,
          sectionViews: sql<number>`count(*) filter (where ${analyticsEvents.type} = 'section_view')`,
          visitors: sql<number>`count(distinct ${analyticsEvents.visitorId})`,
          sessions: sql<number>`count(distinct ${analyticsEvents.sessionId})`,
        })
        .from(analyticsEvents)
        .where(inRange),

      db
        .select({
          day: sql<string>`to_char(date_trunc('day', ${analyticsEvents.createdAt}), 'YYYY-MM-DD')`,
          pageviews: sql<number>`count(*) filter (where ${analyticsEvents.type} = 'pageview')`,
          visitors: sql<number>`count(distinct ${analyticsEvents.visitorId})`,
          clicks: sql<number>`count(*) filter (where ${analyticsEvents.type} = 'click')`,
        })
        .from(analyticsEvents)
        .where(inRange)
        .groupBy(sql`date_trunc('day', ${analyticsEvents.createdAt})`)
        .orderBy(sql`date_trunc('day', ${analyticsEvents.createdAt})`),

      db
        .select({
          path: analyticsEvents.path,
          views: sql<number>`count(*)`,
        })
        .from(analyticsEvents)
        .where(and(inRange, sql`${analyticsEvents.type} = 'pageview'`))
        .groupBy(analyticsEvents.path)
        .orderBy(desc(sql`count(*)`))
        .limit(10),

      db
        .select({
          label: analyticsEvents.label,
          clicks: sql<number>`count(*)`,
        })
        .from(analyticsEvents)
        .where(and(inRange, sql`${analyticsEvents.type} = 'click'`))
        .groupBy(analyticsEvents.label)
        .orderBy(desc(sql`count(*)`))
        .limit(12),

      db
        .select({
          label: analyticsEvents.label,
          views: sql<number>`count(*)`,
        })
        .from(analyticsEvents)
        .where(and(inRange, sql`${analyticsEvents.type} = 'section_view'`))
        .groupBy(analyticsEvents.label)
        .orderBy(desc(sql`count(*)`))
        .limit(12),

      db
        .select({
          name: analyticsEvents.device,
          value: sql<number>`count(*)`,
        })
        .from(analyticsEvents)
        .where(and(inRange, sql`${analyticsEvents.type} = 'pageview'`))
        .groupBy(analyticsEvents.device)
        .orderBy(desc(sql`count(*)`)),

      db
        .select({
          name: analyticsEvents.browser,
          value: sql<number>`count(*)`,
        })
        .from(analyticsEvents)
        .where(and(inRange, sql`${analyticsEvents.type} = 'pageview'`))
        .groupBy(analyticsEvents.browser)
        .orderBy(desc(sql`count(*)`))
        .limit(8),

      db
        .select({
          referrer: analyticsEvents.referrer,
          value: sql<number>`count(*)`,
        })
        .from(analyticsEvents)
        .where(and(inRange, sql`${analyticsEvents.type} = 'pageview'`))
        .groupBy(analyticsEvents.referrer)
        .orderBy(desc(sql`count(*)`))
        .limit(10),

      db
        .select()
        .from(analyticsEvents)
        .where(inRange)
        .orderBy(desc(analyticsEvents.createdAt))
        .limit(40),
    ]);

    return NextResponse.json({
      rangeDays,
      totals: {
        pageviews: Number(totals[0]?.pageviews || 0),
        clicks: Number(totals[0]?.clicks || 0),
        sectionViews: Number(totals[0]?.sectionViews || 0),
        visitors: Number(totals[0]?.visitors || 0),
        sessions: Number(totals[0]?.sessions || 0),
      },
      daily: daily.map((row) => ({
        day: row.day,
        pageviews: Number(row.pageviews || 0),
        visitors: Number(row.visitors || 0),
        clicks: Number(row.clicks || 0),
      })),
      topPages: topPages.map((row) => ({
        path: row.path,
        views: Number(row.views || 0),
      })),
      topClicks: topClicks
        .filter((row) => row.label)
        .map((row) => ({
          label: row.label as string,
          clicks: Number(row.clicks || 0),
        })),
      topSections: topSections
        .filter((row) => row.label)
        .map((row) => ({
          label: row.label as string,
          views: Number(row.views || 0),
        })),
      devices: devices
        .filter((row) => row.name)
        .map((row) => ({
          name: row.name as string,
          value: Number(row.value || 0),
        })),
      browsers: browsers
        .filter((row) => row.name)
        .map((row) => ({
          name: row.name as string,
          value: Number(row.value || 0),
        })),
      referrers: referrers.map((row) => ({
        referrer: row.referrer || "(direct)",
        value: Number(row.value || 0),
      })),
      recent,
    });
  } catch (error) {
    console.error("Analytics fetch error:", error);
    return NextResponse.json({ error: "Failed to load analytics" }, { status: 500 });
  }
}
