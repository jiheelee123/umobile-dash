'use client';

import { useState } from 'react';
import KpiCard from '@/components/cards/KpiCard';
import InsightCard from '@/components/cards/InsightCard';
import SectionWrapper from '@/components/shared/SectionWrapper';
import { cn, formatCurrency } from '@/lib/utils';
import {
  competitors,
  marketShareTrend,
  keywordPositions,
  uPlusTrend,
  competitorCreatives,
  appealComparison,
  channelStrategies,
  mvnoMarketShare,
  mvnoGrowth,
  positioningMap,
} from '@/data/competition';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';
import type { KpiData } from '@/lib/types';

/* ────────────────────────────────────────────
   Constants
   ──────────────────────────────────────────── */

const COMPETITOR_COLORS: Record<string, string> = {
  유모바일: '#E040FB',
  헬로모바일: '#FF4757',
  'SK 7모바일': '#FFB020',
  'KT 엠모바일': '#60A5FA',
  리브엠: '#2EE8A5',
  프리티: '#A78BFA',
  기타: '#6B809C',
};

const competitionKpis: KpiData[] = [
  {
    label: '유모바일 SA 점유율',
    value: 17.4,
    format: 'percent',
    trend: 22.5,
    trendLabel: '8주 전 대비',
    sparklineData: uPlusTrend.map((d) => d.share),
    color: '#E040FB',
  },
  {
    label: '헬로모바일 점유율',
    value: 24.8,
    format: 'percent',
    trend: 12.2,
    trendLabel: '8주 전 대비',
    sparklineData: competitors[0].weeklyTrend.map((d) => d.share),
    color: '#FF4757',
  },
  {
    label: 'SK 7모바일 점유율',
    value: 19.5,
    format: 'percent',
    trend: -4.9,
    trendLabel: '8주 전 대비',
    sparklineData: competitors[1].weeklyTrend.map((d) => d.share),
    color: '#FFB020',
  },
  {
    label: 'KT 엠모바일 점유율',
    value: 18.2,
    format: 'percent',
    trend: 5.8,
    trendLabel: '8주 전 대비',
    sparklineData: competitors[2].weeklyTrend.map((d) => d.share),
    color: '#60A5FA',
  },
];

const RANK_COLOR = (rank: number) => {
  if (rank === 1) return 'text-good font-bold';
  if (rank <= 2) return 'text-warn font-semibold';
  if (rank <= 3) return 'text-blue-400';
  return 'text-text-3';
};

const STATUS_CONFIG: Record<string, { color: string; label: string; dot: string }> = {
  new: { color: '#2EE8A5', label: 'NEW', dot: 'bg-good' },
  active: { color: '#3B82F6', label: '운영중', dot: 'bg-madup' },
  paused: { color: '#FFB020', label: '일시중단', dot: 'bg-warn' },
  stopped: { color: '#FF4757', label: '중단', dot: 'bg-crit' },
};

const CHANNEL_BADGE: Record<string, string> = {
  SA: '#3B82F6',
  DA: '#E040FB',
  SNS: '#FFB020',
};

/* ────────────────────────────────────────────
   Sub-components
   ──────────────────────────────────────────── */

