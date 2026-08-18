/**
 * Static, simulated EEG topographic illustration (SVG only).
 * Purely decorative — no real EEG data, processing or interactivity.
 */
export function EEGTopography({ className = "" }: { className?: string }) {
  const electrodes = [
    [100, 46],
    [70, 62],
    [130, 62],
    [56, 96],
    [100, 92],
    [144, 96],
    [72, 128],
    [128, 128],
    [100, 150],
  ];

  return (
    <div className={"grid place-items-center " + className}>
      <svg viewBox="0 0 200 190" className="w-full max-w-[220px]" role="img" aria-label="Simulated EEG topographic map showing higher frequency-band activity over frontal regions">
        <defs>
          <radialGradient id="eeg-hot" cx="50%" cy="30%" r="60%">
            <stop offset="0%" stopColor="#dc2626" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#f97316" stopOpacity="0.8" />
            <stop offset="65%" stopColor="#facc15" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#22c55e" stopOpacity="0.15" />
          </radialGradient>
          <radialGradient id="eeg-cool" cx="50%" cy="80%" r="65%">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.55" />
            <stop offset="60%" stopColor="#22d3ee" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="eeg-mid" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
          </radialGradient>
          <clipPath id="eeg-head">
            <circle cx="100" cy="100" r="72" />
          </clipPath>
        </defs>

        {/* ears */}
        <ellipse cx="26" cy="100" rx="8" ry="16" className="fill-muted stroke-border" strokeWidth="2" />
        <ellipse cx="174" cy="100" rx="8" ry="16" className="fill-muted stroke-border" strokeWidth="2" />
        {/* nose */}
        <path d="M88 34 L100 16 L112 34 Z" className="fill-muted stroke-border" strokeWidth="2" strokeLinejoin="round" />

        {/* scalp */}
        <circle cx="100" cy="100" r="72" className="fill-muted/60" />
        <g clipPath="url(#eeg-head)">
          <rect x="28" y="28" width="144" height="144" fill="url(#eeg-cool)" />
          <ellipse cx="100" cy="120" rx="70" ry="60" fill="url(#eeg-mid)" />
          <ellipse cx="100" cy="70" rx="62" ry="52" fill="url(#eeg-hot)" />
          <ellipse cx="72" cy="66" rx="26" ry="22" fill="#dc2626" opacity="0.35" />
          <ellipse cx="130" cy="68" rx="24" ry="20" fill="#f97316" opacity="0.35" />
        </g>
        <circle cx="100" cy="100" r="72" className="fill-none stroke-border" strokeWidth="2" />

        {/* electrode points */}
        {electrodes.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.4" fill="#1e293b" opacity="0.4" />
        ))}
      </svg>

      <div className="mt-2 flex items-center gap-2">
        <span className="text-[11px] text-muted-foreground">Low</span>
        <span
          className="h-2 w-28 rounded-full"
          style={{
            background: "linear-gradient(90deg,#2563eb,#22d3ee,#22c55e,#facc15,#f97316,#dc2626)",
          }}
        />
        <span className="text-[11px] text-muted-foreground">High</span>
      </div>
    </div>
  );
}
