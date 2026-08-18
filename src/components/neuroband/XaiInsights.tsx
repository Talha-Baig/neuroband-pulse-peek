import { useState } from "react";
import { Info, X } from "lucide-react";
import { Card } from "@/components/neuroband/DashboardLayout";

const FEATURES = [
  { name: "EDA (Increased)", impact: 0.32 },
  { name: "HRV (Decreased)", impact: 0.27 },
  { name: "Theta Activity (Elevated)", impact: 0.21 },
  { name: "Skin Temp. (Shift)", impact: 0.11 },
  { name: "Alpha Activity (Decreased)", impact: -0.06 },
];

const EXPLANATIONS = [
  ["EDA Increased", "Higher EDA is contributing positively to the distress estimate."],
  ["HRV Decreased", "Reduced HRV is contributing positively to the distress estimate."],
  [
    "Theta Activity Elevated",
    "Elevated theta activity is contributing positively to the distress estimate.",
  ],
  [
    "Skin Temperature Shift",
    "A change in skin temperature is contributing to the distress estimate.",
  ],
  [
    "Alpha Activity Decreased",
    "This feature has a small negative contribution to the distress estimate.",
  ],
];

const MAX = 0.35;

/** Simulated SHAP-style explainability visualization — all values are hardcoded. */
export function XaiInsights() {
  const [open, setOpen] = useState(false);

  return (
    <Card
      title="XAI Insights"
      subtitle="Simulated XAI explanation — prototype visualization"
      action={
        <span
          className="group relative grid size-6 shrink-0 place-items-center rounded-full text-muted-foreground"
          tabIndex={0}
          aria-label="Simulated SHAP-style summary of feature contributions to the distress score."
        >
          <Info className="size-4" />
          <span className="pointer-events-none absolute right-0 top-7 z-10 w-56 rounded-lg bg-navy px-3 py-2 text-left text-xs leading-relaxed text-primary-foreground opacity-0 shadow-card transition-opacity group-hover:opacity-100 group-focus:opacity-100">
            Simulated SHAP-style summary of feature contributions to the distress score.
          </span>
        </span>
      }
    >
      <p className="-mt-2 mb-3 text-xs font-medium text-muted-foreground">(SHAP Summary)</p>

      <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        <span>Feature</span>
        <span>Impact on Distress Score</span>
      </div>

      <ul className="mt-3 grid gap-3">
        {FEATURES.map(({ name, impact }) => {
          const positive = impact > 0;
          const width = (Math.abs(impact) / MAX) * 50;
          return (
            <li key={name} className="grid gap-1">
              <div className="flex items-baseline justify-between gap-3 text-xs">
                <span className="truncate text-navy">{name}</span>
                <span
                  className={
                    "shrink-0 font-semibold tabular-nums " +
                    (positive ? "text-danger" : "text-primary")
                  }
                >
                  {positive ? "+" : "−"}
                  {Math.abs(impact).toFixed(2)}
                </span>
              </div>
              <div className="relative h-2 rounded-full bg-muted">
                <span className="absolute inset-y-[-2px] left-1/2 w-px bg-border" />
                <span
                  className={
                    "absolute top-0 h-2 rounded-full " + (positive ? "bg-danger" : "bg-primary")
                  }
                  style={
                    positive
                      ? { left: "50%", width: `${width}%` }
                      : { right: "50%", width: `${width}%` }
                  }
                />
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground">
        <span className="font-semibold text-navy">How to interpret: </span>
        Features with positive contributions increase the predicted emotional distress score, while
        negative contributions reduce it.
      </p>

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-3 rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-semibold text-navy transition-colors hover:bg-muted"
      >
        View Explanation
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-navy/40 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="AI Explanation — Emotional Distress Score"
          onClick={() => setOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-card p-5 shadow-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-[15px] font-semibold text-navy">
                AI Explanation — Emotional Distress Score
              </h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="mt-4 grid gap-1 rounded-xl bg-muted/60 px-4 py-3 text-sm">
              <p className="text-navy">
                Predicted Distress Score: <span className="font-semibold">78 / 100</span>
              </p>
              <p className="text-navy">
                Classification: <span className="font-semibold text-danger">High Distress</span>
              </p>
            </div>

            <h4 className="mt-4 text-sm font-semibold text-navy">Main contributing factors</h4>
            <ul className="mt-2 grid gap-2.5">
              {EXPLANATIONS.map(([title, body]) => (
                <li key={title} className="rounded-xl border border-border p-3">
                  <p className="text-sm font-medium text-navy">{title}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{body}</p>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-[11px] text-muted-foreground">
              Prototype XAI visualization — values are simulated for demonstration.
            </p>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
