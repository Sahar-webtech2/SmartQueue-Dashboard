import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { UserPlus, MoreHorizontal, ShieldCheck, Check, Eye, Minus, Info } from "lucide-react";
import { teamMembers, rolePermissions } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/users")({
  head: () => ({ meta: [{ title: "Users — MediQueue" }] }),
  component: UsersPage,
});

const roleTone: Record<string, string> = {
  admin: "bg-primary/15 text-primary border-primary/20",
  manager: "bg-teal/15 text-teal border-teal/20",
  supervisor: "bg-warning/20 text-warning-foreground border-warning/30",
};

export function UsersPage() {
  const { t } = useI18n();
  return (
    <AppShell>
      <PageHeader
        title={t("usersTitle")}
        subtitle={t("usersSub")}
        actions={<Button className="rounded-xl bg-gradient-hero shadow-glow"><UserPlus className="h-4 w-4" />{t("invite")}</Button>}
      />

      {/* Role-based access matrix */}
      <div className="rounded-2xl bg-card border border-border shadow-card p-5 mb-4">
        <div className="flex items-start gap-3 mb-4">
          <div className="h-10 w-10 rounded-xl bg-gradient-hero grid place-items-center text-white shrink-0">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold">Role-Based Access Control</h3>
            <p className="text-xs text-muted-foreground">Each role sees a different view of the dashboard and has different permissions.</p>
          </div>
          <span className="hidden md:inline-flex items-center gap-1 text-[11px] text-muted-foreground bg-muted/60 px-2 py-1 rounded-lg">
            <Info className="h-3 w-3" /> Enforced via Row-Level Security
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs uppercase text-muted-foreground border-b border-border">
                <th className="py-2 ps-2 text-start min-w-[180px]">Role</th>
                {rolePermissions[0].capabilities.map((c) => (
                  <th key={c.feature} className="py-2 px-2 text-center font-medium">{c.feature}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rolePermissions.map((r) => (
                <tr key={r.role} className="border-b border-border/60">
                  <td className="py-3 ps-2">
                    <div className="font-semibold">{r.role}</div>
                    <div className="text-[11px] text-muted-foreground">{r.description}</div>
                  </td>
                  {r.capabilities.map((c) => (
                    <td key={c.feature} className="py-3 px-2 text-center">
                      {c.level === "full" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-success/15 text-success px-2 py-0.5 text-[11px] font-medium">
                          <Check className="h-3 w-3" /> Full
                        </span>
                      )}
                      {c.level === "view" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-teal/15 text-teal px-2 py-0.5 text-[11px] font-medium">
                          <Eye className="h-3 w-3" /> View
                        </span>
                      )}
                      {c.level === "none" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-muted text-muted-foreground px-2 py-0.5 text-[11px] font-medium">
                          <Minus className="h-3 w-3" /> —
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Team members */}
      <div className="rounded-2xl bg-card border border-border shadow-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/40">
            <tr className="text-xs uppercase text-muted-foreground">
              <th className="py-3 ps-4 text-start">{t("name")}</th>
              <th className="py-3 text-start">{t("role")}</th>
              <th className="py-3 text-start">{t("department")}</th>
              <th className="py-3 text-start">{t("status")}</th>
              <th className="py-3 pe-4"></th>
            </tr>
          </thead>
          <tbody>
            {teamMembers.map((m, i) => (
              <tr key={i} className="border-t border-border hover:bg-muted/30">
                <td className="py-3 ps-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9"><AvatarFallback className="bg-gradient-hero text-white text-xs font-semibold">{m.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}</AvatarFallback></Avatar>
                    <div>
                      <div className="font-medium">{m.name}</div>
                      <div className="text-xs text-muted-foreground">{m.email}</div>
                    </div>
                  </div>
                </td>
                <td className="py-3">
                  <span className={cn("inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium", roleTone[m.roleKey] ?? "bg-muted")}>
                    {m.role}
                  </span>
                </td>
                <td className="py-3">{m.dept}</td>
                <td className="py-3">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ${m.status === "active" ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${m.status === "active" ? "bg-success" : "bg-muted-foreground"}`} />
                    {m.status}
                  </span>
                </td>
                <td className="py-3 pe-4 text-end"><Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}

export default UsersPage;
