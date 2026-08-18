import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/neuroband/DashboardLayout";

export const Route = createFileRoute("/real-time-signals")({
  head: () => ({
    meta: [
      { title: "Real-time Signals — Neuroband Dashboard" },
      { name: "description", content: "Simulated live HRV, EDA, temperature and EEG signal streams." },
      { property: "og:title", content: "Real-time Signals — Neuroband Dashboard" },
      { property: "og:description", content: "Simulated live HRV, EDA, temperature and EEG signal streams." },
    ],
  }),
  component: () => (
    <PlaceholderPage
      title="Real-time Signals"
      text="Live physiological signal streams will be displayed here."
    />
  ),
});
