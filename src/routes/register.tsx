import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { z } from "zod";
import {
  Activity, Mail, Lock, User, Building2, ShieldCheck, Globe,
  Eye, EyeOff, Check, X, HeartPulse, Stethoscope, Bell, BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useI18n } from "@/lib/i18n";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Create account — MediQueue" }] }),
  component: RegisterPage,
});

const schema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name").max(80),
  email: z.string().trim().email("Invalid email").max(255),
  hospitalId: z.string().trim().min(3, "Hospital ID required").max(40),
  role: z.string().min(1, "Select a role"),
  password: z.string()
    .min(10, "At least 10 characters")
    .max(72)
    .regex(/[A-Z]/, "Include an uppercase letter")
    .regex(/[a-z]/, "Include a lowercase letter")
    .regex(/[0-9]/, "Include a number")
    .regex(/[^A-Za-z0-9]/, "Include a symbol"),
  confirm: z.string(),
  terms: z.literal(true, { errorMap: () => ({ message: "You must accept the terms" }) }),
}).refine((d) => d.password === d.confirm, {
  message: "Passwords don't match", path: ["confirm"],
});

type Form = z.infer<typeof schema>;
type Errors = Partial<Record<keyof Form, string>>;

const checks = (pw: string) => ({
  len: pw.length >= 10,
  upper: /[A-Z]/.test(pw),
  lower: /[a-z]/.test(pw),
  num: /[0-9]/.test(pw),
  sym: /[^A-Za-z0-9]/.test(pw),
});

