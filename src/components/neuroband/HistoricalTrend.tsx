import { useState } from "react";
import { Activity, Droplet, HeartPulse, Thermometer, Waves } from "lucide-react";
import { Card } from "@/components/neuroband/DashboardLayout";

type Point = { label: string; value: number };

const RANGES: Record<string, Point[]> = {
  "6H": [
    { label: "05:00", value: 42 },
    { label: "06:00", value: 46 },
    { label: "07:00", value: 51 },
    { label: "08:00", value: 48 },
    { label: "09:00", value: 62 },
    { label: "10:00", value: 78 },
  ],
  "12H": [
    { label: "23:00", value: 30 },
    { label: "01:00", value: 28 },
    { label: "03:00", value: 25 },
    { label: "05:00", value: 35 },
    { label: "07:00", value: 44 },
    { label: "09:00", value: 57 },
    { label: "10:00", value: 78 },
  ],
  "24H": [
    { label: "12 AM", value: 32 },
    { label: "2 AM", value: 28 },
    { label: "4 AM", value: 25 },
    { label: "6 AM", value: 31 },
    { label: "8 AM", value: 42 },
    { label: "10 AM", value: 48 },
    { label: "12 PM", value: 45 },
    { label: "2 PM", value: 52 },
    { label: "4 PM", value: 61 },
    { label: "6 PM", value: 58 },
    { label: "8 PM", value: 67 },
    { label: "10 PM", value: 78 },
  ],
  "7D": [
    { label: "Day 1", value: 38 },
    { label: "Day 2", value: 42 },
    { label: "Day 3", value: 35 },
    { label: "Day 4", value: 49 },
    { label: "Day 5", value: 55 },
    { label: "Day 6", value: 63 },
    { label: "Day 7", value: 78 },
  ],
};

const KEYS = ["6H", "12H", "24H", "7D"] as const;

const VITALS = [
  { icon: HeartPulse, label: "HRV", value: "28 ms", color: "text-hrv" },
  { icon: Droplet, label: "EDA", value: "9.42 μS", color: "text-eda" },
  { icon: Thermometer, label: "Skin Temp.", value: "33.1 °C", color: "text-temp" },
  { icon: Waves, label: "EEG", value: "42.7 μV", color: "text-eeg" },
];

const W = 720;
const H = 220;
const PAD = { l: 34, r: 12, t: 12, b: 26 };

function smoothPath(pts: { x: number; y: number }[]) {
  return pts
    .map((p, i) => {
      if (i === 0) return `M ${p.x} ${p.y}`;
      const prev = pts[i - 1]!;
      const cx = (prev.x + p.x) / 2;
      return `C ${cx} ${prev.y} ${cx} ${p.y} ${p.x} ${p.y}`;
    })
    .join(" ");
}

/** Simulated historical distress trend — hardcoded datasets, no data fetching. */
export function HistoricalTrend() {
  const [range, setRange] = useState<(typeof KEYS)[number]>("24H");
  const [hover, setHover] = useState<number | null>(null);

  const data = RANGES[range]!;
  const innerW = W - PAD.l - PAD.r;
  const innerH = H - PAD.t - PAD.b;
  const pts = data.map((d, i) => ({
    x: PAD.l + (i / (data.length - 1)) * innerW,
    y: PAD.t + (1 - d.value / 100) * innerH,
    ...d,
  }));
  const line = smoothPath(pts);
  const area = `${line} L ${pts[pts.length - 1]!.x} ${PAD.t + innerH} L ${pts[0]!.x} ${PAD.t + innerH} Z`;
  const active = hover !== null ? pts[hover] : null;

  return (
    <Card
      title="Emotional Distress Score — Historical Trend"
      action={
        <div className="flex shrink-0 gap-1 rounded-lg border border-border bg-muted/50 p-1">
          {KEYS.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setRange(k);
                setHover(null);
              }}
              className={
                "rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors " +
                (range === k
                  ? "bg-card text-navy shadow-card"
                  : "text-muted-foreground hover:text-navy")
              }
            >
              {k}
            </button>
          ))}
        </div>
      }
    >
      <p className="-mt-2 mb-3 inline-flex items-center gap-1.5 rounded-full bg-success-soft px-2.5 py-1 text-xs font-medium text-success">
        <span className="size-1.5 rounded-full bg-success" />
        Monitoring Active
      </p>

      <div className="grid gap-5 xl:grid-cols-[1fr_160px]">
        <div className="relative">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Simulated emotional distress score trend">
            <defs>
              <linearGradient id="trend-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
              </linearGradient>
            </defs>

            {[0, 25, 50, 75, 100].map((t) => {
              const y = PAD.t + (1 - t / 100) * innerH;
              return (
                <g key={t}>
                  <line
                    x1={PAD.l}
                    x2={W - PAD.r}
                    y1={y}
                    y2={y}
                    className="stroke-border"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                  />
                  <text x={PAD.l - 8} y={y + 3.5} textAnchor="end" className="fill-muted-foreground" fontSize="10">
                    {t}
                  </text>
                </g>
              );
            })}

            <path d={area} fill="url(#trend-fill)" />
            <path d={line} fill="none" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" />

            {pts.map((p, i) => (
              <g key={p.label}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={hover === i ? 5 : 3}
                  fill="#6366f1"
                  className="transition-all"
                />
                <rect
                  x={p.x - innerW / (data.length * 2)}
                  y={PAD.t}
                  width={innerW / data.length}
                  height={innerH}
                  fill="transparent"
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(null)}
                />
                <text
                  x={p.x}
                  y={H - 6}
                  textAnchor="middle"
                  className="fill-muted-foreground"
                  fontSize="10"
                >
                  {p.label}
                </text>
              </g>
            ))}
          </svg>

          {active && (
            <div
              className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-lg bg-navy px-2.5 py-1.5 text-[11px] leading-tight text-primary-foreground shadow-card"
              style={{ left: `${(active.x / W) * 100}%`, top: `${(active.y / H) * 100 - 3}%` }}
            >
              <span className="block font-semibold">{active.label}</span>
              <span className="block">Distress Score: {active.value}</span>
            </div>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
          {[
            ["Average", "52"],
            ["Maximum", "86"],
            ["Minimum", "21"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl border border-border bg-muted/40 px-3 py-2.5">
              <p className="text-[11px] text-muted-foreground">{label}</p>
              <p className="text-xl font-bold tracking-tight text-navy">{value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border pt-4 text-sm">
        <p className="text-navy">
          Current distress score: <span className="font-semibold">78 / 100</span>
        </p>
        <p className="text-navy">
          Status: <span className="font-semibold text-danger">High Distress</span>
        </p>
      </div>

      <div className="mt-4">
        <h3 className="flex items-center gap-1.5 text-sm font-semibold text-navy">
          <Activity className="size-4 text-primary" />
          Physiological Trends
        </h3>
        <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {VITALS.map(({ icon: Icon, label, value, color }) => (
            <div
              key={label}
              className="flex items-center gap-2.5 rounded-xl border border-border px-3 py-2.5"
            >
              <Icon className={"size-4 shrink-0 " + color} />
              <div className="min-w-0">
                <p className="text-[11px] text-muted-foreground">{label}</p>
                <p className="truncate text-sm font-semibold text-navy">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-4 text-[11px] text-muted-foreground">Simulated historical data</p>
    </Card>
  );
}
