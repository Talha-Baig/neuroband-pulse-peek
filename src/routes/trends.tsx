import { createFileRoute } from "@tanstack/react-router";
import { Card, DashboardLayout } from "@/components/neuroband/DashboardLayout";
import { HistoricalTrend } from "@/components/neuroband/HistoricalTrend";

export const Route = createFileRoute("/trends")({
  head: () => ({
    meta: [
      { title: "Trends & History — Neuroband Dashboard" },
      { name: "description", content: "Historical distress score trends in the Neuroband prototype." },
      { property: "og:title", content: "Trends & History — Neuroband Dashboard" },
      { property: "og:description", content: "Historical distress score trends in the Neuroband prototype." },
    ],
  }),
  component: TrendsPage,
});

const STATS: [string, string][] = [
  ["Average", "52"],
  ["Maximum", "86"],
  ["Minimum", "21"],
  ["Current", "78 / 100"],
];

const SUMMARY: [string, string][] = [
  ["Monitoring Status", "Active"],
  ["Baseline Calibration", "Completed"],
  ["Last Updated", "May 20, 2025, 10:20 AM"],
];

function TrendsPage() {
  return (
    <DashboardLayout>
      <div className="grid gap-6">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-navy sm:text-2xl">
            Trends &amp; History
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Review changes in emotional distress over time — Patient NB-24578
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {STATS.map(([label, value]) => (
            <Card key={label}>
              <p className="text-[11px] text-muted-foreground">{label}</p>
              <p className="mt-1.5 text-2xl font-bold tracking-tight text-navy">{value}</p>
            </Card>
          ))}
          <Card>
            <p className="text-[11px] text-muted-foreground">Status</p>
            <p className="mt-2 inline-flex items-center rounded-full bg-danger px-3.5 py-1.5 text-sm font-semibold text-destructive-foreground">
              High Distress
            </p>
          </Card>
        </div>

        <HistoricalTrend />

        <Card title="Monitoring Summary" subtitle="Current simulated session">
          <dl className="grid gap-3 sm:grid-cols-3">
            {SUMMARY.map(([k, v]) => (
              <div key={k} className="rounded-xl border border-border bg-muted/40 px-3.5 py-3">
                <dt className="text-[11px] text-muted-foreground">{k}</dt>
                <dd className="mt-1 text-sm font-semibold text-navy">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[11px] text-muted-foreground">Simulated historical data</p>
        </Card>
      </div>
    </DashboardLayout>
  );
}
