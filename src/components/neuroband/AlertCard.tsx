import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { CheckCircle2, TriangleAlert } from "lucide-react";

/** Static prototype alert — acknowledgement is local UI state only. */
export function AlertCard() {
  const [acknowledged, setAcknowledged] = useState(false);

  return (
    <section
      className={
        "rounded-2xl border p-5 shadow-card " +
        (acknowledged ? "border-success/30 bg-success-soft" : "border-danger/30 bg-danger-soft")
      }
    >
      <div className={"flex items-center gap-2 " + (acknowledged ? "text-success" : "text-danger")}>
        {acknowledged ? (
          <CheckCircle2 className="size-4 shrink-0" />
        ) : (
          <TriangleAlert className="size-4 shrink-0" />
        )}
        <h2 className="text-sm font-semibold">{acknowledged ? "Alert Acknowledged" : "Alert"}</h2>
      </div>

      <p className="mt-3 text-sm font-medium text-navy">Elevated emotional distress detected.</p>
      <p className="mt-1 text-sm text-muted-foreground">Notify caregiver/clinician.</p>
      <p className="mt-2 text-xs text-muted-foreground">10:24 AM | May 20, 2025</p>

      <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-3 py-2.5">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-danger px-2.5 py-1 text-xs font-semibold text-destructive-foreground">
            <span className="size-1.5 rounded-full bg-destructive-foreground" />
            High Distress
          </span>
          <p className="mt-1.5 text-[11px] text-muted-foreground">AI Assessment</p>
        </div>
        <p className="shrink-0 text-right">
          <span className="text-2xl font-bold tracking-tight text-navy">78</span>
          <span className="text-sm text-muted-foreground"> / 100</span>
        </p>
      </div>

      {acknowledged && (
        <p className="mt-3 text-xs font-medium text-success">Acknowledged at 10:25 AM</p>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setAcknowledged(true)}
          disabled={acknowledged}
          className="rounded-lg bg-danger px-3.5 py-2 text-xs font-semibold text-destructive-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {acknowledged ? "Acknowledged" : "Acknowledge Alert"}
        </button>
        <Link
          to="/patient-profile"
          className="rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-semibold text-navy transition-colors hover:bg-muted"
        >
          View Patient
        </Link>
      </div>
    </section>
  );
}
