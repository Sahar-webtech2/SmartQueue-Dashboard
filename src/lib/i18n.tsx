import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "ar";

const dict = {
  en: {
    appName: "MediQueue",
    appTag: "Smart Hospital Operations",
    // nav
    dashboard: "Dashboard",
    departments: "Departments",
    analytics: "Analytics",
    alerts: "Alerts",
    reports: "Reports",
    users: "Users",
    settings: "Settings",
    logout: "Sign out",
    profile: "Profile",
    // dashboard
    overview: "Hospital Overview",
    overviewSub: "Real-time queue & operations snapshot",
    totalPatients: "Patients Visits Today",
    avgWait: "Average Wait Time",
    deptStress: "Depts. Under High Workload",
    arrivals: "Patient Arrivals (today)",
    discharges: "Patient Discharges (today)",
    quickActions: "Quick actions",
    newPatient: "New patient",
    transfer: "Transfer",
    callStaff: "Call staff",
    broadcast: "Broadcast",
    departmentQueues: "Department Queues",
    queueLength: "Queue length",
    avgService: "Avg. service",
    staffOnDuty: "Staff on duty",
    predictedWait: "Predicted wait",
    viewDept: "View department",
    statusNormal: "Normal",
    statusModerate: "Moderate",
    statusCritical: "Critical",
    minutes: "min",
    patients: "patients",
    queueTrends: "Queue Trends (24h)",
    peakHours: "Peak Hours",
    weeklyComparison: "Weekly Comparison",
    activeAlerts: "Active Alerts",
    threshold: "Threshold",
    suggested: "Suggested",
    // analytics
    analyticsTitle: "Operations Analytics",
    analyticsSub: "Insights across queues, staffing and patient flow",
    historicalWait: "Historical Waiting Times",
    deptPerformance: "Department Performance",
    // alerts
    alertsTitle: "Live Alerts",
    alertsSub: "Notifications when waiting times exceed thresholds",
    acknowledge: "Acknowledge",
    resolve: "Resolve",
    // reports
    reportsTitle: "Reports",
    reportsSub: "Weekly summaries and exportable insights",
    weeklyReport: "Weekly Report",
    exportPdf: "Export PDF",
    exportCsv: "Export CSV",
    queueStats: "Queue statistics summary",
    stressAnalysis: "Stress department analysis",
    // users
    usersTitle: "Team Members",
    usersSub: "Manage hospital staff access",
    invite: "Invite user",
    name: "Name",
    role: "Role",
    department: "Department",
    status: "Status",
    // settings
    settingsTitle: "Settings",
    settingsSub: "Preferences and platform configuration",
    language: "Language",
    notifications: "Notifications",
    theme: "Theme",
    thresholds: "Alert thresholds",
    save: "Save changes",
    // login
    welcomeBack: "Welcome back",
    signInSub: "Sign in to your hospital operations dashboard",
    email: "Email address",
    password: "Password",
    rememberMe: "Remember me",
    forgot: "Forgot password?",
    signIn: "Sign in",
    secureNotice: "Protected by enterprise-grade encryption",
    searchPlaceholder: "Search patients, departments, reports…",
  },
  ar: {
    appName: "ميديكيو",
    appTag: "إدارة عمليات المستشفى الذكية",
    dashboard: "لوحة التحكم",
    departments: "الأقسام",
    analytics: "التحليلات",
    alerts: "التنبيهات",
    reports: "التقارير",
    users: "المستخدمون",
    settings: "الإعدادات",
    logout: "تسجيل الخروج",
    profile: "الملف الشخصي",
    overview: "نظرة عامة على المستشفى",
    overviewSub: "لقطة فورية لطوابير الانتظار والعمليات",
    totalPatients: "إجمالي المرضى",
    avgWait: "متوسط وقت الانتظار",
    deptStress: "أقسام تحت ضغط",
    arrivals: "الواصلون اليوم",
    discharges: "الخارجون اليوم",
    quickActions: "إجراءات سريعة",
    newPatient: "مريض جديد",
    transfer: "تحويل",
    callStaff: "استدعاء طاقم",
    broadcast: "إشعار عام",
    departmentQueues: "طوابير الأقسام",
    queueLength: "طول الطابور",
    avgService: "متوسط الخدمة",
    staffOnDuty: "الطاقم المناوب",
    predictedWait: "الانتظار المتوقع",
    viewDept: "عرض القسم",
    statusNormal: "طبيعي",
    statusModerate: "متوسط",
    statusCritical: "حرج",
    minutes: "د",
    patients: "مريض",
    queueTrends: "تطور الطوابير (٢٤س)",
    peakHours: "ساعات الذروة",
    weeklyComparison: "المقارنة الأسبوعية",
    activeAlerts: "التنبيهات النشطة",
    threshold: "الحد",
    suggested: "مقترح",
    analyticsTitle: "تحليلات العمليات",
    analyticsSub: "رؤى عبر الطوابير والكوادر وتدفق المرضى",
    historicalWait: "أوقات الانتظار التاريخية",
    deptPerformance: "أداء الأقسام",
    alertsTitle: "تنبيهات مباشرة",
    alertsSub: "إشعارات عند تجاوز أوقات الانتظار للحدود",
    acknowledge: "تأكيد",
    resolve: "إنهاء",
    reportsTitle: "التقارير",
    reportsSub: "ملخصات أسبوعية ورؤى قابلة للتصدير",
    weeklyReport: "التقرير الأسبوعي",
    exportPdf: "تصدير PDF",
    exportCsv: "تصدير CSV",
    queueStats: "ملخص إحصائيات الطوابير",
    stressAnalysis: "تحليل الأقسام تحت الضغط",
    usersTitle: "أعضاء الفريق",
    usersSub: "إدارة وصول طاقم المستشفى",
    invite: "دعوة مستخدم",
    name: "الاسم",
    role: "الدور",
    department: "القسم",
    status: "الحالة",
    settingsTitle: "الإعدادات",
    settingsSub: "التفضيلات وإعدادات المنصة",
    language: "اللغة",
    notifications: "الإشعارات",
    theme: "السمة",
    thresholds: "حدود التنبيه",
    save: "حفظ التغييرات",
    welcomeBack: "مرحباً بعودتك",
    signInSub: "سجّل الدخول إلى لوحة عمليات المستشفى",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    rememberMe: "تذكرني",
    forgot: "نسيت كلمة المرور؟",
    signIn: "تسجيل الدخول",
    secureNotice: "محمي بتشفير على مستوى المؤسسات",
    searchPlaceholder: "ابحث عن المرضى، الأقسام، التقارير…",
  },
} as const;

type Key = keyof typeof dict["en"];

interface I18nCtx {
  lang: Lang;
  dir: "ltr" | "rtl";
  setLang: (l: Lang) => void;
  t: (k: Key) => string;
}

const Ctx = createContext<I18nCtx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = (typeof window !== "undefined" && (localStorage.getItem("lang") as Lang)) || "en";
    setLangState(saved);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("lang", l);
  };

  const t = (k: Key) => dict[lang][k] ?? k;
  const dir = lang === "ar" ? "rtl" : "ltr";

  return <Ctx.Provider value={{ lang, dir, setLang, t }}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
