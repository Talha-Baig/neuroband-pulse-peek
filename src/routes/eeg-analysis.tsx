import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/neuroband/DashboardLayout";

export const Route = createFileRoute("/eeg-analysis")({
  head: () => ({
    meta: [
      { title: "EEG Analysis — Neuroband Dashboard" },
      { name: "description", content: "Simulated EEG band-power and topographic analysis views." },
      { property: "og:title", content: "EEG Analysis — Neuroband Dashboard" },
      { property: "og:description", content: "Simulated EEG band-power and topographic analysis views." },
    ],
  }),
  component: () => (
    <PlaceholderPage
      title="EEG Analysis"
      text="EEG band-power and topographic analysis will be displayed here."
    />
  ),
});
