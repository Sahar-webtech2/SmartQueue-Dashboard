import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  Label,
  LabelList,
} from "recharts";
import {
  queueTrends24h,
  peakHours,
  weeklyComparison,
  historicalWait,
  deptPerformance,
} from "@/lib/mock-data";

const tooltipStyle = {
  background: "var(--card)",
  border: "1px solid var(--border)",
  borderRadius: 12,
  fontSize: 12,
  boxShadow: "var(--shadow-card)",
};

export function QueueTrendsChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={queueTrends24h} margin={{ top: 10, right: 10, left: 20, bottom: 20 }}>
        <defs>
          <linearGradient id="gWait" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.4} />
            <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="gArr" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-teal)" stopOpacity={0.4} />
            <stop offset="100%" stopColor="var(--color-teal)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="time" interval={1} tick={{ fontSize: 11 }}>
          <Label value="Time of Day (Hours)" position="insideBottom" offset={-5} />
        </XAxis>
        <YAxis>
          <Label value="Number of Patients" angle={-90} position="insideLeft" />
        </YAxis>
        <Tooltip contentStyle={tooltipStyle} />
        <Legend verticalAlign="top" height={40} wrapperStyle={{ fontSize: 12 }} />
        <Area
          name="Patients Waiting"
          type="monotone"
          dataKey="waiting"
          stroke="var(--color-primary)"
          fill="url(#gWait)"
          strokeWidth={2}
        />
        <Area
          name="New Arrivals"
          type="monotone"
          dataKey="arrivals"
          stroke="var(--color-teal)"
          fill="url(#gArr)"
          strokeWidth={2}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function PeakHoursChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={peakHours} margin={{ top: 10, right: 10, left: 20, bottom: 20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="hour">
          <Label value="Hour of Day" position="insideBottom" offset={-5} />
        </XAxis>
        <YAxis>
          <Label value="Patient Load" angle={-90} position="insideLeft" />
        </YAxis>
        <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--muted)" }} />
        <Bar dataKey="load" name="Patients" radius={[8, 8, 0, 0]} fill="var(--color-teal)">
          <LabelList dataKey="load" position="top" />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function WeeklyComparisonChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={weeklyComparison} margin={{ top: 10, right: 10, left: 20, bottom: 20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="day">
          <Label value="Day of Week" position="insideBottom" offset={-5} />
        </XAxis>
        <YAxis>
          <Label value="Patients" angle={-90} position="insideLeft" />
        </YAxis>
        <Tooltip contentStyle={tooltipStyle} />
        <Legend verticalAlign="bottom" height={50} wrapperStyle={{ fontSize: 12 }} />
        <Line
          name="Current Week"
          type="monotone"
          dataKey="thisWeek"
          stroke="var(--color-primary)"
          strokeWidth={2.5}
          dot={{ r: 3 }}
        >
          <LabelList dataKey="thisWeek" position="top" />
        </Line>
        <Line
          name="Previous Week"
          type="monotone"
          dataKey="lastWeek"
          stroke="var(--color-teal)"
          strokeWidth={2.5}
          strokeDasharray="5 5"
          dot={{ r: 3 }}
        >
          <LabelList dataKey="lastWeek" position="bottom" />
        </Line>
      </LineChart>
    </ResponsiveContainer>
  );
}

export function HistoricalWaitChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={historicalWait} margin={{ top: 10, right: 10, left: 20, bottom: 20 }}>
        <defs>
          <linearGradient id="gHist" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.45} />
            <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis
          dataKey="day"
          tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
          axisLine={false}
          tickLine={false}
        >
          <Label value="Day" position="insideBottom" offset={-5} />
        </XAxis>
        <YAxis
          tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
          axisLine={false}
          tickLine={false}
        >
          <Label value="Average Wait Time (Minutes)" angle={-90} position="insideLeft" />
        </YAxis>
        <Tooltip contentStyle={tooltipStyle} />
        <Area
          name="Average Wait Time"
          type="monotone"
          dataKey="avg"
          stroke="var(--color-primary)"
          fill="url(#gHist)"
          strokeWidth={2}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function DeptPerformanceChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={deptPerformance} margin={{ top: 10, right: 10, left: 20, bottom: 20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis
          dataKey="name"
          tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
          axisLine={false}
          tickLine={false}
          interval={0}
        >
          <Label value="Department" position="insideBottom" offset={-5} />
        </XAxis>
        <YAxis
          tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
          axisLine={false}
          tickLine={false}
        >
          <Label value="Patients Served" angle={-90} position="insideLeft" />
        </YAxis>
        <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--muted)" }} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Bar
          name="Patients Served"
          dataKey="served"
          fill="var(--color-primary)"
          radius={[8, 8, 0, 0]}
        >
          <LabelList dataKey="served" position="top" />
        </Bar>
        <Bar
          name="Average Wait (min)"
          dataKey="avgWait"
          fill="var(--color-teal)"
          radius={[8, 8, 0, 0]}
        >
          <LabelList dataKey="avgWait" position="top" />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
