import { Bell, Search, Globe, Sun, Moon, ChevronDown, LogOut, User, Settings, HelpCircle, Plus, UserPlus, FileText, Megaphone } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

export function Topbar() {
  const { t, lang, setLang } = useI18n();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [dark, setDark] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    toast.success("Signed out");
    navigate({ to: "/login" });
  };

  const email = user?.email ?? "";
  const fullName = (user?.user_metadata?.full_name as string) ?? email.split("@")[0] ?? "User";
  const role = (user?.user_metadata?.role as string) ?? "Staff";
  const initials = fullName.split(" ").map((s) => s[0]).slice(0, 2).join("").toUpperCase() || "U";

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-border glass">
      <div className="h-full px-4 lg:px-6 flex items-center gap-3">
        <div className="relative flex-1 max-w-xl">
          <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={t("searchPlaceholder")}
            className="ps-9 bg-background/60 border-border h-10 rounded-xl"
          />
        </div>

        <div className="ms-auto flex items-center gap-1.5">
          {/* Quick actions dropdown (instructor request) */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="default" size="sm" className="rounded-xl bg-gradient-hero shadow-glow hover:opacity-95">
                <Plus className="h-4 w-4" />
                <span className="hidden md:inline">{t("quickActions")}</span>
                <ChevronDown className="h-3.5 w-3.5 opacity-80" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>{t("quickActions")}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem><UserPlus className="h-4 w-4" /> {t("newPatient")}</DropdownMenuItem>
              <DropdownMenuItem><FileText className="h-4 w-4" /> {t("transfer")}</DropdownMenuItem>
              <DropdownMenuItem><Megaphone className="h-4 w-4" /> {t("broadcast")}</DropdownMenuItem>
              <DropdownMenuItem><Bell className="h-4 w-4" /> {t("callStaff")}</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme" className="rounded-xl">
            {dark ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </Button>

          {/* Language */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="rounded-xl gap-1.5" aria-label="Language">
                <Globe className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase">{lang}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setLang("en")}>English</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLang("ar")}>العربية</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative rounded-xl" aria-label="Notifications">
                <Bell className="h-4.5 w-4.5" />
                <span className="absolute top-2 end-2 h-2 w-2 rounded-full bg-danger pulse-dot" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel>{t("activeAlerts")}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {[
                { dept: "Emergency", msg: "Wait time exceeded 60 min", tone: "bg-danger" },
                { dept: "Radiology", msg: "CT scan queue critical", tone: "bg-danger" },
                { dept: "Laboratory", msg: "Approaching threshold", tone: "bg-warning" },
              ].map((n, i) => (
                <DropdownMenuItem key={i} className="flex items-start gap-3 py-3">
                  <span className={`mt-1.5 h-2 w-2 rounded-full ${n.tone}`} />
                  <div className="flex-1">
                    <div className="text-sm font-medium">{n.dept}</div>
                    <div className="text-xs text-muted-foreground">{n.msg}</div>
                  </div>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Profile */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 ps-2 pe-2.5 py-1.5 rounded-xl hover:bg-accent transition-colors">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-gradient-hero text-white text-xs font-semibold">{initials}</AvatarFallback>
                </Avatar>
                <div className="hidden md:block text-start leading-tight">
                  <div className="text-xs font-semibold">{fullName}</div>
                  <div className="text-[10px] text-muted-foreground capitalize">{role}</div>
                </div>
                <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div className="font-semibold">{fullName}</div>
                <div className="text-[11px] text-muted-foreground font-normal">{email}</div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem><User className="h-4 w-4" /> {t("profile")}</DropdownMenuItem>
              <DropdownMenuItem><Settings className="h-4 w-4" /> {t("settings")}</DropdownMenuItem>
              <DropdownMenuItem><HelpCircle className="h-4 w-4" /> Help center</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-danger" onClick={handleSignOut}>
                <LogOut className="h-4 w-4" /> {t("logout")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
