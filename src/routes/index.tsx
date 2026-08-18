import { createFileRoute } from "@tanstack/react-router";
import { Activity, Brain, HeartPulse, Thermometer, TriangleAlert, Waves } from "lucide-react";
import { Card, ChartPlaceholder, DashboardLayout } from "@/components/neuroband/DashboardLayout";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Overview — Neuroband Dashboard" },
      {
        name: "description",
        content:
          "Neuroband research prototype overview: simulated emotional distress score, vitals and EEG monitoring for non-verbal patients.",
      },
      { property: "og:title", content: "Overview — Neuroband Dashboard" },
      {
        property: "og:description",
        content:
          "A clinical research prototype for AI-based emotional pain monitoring, shown with simulated data.",
      },
    ],
  }),
  component: Overview,
});

const VITALS = [
  { label: "HRV", value: "28", unit: "ms", icon: HeartPulse, color: "text-success", soft: "bg-success-soft" },
  { label: "EDA", value: "9.42", unit: "μS", icon: Activity, color: "text-eda", soft: "bg-eda-soft" },
  { label: "Skin Temp.", value: "33.1", unit: "°C", icon: Thermometer, color: "text-temp", soft: "bg-temp-soft" },
  { label: "EEG", value: "42.7", unit: "μV", icon: Brain, color: "text-eeg", soft: "bg-eeg-soft" },
];

const SUMMARY = [
  ["Patient ID", "NB-24578"],
  ["Age Group", "Adult (36–50)"],
  ["Ward / Unit", "Neuro ICU - 3B"],
];

const NOTES = [
  "Review patient comfort and positioning.",
  "Assess environmental factors.",
  "Consider pain management / relaxation intervention.",
  "Continue monitoring and reassess.",
];

function Overview() {
  return (
    <DashboardLayout>
      <div className="grid gap-5">
        <div className="grid gap-5 xl:grid-cols-[1.1fr_1fr_1.4fr]">
          <Card title="Patient Summary">
            <dl className="grid gap-2.5">
              {SUMMARY.map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-3 text-sm">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="truncate font-medium text-navy">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 grid gap-2 border-t border-border pt-4 text-sm">
              {[
                ["Monitoring Status", "Active"],
                ["Baseline Calibration", "Completed"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-3">
                  <span className="text-muted-foreground">{k}</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-success-soft px-2.5 py-1 text-xs font-medium text-success">
                    <span className="size-1.5 rounded-full bg-success" />
                    {v}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Emotional Distress Score">
            <div className="grid place-items-center gap-1 rounded-xl bg-danger-soft px-4 py-6 text-center">
              <p className="text-4xl font-bold tracking-tight text-danger">
                78 <span className="text-lg font-medium text-danger/70">/ 100</span>
              </p>
              <p className="text-sm font-semibold text-danger">High Distress</p>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-card">
                <div className="h-full w-[78%] rounded-full bg-danger" />
              </div>
            </div>
            <p className="mt-4 text-xs uppercase tracking-wide text-muted-foreground">
              AI Assessment
            </p>
            <p className="mt-1 text-sm text-foreground">
              Multimodal model indicates sustained elevated distress over the last 15 minutes.
            </p>
          </Card>

          <div className="grid grid-cols-2 gap-5">
            {VITALS.map(({ label, value, unit, icon: Icon, color, soft }) => (
              <Card key={label} className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${soft} ${color}`}>
                    <Icon className="size-4" />
                  </span>
                  <span className="truncate text-sm font-medium text-muted-foreground">{label}</span>
                </div>
                <p className="mt-3 text-2xl font-semibold tracking-tight text-navy">
                  {value} <span className="text-sm font-medium text-muted-foreground">{unit}</span>
                </p>
                <div className="mt-3 h-10 rounded-lg border border-dashed border-border bg-muted/50" />
              </Card>
            ))}
          </div>
        </div>

        <div className="grid gap-5 xl:grid-cols-[1.6fr_1.2fr_1fr]">
          <Card
            title="Real-Time Physiological Signals"
            subtitle="HRV • EDA • Skin Temperature • EEG"
          >
            <ChartPlaceholder label="Live signal streams" className="h-56" />
          </Card>

          <Card title="EEG Brain Activity">
            <div className="flex items-center gap-3 rounded-xl bg-eeg-soft px-4 py-3">
              <Waves className="size-5 shrink-0 text-eeg" />
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Theta/Alpha Power Ratio</p>
                <p className="text-lg font-semibold text-eeg">2.41 — Elevated</p>
              </div>
            </div>
            <ChartPlaceholder label="EEG Topographic Visualization" className="mt-4 h-36" />
          </Card>

          <Card className="border-danger/30 bg-danger-soft">
            <div className="flex items-center gap-2 text-danger">
              <TriangleAlert className="size-4 shrink-0" />
              <h2 className="text-sm font-semibold">Alert</h2>
            </div>
            <p className="mt-3 text-sm font-medium text-navy">
              Elevated emotional distress detected.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">Notify caregiver/clinician.</p>
            <p className="mt-4 text-xs text-muted-foreground">10:24 AM | May 20, 2025</p>
          </Card>
        </div>

        <div className="grid gap-5 xl:grid-cols-[1.6fr_1.2fr_1fr]">
          <Card title="Emotional Distress Score – Historical Trend">
            <ChartPlaceholder label="24-hour trend chart" className="h-48" />
          </Card>

          <Card title="XAI Insights (SHAP Summary)" subtitle="Feature contribution to distress score">
            <ChartPlaceholder label="SHAP feature contributions" className="h-40" />
          </Card>

          <Card title="Clinician Notes / Recommendations">
            <ul className="grid gap-2.5">
              {NOTES.map((n) => (
                <li key={n} className="flex gap-2.5 text-sm text-foreground">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                  {n}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
