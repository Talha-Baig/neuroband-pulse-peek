import { createFileRoute } from "@tanstack/react-router";
import {
  Brain,
  Droplet,
  HeartPulse,
  Info,
  Thermometer,
  TriangleAlert,
  User,
  Waves,
} from "lucide-react";
import { Card, ChartPlaceholder, DashboardLayout } from "@/components/neuroband/DashboardLayout";
import { DistressGauge, Sparkline } from "@/components/neuroband/charts";
import { SignalChart } from "@/components/neuroband/SignalChart";
import { EEGTopography } from "@/components/neuroband/EEGTopography";

const BANDS: { name: string; range: string; value: string; color: string; pct: number }[] = [
  { name: "Delta", range: "(1–4 Hz)", value: "18.2", color: "#2563eb", pct: 43 },
  { name: "Theta", range: "(4–7 Hz)", value: "42.8", color: "#dc2626", pct: 100 },
  { name: "Alpha", range: "(8–12 Hz)", value: "17.7", color: "#16a34a", pct: 41 },
  { name: "Beta", range: "(13–30 Hz)", value: "10.3", color: "#f97316", pct: 24 },
  { name: "Gamma", range: "(30–45 Hz)", value: "6.1", color: "#a855f7", pct: 14 },
];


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
  {
    label: "HRV",
    unit: "(ms)",
    value: "28",
    delta: "↓ 18%",
    icon: HeartPulse,
    color: "text-success",
    soft: "bg-success-soft",
    stroke: "--success",
    data: [45, 42, 48, 40, 43, 37, 41, 35, 39, 31, 34, 28],
  },
  {
    label: "EDA",
    unit: "(μS)",
    value: "9.42",
    delta: "↑ 34%",
    icon: Droplet,
    color: "text-eda",
    soft: "bg-eda-soft",
    stroke: "--eda",
    data: [5.2, 5.8, 6.1, 6.8, 7.2, 6.7, 8.1, 7.8, 8.9, 9.1, 9.6, 9.42],
  },
  {
    label: "Skin Temp.",
    unit: "(°C)",
    value: "33.1",
    delta: "↓ 0.8°C",
    icon: Thermometer,
    color: "text-temp",
    soft: "bg-temp-soft",
    stroke: "--temp",
    data: [33.5, 33.4, 33.6, 33.3, 33.4, 33.2, 33.3, 33.1, 33.2, 33.1, 33.0, 33.1],
  },
  {
    label: "EEG",
    unit: "(μV)",
    value: "42.7",
    delta: "↑ 27%",
    icon: Brain,
    color: "text-eeg",
    soft: "bg-eeg-soft",
    stroke: "--eeg",
    data: [31, 38, 35, 44, 40, 48, 43, 51, 45, 49, 42, 42.7],
  },
];

