"use client";

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const publicDataHealth = [
  { name: "Sidewalk", value: 82 },
  { name: "Sharps", value: 70 },
  { name: "Leaks", value: 55 },
  { name: "Pavement", value: 88 },
  { name: "Routes", value: 76 },
  { name: "Lights", value: 91 }
];

export function PublicDataChart() {
  return (
    <ResponsiveContainer width="100%" height="100%" minWidth={240} minHeight={160}>
      <AreaChart data={publicDataHealth} margin={{ top: 8, right: 8, bottom: 0, left: -24 }}>
        <XAxis dataKey="name" tick={{ fill: "#9fb4bd", fontSize: 10 }} tickLine={false} />
        <YAxis hide domain={[0, 100]} />
        <Tooltip contentStyle={{ background: "#0a1620", border: "1px solid rgba(255,255,255,.14)" }} />
        <Area type="monotone" dataKey="value" stroke="#58c4c7" fill="#58c4c7" fillOpacity={0.2} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
