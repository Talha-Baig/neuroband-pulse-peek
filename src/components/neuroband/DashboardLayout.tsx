import { Link, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  Activity,
  BarChart3,
  Bell,
  BrainCircuit,
  FileText,
  LayoutGrid,
  LineChart,
  Maximize2,
  Menu,
  Minimize2,
  Settings,
  User,
  Waves,
  X,
} from "lucide-react";

const NAV = [
  { to: "/", label: "Overview", icon: LayoutGrid },
  { to: "/patient-profile", label: "Patient Profile", icon: User },
  { to: "/real-time-signals", label: "Real-time Signals", icon: Activity },
  { to: "/eeg-analysis", label: "EEG Analysis", icon: Waves },
  { to: "/trends", label: "Trends & History", icon: LineChart },
  { to: "/alerts", label: "Alerts", icon: Bell },
  { to: "/reports", label: "Reports", icon: FileText },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <>
      <div className="flex items-center gap-2.5 px-5 py-5">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
          <BrainCircuit className="size-5" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-base font-semibold tracking-tight text-navy">
            Neuroband
          </span>
          <span className="block truncate text-[11px] text-muted-foreground">
            Research prototype
          </span>
        </span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-3 py-2">
        {NAV.map(({ to, label, icon: Icon }) => {
          const active = pathname === to;
          return (
            <Link
              key={to}
              to={to}
              onClick={onNavigate}
              className={
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors " +
                (active
                  ? "bg-sidebar-accent font-semibold text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-muted")
              }
            >
              <Icon className={"size-4 shrink-0 " + (active ? "text-primary" : "")} />
              <span className="truncate">{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="m-3 rounded-xl border border-border bg-muted/60 p-3.5">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          Device Status
        </p>
        <p className="mt-2 flex items-center gap-2 text-sm font-medium text-navy">
          <span className="size-2 rounded-full bg-success" />
          Connected
        </p>
        <p className="mt-1 text-xs text-muted-foreground">Neuroband v2.1</p>
        <div className="mt-2.5 flex items-center gap-2">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-border">
            <div className="h-full w-[85%] rounded-full bg-success" />
          </div>
          <span className="text-[11px] tabular-nums text-muted-foreground">85%</span>
        </div>
        <p className="mt-2 text-[10px] text-muted-foreground">Simulated device state</p>
      </div>
    </>
  );
}

function Header({
  presenting,
  onTogglePresenting,
  onOpenMenu,
}: {
  presenting: boolean;
  onTogglePresenting: () => void;
  onOpenMenu: () => void;
}) {
  return (
    <header className="sticky top-0 z-30 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-border bg-card px-5 py-4 sm:px-7">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Open navigation"
          className={
            "grid size-9 shrink-0 place-items-center rounded-lg border border-border text-navy transition-colors hover:bg-muted " +
            (presenting ? "" : "lg:hidden")
          }
        >
          <Menu className="size-4" />
        </button>
        <div className="min-w-0">
          <h1 className="truncate text-xl font-semibold tracking-tight text-navy sm:text-[22px]">
            Neuroband Dashboard
          </h1>
          <p className="truncate text-xs text-muted-foreground sm:text-sm">
            AI-Based Emotional Pain Monitoring for Non-Verbal Patients
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <span className="hidden items-center gap-2 rounded-full bg-success-soft px-3 py-1.5 text-xs font-medium text-success md:inline-flex">
          <span className="size-2 rounded-full bg-success" />
          Live Monitoring
        </span>
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold tabular-nums text-navy">10:24:36 AM</p>
          <p className="text-xs text-muted-foreground">May 20, 2025</p>
        </div>
        <button
          type="button"
          onClick={onTogglePresenting}
          aria-pressed={presenting}
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted/60 px-3 py-2 text-xs font-medium text-navy transition-colors hover:bg-muted"
        >
          {presenting ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
          <span className="hidden lg:inline">
            {presenting ? "Exit Presentation" : "Presentation Mode"}
          </span>
        </button>
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-sm font-semibold text-accent-foreground">
            SL
          </span>
          <span className="hidden md:block">
            <span className="block text-sm font-semibold text-navy">Dr. Sarah Lee</span>
            <span className="block text-xs text-muted-foreground">Neurology Unit</span>
          </span>
        </div>
      </div>
    </header>
  );
}

export function DashboardLayout({ children }: { children: ReactNode }) {
  const [presenting, setPresenting] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-background">
      {!presenting && (
        <aside className="hidden w-[240px] shrink-0 flex-col border-r border-sidebar-border bg-sidebar lg:flex">
          <SidebarContent />
        </aside>
      )}

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-navy/40"
          />
          <aside className="absolute inset-y-0 left-0 flex w-[260px] flex-col border-r border-sidebar-border bg-sidebar shadow-card">
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation"
              className="absolute right-3 top-5 grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-muted"
            >
              <X className="size-4" />
            </button>
            <SidebarContent onNavigate={() => setMenuOpen(false)} />
          </aside>
        </div>
      )}

      {presenting && menuOpen === false && null}

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          presenting={presenting}
          onTogglePresenting={() => setPresenting((v) => !v)}
          onOpenMenu={() => setMenuOpen(true)}
        />
        <main className="mx-auto w-full max-w-[1600px] flex-1 px-5 py-6 sm:px-7 sm:py-8">
          {children}
        </main>
        <footer className="border-t border-border px-5 py-4 text-[11px] leading-relaxed text-muted-foreground sm:px-7">
          <span className="font-semibold">Research Prototype</span> — Neuroband is a proposed
          AI-based clinical decision-support system. This demonstration uses simulated data and does
          not represent a connected medical device or medical diagnosis.
        </footer>
      </div>
    </div>
  );
}

export function Card({
  title,
  subtitle,
  action,
  className,
  children,
}: {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <section
      className={
        "rounded-2xl border border-border bg-card p-5 shadow-card " + (className ?? "")
      }
    >
      {(title || action) && (
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            {title && (
              <h2 className="truncate text-sm font-semibold text-navy sm:text-[15px]">{title}</h2>
            )}
            {subtitle && <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function ChartPlaceholder({ label, className }: { label: string; className?: string }) {
  return (
    <div
      className={
        "grid place-items-center rounded-xl border border-dashed border-border bg-muted/50 text-xs text-muted-foreground " +
        (className ?? "h-40")
      }
    >
      <span className="flex items-center gap-2">
        <BarChart3 className="size-4" />
        {label}
      </span>
    </div>
  );
}

export function PlaceholderPage({ title, text }: { title: string; text: string }) {
  return (
    <DashboardLayout>
      <Card title={title}>
        <div className="grid h-64 place-items-center rounded-xl border border-dashed border-border bg-muted/50 px-6 text-center text-sm text-muted-foreground">
          {text}
        </div>
      </Card>
    </DashboardLayout>
  );
}
