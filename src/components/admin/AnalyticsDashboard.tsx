"use client";

import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type AnalyticsPayload = {
  rangeDays: number;
  totals: {
    pageviews: number;
    clicks: number;
    sectionViews: number;
    visitors: number;
    sessions: number;
  };
  daily: { day: string; pageviews: number; visitors: number; clicks: number }[];
  topPages: { path: string; views: number }[];
  topClicks: { label: string; clicks: number }[];
  topSections: { label: string; views: number }[];
  devices: { name: string; value: number }[];
  browsers: { name: string; value: number }[];
  referrers: { referrer: string; value: number }[];
  recent: {
    id: number;
    type: string;
    path: string;
    label: string | null;
    device: string | null;
    createdAt: string | null;
  }[];
};

const PIE_COLORS = ["#a3e635", "#38bdf8", "#c084fc", "#fb7185", "#fbbf24", "#34d399"];

function StatCard({ label, value, hint }: { label: string; value: number; hint?: string }) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
      <p className="text-sm text-zinc-400">{label}</p>
      <p className="mt-2 text-3xl font-semibold tabular-nums text-white">{value.toLocaleString()}</p>
      {hint ? <p className="mt-1 text-xs text-zinc-500">{hint}</p> : null}
    </div>
  );
}

function ChartCard({
  title,
  children,
  empty,
}: {
  title: string;
  children: React.ReactNode;
  empty?: boolean;
}) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
      <h3 className="mb-4 text-sm font-medium text-zinc-300">{title}</h3>
      {empty ? <p className="py-10 text-center text-sm text-zinc-500">No data yet</p> : children}
    </div>
  );
}

export default function AnalyticsDashboard() {
  const [days, setDays] = useState(30);
  const [data, setData] = useState<AnalyticsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    fetch(`/api/admin/analytics?days=${days}`)
      .then(async (res) => {
        if (!res.ok) throw new Error("Failed to load");
        return res.json();
      })
      .then((payload) => {
        if (!cancelled) setData(payload);
      })
      .catch(() => {
        if (!cancelled) setError("Could not load analytics.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [days]);

  if (loading && !data) {
    return <div className="text-zinc-400">Loading analytics…</div>;
  }

  if (error && !data) {
    return <div className="rounded-lg bg-red-500/10 px-4 py-3 text-red-400">{error}</div>;
  }

  if (!data) return null;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Traffic & engagement</h1>
          <p className="mt-2 text-zinc-400">
            First-party analytics stored in Neon — pageviews, clicks, section focus, devices.
          </p>
        </div>
        <select
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
          className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white"
        >
          <option value={7}>Last 7 days</option>
          <option value={30}>Last 30 days</option>
          <option value={90}>Last 90 days</option>
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Visitors" value={data.totals.visitors} hint="Unique browsers" />
        <StatCard label="Sessions" value={data.totals.sessions} />
        <StatCard label="Pageviews" value={data.totals.pageviews} />
        <StatCard label="Clicks" value={data.totals.clicks} />
        <StatCard label="Section views" value={data.totals.sectionViews} hint="In-view sections" />
      </div>

      <ChartCard title="Traffic over time" empty={!data.daily.length}>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.daily}>
              <defs>
                <linearGradient id="pv" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a3e635" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#a3e635" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#27272a" strokeDasharray="3 3" />
              <XAxis dataKey="day" stroke="#71717a" tick={{ fontSize: 11 }} />
              <YAxis stroke="#71717a" tick={{ fontSize: 11 }} allowDecimals={false} />
              <Tooltip
                contentStyle={{ background: "#09090b", border: "1px solid #3f3f46", borderRadius: 8 }}
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="pageviews"
                name="Pageviews"
                stroke="#a3e635"
                fill="url(#pv)"
              />
              <Area type="monotone" dataKey="visitors" name="Visitors" stroke="#38bdf8" fill="transparent" />
              <Area type="monotone" dataKey="clicks" name="Clicks" stroke="#c084fc" fill="transparent" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>

      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="Top pages" empty={!data.topPages.length}>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.topPages} layout="vertical" margin={{ left: 24 }}>
                <CartesianGrid stroke="#27272a" strokeDasharray="3 3" />
                <XAxis type="number" stroke="#71717a" allowDecimals={false} />
                <YAxis
                  type="category"
                  dataKey="path"
                  width={120}
                  stroke="#71717a"
                  tick={{ fontSize: 11 }}
                />
                <Tooltip
                  contentStyle={{ background: "#09090b", border: "1px solid #3f3f46", borderRadius: 8 }}
                />
                <Bar dataKey="views" fill="#a3e635" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Most clicked things" empty={!data.topClicks.length}>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.topClicks}>
                <CartesianGrid stroke="#27272a" strokeDasharray="3 3" />
                <XAxis dataKey="label" stroke="#71717a" tick={{ fontSize: 10 }} interval={0} angle={-25} textAnchor="end" height={70} />
                <YAxis stroke="#71717a" allowDecimals={false} />
                <Tooltip
                  contentStyle={{ background: "#09090b", border: "1px solid #3f3f46", borderRadius: 8 }}
                />
                <Bar dataKey="clicks" fill="#38bdf8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Sections people focused on" empty={!data.topSections.length}>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.topSections}>
                <CartesianGrid stroke="#27272a" strokeDasharray="3 3" />
                <XAxis dataKey="label" stroke="#71717a" tick={{ fontSize: 11 }} />
                <YAxis stroke="#71717a" allowDecimals={false} />
                <Tooltip
                  contentStyle={{ background: "#09090b", border: "1px solid #3f3f46", borderRadius: 8 }}
                />
                <Bar dataKey="views" fill="#c084fc" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <div className="grid gap-6 sm:grid-cols-2">
          <ChartCard title="Devices" empty={!data.devices.length}>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={data.devices} dataKey="value" nameKey="name" innerRadius={45} outerRadius={75}>
                    {data.devices.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ background: "#09090b", border: "1px solid #3f3f46", borderRadius: 8 }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>

          <ChartCard title="Browsers" empty={!data.browsers.length}>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={data.browsers} dataKey="value" nameKey="name" innerRadius={45} outerRadius={75}>
                    {data.browsers.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[(i + 2) % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ background: "#09090b", border: "1px solid #3f3f46", borderRadius: 8 }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="Top referrers" empty={!data.referrers.length}>
          <ul className="space-y-3">
            {data.referrers.map((row) => (
              <li key={row.referrer} className="flex items-center justify-between gap-4 text-sm">
                <span className="truncate text-zinc-300">{row.referrer}</span>
                <span className="tabular-nums text-zinc-500">{row.value}</span>
              </li>
            ))}
          </ul>
        </ChartCard>

        <ChartCard title="Recent activity" empty={!data.recent.length}>
          <ul className="max-h-80 space-y-3 overflow-y-auto pr-1">
            {data.recent.map((row) => (
              <li key={row.id} className="border-b border-zinc-800 pb-3 text-sm last:border-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-zinc-800 px-2 py-0.5 text-xs text-lime-400">{row.type}</span>
                  <span className="text-zinc-300">{row.path}</span>
                </div>
                <p className="mt-1 text-zinc-500">
                  {row.label || "—"} · {row.device || "device?"} ·{" "}
                  {row.createdAt ? new Date(row.createdAt).toLocaleString() : ""}
                </p>
              </li>
            ))}
          </ul>
        </ChartCard>
      </div>
    </div>
  );
}
