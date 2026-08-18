import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/neuroband/DashboardLayout";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Reports — Neuroband Dashboard" },
      { name: "description", content: "Exportable monitoring reports in the Neuroband research prototype." },
      { property: "og:title", content: "Reports — Neuroband Dashboard" },
      { property: "og:description", content: "Exportable monitoring reports in the Neuroband research prototype." },
    ],
  }),
  component: () => (
    <PlaceholderPage title="Reports" text="Monitoring reports will be displayed here." />
  ),
});
