import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  Users,
  Timer,
  AlertTriangle,
  ArrowDownToLine,
  ArrowUpFromLine,
  Languages,
} from "lucide-react";
import { AppShell, PageHeader } from "@/components/layout/AppShell";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { DepartmentCard } from "@/components/dashboard/DepartmentCard";
import {
  QueueTrendsChart,
  PeakHoursChart,
  WeeklyComparisonChart,
} from "@/components/dashboard/Charts";
import { AlertsPanel } from "@/components/dashboard/AlertsPanel";
import { departments } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Dashboard — MediQueue" }] }),
  component: Dashboard,
});

function Dashboard() {
  const { t, lang, setLang, dir } = useI18n();
  const navigate = useNavigate();
  return (
    <AppShell>
      <PageHeader title={t("overview")} subtitle={t("overviewSub")} />

      <div className="mb-4 flex items-center justify-between gap-3 rounded-2xl border border-teal/30 bg-teal/5 p-3">
        <div className="flex items-center gap-2 text-sm">
          <Languages className="h-4 w-4 text-teal" />
          <span className="font-medium">Bilingual interface</span>
          <span className="text-muted-foreground hidden sm:inline">
            · Current: {lang === "ar" ? "العربية (RTL)" : "English (LTR)"} · Direction{" "}
            {dir.toUpperCase()}
          </span>
        </div>
        <Button
          size="sm"
          variant="outline"
          className="rounded-lg"
          onClick={() => setLang(lang === "ar" ? "en" : "ar")}
        >
          Preview {lang === "ar" ? "English" : "Arabic / RTL"}
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
        <KpiCard label={t("totalPatients")} value="118" delta={4.2} icon={Users} tone="primary" />
        <KpiCard
          label={t("avgWait")}
          value="18"
          unit={t("minutes")}
          delta={-3.1}
          icon={Timer}
          tone="teal"
        />
        <KpiCard
          label={t("deptStress")}
          value="2"
          delta={1}
          icon={AlertTriangle}
          tone="danger"
          onClick={() => navigate({ to: "/departments" })}
        />
        <KpiCard
          label={t("arrivals")}
          value="64"
          delta={6.8}
          icon={ArrowDownToLine}
          tone="success"
        />
        <KpiCard
          label={t("discharges")}
          value="51"
          delta={2.4}
          icon={ArrowUpFromLine}
          tone="warning"
        />
      </div>

      <div className="mt-4 grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 rounded-2xl bg-card border border-border p-4 shadow-card">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold">{t("queueTrends")}</h3>
            <span className="text-[11px] text-muted-foreground inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-success pulse-dot" /> Live
            </span>
          </div>
          <QueueTrendsChart />
        </div>
        <div className="rounded-2xl bg-card border border-border p-4 shadow-card">
          <h3 className="font-semibold mb-2">{t("activeAlerts")}</h3>
          <AlertsPanel compact />
        </div>
      </div>

      <div className="mt-4">
        <h2 className="text-lg font-semibold mb-3">{t("departmentQueues")}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {departments.map((d) => (
            <DepartmentCard key={d.id} dept={d} />
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-card border border-border p-4 shadow-card">
          <h3 className="font-semibold mb-2">{t("peakHours")}</h3>
          <PeakHoursChart />
        </div>
        <div className="rounded-2xl bg-card border border-border p-4 shadow-card">
          <h3 className="font-semibold mb-2">{t("weeklyComparison")}</h3>
          <WeeklyComparisonChart />
        </div>
      </div>
    </AppShell>
  );
}
