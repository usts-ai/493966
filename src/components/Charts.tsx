import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { cashbackSeries, clientsSeries, repartition } from "../data/mock";

const tooltipStyle = {
  borderRadius: 14,
  border: "1px solid rgba(0,45,98,0.08)",
  boxShadow: "0 16px 40px rgba(0,45,98,0.12)",
  fontFamily: "Outfit, sans-serif",
  fontSize: 12,
};

export function CashbackChart() {
  return (
    <div className="h-64 w-full sm:h-72">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={cashbackSeries} margin={{ top: 10, right: 8, left: -12, bottom: 0 }}>
          <defs>
            <linearGradient id="genereFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2E7D32" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#2E7D32" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="utiliseFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00AEEF" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#00AEEF" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 6" stroke="rgba(0,45,98,0.08)" vertical={false} />
          <XAxis dataKey="mois" tick={{ fill: "#667", fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#667", fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Area
            type="monotone"
            dataKey="genere"
            name="Généré"
            stroke="#2E7D32"
            strokeWidth={2.5}
            fill="url(#genereFill)"
            animationDuration={1400}
          />
          <Area
            type="monotone"
            dataKey="utilise"
            name="Utilisé"
            stroke="#00AEEF"
            strokeWidth={2.5}
            fill="url(#utiliseFill)"
            animationDuration={1600}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ClientsChart() {
  return (
    <div className="h-64 w-full sm:h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={clientsSeries} margin={{ top: 10, right: 8, left: -12, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 6" stroke="rgba(0,45,98,0.08)" vertical={false} />
          <XAxis dataKey="jour" tick={{ fill: "#667", fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#667", fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Bar dataKey="actifs" name="Actifs" fill="#002D62" radius={[8, 8, 0, 0]} animationDuration={1200} />
          <Bar dataKey="nouveaux" name="Nouveaux" fill="#40E0D0" radius={[8, 8, 0, 0]} animationDuration={1400} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function RepartitionChart() {
  return (
    <div className="flex h-64 flex-col items-center justify-center sm:h-72">
      <ResponsiveContainer width="100%" height="80%">
        <PieChart>
          <Pie
            data={repartition}
            dataKey="value"
            nameKey="name"
            innerRadius="58%"
            outerRadius="82%"
            paddingAngle={4}
            animationDuration={1200}
          >
            {repartition.map((entry) => (
              <Cell key={entry.name} fill={entry.color} stroke="transparent" />
            ))}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v} €`, ""]} />
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-1 flex flex-wrap justify-center gap-3 px-2">
        {repartition.map((item) => (
          <div key={item.name} className="flex items-center gap-1.5 text-xs text-[#333333]/75">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: item.color }} />
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
}
