import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/neuroband/DashboardLayout";

export const Route = createFileRoute("/trends")({
  head: () => ({
    meta: [
      { title: "Trends & History — Neuroband Dashboard" },
      { name: "description", content: "Historical distress score trends in the Neuroband prototype." },
      { property: "og:title", content: "Trends & History — Neuroband Dashboard" },
      { property: "og:description", content: "Historical distress score trends in the Neuroband prototype." },
    ],
  }),
  component: () => (
    <PlaceholderPage
      title="Trends & History"
      text="Historical distress trends will be displayed here."
    />
  ),
});
