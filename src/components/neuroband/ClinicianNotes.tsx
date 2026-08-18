import { useState } from "react";
import { CheckCircle2, Pencil, Save, X } from "lucide-react";
import { Card } from "@/components/neuroband/DashboardLayout";

const RECOMMENDATIONS = [
  "Review patient comfort and positioning.",
  "Assess environmental factors such as noise, light, and temperature.",
  "Consider pain management / relaxation intervention.",
  "Continue monitoring and reassess.",
];

const DEFAULT_NOTE =
  "Patient currently demonstrates elevated emotional distress indicators. Continue close monitoring and review physiological changes alongside bedside observations.";

/** Simulated clinician notes / recommendations card — hardcoded demo content, no backend. */
export function ClinicianNotes() {
  const [note, setNote] = useState(DEFAULT_NOTE);
  const [draft, setDraft] = useState(DEFAULT_NOTE);
  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const startEdit = () => {
    setDraft(note);
    setIsEditing(true);
    setSaved(false);
  };

  const save = () => {
    setNote(draft);
    setIsEditing(false);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2000);
  };

  const cancel = () => {
    setDraft(note);
    setIsEditing(false);
  };

  return (
    <Card
      title="Clinician Notes / Recommendations"
      action={
        !isEditing && (
          <button
            type="button"
            onClick={startEdit}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/60 px-2.5 py-1.5 text-xs font-medium text-navy transition-colors hover:bg-muted"
          >
            <Pencil className="size-3.5" />
            Edit
          </button>
        )
      }
    >
      <p className="-mt-2 mb-3 inline-flex items-center gap-1.5 rounded-full bg-success-soft px-2.5 py-1 text-xs font-medium text-success">
        <span className="size-1.5 rounded-full bg-success" />
        Monitoring Continued
      </p>

      <div>
        <h3 className="flex items-center gap-1.5 text-sm font-semibold text-navy">
          <CheckCircle2 className="size-4 text-success" />
          Recommended Actions
        </h3>
        <ul className="mt-2.5 grid gap-2">
          {RECOMMENDATIONS.map((item) => (
            <li key={item} className="flex gap-2.5 text-sm text-foreground">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 border-t border-border pt-4">
        <h3 className="text-sm font-semibold text-navy">Clinician Note</h3>

        {isEditing ? (
          <div className="mt-2.5 grid gap-2.5">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={4}
              className="w-full resize-none rounded-xl border border-border bg-muted/40 p-3 text-sm leading-relaxed text-foreground outline-none ring-ring transition-shadow focus:ring-2"
            />
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={save}
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Save className="size-3.5" />
                Save
              </button>
              <button
                type="button"
                onClick={cancel}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/60 px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:bg-muted"
              >
                <X className="size-3.5" />
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-2.5">
            <p className="rounded-xl border border-border bg-muted/30 p-3 text-sm leading-relaxed text-foreground">
              {note}
            </p>
            {saved && (
              <p className="mt-2 text-xs font-medium text-success">Note saved</p>
            )}
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span>Last updated: <span className="font-medium text-navy">10:20 AM</span></span>
              <span>Dr. Sarah Lee</span>
              <span>Neurology Unit</span>
            </div>
          </div>
        )}
      </div>

      <p className="mt-4 text-[11px] text-muted-foreground">
        Prototype recommendation interface — for demonstration purposes only.
      </p>
    </Card>
  );
}
