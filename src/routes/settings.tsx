import { createFileRoute } from "@tanstack/react-router";
import {
  BrainCircuit,
  HardDrive,
  Info,
  Lock,
  Microscope,
  MonitorCheck,
  Plug,
} from "lucide-react";
import { Card, DashboardLayout } from "@/components/neuroband/DashboardLayout";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — Neuroband Dashboard" },
      { name: "description", content: "Device settings for the Neuroband prototype; hardware integration is in progress." },
      { property: "og:title", content: "Settings — Neuroband Dashboard" },
      { property: "og:description", content: "Device settings for the Neuroband prototype; hardware integration is in progress." },
    ],
  }),
  component: SettingsPage,
});

const STATUS = [
  { label: "Dashboard UI", state: "Completed", dot: "bg-success" },
  { label: "AI Monitoring Concept", state: "Prototype", dot: "bg-success" },
  { label: "Multimodal Signal Integration", state: "In Development", dot: "bg-warning" },
  { label: "Neuroband Hardware", state: "In Development", dot: "bg-warning" },
  { label: "Clinical Validation", state: "Future Work", dot: "bg-muted-foreground/40" },
] as const;

const FUTURE_SENSORS = [
  "EEG",
  "HRV",
  "EDA",
  "Peripheral Skin Temperature",
] as const;

function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="mx-auto max-w-3xl">
        <div className="mb-6">
          <h1 className="text-xl font-semibold tracking-tight text-navy sm:text-2xl">
            Settings
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage Neuroband dashboard and device preferences
          </p>
        </div>

        <div className="grid gap-5">
          <Card title="Neuroband Device" subtitle="Hardware connection status">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent text-primary">
                <BrainCircuit className="size-6" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-semibold text-navy">Neuroband Device</h3>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                    <Lock className="size-3" />
                    Not Connected
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Hardware integration is currently under development.
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  The Neuroband wearable hardware is currently in development. Device connectivity will be enabled in a future version.
                </p>

                <div className="mt-5">
                  <button
                    type="button"
                    disabled
                    className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-border bg-muted px-5 py-2.5 text-sm font-medium text-muted-foreground opacity-60"
                  >
                    <Plug className="size-4" />
                    Connect Your Neuroband Device
                  </button>
                  <p className="mt-2 text-xs text-muted-foreground">Hardware is in process</p>
                </div>
              </div>
            </div>
          </Card>

          <div className="grid gap-5 sm:grid-cols-2">
            <Card title="Development Status" subtitle="Research project roadmap">
              <ul className="grid gap-3">
                {STATUS.map(({ label, state, dot }) => (
                  <li key={label} className="flex items-center justify-between gap-3 text-sm">
                    <span className="flex items-center gap-2.5 text-foreground">
                      <span className={`size-2 rounded-full ${dot}`} />
                      {label}
                    </span>
                    <span className="shrink-0 text-xs font-medium text-muted-foreground">{state}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card title="Prototype Mode" subtitle="Current demonstration configuration">
              <div className="flex items-center gap-2.5">
                <span className="size-2 rounded-full bg-success" />
                <span className="text-sm font-medium text-navy">Demo Data Active</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                The dashboard currently uses simulated physiological and EEG data for demonstration purposes.
              </p>
            </Card>
          </div>

          <Card title="Data Source" subtitle="How values are currently generated">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">
                <HardDrive className="size-5" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-navy">Current Data Source</h3>
                <p className="mt-1 text-sm font-medium text-primary">Simulated / Hardcoded Data</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  All values currently displayed in this prototype are simulated for research demonstration purposes.
                </p>
              </div>
            </div>
          </Card>

          <Card title="Future Neuroband Integration" subtitle="Planned wearable sensor capabilities">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Future versions of Neuroband are intended to integrate wearable physiological and EEG sensors for continuous multimodal monitoring.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {FUTURE_SENSORS.map((sensor) => (
                <span
                  key={sensor}
                  className="inline-flex items-center rounded-lg border border-border bg-muted/60 px-3 py-1.5 text-xs font-medium text-navy"
                >
                  {sensor}
                </span>
              ))}
            </div>
          </Card>

          <div className="flex items-start gap-3 rounded-2xl border border-border bg-muted/40 p-4">
            <Info className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <div>
              <h3 className="text-sm font-semibold text-navy">Research Prototype</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Neuroband is currently a research prototype. Hardware integration and clinical validation are part of future development.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
