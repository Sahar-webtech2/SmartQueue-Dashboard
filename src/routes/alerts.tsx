import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/layout/AppShell";
import { AlertsPanel } from "@/components/dashboard/AlertsPanel";
import { useI18n } from "@/lib/i18n";
import { AlertTriangle, History, CheckCircle2, ArrowUpRight, Clock } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { alertHistory } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/alerts")({
  head: () => ({ meta: [{ title: "Alerts — MediQueue" }] }),
  component: AlertsPage,
});

const resIcon = {
  resolved: CheckCircle2,
  "auto-resolved": CheckCircle2,
  escalated: ArrowUpRight,
} as const;

const resTone = {
  resolved: "text-success bg-success/15",
  "auto-resolved": "text-teal bg-teal/15",
  escalated: "text-danger bg-danger/15",
} as const;

function AlertsPage() {
  const { t, lang } = useI18n();
  return (
    <AppShell>
      <PageHeader title={t("alertsTitle")} subtitle={t("alertsSub")} />

      <Tabs defaultValue="active" className="w-full">
        <TabsList className="rounded-xl">
          <TabsTrigger value="active" className="rounded-lg gap-1.5">
            <AlertTriangle className="h-3.5 w-3.5" /> Active <span className="ms-1 rounded-full bg-danger/15 text-danger text-[10px] px-1.5">3</span>
          </TabsTrigger>
          <TabsTrigger value="history" className="rounded-lg gap-1.5">
            <History className="h-3.5 w-3.5" /> History <span className="ms-1 rounded-full bg-muted text-muted-foreground text-[10px] px-1.5">{alertHistory.length}</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="mt-4">
          <div className="mb-4 flex items-center gap-3 rounded-2xl border border-danger/30 bg-danger/5 p-4">
            <div className="h-10 w-10 rounded-xl bg-danger text-danger-foreground grid place-items-center">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <div className="font-semibold">2 critical alerts require immediate action</div>
              <div className="text-xs text-muted-foreground">Wait time thresholds exceeded in Emergency and Radiology</div>
            </div>
          </div>
          <AlertsPanel />
        </TabsContent>

        <TabsContent value="history" className="mt-4">
          <div className="rounded-2xl bg-card border border-border shadow-card overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted/40">
                <tr className="text-xs uppercase text-muted-foreground">
                  <th className="py-3 ps-4 text-start">Department</th>
                  <th className="py-3 text-start">Severity</th>
                  <th className="py-3 text-start">Triggered</th>
                  <th className="py-3 text-start">Resolved by</th>
                  <th className="py-3 text-start">Duration</th>
                  <th className="py-3 pe-4 text-start">Outcome</th>
                </tr>
              </thead>
              <tbody>
                {alertHistory.map((a) => {
                  const Icon = resIcon[a.resolution];
                  return (
                    <tr key={a.id} className="border-t border-border hover:bg-muted/30">
                      <td className="py-3 ps-4 font-medium">{lang === "ar" ? a.deptAr : a.deptEn}</td>
                      <td className="py-3">
                        <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium",
                          a.severity === "critical" ? "bg-danger/15 text-danger" : "bg-warning/20 text-warning-foreground")}>
                          {a.severity}
                        </span>
                      </td>
                      <td className="py-3 text-muted-foreground inline-flex items-center gap-1.5"><Clock className="h-3 w-3" /> {a.time}</td>
                      <td className="py-3">{a.resolvedBy}</td>
                      <td className="py-3 tabular-nums">{a.durationMin} min</td>
                      <td className="py-3 pe-4">
                        <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium capitalize", resTone[a.resolution])}>
                          <Icon className="h-3 w-3" /> {a.resolution.replace("-", " ")}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </TabsContent>
      </Tabs>
    </AppShell>
  );
}
