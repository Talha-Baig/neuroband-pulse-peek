import { createFileRoute } from "@tanstack/react-router";
import { Brain, Info } from "lucide-react";
import { Card, DashboardLayout } from "@/components/neuroband/DashboardLayout";
import { EEGTopography } from "@/components/neuroband/EEGTopography";

export const Route = createFileRoute("/eeg-analysis")({
  head: () => ({
    meta: [
      { title: "EEG Analysis — Neuroband Dashboard" },
      { name: "description", content: "Simulated EEG band-power and topographic analysis views." },
      { property: "og:title", content: "EEG Analysis — Neuroband Dashboard" },
      { property: "og:description", content: "Simulated EEG band-power and topographic analysis views." },
    ],
  }),
  component: EegAnalysisPage,
});

const BANDS = [
  { name: "Delta", range: "(1–4 Hz)", value: "18.2", color: "#2563eb", pct: 43 },
  { name: "Theta", range: "(4–7 Hz)", value: "42.8", color: "#dc2626", pct: 100 },
  { name: "Alpha", range: "(8–12 Hz)", value: "17.7", color: "#16a34a", pct: 41 },
  { name: "Beta", range: "(13–30 Hz)", value: "10.3", color: "#f97316", pct: 24 },
  { name: "Gamma", range: "(30–45 Hz)", value: "6.1", color: "#a855f7", pct: 14 },
];

const META: [string, string][] = [
  ["EEG Region", "Frontal"],
  ["Analysis Status", "Completed"],
  ["Data Type", "Simulated EEG Data"],
];

function EegAnalysisPage() {
  return (
    <DashboardLayout>
      <div className="grid gap-6">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-navy sm:text-2xl">
            EEG Analysis
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Patient NB-24578 · frontal EEG · simulated prototype visualization
          </p>
        </div>

        <div className="grid min-w-0 gap-6 sm:grid-cols-3">
          <Card>
            <div className="flex items-center gap-2">
              <span className="grid size-8 place-items-center rounded-lg bg-eeg-soft text-eeg">
                <Brain className="size-4" />
              </span>
              <span className="text-sm font-semibold text-navy">EEG Current Value</span>
            </div>
            <p className="mt-3 text-[28px] font-bold leading-none tracking-tight text-navy">
              42.7 <span className="text-base font-medium text-muted-foreground">μV</span>
            </p>
            <p className="mt-2 text-xs">
              <span className="font-semibold text-eeg">↑ 27%</span>{" "}
              <span className="text-muted-foreground">from baseline</span>
            </p>
          </Card>

          <Card>
            <p className="text-sm font-semibold text-navy">Theta/Alpha Power Ratio</p>
            <p className="mt-3 flex items-baseline gap-2">
              <span className="text-[28px] font-bold leading-none tracking-tight text-navy">2.41</span>
              <span className="text-sm font-semibold text-danger">↑ Elevated</span>
            </p>
            <p className="mt-2 text-xs text-muted-foreground">Status: Elevated</p>
          </Card>

          <Card>
            <p className="text-sm font-semibold text-navy">Frontal EEG Activity</p>
            <p className="mt-3 inline-flex items-center rounded-full bg-danger px-4 py-1.5 text-sm font-semibold text-destructive-foreground">
              Elevated
            </p>
            <p className="mt-3 text-xs text-muted-foreground">Simulated assessment</p>
          </Card>
        </div>

        <Card
          title="EEG Brain Activity"
          subtitle="(Frontal)"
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
        >
          <div className="grid min-w-0 gap-6 md:grid-cols-[1.15fr_1fr]">
            <div>
              <div className="rounded-xl bg-eeg-soft px-4 py-3">
                <p className="text-xs text-muted-foreground">Theta/Alpha Power Ratio</p>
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

              <dl className="mt-5 grid gap-2.5 border-t border-border pt-4">
                {META.map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between gap-3 text-sm">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="font-medium text-navy">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <p className="mt-5 text-[11px] text-muted-foreground">Simulated EEG visualization</p>
        </Card>

        <Card title="EEG Interpretation" subtitle="Prototype narrative — not a clinical diagnosis">
          <p className="text-sm leading-relaxed text-foreground">
            Elevated theta activity and the theta/alpha power relationship are presented as prototype
            indicators associated with the current emotional distress assessment.
          </p>
          <p className="mt-4 text-[11px] text-muted-foreground">
            Simulated EEG data for demonstration purposes only. This does not represent a real
            clinical EEG diagnosis.
          </p>
        </Card>
      </div>
    </DashboardLayout>
  );
}
