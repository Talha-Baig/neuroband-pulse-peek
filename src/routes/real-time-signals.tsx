import { createFileRoute } from "@tanstack/react-router";
import { Brain, Droplet, HeartPulse, Thermometer } from "lucide-react";
import { Card, DashboardLayout } from "@/components/neuroband/DashboardLayout";
import { SignalChart } from "@/components/neuroband/SignalChart";
import { Sparkline } from "@/components/neuroband/charts";

export const Route = createFileRoute("/real-time-signals")({
  head: () => ({
    meta: [
      { title: "Real-time Signals — Neuroband Dashboard" },
      { name: "description", content: "Simulated live HRV, EDA, temperature and EEG signal streams." },
      { property: "og:title", content: "Real-time Signals — Neuroband Dashboard" },
      { property: "og:description", content: "Simulated live HRV, EDA, temperature and EEG signal streams." },
    ],
  }),
  component: RealTimeSignalsPage,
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

const STATUS = [
  { label: "HRV", state: "Active" },
  { label: "EDA", state: "Active" },
  { label: "Skin Temperature", state: "Active" },
  { label: "EEG", state: "Active" },
];

function RealTimeSignalsPage() {
  return (
    <DashboardLayout>
      <div className="grid gap-6">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-navy sm:text-2xl">
            Real-time Signals
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Patient NB-24578 · Neuroband v2.1 · simulated monitoring session
          </p>
        </div>

        <div className="grid min-w-0 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {VITALS.map(({ label, unit, value, delta, icon: Icon, color, soft, stroke, data }) => (
            <Card key={label} className="flex h-full flex-col">
              <div className="flex items-center gap-2">
                <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${soft} ${color}`}>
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

        <Card
          title="Real-Time Physiological Signals"
          subtitle="HRV • EDA • Skin Temperature • EEG — simulated traces, 10:14 → 10:24"
        >
          <div className="grid gap-6">
            {SIGNALS.map((s) => (
              <SignalChart key={s.label} {...s} />
            ))}
          </div>
        </Card>

        <Card title="Signal Monitoring Status" subtitle="Simulated acquisition channels">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {STATUS.map(({ label, state }) => (
              <div
                key={label}
                className="flex items-center justify-between gap-3 rounded-xl border border-border px-3.5 py-3"
              >
                <span className="truncate text-sm font-medium text-navy">{label}</span>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-success-soft px-2.5 py-1 text-xs font-medium text-success">
                  <span className="size-1.5 rounded-full bg-success" />
                  {state}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[11px] text-muted-foreground">
            Simulated physiological and EEG signals for prototype demonstration.
          </p>
        </Card>
      </div>
    </DashboardLayout>
  );
}