/** SVG-based Positioning Map */
function PositioningMapChart() {
  const padding = 40;
  const w = 400;
  const h = 300;
  const innerW = w - padding * 2;
  const innerH = h - padding * 2;

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ maxHeight: 300 }}>
        {/* Grid */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse" x={padding} y={padding}>
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(28,37,68,0.6)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect x={padding} y={padding} width={innerW} height={innerH} fill="url(#grid)" />

        {/* Axes */}
        <line x1={padding} y1={h - padding} x2={w - padding} y2={h - padding} stroke="#1c2544" strokeWidth="1" />
        <line x1={padding} y1={padding} x2={padding} y2={h - padding} stroke="#1c2544" strokeWidth="1" />

        {/* Axis labels */}
        <text x={w / 2} y={h - 8} textAnchor="middle" className="fill-text-4" fontSize="9" fontFamily="var(--font-sans)">
          가격 경쟁력 →
        </text>
        <text x={12} y={h / 2} textAnchor="middle" className="fill-text-4" fontSize="9" fontFamily="var(--font-sans)"
          transform={`rotate(-90, 12, ${h / 2})`}>
          서비스 품질 →
        </text>

        {/* Points */}
        {positioningMap.map((point) => {
          const cx = padding + (point.x / 100) * innerW;
          const cy = h - padding - (point.y / 100) * innerH;
          const r = Math.max(point.size * 1.5, 8);
          const isYumobile = point.name === '유모바일';

          return (
            <g key={point.name}>
              {/* Glow for Yumobile */}
              {isYumobile && (
                <circle cx={cx} cy={cy} r={r + 6} fill={`${point.color}20`} className="animate-pulse-slow" />
              )}
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill={`${point.color}30`}
                stroke={point.color}
                strokeWidth={isYumobile ? 2 : 1}
              />
              <circle cx={cx} cy={cy} r={3} fill={point.color} />
              <text
                x={cx}
                y={cy - r - 5}
                textAnchor="middle"
                fontSize="9"
                fontWeight={isYumobile ? '700' : '500'}
                fill={point.color}
                fontFamily="var(--font-sans)"
              >
                {point.name}
              </text>
            </g>
          );
        })}

        {/* Ideal zone */}
        <rect x={padding + innerW * 0.55} y={padding} width={innerW * 0.35} height={innerH * 0.4}
          fill="rgba(46,232,165,0.04)" stroke="rgba(46,232,165,0.15)" strokeDasharray="4 2" rx="4" />
        <text x={padding + innerW * 0.725} y={padding + 15} textAnchor="middle"
          fontSize="8" fill="#2EE8A5" fontFamily="var(--font-sans)" opacity="0.6">
          이상적 포지션
        </text>
      </svg>
    </div>
  );
}

