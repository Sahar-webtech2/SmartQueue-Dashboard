import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/layout/AppShell";
import { DepartmentCard } from "@/components/dashboard/DepartmentCard";
import { departments } from "@/lib/mock-data";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/departments")({
  head: () => ({ meta: [{ title: "Departments — MediQueue" }] }),
  component: DepartmentsPage,
});

function DepartmentsPage() {
  const { t } = useI18n();
  return (
    <AppShell>
      <PageHeader title={t("departments")} subtitle={t("departmentQueues")} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {departments.map((d) => <DepartmentCard key={d.id} dept={d} />)}
      </div>
    </AppShell>
  );
}
