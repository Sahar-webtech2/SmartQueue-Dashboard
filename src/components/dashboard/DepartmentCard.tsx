import { useState } from "react";
import { Users, Timer, Activity } from "lucide-react";
import type { Department } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

const statusStyles = {
  normal: {
    dot: "bg-success",
    chip: "bg-success/15 text-success border-success/20",
  },
  moderate: {
    dot: "bg-warning",
    chip: "bg-warning/20 text-warning-foreground border-warning/30",
  },
  critical: {
    dot: "bg-danger",
    chip: "bg-danger/15 text-danger border-danger/20",
  },
};

export function DepartmentCard({ dept }: { dept: Department }) {
  const { t, lang } = useI18n();
  const s = statusStyles[dept.status];
  const name = lang === "ar" ? dept.nameAr : dept.nameEn;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const statusLabel = t(`status${dept.status[0].toUpperCase()}${dept.status.slice(1)}` as any);

  return (
    <div
      className={cn(
        "rounded-xl border border-border p-3 shadow-card border-l-4",
        dept.id === "emergency" && "border-l-red-500",
        dept.id === "pediatrics" && "border-l-yellow-500",
        dept.id === "pharmacy" && "border-l-green-500",
        dept.id === "laboratory" && "border-l-blue-500",
        dept.id === "radiology" && "border-l-purple-500",
        dept.id === "gp" && "border-l-cyan-500",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span className={cn("status-dot pulse-dot", s.dot)} />
            <h3 className="font-semibold">{name}</h3>
          </div>
          <span
            className={cn(
              "mt-2 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium",
              s.chip,
            )}
          >
            {statusLabel}
          </span>
        </div>
        <div className="text-end">
          <div className="text-xl font-semibold tabular-nums">{dept.queueLength}</div>
          <div className="text-[10px] uppercase text-muted-foreground tracking-wide">
            Patients Waiting
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
        <Metric icon={Timer} label={t("avgService")} value={`${dept.avgService} ${t("minutes")}`} />
        <Metric
          icon={Users}
          label={dept.id === "pharmacy" ? "Pharmacists on Duty" : t("staffOnDuty")}
          value={String(dept.staff)}
        />
        <Metric
          icon={Activity}
          label={t("predictedWait")}
          value={`${dept.predictedWait} ${t("minutes")}`}
        />
      </div>
    </div>
  );
}

function Metric({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="rounded-lg bg-muted/60 p-2.5">
      <div className="flex items-center gap-1 text-muted-foreground text-[10px] uppercase tracking-wide">
        <Icon className="h-3 w-3" /> {label}
      </div>
      <div className="mt-0.5 font-semibold tabular-nums">{value}</div>
    </div>
  );
}
