import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/neuroband/DashboardLayout";

export const Route = createFileRoute("/patient-profile")({
  head: () => ({
    meta: [
      { title: "Patient Profile — Neuroband Dashboard" },
      { name: "description", content: "Simulated patient profile view of the Neuroband research prototype." },
      { property: "og:title", content: "Patient Profile — Neuroband Dashboard" },
      { property: "og:description", content: "Simulated patient profile view of the Neuroband research prototype." },
    ],
  }),
  component: () => (
    <PlaceholderPage
      title="Patient Profile"
      text="Patient profile information will be displayed here."
    />
  ),
});