const SIGNALS = [
  {
    label: "HRV",
    unit: "(ms)",
    value: "28 ms",
    color: "--success",
    data: [42, 45, 39, 44, 37, 41, 35, 38, 32, 36, 30, 34, 29, 31, 28],
  },
  {
    label: "EDA",
    unit: "(μS)",
    value: "9.42 μS",
    color: "--eda",
    data: [5.2, 5.8, 6.1, 6.7, 7.4, 6.8, 7.9, 8.5, 7.7, 8.9, 9.2, 8.6, 9.4, 9.7, 9.42],
  },
  {
    label: "Skin Temperature",
    unit: "(°C)",
    value: "33.1 °C",
    color: "--temp",
    data: [33.4, 33.5, 33.4, 33.3, 33.4, 33.2, 33.3, 33.2, 33.1, 33.2, 33.1, 33.0, 33.1, 33.1, 33.1],
  },
  {
    label: "EEG",
    unit: "(μV)",
    value: "42.7 μV",
    color: "--eeg",
    jagged: true,
    data: [
      12, -8, 22, -15, 31, -20, 14, 8, -27, 35, -12, 19, -34, 27, -5, 41, -18, 24, -31, 16, 8, -22,
      37, -14, 29, -9, 33, -24, 18, -11, 26, -19, 42.7,
    ],
  },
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
        <div className="grid gap-5 xl:grid-cols-[0.9fr_1fr_1.5fr]">
          <Card title="Patient Summary">
            <div className="flex items-center gap-3 rounded-xl bg-muted/60 p-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                <User className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-navy">Patient NB-24578</p>
                <p className="truncate text-xs text-muted-foreground">Non-verbal · Monitored</p>
              </div>
            </div>

            <dl className="mt-4 grid gap-2.5">
              {SUMMARY.map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-3 text-sm">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="truncate font-medium text-navy">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 grid gap-3 border-t border-border pt-4 text-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="text-muted-foreground">Monitoring Status</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-success-soft px-2.5 py-1 text-xs font-medium text-success">
                  <span className="size-1.5 rounded-full bg-success" />
                  Active
                </span>
              </div>
              <div className="flex items-start justify-between gap-3">
                <span className="text-muted-foreground">Baseline Calibration</span>
                <span className="text-right">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-success-soft px-2.5 py-1 text-xs font-medium text-success">
                    <span className="size-1.5 rounded-full bg-success" />
                    Completed
                  </span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    May 20, 09:45 AM
                  </span>
                </span>
              </div>
            </div>
          </Card>

          <Card
            title="Emotional Distress Score"
            action={
              <span
                className="group relative grid size-6 shrink-0 place-items-center rounded-full text-muted-foreground"
                tabIndex={0}
                aria-label="AI-based emotional distress estimate from multimodal physiological and EEG signals."
              >
                <Info className="size-4" />
                <span className="pointer-events-none absolute right-0 top-7 z-10 w-56 rounded-lg bg-navy px-3 py-2 text-left text-xs leading-relaxed text-primary-foreground opacity-0 shadow-card transition-opacity group-hover:opacity-100 group-focus:opacity-100">
                  AI-based emotional distress estimate from multimodal physiological and EEG
                  signals.
                </span>
              </span>
            }
          >
            <div className="grid place-items-center text-center">
              <DistressGauge value={78} />
              <p className="-mt-4 text-4xl font-bold tracking-tight text-navy">78</p>
              <p className="text-sm text-muted-foreground">/100</p>
              <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-danger px-4 py-1.5 text-sm font-semibold text-destructive-foreground">
                High Distress
              </p>
              <p className="mt-3 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                AI Assessment
              </p>
            </div>
          </Card>

          <div className="grid gap-5 sm:grid-cols-2">
            {VITALS.map(({ label, unit, value, delta, icon: Icon, color, soft, stroke, data }) => (
              <Card key={label} className="flex h-full flex-col">
                <div className="flex items-center gap-2">
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-lg ${soft} ${color}`}
                  >
                    <Icon className="size-4" />
                  </span>
                  <span className="truncate text-sm font-semibold text-navy">{label}</span>
                  <span className="text-xs text-muted-foreground">{unit}</span>
                </div>
                <p className="mt-3 text-[28px] font-bold leading-none tracking-tight text-navy">
                  {value}
                </p>
                <p className="mt-2 text-xs">
                  <span className={`font-semibold ${color}`}>{delta}</span>{" "}
                  <span className="text-muted-foreground">from baseline</span>
                </p>
                <div className="mt-auto pt-4">
                  <Sparkline data={data} color={stroke} />
                  <p className="mt-1 text-[11px] text-muted-foreground">Trend (5 min)</p>
                </div>
              </Card>
            ))}
          </div>
        </div>


        <Card
          title="Real-Time Physiological Signals"
          subtitle="HRV • EDA • Skin Temperature • EEG — simulated traces, 10:14 → 10:24"
        >
          <div className="grid gap-5">
            {SIGNALS.map((s) => (
              <SignalChart key={s.label} {...s} />
            ))}
          </div>
        </Card>

        <div className="grid gap-5 xl:grid-cols-[1.2fr_1fr]">
          <Card
            title="EEG Brain Activity"
            action={
              <span
                className="group relative grid size-6 shrink-0 place-items-center rounded-full text-muted-foreground"
                tabIndex={0}
                aria-label="Simulated frontal EEG visualization for prototype demonstration only."
              >
                <Info className="size-4" />
                <span className="pointer-events-none absolute right-0 top-7 z-10 w-56 rounded-lg bg-navy px-3 py-2 text-left text-xs leading-relaxed text-primary-foreground opacity-0 shadow-card transition-opacity group-hover:opacity-100 group-focus:opacity-100">
                  Simulated frontal EEG visualization for prototype demonstration only.
                </span>
              </span>
            }
            subtitle="(Frontal)"
          >
            <div className="grid gap-5 md:grid-cols-[1.15fr_1fr]">
              <div>
                <div className="rounded-xl bg-eeg-soft px-4 py-3">
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    Theta/Alpha Power Ratio
                    <span
                      className="group relative grid size-4 place-items-center text-muted-foreground"
                      tabIndex={0}
                      aria-label="Prototype visualization of the theta-to-alpha power relationship."
                    >
                      <Info className="size-3.5" />
                      <span className="pointer-events-none absolute left-0 top-5 z-10 w-52 rounded-lg bg-navy px-3 py-2 text-left text-xs leading-relaxed text-primary-foreground opacity-0 shadow-card transition-opacity group-hover:opacity-100 group-focus:opacity-100">
                        Prototype visualization of the theta-to-alpha power relationship.
                      </span>
                    </span>
                  </p>
                  <p className="mt-1 flex items-baseline gap-2">
                    <span className="text-3xl font-bold tracking-tight text-navy">2.41</span>
                    <span className="text-sm font-semibold text-danger">↑ Elevated</span>
                  </p>
                </div>

                <EEGTopography className="mt-4" />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-navy">Band Power (μV²/Hz)</h3>
                <ul className="mt-3 grid gap-2.5">
                  {BANDS.map(({ name, range, value, color, pct }) => (
                    <li key={name} className="grid gap-1">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="size-2.5 shrink-0 rounded-full" style={{ background: color }} />
                        <span className="font-medium text-navy">{name}</span>
                        <span className="text-xs text-muted-foreground">{range}</span>
                        <span className="ml-auto font-semibold tabular-nums text-navy">{value}</span>
                      </div>
                      <span className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                        <span
                          className="block h-full rounded-full"
                          style={{ width: `${pct}%`, background: color }}
                        />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-5 text-[11px] text-muted-foreground">Simulated EEG visualization</p>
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
