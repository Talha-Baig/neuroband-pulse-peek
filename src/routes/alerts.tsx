import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, TriangleAlert } from "lucide-react";
import { Card, DashboardLayout } from "@/components/neuroband/DashboardLayout";

export const Route = createFileRoute("/alerts")({
  head: () => ({
    meta: [
      { title: "Alerts — Neuroband Dashboard" },
      { name: "description", content: "Simulated distress alert history for the Neuroband prototype." },
      { property: "og:title", content: "Alerts — Neuroband Dashboard" },
      { property: "og:description", content: "Simulated distress alert history for the Neuroband prototype." },
    ],
  }),
  component: AlertsPage,
});

const HISTORY = [
  { type: "Emotional Distress", severity: "High", time: "May 20, 2025 — 10:24 AM", status: "Active" },
  { type: "Elevated EDA", severity: "Moderate", time: "May 20, 2025 — 09:52 AM", status: "Resolved" },
  { type: "Reduced HRV", severity: "Moderate", time: "May 20, 2025 — 09:35 AM", status: "Resolved" },
  {
    type: "EEG Activity Elevated",
    severity: "Moderate",
    time: "May 20, 2025 — 09:18 AM",
    status: "Resolved",
  },
];

const FILTERS = ["All", "Active", "Resolved"] as const;

function AlertsPage() {
  const [acknowledged, setAcknowledged] = useState(false);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const rows = HISTORY.filter((a) => filter === "All" || a.status === filter);

  const details: [string, string][] = [
    ["Alert ID", "ALT-2025-0520-01"],
    ["Alert Type", "Emotional Distress"],
    ["Severity", "High"],
    ["Status", acknowledged ? "Acknowledged" : "Active"],
    ["Triggered At", "10:24 AM, May 20, 2025"],
    ["Acknowledged", acknowledged ? "Yes" : "No"],
    ["Patient", "NB-24578"],
    ["Current Score", "78 / 100"],
  ];

  return (
    <DashboardLayout>
      <div className="grid gap-6">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-navy sm:text-2xl">Alerts</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Simulated distress alerts for Patient NB-24578
          </p>
        </div>

        <div className="grid min-w-0 gap-6 xl:grid-cols-[1fr_1fr]">
          <section
            className={
              "rounded-2xl border p-5 shadow-card " +
              (acknowledged
                ? "border-success/30 bg-success-soft"
                : "border-danger/30 bg-danger-soft")
            }
          >
            <div
              className={"flex items-center gap-2 " + (acknowledged ? "text-success" : "text-danger")}
            >
              {acknowledged ? (
                <CheckCircle2 className="size-4 shrink-0" />
              ) : (
                <TriangleAlert className="size-4 shrink-0" />
              )}
              <h2 className="text-sm font-semibold">
                {acknowledged ? "Alert Acknowledged" : "Current Alert"}
              </h2>
            </div>

            <p className="mt-3 text-sm font-medium text-navy">
              Elevated emotional distress detected.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">Notify caregiver/clinician.</p>

            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-3 py-2.5">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-danger px-2.5 py-1 text-xs font-semibold text-destructive-foreground">
                  <span className="size-1.5 rounded-full bg-destructive-foreground" />
                  High Distress
                </span>
                <p className="mt-1.5 text-[11px] text-muted-foreground">AI Assessment</p>
              </div>
              <p className="shrink-0 text-right">
                <span className="text-2xl font-bold tracking-tight text-navy">78</span>
                <span className="text-sm text-muted-foreground"> / 100</span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => setAcknowledged(true)}
              disabled={acknowledged}
              className="mt-4 rounded-lg bg-danger px-3.5 py-2 text-xs font-semibold text-destructive-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {acknowledged ? "Acknowledged" : "Acknowledge Alert"}
            </button>
          </section>

          <Card title="Alert Details" subtitle="Simulated alert record">
            <dl className="grid gap-2.5">
              {details.map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-3 text-sm">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="text-right font-medium text-navy">{v}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>

        <Card
          title="Alert History"
          subtitle="Hardcoded demonstration entries"
          action={
            <div className="flex shrink-0 gap-1 rounded-lg border border-border bg-muted/50 p-1">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={
                    "rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors " +
                    (filter === f
                      ? "bg-card text-navy shadow-card"
                      : "text-muted-foreground hover:text-navy")
                  }
                >
                  {f}
                </button>
              ))}
            </div>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs text-muted-foreground">
                  <th className="pb-2 font-medium">Alert Type</th>
                  <th className="pb-2 font-medium">Severity</th>
                  <th className="pb-2 font-medium">Time</th>
                  <th className="pb-2 text-right font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((a) => (
                  <tr key={a.type} className="border-b border-border last:border-0">
                    <td className="py-3 font-medium text-navy">{a.type}</td>
                    <td className="py-3">
                      <span
                        className={
                          "inline-flex rounded-full px-2.5 py-1 text-xs font-medium " +
                          (a.severity === "High"
                            ? "bg-danger-soft text-danger"
                            : "bg-muted text-muted-foreground")
                        }
                      >
                        {a.severity}
                      </span>
                    </td>
                    <td className="py-3 text-muted-foreground">{a.time}</td>
                    <td className="py-3 text-right">
                      <span
                        className={
                          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium " +
                          (a.status === "Active"
                            ? "bg-danger-soft text-danger"
                            : "bg-success-soft text-success")
                        }
                      >
                        <span
                          className={
                            "size-1.5 rounded-full " +
                            (a.status === "Active" ? "bg-danger" : "bg-success")
                          }
                        />
                        {a.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[11px] text-muted-foreground">Simulated alert data</p>
        </Card>
      </div>
    </DashboardLayout>
  );
}
