'use client';

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';

interface AreaTrendProps {
  data: any[];
  areas: { key: string; label: string; color: string }[];
  height?: number;
  xKey?: string;
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload) return null;
  return (
    <div
      className="text-[11px] rounded-lg border border-border-lit"
      style={{
        background: 'rgba(10, 13, 26, 0.92)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        padding: '10px 14px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
      }}
    >
      <div className="font-semibold text-text-2 mb-2 text-[10px] uppercase tracking-wider">{label}</div>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center gap-2 py-0.5">
          <span className="h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ background: p.color }} />
          <span className="text-text-3">{p.name}</span>
          <span className="font-mono-data font-semibold text-text-1 ml-auto pl-4">{p.value?.toLocaleString('ko-KR')}</span>
        </div>
      ))}
    </div>
  );
}

export default function AreaTrend({ data, areas, height = 300, xKey = 'date' }: AreaTrendProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
        <defs>
          {areas.map(a => (
            <linearGradient key={a.key} id={`gradient-${a.key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={a.color} stopOpacity={0.22} />
              <stop offset="60%" stopColor={a.color} stopOpacity={0.06} />
              <stop offset="100%" stopColor={a.color} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid strokeDasharray="2 4" stroke="#1c2544" strokeOpacity={0.6} vertical={false} />
        <XAxis
          dataKey={xKey}
          tick={{ fill: '#6B809C', fontSize: 10 }}
          tickLine={false}
          axisLine={{ stroke: '#1A2240' }}
          tickFormatter={(v) => v.split('-')[2]}
        />
        <YAxis
          tick={{ fill: '#6B809C', fontSize: 10 }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          iconType="circle"
          iconSize={6}
          wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
          formatter={(value) => <span className="text-text-3">{value}</span>}
        />
        {areas.map(a => (
          <Area
            key={a.key}
            type="monotone"
            dataKey={a.key}
            name={a.label}
            stroke={a.color}
            fill={`url(#gradient-${a.key})`}
            strokeWidth={2}
            animationDuration={1200}
            animationEasing="ease-out"
          />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  );
}
