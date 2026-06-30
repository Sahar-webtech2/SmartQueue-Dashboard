import { AlertTriangle, Clock, Lightbulb, CheckCircle2 } from "lucide-react";
import { alerts } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const severityMap = {
  critical: "border-danger/30 bg-danger/5",
  moderate: "border-warning/40 bg-warning/5",
  normal: "border-success/30 bg-success/5",
};

export function AlertsPanel({ compact = false }: { compact?: boolean }) {
  const { t, lang } = useI18n();
  const list = compact ? alerts.slice(0, 2) : alerts;

  return (
    <div className="space-y-3">
      {list.map((a) => {
        const name = lang === "ar" ? a.deptAr : a.deptEn;
        const suggestion = lang === "ar" ? a.suggestionAr : a.suggestionEn;
        return (
          <div key={a.id} className={cn("rounded-2xl border p-4 shadow-card", severityMap[a.severity])}>
            <div className="flex items-start gap-3">
              <div className={cn("h-10 w-10 rounded-xl grid place-items-center shrink-0",
                a.severity === "critical" ? "bg-danger text-danger-foreground" : "bg-warning text-warning-foreground"
              )}>
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="font-semibold">{name}</h4>
                  <span className="text-[11px] text-muted-foreground inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {a.time}
                  </span>
                </div>
                <div className="mt-1 text-sm">
                  <span className="text-muted-foreground">{t("predictedWait")}: </span>
                  <span className="font-semibold tabular-nums">{a.predicted} {t("minutes")}</span>
                  <span className="text-muted-foreground"> · {t("threshold")}: </span>
                  <span className="tabular-nums">{a.threshold} {t("minutes")}</span>
                </div>
                <div className="mt-2 flex items-start gap-1.5 text-xs text-foreground/80 bg-card/60 rounded-lg p-2 border border-border">
                  <Lightbulb className="h-3.5 w-3.5 mt-0.5 text-teal shrink-0" />
                  <div><span className="font-medium">{t("suggested")}: </span>{suggestion}</div>
                </div>
                {!compact && (
                  <div className="mt-3 flex gap-2">
                    <Button size="sm" variant="outline" className="rounded-lg h-8">
                      <CheckCircle2 className="h-3.5 w-3.5" /> {t("acknowledge")}
                    </Button>
                    <Button size="sm" className="rounded-lg h-8 bg-primary">
                      {t("resolve")}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
