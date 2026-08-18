import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/neuroband/DashboardLayout";

export const Route = createFileRoute("/alerts")({
  head: () => ({
    meta: [
      { title: "Alerts — Neuroband Dashboard" },
      { name: "description", content: "Simulated distress alert history for the Neuroband prototype." },
      { property: "og:title", content: "Alerts — Neuroband Dashboard" },
      { property: "og:description", content: "Simulated distress alert history for the Neuroband prototype." },
    ],
  }),
  component: () => (
    <PlaceholderPage title="Alerts" text="Distress alert history will be displayed here." />
  ),
});
