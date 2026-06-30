export type Status = "normal" | "moderate" | "critical";

export interface Department {
  id: string;
  nameEn: string;
  nameAr: string;
  queueLength: number;
  avgService: number; // minutes
  staff: number;
  predictedWait: number; // minutes
  status: Status;
  trend: number[]; // mini sparkline
}

export const departments: Department[] = [
  { id: "emergency", nameEn: "Emergency", nameAr: "الطوارئ", queueLength: 42, avgService: 18, staff: 12, predictedWait: 64, status: "critical", trend: [20, 28, 35, 30, 38, 42, 40, 42] },
  { id: "pediatrics", nameEn: "Pediatrics", nameAr: "الأطفال", queueLength: 14, avgService: 12, staff: 6, predictedWait: 22, status: "moderate", trend: [8, 10, 12, 14, 11, 13, 14, 14] },
  { id: "pharmacy", nameEn: "Pharmacy", nameAr: "الصيدلية", queueLength: 9, avgService: 4, staff: 5, predictedWait: 7, status: "normal", trend: [12, 10, 9, 8, 11, 10, 9, 9] },
  { id: "laboratory", nameEn: "Laboratory", nameAr: "المختبر", queueLength: 27, avgService: 9, staff: 8, predictedWait: 31, status: "moderate", trend: [15, 18, 22, 25, 24, 26, 27, 27] },
  { id: "radiology", nameEn: "Radiology", nameAr: "الأشعة", queueLength: 38, avgService: 22, staff: 4, predictedWait: 78, status: "critical", trend: [22, 28, 30, 35, 36, 37, 38, 38] },
  { id: "gp", nameEn: "General Practice", nameAr: "الطب العام", queueLength: 11, avgService: 8, staff: 9, predictedWait: 14, status: "normal", trend: [14, 12, 10, 11, 12, 11, 10, 11] },
];

export const queueTrends24h = Array.from({ length: 12 }, (_, i) => {
  const hour = i * 2;
  return {
    time: `${String(hour).padStart(2, "0")}:00`,
    waiting: Math.round(40 + 35 * Math.sin(i / 1.8) + Math.random() * 12),
    arrivals: Math.round(25 + 20 * Math.sin(i / 2.1 + 1) + Math.random() * 8),
  };
});

export const peakHours = [
  { hour: "06", load: 18 },
  { hour: "08", load: 42 },
  { hour: "10", load: 68 },
  { hour: "12", load: 84 },
  { hour: "14", load: 72 },
  { hour: "16", load: 88 },
  { hour: "18", load: 64 },
  { hour: "20", load: 38 },
  { hour: "22", load: 22 },
];

export const weeklyComparison = [
  { day: "Mon", thisWeek: 320, lastWeek: 298 },
  { day: "Tue", thisWeek: 285, lastWeek: 310 },
  { day: "Wed", thisWeek: 360, lastWeek: 330 },
  { day: "Thu", thisWeek: 410, lastWeek: 390 },
  { day: "Fri", thisWeek: 470, lastWeek: 420 },
  { day: "Sat", thisWeek: 380, lastWeek: 360 },
  { day: "Sun", thisWeek: 290, lastWeek: 280 },
];

export const historicalWait = Array.from({ length: 30 }, (_, i) => ({
  day: `D${i + 1}`,
  avg: Math.round(20 + 15 * Math.sin(i / 4) + Math.random() * 8),
}));

export const deptPerformance = departments.map((d) => ({
  name: d.nameEn,
  served: 80 + Math.round(Math.random() * 120),
  avgWait: d.predictedWait,
}));

export interface AlertItem {
  id: string;
  deptEn: string;
  deptAr: string;
  predicted: number;
  threshold: number;
  severity: Status;
  suggestionEn: string;
  suggestionAr: string;
  time: string;
}

export const alerts: AlertItem[] = [
  { id: "a1", deptEn: "Emergency", deptAr: "الطوارئ", predicted: 64, threshold: 45, severity: "critical", suggestionEn: "Open triage bay 3 and reassign 2 nurses from Pediatrics", suggestionAr: "افتح غرفة الفرز ٣ وأعد تعيين ممرضتين من قسم الأطفال", time: "2 min ago" },
  { id: "a2", deptEn: "Radiology", deptAr: "الأشعة", predicted: 78, threshold: 50, severity: "critical", suggestionEn: "Activate second CT room and notify on-call radiologist", suggestionAr: "فعّل غرفة الأشعة المقطعية الثانية وأبلغ أخصائي الاستدعاء", time: "8 min ago" },
  { id: "a3", deptEn: "Laboratory", deptAr: "المختبر", predicted: 31, threshold: 25, severity: "moderate", suggestionEn: "Prioritize STAT samples and add 1 phlebotomist", suggestionAr: "أعطِ الأولوية لعينات STAT وأضف فني سحب دم", time: "23 min ago" },
];