/** Radar-like appeal comparison using stacked bars */
function AppealRadarTable() {
  const compNames = ['유모바일', '헬로모바일', 'SK 7모바일', 'KT 엠모바일', '리브엠'] as const;

  return (
    <div className="space-y-2.5">
      {appealComparison.map((row) => (
        <div key={row.category} className="space-y-1">
          <div className="text-[11px] text-text-2 font-medium">{row.category}</div>
          <div className="flex items-center gap-1.5">
            {compNames.map((name) => {
              const val = row[name as keyof typeof row] as number;
              const color = COMPETITOR_COLORS[name] ?? '#6B809C';
              const isYumobile = name === '유모바일';
              return (
                <div key={name} className="flex-1">
                  <div className="h-3 rounded-sm bg-border overflow-hidden relative">
                    <div
                      className="h-full rounded-sm transition-all duration-700"
                      style={{
                        width: `${val * 10}%`,
                        backgroundColor: color,
                        opacity: isYumobile ? 1 : 0.6,
                        boxShadow: isYumobile ? `0 0 6px ${color}40` : undefined,
                      }}
                    />
                  </div>
                  <div className="text-[8px] text-text-4 mt-0.5 text-center font-mono-data">{val}</div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
      {/* Legend */}
      <div className="flex items-center gap-3 pt-2 border-t border-border/50">
        {compNames.map((name) => (
          <div key={name} className="flex items-center gap-1">
            <div className="h-2 w-2 rounded-full" style={{ backgroundColor: COMPETITOR_COLORS[name] }} />
            <span className={cn('text-[9px]', name === '유모바일' ? 'text-text-1 font-semibold' : 'text-text-4')}>
              {name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────
   Main Page
   ──────────────────────────────────────────── */

export default function CompetitionPage() {
  const [creativeFilter, setCreativeFilter] = useState<'all' | 'new' | 'active' | 'stopped'>('all');

  const filteredCreatives = competitorCreatives.filter(
    (c) => creativeFilter === 'all' || c.status === creativeFilter
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-bold text-text-1">경쟁사 분석</h1>
        <p className="text-[12px] text-text-3 mt-1">SA 점유율 트렌드, 경쟁 키워드 포지션, 크리에이티브 및 시장 동향 모니터링</p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-4 gap-4">
        {competitionKpis.map((kpi) => (
          <KpiCard key={kpi.label} data={kpi} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-12 gap-4">
        {/* SA Share Trend -- 8 cols */}
        <div className="col-span-8">
          <SectionWrapper
            title="SA 점유율 트렌드"
            subtitle="최근 8주 검색광고 노출 점유율 추이"
          >
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={marketShareTrend} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a2240" />
                <XAxis
                  dataKey="week"
                  tick={{ fill: '#6B809C', fontSize: 11 }}
                  axisLine={{ stroke: '#1a2240' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#6B809C', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${v}%`}
                  domain={[6, 28]}
                />
                <Tooltip
                  contentStyle={{
                    background: '#0f1526',
                    border: '1px solid #1a2240',
                    borderRadius: 8,
                    fontSize: 12,
                    color: '#EEF2F9',
                  }}
                  formatter={(value: number, name: string) => [
                    `${value.toFixed(1)}%`,
                    name,
                  ]}
                />
                <Legend
                  wrapperStyle={{ fontSize: 11, color: '#97A8C0', paddingTop: 8 }}
                />
                {Object.entries(COMPETITOR_COLORS)
                  .filter(([name]) => name !== '기타')
                  .map(([name, color]) => (
                    <Line
                      key={name}
                      type="monotone"
                      dataKey={name}
                      stroke={color}
                      strokeWidth={name === '유모바일' ? 2.5 : 1.5}
                      dot={false}
                      activeDot={{ r: 4, fill: color }}
                    />
                  ))}
              </LineChart>
            </ResponsiveContainer>
          </SectionWrapper>
        </div>

        {/* Competitor Budget -- 4 cols */}
        <div className="col-span-4">
          <SectionWrapper
            title="경쟁사 예상 광고비"
            subtitle="월 SA 집행 추정액"
          >
            <div className="space-y-3">
              {competitors.map((comp) => {
                const color = COMPETITOR_COLORS[comp.name] ?? '#6B809C';
                const maxBudget = Math.max(...competitors.map((c) => c.estimatedBudget));
                const pct = (comp.estimatedBudget / maxBudget) * 100;
                return (
                  <div key={comp.name} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] text-text-2">{comp.name}</span>
                      <span className="font-mono-data text-[12px] font-semibold text-text-1">
                        {formatCurrency(comp.estimatedBudget)}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-surface overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${pct}%`, backgroundColor: color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionWrapper>
        </div>
      </div>

      {/* Keyword Position Table */}
      <SectionWrapper
        title="키워드 포지션 비교"
        subtitle="주요 검색 키워드 광고 순위 (낮을수록 상위)"
        action={
          <span className="text-[11px] text-text-4 bg-surface px-2 py-1 rounded-md border border-border">
            {keywordPositions.length}개 키워드
          </span>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 pr-4 text-text-4 font-medium">키워드</th>
                {['유모바일', '헬로모바일', 'SK 7모바일', 'KT 엠모바일'].map((name) => (
                  <th
                    key={name}
                    className="text-center py-2 px-3 text-text-4 font-medium"
                    style={{ color: COMPETITOR_COLORS[name] + 'CC' }}
                  >
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {keywordPositions.map((row) => (
                <tr
                  key={row.keyword}
                  className="border-b border-border/50 hover:bg-surface/50 transition-colors"
                >
                  <td className="py-2.5 pr-4 font-medium text-text-1">{row.keyword}</td>
                  {(['유모바일', '헬로모바일', 'SK 7모바일', 'KT 엠모바일'] as const).map((name) => {
                    const rank = row[name as keyof typeof row] as number;
                    return (
                      <td key={name} className="py-2.5 px-3 text-center">
                        <span className={`font-mono-data text-[13px] ${RANK_COLOR(rank)}`}>
                          {rank}위
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionWrapper>

      {/* ── NEW: 경쟁사 크리에이티브 모니터링 ── */}
      <SectionWrapper
        title="경쟁사 크리에이티브 모니터링"
        subtitle="경쟁사 신규/중단 소재 실시간 추적 및 Winning 포인트 분석"
        action={
          <div className="flex rounded-lg overflow-hidden border border-border">
            {[
              { key: 'all' as const, label: '전체' },
              { key: 'new' as const, label: 'NEW' },
              { key: 'active' as const, label: '운영중' },
              { key: 'stopped' as const, label: '중단' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setCreativeFilter(tab.key)}
                className={cn(
                  'px-3 py-1 text-[10px] font-medium transition-colors',
                  creativeFilter === tab.key
                    ? 'bg-uplus/20 text-uplus'
                    : 'text-text-4 hover:text-text-2'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        }
      >
        <div className="space-y-3">
          {filteredCreatives.map((creative) => {
            const compColor = COMPETITOR_COLORS[creative.competitor] ?? '#6B809C';
            const statusCfg = STATUS_CONFIG[creative.status];
            const channelColor = CHANNEL_BADGE[creative.channel] ?? '#6B809C';

            return (
              <div
                key={creative.id}
                className="rounded-xl border border-border p-4 hover:border-border-lit transition-all"
                style={{ backgroundColor: 'var(--color-surface)' }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    {/* Top badges */}
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className="text-[10px] font-semibold rounded-full px-2 py-0.5"
                        style={{ color: compColor, backgroundColor: `${compColor}18` }}
                      >
                        {creative.competitor}
                      </span>
                      <span
                        className="text-[9px] font-bold rounded px-1.5 py-0.5"
                        style={{ color: channelColor, backgroundColor: `${channelColor}15` }}
                      >
                        {creative.channel}
                      </span>
                      <span
                        className="flex items-center gap-1 text-[9px] font-semibold rounded-full px-2 py-0.5"
                        style={{ color: statusCfg.color, backgroundColor: `${statusCfg.color}15` }}
                      >
                        <span className={cn('h-1.5 w-1.5 rounded-full', statusCfg.dot)} />
                        {statusCfg.label}
                      </span>
                      <span className="text-[9px] text-text-4 rounded px-1.5 py-0.5 bg-border">
                        {creative.type}
                      </span>
                    </div>

                    {/* Headline */}
                    <h4 className="text-[13px] font-semibold text-text-1 mb-1">
                      &quot;{creative.headline}&quot;
                    </h4>

                    {/* Appeal point */}
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-[10px] text-text-4">소구 포인트:</span>
                      <span className="text-[10px] font-medium text-warn">{creative.appealPoint}</span>
                    </div>

                    {/* Dates */}
                    <div className="flex items-center gap-3 text-[10px] text-text-4">
                      <span>최초 발견: {creative.firstSeen}</span>
                      <span>최근 확인: {creative.lastSeen}</span>
                      <span>추정 노출: {(creative.estimatedImpressions / 10000).toFixed(0)}만</span>
                    </div>
                  </div>
                </div>

                {/* Winning point hijack */}
                {creative.winningPoint && (
                  <div className="mt-3 rounded-lg p-2.5 flex items-start gap-2"
                    style={{ background: 'rgba(224,64,251,0.04)', border: '1px solid rgba(224,64,251,0.12)' }}>
                    <span className="text-[9px] font-bold text-uplus shrink-0 mt-0.5">COUNTER</span>
                    <span className="text-[10px] text-text-2">{creative.winningPoint}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </SectionWrapper>

      {/* ── NEW: DA/SA 전략 비교 + 소구 포인트 ── */}
      <div className="grid grid-cols-12 gap-4">
        {/* DA/SA 전략 -- 7 cols */}
        <div className="col-span-7">
          <SectionWrapper
            title="경쟁사 DA/SA 전략 비교"
            subtitle="매체별 추정 점유율 및 키워드 중복률"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-[12px]">
                <thead>
                  <tr className="border-b border-border text-text-4 text-left">
                    <th className="pb-3 pr-4 font-medium">경쟁사</th>
                    <th className="pb-3 pr-4 font-medium text-center">SA 점유율</th>
                    <th className="pb-3 pr-4 font-medium text-center">DA 점유율</th>
                    <th className="pb-3 pr-4 font-medium text-right">SA 예산</th>
                    <th className="pb-3 pr-4 font-medium text-right">DA 예산</th>
                    <th className="pb-3 pr-4 font-medium text-center">KW 중복률</th>
                    <th className="pb-3 font-medium">소재 트렌드</th>
                  </tr>
                </thead>
                <tbody>
                  {channelStrategies.map((cs, idx) => (
                    <tr
                      key={cs.competitor}
                      className={cn(
                        'border-b border-border/50 transition-colors hover:bg-surface/50',
                        idx % 2 === 0 ? '' : 'bg-surface/20'
                      )}
                    >
                      <td className="py-2.5 pr-4">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full" style={{ backgroundColor: cs.color }} />
                          <span className="font-medium text-text-1">{cs.competitor}</span>
                        </div>
                      </td>
                      <td className="py-2.5 pr-4 text-center font-mono-data" style={{ color: cs.color }}>
                        {cs.saShare.toFixed(1)}%
                      </td>
                      <td className="py-2.5 pr-4 text-center font-mono-data" style={{ color: cs.color }}>
                        {cs.daShare.toFixed(1)}%
                      </td>
                      <td className="py-2.5 pr-4 text-right font-mono-data text-text-2">
                        {formatCurrency(cs.saBudget)}
                      </td>
                      <td className="py-2.5 pr-4 text-right font-mono-data text-text-2">
                        {formatCurrency(cs.daBudget)}
                      </td>
                      <td className="py-2.5 pr-4">
                        <div className="flex items-center gap-1.5 justify-center">
                          <div className="h-1.5 w-16 rounded-full bg-border overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${cs.keywordOverlap}%`,
                                backgroundColor: cs.keywordOverlap > 60 ? '#FF4757' : cs.keywordOverlap > 40 ? '#FFB020' : '#2EE8A5',
                              }}
                            />
                          </div>
                          <span className="font-mono-data text-[10px] text-text-3">{cs.keywordOverlap}%</span>
                        </div>
                      </td>
                      <td className="py-2.5 text-[10px] text-text-3 max-w-[200px]">{cs.creativeTrend}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Channel distribution summary */}
            <div className="mt-4 grid grid-cols-4 gap-2">
              {channelStrategies.map((cs) => (
                <div key={cs.competitor} className="rounded-lg p-2.5" style={{ background: `${cs.color}06`, border: `1px solid ${cs.color}15` }}>
                  <div className="text-[10px] font-semibold mb-1.5" style={{ color: cs.color }}>{cs.competitor}</div>
                  <div className="flex flex-wrap gap-1">
                    {cs.topChannels.map((ch) => (
                      <span key={ch} className="text-[8px] rounded px-1.5 py-0.5 bg-border text-text-3">
                        {ch}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </SectionWrapper>
        </div>

        {/* 소구 포인트 비교 -- 5 cols */}
        <div className="col-span-5">
          <SectionWrapper
            title="경쟁사별 소구 포인트 비교"
            subtitle="카테고리별 소구 강도 (10점 만점)"
          >
            <AppealRadarTable />
          </SectionWrapper>
        </div>
      </div>

      {/* ── NEW: 유모바일 포지셔닝 ── */}
      <div className="hidden">
        <div>
          <SectionWrapper
            title="MVNO 시장 성장 추이 (제거됨)"
            subtitle=""
          >
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={mvnoGrowth} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <defs>
                  <linearGradient id="mvnoGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a2240" />
                <XAxis
                  dataKey="quarter"
                  tick={{ fill: '#6B809C', fontSize: 10 }}
                  axisLine={{ stroke: '#1a2240' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#6B809C', fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${v}`}
                  domain={[1700, 2500]}
                />
                <Tooltip
                  contentStyle={{
                    background: '#0f1526',
                    border: '1px solid #1a2240',
                    borderRadius: 8,
                    fontSize: 11,
                    color: '#EEF2F9',
                  }}
                  formatter={(value: number) => [`${value.toLocaleString()}만 명`, '가입자']}
                />
                <Area
                  type="monotone"
                  dataKey="totalSubscribers"
                  stroke="#A78BFA"
                  strokeWidth={2}
                  fill="url(#mvnoGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <div className="rounded-lg p-2" style={{ background: 'rgba(167,139,250,0.06)', border: '1px solid rgba(167,139,250,0.15)' }}>
                <div className="font-mono-data text-[16px] font-bold text-[#A78BFA]">2,348만</div>
                <div className="text-[9px] text-text-4">25Q4 기준 총 가입자</div>
              </div>
              <div className="rounded-lg p-2" style={{ background: 'rgba(46,232,165,0.06)', border: '1px solid rgba(46,232,165,0.15)' }}>
                <div className="font-mono-data text-[16px] font-bold text-good">+3.7%</div>
                <div className="text-[9px] text-text-4">전분기 대비 성장률</div>
              </div>
            </div>
          </SectionWrapper>
        </div>

        {/* 사업자별 점유율 추이 -- 7 cols */}
        <div className="col-span-7">
          <SectionWrapper
            title="주요 사업자별 가입자 점유율 추이"
            subtitle="분기별 MVNO 시장 내 점유율 (%)"
          >
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={mvnoMarketShare} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a2240" />
                <XAxis
                  dataKey="quarter"
                  tick={{ fill: '#6B809C', fontSize: 10 }}
                  axisLine={{ stroke: '#1a2240' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#6B809C', fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${v}%`}
                  domain={[4, 18]}
                />
                <Tooltip
                  contentStyle={{
                    background: '#0f1526',
                    border: '1px solid #1a2240',
                    borderRadius: 8,
                    fontSize: 11,
                    color: '#EEF2F9',
                  }}
                  formatter={(value: number, name: string) => [`${value.toFixed(1)}%`, name]}
                />
                <Legend wrapperStyle={{ fontSize: 10, color: '#97A8C0', paddingTop: 8 }} />
                {Object.entries(COMPETITOR_COLORS)
                  .filter(([name]) => name !== '프리티' && name !== '기타')
                  .map(([name, color]) => (
                    <Line
                      key={name}
                      type="monotone"
                      dataKey={name}
                      stroke={color}
                      strokeWidth={name === '유모바일' ? 2.5 : 1.5}
                      dot={name === '유모바일'}
                      activeDot={{ r: 4, fill: color }}
                    />
                  ))}
              </LineChart>
            </ResponsiveContainer>
          </SectionWrapper>
        </div>
      </div>

      {/* ── NEW: 유모바일 포지셔닝 맵 ── */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-5">
          <SectionWrapper
            title="유모바일 포지셔닝 맵"
            subtitle="가격 경쟁력 vs 서비스 품질"
          >
            <PositioningMapChart />
            <div className="mt-3 rounded-lg p-3" style={{ background: 'rgba(224,64,251,0.04)', border: '1px solid rgba(224,64,251,0.12)' }}>
              <div className="text-[10px] font-semibold text-uplus mb-1">유모바일 포지셔닝 분석</div>
              <p className="text-[10px] text-text-3 leading-relaxed">
                유모바일은 <span className="text-text-1 font-medium">가격 경쟁력(72)과 서비스 품질(78)</span>에서 균형 잡힌 포지셔닝을 보입니다.
                헬로모바일 대비 서비스 품질 우위, SK 7모바일 대비 가격 우위를 확보하고 있어 &quot;가성비&quot; 포지션에서 가장 유리한 위치입니다.
              </p>
            </div>
          </SectionWrapper>
        </div>

        <div className="col-span-7 space-y-4">
          {/* Market summary cards */}
          <SectionWrapper title="시장 핵심 지표" subtitle="MVNO 시장 경쟁 요약">
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-border p-3.5" style={{ backgroundColor: 'var(--color-surface)' }}>
                <div className="text-[10px] text-text-4 mb-1">유모바일 시장 점유율</div>
                <div className="font-mono-data text-[22px] font-bold text-uplus">13.1%</div>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-[9px] font-semibold text-good">▲ +4.9%p</span>
                  <span className="text-[9px] text-text-4">2년간</span>
                </div>
                <div className="mt-2 h-1 rounded-full bg-border overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: '13.1%', background: 'linear-gradient(90deg, #E040FB, #E040FB80)' }} />
                </div>
              </div>
              <div className="rounded-xl border border-border p-3.5" style={{ backgroundColor: 'var(--color-surface)' }}>
                <div className="text-[10px] text-text-4 mb-1">헬로모바일과의 격차</div>
                <div className="font-mono-data text-[22px] font-bold text-crit">-3.1%p</div>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-[9px] font-semibold text-good">격차 축소</span>
                  <span className="text-[9px] text-text-4">24Q1 대비 -3.2%p</span>
                </div>
                <div className="mt-2 h-1 rounded-full bg-border overflow-hidden flex">
                  <div className="h-full" style={{ width: '45%', backgroundColor: '#E040FB' }} />
                  <div className="h-full" style={{ width: '55%', backgroundColor: '#FF4757' }} />
                </div>
              </div>
              <div className="rounded-xl border border-border p-3.5" style={{ backgroundColor: 'var(--color-surface)' }}>
                <div className="text-[10px] text-text-4 mb-1">순위 변동</div>
                <div className="font-mono-data text-[22px] font-bold text-warn">4위</div>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-[9px] font-semibold text-good">▲ 1단계 상승</span>
                  <span className="text-[9px] text-text-4">목표: 2위</span>
                </div>
                <div className="mt-2 flex items-center gap-1">
                  {['헬로', '7모', 'KT', '유모'].map((n, i) => (
                    <div key={n} className="flex-1 text-center">
                      <div
                        className={cn('h-4 rounded text-[7px] font-bold flex items-center justify-center', i === 3 ? 'ring-1 ring-uplus' : '')}
                        style={{ backgroundColor: i === 3 ? '#E040FB30' : '#1c254480', color: i === 3 ? '#E040FB' : '#6B809C' }}
                      >
                        {n}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionWrapper>

          {/* AI Insight */}
          <InsightCard
            title="경쟁 전략 인사이트"
            description="유모바일은 2년간 MVNO 시장 점유율 8.2% -> 13.1%로 +4.9%p 성장하며 업계 4위로 도약했습니다. 헬로모바일(16.2%)과의 격차를 3.1%p까지 좁혔으며, SA 점유율에서는 이미 KT 엠모바일을 추월 직전입니다. 헬로모바일의 '가격 혜택' 중심 크리에이티브에 대해 유모바일의 'LG U+ 5G 품질 + 합리적 가격' 이중 소구가 효과적입니다. 리브엠의 초저가 SA 공세(월 9,900원)에 대비한 LTE 엔트리 요금제 확보와, SK 7모바일의 영상 소재 트렌드를 반영한 크리에이티브 다각화를 권장합니다."
            severity="high"
            action="경쟁 대응 전략 수립"
          />
        </div>
      </div>

      {/* Data source disclaimer */}
      <p className="text-[9px] text-text-4 mt-3 font-mono-data">
        * 경쟁사 데이터: 네이버 검색광고 API 예상 노출점유율 + 자체 크롤링 기반 추정치 (2026.03 기준) | MVNO 시장 데이터: MSIT 통계 + 자체 추정 | 크리에이티브 모니터링: 매드업 자체 크롤링 파이프라인
      </p>
    </div>
  );
}
