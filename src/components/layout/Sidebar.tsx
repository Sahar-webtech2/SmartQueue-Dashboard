import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Building2,
  BarChart3,
  BellRing,
  FileText,
  Settings,
  Activity,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const { t } = useI18n();
  const userRole = "manager"; // manager | supervisor | admin
  const path = useRouterState({ select: (s) => s.location.pathname });

  const items = [
    {
      to: "/",
      icon: LayoutDashboard,
      label: t("dashboard"),
      roles: ["manager", "supervisor", "admin"],
    },
    {
      to: "/departments",
      icon: Building2,
      label: t("departments"),
      roles: ["manager", "supervisor", "admin"],
    },
    {
      to: "/analytics",
      icon: BarChart3,
      label: t("analytics"),
      roles: ["manager", "admin"],
    },
    {
      to: "/alerts",
      icon: BellRing,
      label: t("alerts"),
      badge: 3,
      roles: ["manager", "supervisor", "admin"],
    },
    {
      to: "/reports",
      icon: FileText,
      label: t("reports"),
      roles: ["manager", "supervisor", "admin"],
    },
    {
      to: "/settings",
      icon: Settings,
      label: t("settings"),
      roles: ["manager", "admin"],
    },
  ];

  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col border-e border-sidebar-border bg-sidebar">
      <div className="flex items-center gap-2.5 px-5 h-16 border-b border-sidebar-border">
        <div className="relative">
          <div className="h-9 w-9 rounded-xl bg-gradient-hero grid place-items-center shadow-glow">
            <Activity className="h-5 w-5 text-white" strokeWidth={2.5} />
          </div>
          <span className="absolute -bottom-0.5 -end-0.5 h-2.5 w-2.5 rounded-full bg-success ring-2 ring-sidebar pulse-dot" />
        </div>
        <div className="leading-tight">
          <div className="font-semibold text-sidebar-foreground">{t("appName")}</div>
          <div className="text-[11px] text-muted-foreground">{t("appTag")}</div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {items
          .filter((it) => it.roles.includes(userRole))
          .map((it) => {
            const active = path === it.to;
            const Icon = it.icon;
            return (
              <Link
                key={it.to}
                to={it.to}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                  active
                    ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-card"
                    : "text-sidebar-foreground hover:bg-sidebar-accent",
                )}
              >
                <Icon className="h-4.5 w-4.5" />
                <span className="flex-1">{it.label}</span>
                {it.badge ? (
                  <span className="rounded-full bg-danger text-danger-foreground text-[10px] font-semibold px-2 py-0.5">
                    {it.badge}
                  </span>
                ) : null}
              </Link>
            );
          })}
      </nav>

      <div className="m-3 rounded-xl bg-gradient-hero p-4 text-white shadow-glow">
        <div className="text-xs opacity-80">Live status</div>
        <div className="mt-1 font-semibold">All systems operational</div>
        <div className="mt-2 text-[11px] opacity-80">Last sync · just now</div>
      </div>
    </aside>
  );
}
