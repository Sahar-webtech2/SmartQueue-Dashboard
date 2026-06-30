import type { LucideIcon } from "lucide-react";
import { TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  label: string;
  value: string | number;
  delta?: number;
  unit?: string;
  icon: LucideIcon;
  tone?: "primary" | "teal" | "success" | "warning" | "danger";
  onClick?: () => void;
}

const toneMap = {
  primary: "from-primary/15 to-primary/5 text-primary",
  teal: "from-teal/20 to-teal/5 text-teal",
  success: "from-success/20 to-success/5 text-success",
  warning: "from-warning/25 to-warning/5 text-warning-foreground",
  danger: "from-danger/20 to-danger/5 text-danger",
} as const;

export function KpiCard({ label, value, delta, unit, icon: Icon, tone = "primary", onClick }: KpiCardProps) {
  const up = (delta ?? 0) >= 0;
  const interactive = !!onClick;
  return (
    <div
      onClick={onClick}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={interactive ? (e) => (e.key === "Enter" ? onClick?.() : undefined) : undefined}
      className={cn(
        "relative overflow-hidden rounded-2xl bg-card border border-border p-5 shadow-card hover:shadow-glow transition-shadow",
        interactive && "cursor-pointer hover:-translate-y-0.5 transition-transform"
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <div className="text-3xl font-semibold tabular-nums">{value}</div>
            {unit ? <div className="text-xs text-muted-foreground">{unit}</div> : null}
          </div>
        </div>
        <div className={cn("h-11 w-11 rounded-xl bg-gradient-to-br grid place-items-center", toneMap[tone])}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      {delta !== undefined ? (
        <div className="mt-4 flex items-center gap-1.5 text-xs">
          <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-medium",
            up ? "bg-success/15 text-success" : "bg-danger/15 text-danger"
          )}>
            {up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            {up ? "+" : ""}{delta}%
          </span>
          <span className="text-muted-foreground">vs yesterday</span>
        </div>
      ) : null}
      <div className="absolute -end-8 -bottom-8 h-32 w-32 rounded-full bg-gradient-hero opacity-[0.04]" />
    </div>
  );
}
