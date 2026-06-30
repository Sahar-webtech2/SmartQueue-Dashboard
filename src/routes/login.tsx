import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Activity, Mail, Lock, ShieldCheck, Globe, HeartPulse, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useI18n } from "@/lib/i18n";
import { supabase } from "@/integrations/supabase/client";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — MediQueue" }] }),
  component: LoginPage,
});

function LoginPage() {
  const { t, lang, setLang } = useI18n();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setSubmitting(false);
    if (error) {
      toast.error(error.message || "Sign in failed");
      return;
    }
    toast.success("Welcome back");
    navigate({ to: "/" });
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-gradient-subtle">
      {/* Left: form */}
      <div className="flex flex-col p-6 lg:p-10">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-hero grid place-items-center shadow-glow">
              <Activity className="h-5 w-5 text-white" strokeWidth={2.5} />
            </div>
            <div className="leading-tight">
              <div className="font-semibold">{t("appName")}</div>
              <div className="text-[11px] text-muted-foreground">{t("appTag")}</div>
            </div>
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="rounded-xl gap-1.5">
                <Globe className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase">{lang}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setLang("en")}>English</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLang("ar")}>العربية</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <form onSubmit={onSubmit} className="w-full max-w-md">
            <h1 className="text-3xl font-semibold tracking-tight">{t("welcomeBack")}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{t("signInSub")}</p>

            <div className="mt-8 space-y-4">
              <div>
                <Label htmlFor="email" className="text-xs font-medium">{t("email")}</Label>
                <div className="relative mt-1.5">
                  <Mail className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="email" type="email" required autoComplete="email"
                    value={email} onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@hospital.org"
                    className="ps-9 h-11 rounded-xl" />
                </div>
              </div>
              <div>
                <Label htmlFor="password" className="text-xs font-medium">{t("password")}</Label>
                <div className="relative mt-1.5">
                  <Lock className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="password" type="password" required autoComplete="current-password"
                    value={password} onChange={(e) => setPassword(e.target.value)}
                    className="ps-9 h-11 rounded-xl" />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm">
                  <Checkbox defaultChecked />
                  <span>{t("rememberMe")}</span>
                </label>
                <a className="text-sm text-teal hover:underline cursor-pointer">{t("forgot")}</a>
              </div>

              <Button type="submit" disabled={submitting}
                className="w-full h-11 rounded-xl bg-gradient-hero shadow-glow font-semibold">
                {submitting ? "Signing in…" : t("signIn")}
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                Don't have an account?{" "}
                <Link to="/register" className="text-teal font-medium hover:underline">Create one</Link>
              </p>

              <div className="flex items-center gap-2 text-xs text-muted-foreground justify-center pt-2">
                <ShieldCheck className="h-3.5 w-3.5 text-success" />
                {t("secureNotice")}
              </div>
            </div>
          </form>
        </div>

        <div className="text-[11px] text-muted-foreground text-center">© 2026 MediQueue Healthcare Systems</div>
      </div>

      {/* Right: illustration */}
      <div className="relative hidden lg:flex items-center justify-center overflow-hidden bg-gradient-hero">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: "radial-gradient(circle at 20% 30%, white 1px, transparent 1px), radial-gradient(circle at 70% 60%, white 1px, transparent 1px)",
          backgroundSize: "40px 40px, 60px 60px",
        }} />

        <div className="relative z-10 p-12 text-white max-w-lg">
          <div className="glass rounded-2xl p-5 shadow-glow text-foreground mb-4 max-w-xs animate-float">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-success/15 text-success grid place-items-center">
                <HeartPulse className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold text-sm">Live operations</div>
                <div className="text-xs text-muted-foreground">42 active queues monitored</div>
              </div>
            </div>
            <div className="mt-3 h-1.5 rounded-full bg-muted overflow-hidden">
              <div className="h-full w-3/4 bg-gradient-hero rounded-full" />
            </div>
          </div>

          <div className="glass rounded-2xl p-5 shadow-glow text-foreground mb-4 ms-12 max-w-xs animate-float" style={{ animationDelay: "0.3s" }}>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-teal/15 text-teal grid place-items-center">
                <Stethoscope className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold text-sm">Predicted wait</div>
                <div className="text-xs text-muted-foreground">↓ 18% improvement this week</div>
              </div>
            </div>
          </div>

          <h2 className="mt-10 text-4xl font-bold leading-tight tracking-tight drop-shadow-lg">
            Smarter queues.<br />Better patient outcomes.
          </h2>
          <p className="mt-4 text-white/80 text-base leading-relaxed">
            Real-time predictive intelligence for hospital operations — across every department, every shift.
          </p>
        </div>
      </div>
    </div>
  );
}
