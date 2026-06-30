import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/layout/AppShell";
import { QueueTrendsChart, PeakHoursChart, WeeklyComparisonChart, HistoricalWaitChart, DeptPerformanceChart } from "@/components/dashboard/Charts";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/analytics")({
  head: () => ({ meta: [{ title: "Analytics — MediQueue" }] }),
  component: AnalyticsPage,
});

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-card border border-border p-5 shadow-card">
      <h3 className="font-semibold mb-2">{title}</h3>
      {children}
    </div>
  );
}

function AnalyticsPage() {
  const { t } = useI18n();
  return (
    <AppShell>
      <PageHeader title={t("analyticsTitle")} subtitle={t("analyticsSub")} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card title={t("queueTrends")}><QueueTrendsChart /></Card>
        <Card title={t("peakHours")}><PeakHoursChart /></Card>
        <Card title={t("historicalWait")}><HistoricalWaitChart /></Card>
        <Card title={t("weeklyComparison")}><WeeklyComparisonChart /></Card>
        <div className="lg:col-span-2"><Card title={t("deptPerformance")}><DeptPerformanceChart /></Card></div>
      </div>
    </AppShell>
  );
}
