const TIMES = [
  "10:14",
  "10:15",
  "10:16",
  "10:17",
  "10:18",
  "10:19",
  "10:20",
  "10:21",
  "10:22",
  "10:23",
  "10:24",
];

const W = 600;
const H = 90;
const PAD = 6;

type Pt = { x: number; y: number };

function smoothPath(points: Pt[], tension = 0.35) {
  if (points.length < 2) return "";
  const at = (i: number): Pt =>
    points[Math.min(Math.max(i, 0), points.length - 1)] as Pt;
  let d = `M ${at(0).x.toFixed(2)} ${at(0).y.toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    const c1x = p1.x + ((p2.x - p0.x) / 6) * tension * 2;
    const c1y = p1.y + ((p2.y - p0.y) / 6) * tension * 2;
    const c2x = p2.x - ((p3.x - p1.x) / 6) * tension * 2;
    const c2y = p2.y - ((p3.y - p1.y) / 6) * tension * 2;
    d += ` C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return d;
}

export function SignalChart({
  label,
  unit,
  value,
  data,
  color,
  jagged = false,
}: {
  label: string;
  unit: string;
  value: string;
  data: number[];
  color: string;
  jagged?: boolean;
}) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const pts = data.map((v, i) => ({
    x: (i / (data.length - 1)) * W,
    y: PAD + (1 - (v - min) / span) * (H - PAD * 2),
  }));
  const d = jagged
    ? `M ${pts.map((p) => `${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" L ")}`
    : smoothPath(pts);
  const last = pts[pts.length - 1] ?? { x: 0, y: 0 };

  return (
    <div className="border-t border-border pt-4 first:border-t-0 first:pt-0">
      <div className="flex items-baseline justify-between gap-3">
        <p className="truncate text-sm font-semibold text-navy">
          {label} <span className="font-normal text-muted-foreground">{unit}</span>
        </p>
        <p className="shrink-0 text-sm font-semibold" style={{ color: `var(${color})` }}>
          {value}
        </p>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        className="mt-2 h-[74px] w-full sm:h-[86px]"
        role="img"
        aria-label={`Simulated ${label} signal trace, current value ${value}`}
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <line
            key={`h${i}`}
            x1="0"
            x2={W}
            y1={(i / 4) * H}
            y2={(i / 4) * H}
            stroke="var(--border)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {TIMES.map((_, i) => (
          <line
            key={`v${i}`}
            y1="0"
            y2={H}
            x1={(i / (TIMES.length - 1)) * W}
            x2={(i / (TIMES.length - 1)) * W}
            stroke="var(--border)"
            strokeWidth="1"
            strokeOpacity="0.6"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <path
          d={d}
          fill="none"
          stroke={`var(${color})`}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <circle cx={last.x} cy={last.y} r="3" fill={`var(${color})`} vectorEffect="non-scaling-stroke">
          <animate attributeName="r" values="3;5.5;3" dur="1.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;0.35;1" dur="1.8s" repeatCount="indefinite" />
        </circle>
      </svg>

      <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
        {TIMES.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </div>
  );
}
