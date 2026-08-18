export function Sparkline({ data, color }: { data: number[]; color: string }) {
  const w = 100;
  const h = 32;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - 3 - ((v - min) / span) * (h - 6);
    return `${x.toFixed(2)},${y.toFixed(2)}`;
  });
  const id = `spark-${color.replace(/[^a-z]/gi, "")}`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="h-8 w-full" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={`var(${color})`} stopOpacity="0.22" />
          <stop offset="100%" stopColor={`var(${color})`} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,${h} ${pts.join(" ")} ${w},${h}`} fill={`url(#${id})`} />
      <polyline
        points={pts.join(" ")}
        fill="none"
        stroke={`var(${color})`}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

const SEGMENTS = [
  { from: 0, to: 25, color: "var(--success)" },
  { from: 25, to: 50, color: "oklch(0.82 0.16 90)" },
  { from: 50, to: 75, color: "oklch(0.7 0.18 55)" },
  { from: 75, to: 100, color: "var(--danger)" },
];

function polar(value: number, r: number): { x: number; y: number } {
  const angle = Math.PI * (1 - value / 100);
  return { x: 100 + r * Math.cos(angle), y: 100 - r * Math.sin(angle) };
}

function arc(from: number, to: number, r: number) {
  const a = polar(from, r);
  const b = polar(to, r);
  return `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${r} ${r} 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
}

export function DistressGauge({ value }: { value: number }) {
  const needle = polar(value, 62);

  return (
    <svg viewBox="0 0 200 118" className="w-full max-w-[260px]" role="img" aria-label={`Distress score ${value} of 100`}>
      <path d={arc(0, 100, 78)} fill="none" stroke="var(--muted)" strokeWidth="16" strokeLinecap="round" />
      {SEGMENTS.map((s) => (
        <path
          key={s.from}
          d={arc(s.from + 0.6, s.to - 0.6, 78)}
          fill="none"
          stroke={s.color}
          strokeWidth="16"
          strokeLinecap="round"
          opacity={value >= s.from ? 1 : 0.25}
        />
      ))}
      <line
        x1="100"
        y1="100"
        x2={needle.x.toFixed(2)}
        y2={needle.y.toFixed(2)}
        stroke="var(--navy)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="100" cy="100" r="6" fill="var(--navy)" />
      <text x="14" y="114" fontSize="9" fill="var(--muted-foreground)">
        0
      </text>
      <text x="180" y="114" fontSize="9" fill="var(--muted-foreground)">
        100
      </text>
    </svg>
  );
}