export interface AlertHistoryItem extends AlertItem {
  resolvedBy: string;
  resolvedAt: string;
  resolution: "resolved" | "auto-resolved" | "escalated";
  durationMin: number;
}

export const alertHistory: AlertHistoryItem[] = [
  { id: "h1", deptEn: "Emergency", deptAr: "الطوارئ", predicted: 58, threshold: 45, severity: "critical", suggestionEn: "Opened triage bay 3", suggestionAr: "تم فتح غرفة الفرز ٣", time: "Today 09:42", resolvedBy: "Dr. Omar Haddad", resolvedAt: "Today 10:11", resolution: "resolved", durationMin: 29 },
  { id: "h2", deptEn: "Pharmacy", deptAr: "الصيدلية", predicted: 26, threshold: 20, severity: "moderate", suggestionEn: "Added 1 pharmacist", suggestionAr: "إضافة صيدلي", time: "Today 08:15", resolvedBy: "Mona Saleh", resolvedAt: "Today 08:38", resolution: "resolved", durationMin: 23 },
  { id: "h3", deptEn: "Radiology", deptAr: "الأشعة", predicted: 71, threshold: 50, severity: "critical", suggestionEn: "Escalated to on-call", suggestionAr: "تم التصعيد للمناوب", time: "Yesterday 17:02", resolvedBy: "Dr. James Patel", resolvedAt: "Yesterday 17:58", resolution: "escalated", durationMin: 56 },
  { id: "h4", deptEn: "Laboratory", deptAr: "المختبر", predicted: 28, threshold: 25, severity: "moderate", suggestionEn: "Prioritized STAT samples", suggestionAr: "أولوية لعينات STAT", time: "Yesterday 14:20", resolvedBy: "Khaled Rashid", resolvedAt: "Yesterday 14:35", resolution: "auto-resolved", durationMin: 15 },
  { id: "h5", deptEn: "Pediatrics", deptAr: "الأطفال", predicted: 22, threshold: 18, severity: "moderate", suggestionEn: "Reassigned nurse from GP", suggestionAr: "نقل ممرضة من الطب العام", time: "Jun 6 11:48", resolvedBy: "Nurse Layla Kareem", resolvedAt: "Jun 6 12:09", resolution: "resolved", durationMin: 21 },
  { id: "h6", deptEn: "Emergency", deptAr: "الطوارئ", predicted: 62, threshold: 45, severity: "critical", suggestionEn: "Activated overflow ward", suggestionAr: "تفعيل قسم الفائض", time: "Jun 5 19:33", resolvedBy: "Dr. Sarah Al-Mansouri", resolvedAt: "Jun 5 20:42", resolution: "escalated", durationMin: 69 },
];

export const teamMembers = [
  { name: "Dr. Sarah Al-Mansouri", role: "Hospital Manager", roleKey: "manager", dept: "Administration", status: "active", email: "sarah.m@hospital.org" },
  { name: "Dr. Omar Haddad", role: "Department Supervisor", roleKey: "supervisor", dept: "Emergency", status: "active", email: "omar.h@hospital.org" },
  { name: "Mona Saleh", role: "Department Supervisor", roleKey: "supervisor", dept: "Pharmacy", status: "active", email: "mona.s@hospital.org" },
  { name: "Khaled Rashid", role: "Department Supervisor", roleKey: "supervisor", dept: "Laboratory", status: "active", email: "khaled.r@hospital.org" },
  { name: "Admin Bot", role: "Admin", roleKey: "admin", dept: "IT", status: "active", email: "admin@hospital.org" },
];

export interface RolePermission {
  role: string;
  description: string;
  capabilities: { feature: string; level: "full" | "view" | "none" }[];
}

export const rolePermissions: RolePermission[] = [
  {
    role: "Hospital Manager",
    description: "Full dashboard, reports, alerts & analytics across the hospital",
    capabilities: [
      { feature: "Dashboard", level: "full" },
      { feature: "Departments", level: "full" },
      { feature: "Alerts", level: "full" },
      { feature: "Analytics", level: "full" },
      { feature: "Reports", level: "full" },
      { feature: "User Management", level: "none" },
      { feature: "System Settings", level: "view" },
    ],
  },
  {
    role: "Department Supervisor",
    description: "View department-specific queue data and alerts",
    capabilities: [
      { feature: "Dashboard", level: "view" },
      { feature: "Departments", level: "view" },
      { feature: "Alerts", level: "view" },
      { feature: "Analytics", level: "view" },
      { feature: "Reports", level: "view" },
      { feature: "User Management", level: "none" },
      { feature: "System Settings", level: "none" },
    ],
  },
  {
    role: "Admin",
    description: "Manage users, departments, thresholds and system settings",
    capabilities: [
      { feature: "Dashboard", level: "full" },
      { feature: "Departments", level: "full" },
      { feature: "Alerts", level: "full" },
      { feature: "Analytics", level: "full" },
      { feature: "Reports", level: "full" },
      { feature: "User Management", level: "full" },
      { feature: "System Settings", level: "full" },
    ],
  },
];

