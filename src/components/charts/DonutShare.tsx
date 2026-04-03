'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface DonutShareProps {
  data: { name: string; value: number; color: string }[];
  height?: number;
}

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.[0]) return null;
  const d = payload[0];
  return (
    <div className="glass-card p-2.5 shadow-xl border-border-lit text-[11px]">
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full" style={{ background: d.payload.color }} />
        <span className="text-text-2">{d.name}</span>
        <span className="font-mono-data font-semibold text-text-1">{d.value.toFixed(1)}%</span>
      </div>
    </div>
  );
}

export default function DonutShare({ data, height = 220 }: DonutShareProps) {
  const totalSA = data.filter(d => d.name.includes('SA')).reduce((s, d) => s + d.value, 0);

  return (
    <div className="relative">
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={80}
            paddingAngle={2}
            dataKey="value"
            animationDuration={1200}
            animationEasing="ease-out"
          >
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} stroke="transparent" />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="font-mono-data text-xl font-bold text-crit">{totalSA.toFixed(0)}%</span>
        <span className="text-[10px] text-text-4">SA 비중</span>
      </div>
      <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 mt-2">
        {data.map(d => (
          <div key={d.name} className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: d.color }} />
            <span className="text-[10px] text-text-3">{d.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
