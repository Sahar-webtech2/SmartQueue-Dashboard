import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — MediQueue" }] }),
  component: SettingsPage,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-card border border-border p-5 shadow-card">
      <h3 className="font-semibold mb-4">{title}</h3>
      {children}
    </div>
  );
}

function SettingsPage() {
  const { t, lang, setLang } = useI18n();
  return (
    <AppShell>
      <PageHeader
        title={t("settingsTitle")}
        subtitle={t("settingsSub")}
        actions={<Button className="rounded-xl bg-gradient-hero shadow-glow">{t("save")}</Button>}
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Section title={t("language")}>
          <div className="flex gap-2">
            <Button variant={lang === "en" ? "default" : "outline"} className="rounded-xl flex-1" onClick={() => setLang("en")}>English</Button>
            <Button variant={lang === "ar" ? "default" : "outline"} className="rounded-xl flex-1" onClick={() => setLang("ar")}>العربية</Button>
          </div>
        </Section>

        <Section title={t("notifications")}>
          <div className="space-y-3">
            {["Critical alerts", "Wait threshold warnings", "Daily summary email", "Weekly report"].map((label) => (
              <div key={label} className="flex items-center justify-between rounded-lg bg-muted/40 px-3 py-2.5">
                <span className="text-sm">{label}</span>
                <Switch defaultChecked />
              </div>
            ))}
          </div>
        </Section>

        <Section title={t("thresholds")}>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-xs text-muted-foreground">Moderate (min)</Label>
              <Input type="number" defaultValue={25} className="mt-1 rounded-lg" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Critical (min)</Label>
              <Input type="number" defaultValue={45} className="mt-1 rounded-lg" />
            </div>
          </div>
        </Section>

        <Section title="Hospital profile">
          <div className="space-y-3">
            <div>
              <Label className="text-xs text-muted-foreground">Hospital name</Label>
              <Input defaultValue="Al-Shifa Medical Center" className="mt-1 rounded-lg" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Operations manager</Label>
              <Input defaultValue="Dr. Sarah Al-Mansouri" className="mt-1 rounded-lg" />
            </div>
          </div>
        </Section>
      </div>
    </AppShell>
  );
}
