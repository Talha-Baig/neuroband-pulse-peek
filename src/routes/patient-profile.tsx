import { createFileRoute } from "@tanstack/react-router";
import { Activity, ClipboardList, Stethoscope, User } from "lucide-react";
import { Card, DashboardLayout } from "@/components/neuroband/DashboardLayout";
import { DistressGauge } from "@/components/neuroband/charts";

export const Route = createFileRoute("/patient-profile")({
  head: () => ({
    meta: [
      { title: "Patient Profile — Neuroband Dashboard" },
      { name: "description", content: "Simulated patient profile view of the Neuroband research prototype." },
      { property: "og:title", content: "Patient Profile — Neuroband Dashboard" },
      { property: "og:description", content: "Simulated patient profile view of the Neuroband research prototype." },
    ],
  }),
  component: PatientProfilePage,
});

const PATIENT: [string, string][] = [
  ["Patient ID", "NB-24578"],
  ["Patient Name", "John Smith"],
  ["Age", "42"],
  ["Gender", "Male"],
  ["Patient Type", "Non-verbal Patient"],
  ["Ward / Unit", "Neuro ICU - 3B"],
];

const CLINICAL: [string, string][] = [
  ["Primary Condition", "Neurological / Non-verbal condition"],
  ["Primary Physician", "Dr. Sarah Lee"],
  ["Pain Severity", "7 / 10"],
  ["Duration of Pain", "8 months"],
  ["Treatment Plan", "Physiotherapy + Medication"],
  ["Allergies", "None"],
];

function Rows({ items }: { items: [string, string][] }) {
  return (
    <dl className="grid gap-2.5">
      {items.map(([k, v]) => (
        <div key={k} className="flex items-start justify-between gap-4 text-sm">
          <dt className="text-muted-foreground">{k}</dt>
          <dd className="text-right font-medium text-navy">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function PatientProfilePage() {
  return (
    <DashboardLayout>
      <div className="grid gap-6">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-navy sm:text-2xl">
            Patient Profile
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Simulated patient record for the Neuroband research prototype
          </p>
        </div>

        <Card>
          <div className="flex flex-wrap items-center gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
              <User className="size-7" />
            </span>
            <div className="min-w-0">
              <p className="text-lg font-semibold text-navy">John Smith</p>
              <p className="text-sm text-muted-foreground">
                Patient NB-24578 · Non-verbal · Neuro ICU - 3B
              </p>
            </div>
            <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-success-soft px-3 py-1.5 text-xs font-medium text-success">
              <span className="size-1.5 rounded-full bg-success" />
              Monitoring Active
            </span>
          </div>
        </Card>

        <div className="grid min-w-0 gap-6 xl:grid-cols-3">
          <Card title="Patient Information" subtitle="Demographic details">
            <Rows items={PATIENT} />
          </Card>

          <Card title="Clinical Information" subtitle="Condition and care plan">
            <Rows items={CLINICAL} />
          </Card>

          <Card title="Monitoring Status" subtitle="Neuroband device session">
            <div className="grid gap-3 text-sm">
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
                  <span className="mt-1 block text-xs text-muted-foreground">May 20, 09:45 AM</span>
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-muted-foreground">Device</span>
                <span className="font-medium text-navy">Neuroband v2.1</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-muted-foreground">Battery</span>
                <span className="font-medium text-navy">85%</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-muted-foreground">Last Updated</span>
                <span className="text-right font-medium text-navy">May 20, 2025, 10:20 AM</span>
              </div>
            </div>
          </Card>
        </div>

        <Card
          title="Current Neuroband Assessment"
          subtitle="Simulated AI-based emotional distress estimate"
          className="border-danger/30 ring-1 ring-danger/10"
        >
          <div className="grid min-w-0 items-center gap-6 md:grid-cols-[240px_1fr]">
            <div className="grid place-items-center text-center">
              <DistressGauge value={78} />
              <p className="-mt-4 text-4xl font-bold tracking-tight text-navy">78</p>
              <p className="text-sm text-muted-foreground">/100</p>
              <p className="mt-3 inline-flex items-center rounded-full bg-danger px-4 py-1.5 text-sm font-semibold text-destructive-foreground">
                High Distress
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { icon: Activity, label: "Current Distress Score", value: "78 / 100" },
                { icon: Stethoscope, label: "Current Status", value: "High Distress" },
                { icon: ClipboardList, label: "Pain Severity", value: "7 / 10" },
                { icon: ClipboardList, label: "Duration of Pain", value: "8 months" },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-border bg-muted/40 px-3.5 py-3"
                >
                  <Icon className="size-4 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-muted-foreground">{label}</p>
                    <p className="truncate text-sm font-semibold text-navy">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-5 text-[11px] text-muted-foreground">
            Simulated patient data for prototype demonstration.
          </p>
        </Card>
      </div>
    </DashboardLayout>
  );
}
