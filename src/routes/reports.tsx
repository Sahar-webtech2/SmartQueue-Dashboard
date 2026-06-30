import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  FileText,
  Download,
  FileSpreadsheet,
  CalendarDays,
  CalendarRange,
  Sunset,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { departments } from "@/lib/mock-data";
import { WeeklyComparisonChart, PeakHoursChart } from "@/components/dashboard/Charts";

export const Route = createFileRoute("/reports")({
  head: () => ({ meta: [{ title: "Reports — MediQueue" }] }),
  component: ReportsPage,
});

function ReportsPage() {
  const { t } = useI18n();
  const stressed = departments.filter((d) => d.status !== "normal");
  return (
    <AppShell>
      <PageHeader
        title={t("reportsTitle")}
        subtitle={t("reportsSub")}
        actions={
          <>
            <Button variant="outline" className="rounded-xl">
              <Download className="h-4 w-4" />
              {t("exportPdf")}
            </Button>
            <Button className="rounded-xl bg-gradient-hero shadow-glow">
              <FileSpreadsheet className="h-4 w-4" />
              {t("exportCsv")}
            </Button>
          </>
        }
      />
      <div className="mb-5 grid grid-cols-1 md:grid-cols-4 gap-3">
        <select className="rounded-xl border border-border bg-card p-2">
          <option>All Departments</option>
          <option>Emergency</option>
          <option>Radiology</option>
          <option>Laboratory</option>
          <option>Pharmacy</option>
          <option>Pediatrics</option>
        </select>

        <select className="rounded-xl border border-border bg-card p-2">
          <option>All Priorities</option>
          <option>Critical</option>
          <option>Moderate</option>
          <option>Normal</option>
        </select>

        <input type="date" className="rounded-xl border border-border bg-card p-2" />

        <Button className="rounded-xl">Generate Report</Button>
      </div>

      <Tabs defaultValue="daily" className="w-full">
        <TabsList className="rounded-xl">
          <TabsTrigger value="daily" className="rounded-lg gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" /> Daily
          </TabsTrigger>
          <TabsTrigger value="eod" className="rounded-lg gap-1.5">
            <Sunset className="h-3.5 w-3.5" /> End-of-Day
          </TabsTrigger>
          <TabsTrigger value="weekly" className="rounded-lg gap-1.5">
            <CalendarRange className="h-3.5 w-3.5" /> Weekly
          </TabsTrigger>
        </TabsList>

        <TabsContent value="daily" className="mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 rounded-2xl bg-card border border-border p-5 shadow-card">
              <div className="flex items-center gap-2 mb-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-hero grid place-items-center text-white">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">Daily Operations Report</h3>
                  <p className="text-xs text-muted-foreground">Today · Hour-by-hour peak load</p>
                </div>
              </div>
              <PeakHoursChart />
            </div>
            <div className="rounded-2xl bg-card border border-border p-5 shadow-card">
              <h3 className="font-semibold mb-3">Today's snapshot</h3>
              <ul className="space-y-3 text-sm">
                <Stat label="Patients Registered" value="412" />
                <Stat label="Avg. wait (today)" value="24 min" />
                <Stat label="Peak hour" value="16:00" />
                <Stat label="New alerts" value="6" tone="danger" />
                <Stat label="Resolved alerts" value="5" tone="success" />
              </ul>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="eod" className="mt-4">
          <div className="rounded-2xl bg-card border border-border p-5 shadow-card">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-10 w-10 rounded-xl bg-gradient-hero grid place-items-center text-white">
                <Sunset className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">End-of-Day Summary</h3>
                <p className="text-xs text-muted-foreground">
                  Auto-generated at 23:59 · Sent to managers
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <Card title="Patients" value="412" sub="+8% vs avg" />
              <Card title="Avg wait" value="24m" sub="-3m vs avg" />
              <Card title="Discharges" value="389" />
              <Card title="Staff hours" value="864h" />
              <Card title="SLA breaches" value="3" tone="danger" />
              <Card title="Critical alerts" value="2" tone="danger" />
              <Card title="Top dept" value="Emergency" />
              <Card title="Calmest" value="Pharmacy" tone="success" />
            </div>
            <div className="mt-5 rounded-xl bg-muted/40 border border-border p-4 text-sm">
              <div className="font-semibold mb-1">Notes from supervisors</div>
              <p className="text-muted-foreground">
                Radiology backlog cleared by 18:00 after activating CT room 2. Emergency triage
                extended for night shift.
              </p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="weekly" className="mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 rounded-2xl bg-card border border-border p-5 shadow-card">
              <div className="flex items-center gap-2 mb-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-hero grid place-items-center text-white">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">{t("weeklyReport")}</h3>
                  <p className="text-xs text-muted-foreground">Nov 18 – Nov 24 · 7-day snapshot</p>
                </div>
              </div>
              <WeeklyComparisonChart />
            </div>
            <div className="rounded-2xl bg-card border border-border p-5 shadow-card">
              <h3 className="font-semibold mb-3">{t("queueStats")}</h3>
              <ul className="space-y-3 text-sm">
                <Stat label="Patients served" value="2,514" />
                <Stat label="Average wait time" value="27 min" />
                <Stat label="Peak load hour" value="16:00" />
                <Stat label="Threshold breaches" value="11" tone="danger" />
                <Stat label="Resolved alerts" value="34" tone="success" />
              </ul>
            </div>
          </div>

          <div className="mt-4 rounded-2xl bg-card border border-border p-5 shadow-card">
            <h3 className="font-semibold mb-3">{t("stressAnalysis")}</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-start text-xs uppercase text-muted-foreground border-b border-border">
                    <th className="py-2 ps-2 text-start">{t("department")}</th>
                    <th className="py-2 text-start">{t("queueLength")}</th>
                    <th className="py-2 text-start">{t("predictedWait")}</th>
                    <th className="py-2 text-start">{t("status")}</th>
                  </tr>
                </thead>
                <tbody>
                  {stressed.map((d) => (
                    <tr key={d.id} className="border-b border-border/60">
                      <td className="py-3 ps-2 font-medium">{d.nameEn}</td>
                      <td className="py-3 tabular-nums">{d.queueLength}</td>
                      <td className="py-3 tabular-nums">{d.predictedWait} min</td>
                      <td className="py-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ${d.status === "critical" ? "bg-danger/15 text-danger" : "bg-warning/20 text-warning-foreground"}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${d.status === "critical" ? "bg-danger" : "bg-warning"}`}
                          />
                          {d.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </AppShell>
  );
}

function Stat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "danger" | "success";
}) {
  return (
    <li className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2.5">
      <span className="text-muted-foreground">{label}</span>
      <span
        className={`font-semibold tabular-nums ${tone === "danger" ? "text-danger" : tone === "success" ? "text-success" : ""}`}
      >
        {value}
      </span>
    </li>
  );
}

function Card({
  title,
  value,
  sub,
  tone,
}: {
  title: string;
  value: string;
  sub?: string;
  tone?: "danger" | "success";
}) {
  return (
    <div className="rounded-xl border border-border bg-muted/40 p-3">
      <div className="text-[10px] uppercase tracking-wide text-muted-foreground">{title}</div>
      <div
        className={`mt-1 text-xl font-semibold tabular-nums ${tone === "danger" ? "text-danger" : tone === "success" ? "text-success" : ""}`}
      >
        {value}
      </div>
      {sub && <div className="text-[11px] text-muted-foreground mt-0.5">{sub}</div>}
    </div>
  );
}