function RegisterPage() {
  const { t, lang, setLang } = useI18n();
  const navigate = useNavigate();
  const [form, setForm] = useState<Partial<Form>>({ role: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [showPw, setShowPw] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const pwChecks = useMemo(() => checks(form.password ?? ""), [form.password]);
  const strength = Object.values(pwChecks).filter(Boolean).length; // 0..5

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const map: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Form;
        if (!map[key]) map[key] = issue.message;
      }
      setErrors(map);
      return;
    }
    setSubmitting(true);
    const { supabase } = await import("@/integrations/supabase/client");
    const { toast } = await import("sonner");
    const { error } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        emailRedirectTo: `${window.location.origin}/`,
        data: {
          full_name: parsed.data.fullName,
          hospital_id: parsed.data.hospitalId,
          role: parsed.data.role,
        },
      },
    });
    setSubmitting(false);
    if (error) {
      toast.error(error.message || "Sign up failed");
      return;
    }
    toast.success("Account created — welcome!");
    navigate({ to: "/" });
  };

  const strengthMeta = [
    { label: "Very weak", color: "bg-destructive" },
    { label: "Weak", color: "bg-destructive" },
    { label: "Fair", color: "bg-warning" },
    { label: "Good", color: "bg-warning" },
    { label: "Strong", color: "bg-success" },
    { label: "Excellent", color: "bg-success" },
  ][strength];

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-gradient-subtle">
      <div className="flex flex-col p-6 lg:p-10">
        <div className="flex items-center justify-between">
          <Link to="/login" className="flex items-center gap-2.5">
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

        <div className="flex-1 flex items-center justify-center py-8">
          <form onSubmit={onSubmit} className="w-full max-w-md" noValidate>
            <h1 className="text-3xl font-semibold tracking-tight">Create your account</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Join your hospital operations workspace
            </p>

            <div className="mt-7 space-y-4">
              <Field id="fullName" label="Full name" error={errors.fullName} icon={User}>
                <Input id="fullName" autoComplete="name" required
                  value={form.fullName ?? ""} onChange={(e) => set("fullName", e.target.value)}
                  className="ps-9 h-11 rounded-xl" placeholder="Dr. Sarah Ahmed" />
              </Field>

              <Field id="email" label="Work email" error={errors.email} icon={Mail}>
                <Input id="email" type="email" autoComplete="email" required
                  value={form.email ?? ""} onChange={(e) => set("email", e.target.value)}
                  className="ps-9 h-11 rounded-xl" placeholder="you@hospital.org" />
              </Field>

              <div className="grid grid-cols-2 gap-3">
                <Field id="hospitalId" label="Hospital ID" error={errors.hospitalId} icon={Building2}>
                  <Input id="hospitalId" required
                    value={form.hospitalId ?? ""} onChange={(e) => set("hospitalId", e.target.value)}
                    className="ps-9 h-11 rounded-xl" placeholder="HSP-00421" />
                </Field>
                <div>
                  <Label className="text-xs font-medium">Role</Label>
                  <Select value={form.role} onValueChange={(v) => set("role", v)}>
                    <SelectTrigger className="mt-1.5 h-11 rounded-xl">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="manager">Hospital Manager</SelectItem>
                      <SelectItem value="supervisor">Department Supervisor</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.role && <p className="mt-1 text-xs text-destructive">{errors.role}</p>}
                </div>
              </div>

              <Field id="password" label="Password" error={errors.password} icon={Lock}>
                <div className="relative">
                  <Input id="password" type={showPw ? "text" : "password"}
                    autoComplete="new-password" required
                    value={form.password ?? ""} onChange={(e) => set("password", e.target.value)}
                    className="ps-9 pe-10 h-11 rounded-xl" placeholder="••••••••••" />
                  <button type="button" onClick={() => setShowPw((s) => !s)}
                    className="absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label={showPw ? "Hide password" : "Show password"}>
                    {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </Field>

              {/* Strength meter */}
              {(form.password ?? "").length > 0 && (
                <div className="-mt-2">
                  <div className="flex gap-1">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <div key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${
                        i < strength ? strengthMeta.color : "bg-muted"
                      }`} />
                    ))}
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-[11px]">
                    <Req ok={pwChecks.len} text="At least 10 characters" />
                    <Req ok={pwChecks.upper} text="Uppercase letter" />
                    <Req ok={pwChecks.lower} text="Lowercase letter" />
                    <Req ok={pwChecks.num} text="Number" />
                    <Req ok={pwChecks.sym} text="Symbol (!@#…)" />
                    <div className="text-muted-foreground self-center">{strengthMeta.label}</div>
                  </div>
                </div>
              )}

              <Field id="confirm" label="Confirm password" error={errors.confirm} icon={Lock}>
                <Input id="confirm" type={showPw ? "text" : "password"}
                  autoComplete="new-password" required
                  value={form.confirm ?? ""} onChange={(e) => set("confirm", e.target.value)}
                  className="ps-9 h-11 rounded-xl" placeholder="••••••••••" />
              </Field>

              <label className="flex items-start gap-2 text-sm">
                <Checkbox className="mt-0.5" checked={!!form.terms}
                  onCheckedChange={(v) => set("terms", (v === true) as true)} />
                <span className="text-muted-foreground">
                  I agree to the <a className="text-teal hover:underline">Terms</a> and{" "}
                  <a className="text-teal hover:underline">Privacy Policy</a>, including HIPAA-aligned data handling.
                </span>
              </label>
              {errors.terms && <p className="-mt-2 text-xs text-destructive">{errors.terms}</p>}

              <Button type="submit" disabled={submitting}
                className="w-full h-11 rounded-xl bg-gradient-hero shadow-glow font-semibold">
                {submitting ? "Creating account…" : "Create account"}
              </Button>

              <div className="flex items-center gap-2 text-xs text-muted-foreground justify-center pt-1">
                <ShieldCheck className="h-3.5 w-3.5 text-success" />
                Protected by enterprise-grade encryption
              </div>

              <p className="text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link to="/login" className="text-teal font-medium hover:underline">Sign in</Link>
              </p>
            </div>
          </form>
        </div>

        <div className="text-[11px] text-muted-foreground text-center">© 2026 MediQueue Healthcare Systems</div>
      </div>

      {/* Right illustration */}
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
                <div className="font-semibold text-sm">Predict queues before they form</div>
                <div className="text-xs text-muted-foreground">AI-driven waiting-time forecasts per department</div>
              </div>
            </div>
          </div>
          <div className="glass rounded-2xl p-5 shadow-glow text-foreground mb-4 ms-12 max-w-xs animate-float" style={{ animationDelay: "0.3s" }}>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-teal/15 text-teal grid place-items-center">
                <Stethoscope className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold text-sm">Role-based access</div>
                <div className="text-xs text-muted-foreground">Hospital Manager · Supervisor · Admin</div>
              </div>
            </div>
          </div>
          <div className="glass rounded-2xl p-5 shadow-glow text-foreground mb-8 max-w-xs animate-float" style={{ animationDelay: "0.6s" }}>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-warning/20 text-warning-foreground grid place-items-center">
                <Bell className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold text-sm">Real-time alerts</div>
                <div className="text-xs text-muted-foreground">Instant notifications when thresholds are breached</div>
              </div>
            </div>
          </div>
          <h2 className="text-4xl font-bold leading-tight tracking-tight drop-shadow-lg">
            Smart Queue Prediction<br />for Hospital Operations.
          </h2>
          <p className="mt-4 text-white/80 text-base leading-relaxed">
            Monitor patient queues, department pressure, and real-time alerts — all in one secure workspace.
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({
  id, label, error, icon: Icon, children,
}: {
  id: string; label: string; error?: string;
  icon: React.ComponentType<{ className?: string }>; children: React.ReactNode;
}) {
  return (
    <div>
      <Label htmlFor={id} className="text-xs font-medium">{label}</Label>
      <div className="relative mt-1.5">
        <Icon className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
        {children}
      </div>
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}

function Req({ ok, text }: { ok: boolean; text: string }) {
  return (
    <div className={`flex items-center gap-1 ${ok ? "text-success" : "text-muted-foreground"}`}>
      {ok ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
      <span>{text}</span>
    </div>
  );
}
