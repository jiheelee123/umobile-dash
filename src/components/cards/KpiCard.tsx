'use client';

import { useEffect, useState, useRef } from 'react';
import { cn, formatNumber, formatCurrency, formatPercent } from '@/lib/utils';
import type { KpiData } from '@/lib/types';

function useCountUp(end: number, duration = 1500) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(end * (0.85 + 0.15 * eased)));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return { value, ref };
}

function formatValue(value: number, format: KpiData['format']): string {
  switch (format) {
    case 'currency': return formatCurrency(value);
    case 'percent': return formatPercent(value);
    case 'decimal': return value.toFixed(1);
    default: return formatNumber(value);
  }
}

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const h = 24;
  const w = 80;
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * h;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <svg width={w} height={h} className="opacity-60">
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="100"
        strokeDashoffset="100"
        style={{ animation: 'draw 1.5s ease-out forwards 0.5s' }}
      />
    </svg>
  );
}

export default function KpiCard({ data }: { data: KpiData }) {
  const { value, ref } = useCountUp(data.value);
  const trendPositive = data.trend > 0;

  return (
    <div
      ref={ref}
      className="glass-card glass-card-hover relative p-4 flex flex-col gap-1.5 animate-fade-in overflow-hidden"
      style={{
        boxShadow: `inset 0 1px 0 ${data.color}22`,
      }}
    >
      {/* Top gradient accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] rounded-t-[12px]"
        style={{ background: `linear-gradient(90deg, ${data.color}00, ${data.color}CC, ${data.color}00)` }}
      />
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium text-text-3 uppercase tracking-wide">
          {data.label}
        </span>
        <div
          className={cn(
            'flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9px] font-semibold',
            trendPositive
              ? 'bg-good/[0.08] text-good/90 ring-1 ring-good/20'
              : 'bg-crit/[0.08] text-crit/90 ring-1 ring-crit/20'
          )}
        >
          <span>{trendPositive ? '▲' : '▼'}</span>
          <span>{Math.abs(data.trend).toFixed(1)}%</span>
        </div>
      </div>

      <div className="flex items-end justify-between gap-2">
        <span
          className="font-mono-data text-[26px] font-bold"
          style={{ color: data.color, letterSpacing: '-0.02em', lineHeight: 1 }}
        >
          {formatValue(value, data.format)}
        </span>
        {data.sparklineData.length > 0 && (
          <MiniSparkline data={data.sparklineData} color={data.color} />
        )}
      </div>

      <span className="text-[9px] text-text-4">{data.trendLabel}</span>
    </div>
  );
}
