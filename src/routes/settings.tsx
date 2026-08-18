import { createFileRoute } from "@tanstack/react-router";
import { BrainCircuit } from "lucide-react";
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

function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="max-w-2xl">
        <Card title="Neuroband Device">
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-primary">
              <BrainCircuit className="size-5" />
            </span>
            <div className="min-w-0">
              <h3 className="text-base font-semibold text-navy">Connect Your Neuroband Device</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Hardware integration is currently under development.
              </p>
              <button
                type="button"
                disabled
                className="mt-4 cursor-not-allowed rounded-lg border border-border bg-muted px-4 py-2 text-sm font-medium text-muted-foreground opacity-60"
              >
                Connect Neuroband Device
              </button>
              <p className="mt-2 text-xs text-muted-foreground">Hardware is in process</p>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
