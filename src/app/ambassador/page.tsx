'use client';

import { useState, useMemo } from 'react';
import KpiCard from '@/components/cards/KpiCard';
import InsightCard from '@/components/cards/InsightCard';
import SectionWrapper from '@/components/shared/SectionWrapper';
import {
  ambassadorKpis,
  ambassadors,
  processSteps,
  scoringWeights,
  channelScoringFormulas,
  aiInsights,
  platformDistribution,
  overallEngagementTrend,
  ambassadorFunnel,
  categoryDistribution,
} from '@/data/ambassador';
import type { AmbassadorProfile, AmbassadorPlatform } from '@/data/ambassador';
import { formatNumber, formatCompact } from '@/lib/utils';
import {
  Inbox,
  Brain,
  Trophy,
  Activity,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  TrendingUp,
  Users,
  Sparkles,
  Target,
  BarChart3,
  Filter,
  Eye,
} from 'lucide-react';

/* ─── Helpers ─── */

const STEP_ICONS: Record<string, React.ReactNode> = {
  inbox: <Inbox size={18} />,
  brain: <Brain size={18} />,
  trophy: <Trophy size={18} />,
  activity: <Activity size={18} />,
  lightbulb: <Lightbulb size={18} />,
};

const PLATFORM_CFG: Record<AmbassadorPlatform, { label: string; color: string; bg: string }> = {
  youtube: { label: 'YouTube', color: '#FF4757', bg: 'bg-red-500/10' },
  instagram: { label: 'Instagram', color: '#EC4899', bg: 'bg-pink-500/10' },
  blog: { label: 'Blog', color: '#60A5FA', bg: 'bg-blue-400/10' },
};

type SortKey = 'score' | 'totalReach' | 'totalConversions' | 'roi' | 'conversionRate';

/* ═══════════════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════════════ */

export default function AmbassadorPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>('score');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [filterPlatform, setFilterPlatform] = useState<AmbassadorPlatform | 'all'>('all');

  const filtered = useMemo(() => {
    let list = [...ambassadors];
    if (filterPlatform !== 'all') list = list.filter((a) => a.platform === filterPlatform);
    list.sort((a, b) => (sortDir === 'desc' ? b[sortKey] - a[sortKey] : a[sortKey] - b[sortKey]));
    return list;
  }, [sortKey, sortDir, filterPlatform]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'));
    else {
      setSortKey(key);
      setSortDir('desc');
    }
  }

  const SortIcon = ({ k }: { k: SortKey }) =>
    sortKey === k ? (
      sortDir === 'desc' ? (
        <ChevronDown size={10} className="inline ml-0.5" />
      ) : (
        <ChevronUp size={10} className="inline ml-0.5" />
      )
    ) : null;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* ──────── Page Header ──────── */}
      <div>
        <div className="flex items-center gap-3 mb-1">
          <h1 className="text-xl font-bold text-text-1">엠버서더 AI 관리 시스템</h1>
          <span
            className="relative flex items-center gap-1 text-[9px] font-medium rounded-full px-2 py-0.5 overflow-hidden"
            style={{
              color: 'rgba(244,143,177,0.85)',
              background: 'rgba(224,64,251,0.06)',
              border: '1px solid rgba(224,64,251,0.15)',
            }}
          >
            <span
              className="pointer-events-none absolute inset-0 rounded-full"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.12) 50%, transparent 100%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 2.5s ease-in-out infinite',
              }}
            />
            <Sparkles size={8} className="relative" />
            <span className="relative">AI-Powered</span>
          </span>
        </div>
        <p className="text-[12px] text-text-3">
          수집 → AI 분석/스코어링 → 선정 → 모니터링 → Next 인사이트 | 5단계 자동화 프로세스
        </p>
      </div>

      {/* ──────── KPI Strip ──────── */}
      <div className="grid grid-cols-4 gap-4">
        {ambassadorKpis.map((kpi) => (
          <KpiCard key={kpi.label} data={kpi} />
        ))}
      </div>

      {/* ══════════════════════════════════════
         SECTION 1: 5-Step Process Pipeline
         ══════════════════════════════════════ */}
      <SectionWrapper
        title="엠버서더 5단계 프로세스 파이프라인"
        subtitle="AI 기반 엠버서더 관리 자동화 워크플로우"
        action={
          <span className="flex items-center gap-1.5 text-[10px] text-good font-medium bg-good/10 px-2.5 py-1 rounded-full border border-good/20">
            <span className="w-1.5 h-1.5 rounded-full bg-good animate-pulse" />
            실시간 처리 중
          </span>
        }
      >
        {/* Pipeline Flow Diagram */}
        <div className="relative">
          <div className="grid grid-cols-5 gap-3">
            {processSteps.map((step, idx) => (
              <div key={step.key} className="relative group">
                {/* Connector arrow */}
                {idx < processSteps.length - 1 && (
                  <div className="absolute top-1/2 -right-3 z-10 transform -translate-y-1/2 hidden sm:block">
                    <ArrowRight size={14} className="text-text-4/40" />
                  </div>
                )}
                <div
                  className="glass-card-elevated rounded-xl p-4 transition-all duration-300 hover:scale-[1.02] cursor-default"
                  style={{
                    borderColor:
                      step.status === 'active'
                        ? `${step.color}55`
                        : step.status === 'complete'
                        ? `${step.color}33`
                        : undefined,
                    boxShadow:
                      step.status === 'active' ? `0 0 20px ${step.color}15` : undefined,
                  }}
                >
                  {/* Step number + icon */}
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className="flex items-center justify-center w-9 h-9 rounded-lg"
                      style={{
                        background: `${step.color}18`,
                        border: `1px solid ${step.color}30`,
                        color: step.color,
                      }}
                    >
                      {STEP_ICONS[step.icon]}
                    </div>
                    <span
                      className="font-mono-data text-[10px] font-bold px-1.5 py-0.5 rounded"
                      style={{
                        color: step.color,
                        background: `${step.color}12`,
                      }}
                    >
                      STEP {step.step}
                    </span>
                  </div>

                  {/* Title */}
                  <p className="text-[13px] font-semibold text-text-1 mb-0.5">{step.title}</p>
                  <p className="text-[9px] text-text-4 font-mono-data mb-2">{step.titleEn}</p>

                  {/* Description */}
                  <p className="text-[11px] text-text-3 leading-snug mb-3 min-h-[32px]">
                    {step.description}
                  </p>

                  {/* Count + Status */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono-data text-[18px] font-bold" style={{ color: step.color }}>
                      {step.count}
                      <span className="text-[10px] text-text-4 font-normal ml-0.5">명</span>
                    </span>
                    <span
                      className="text-[9px] font-medium px-2 py-0.5 rounded-full"
                      style={{
                        color:
                          step.status === 'active'
                            ? '#2EE8A5'
                            : step.status === 'complete'
                            ? '#60A5FA'
                            : '#6B809C',
                        background:
                          step.status === 'active'
                            ? 'rgba(46,232,165,0.1)'
                            : step.status === 'complete'
                            ? 'rgba(96,165,250,0.1)'
                            : 'rgba(107,128,156,0.1)',
                        border: `1px solid ${
                          step.status === 'active'
                            ? 'rgba(46,232,165,0.2)'
                            : step.status === 'complete'
                            ? 'rgba(96,165,250,0.2)'
                            : 'rgba(107,128,156,0.2)'
                        }`,
                      }}
                    >
                      {step.status === 'active' ? '진행중' : step.status === 'complete' ? '완료' : '대기'}
                    </span>
                  </div>

                  {/* Progress bar at bottom */}
                  <div className="mt-3 h-1 rounded-full bg-surface overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{
                        width:
                          step.status === 'complete'
                            ? '100%'
                            : step.status === 'active'
                            ? '60%'
                            : '15%',
                        backgroundColor: step.color,
                        opacity: step.status === 'pending' ? 0.3 : 0.8,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Process detail strip */}
          <div className="mt-4 grid grid-cols-5 gap-3">
            {processSteps.map((step) => (
              <div
                key={`detail-${step.key}`}
                className="text-[10px] text-text-4 leading-snug px-2 py-2 rounded-lg bg-surface/50"
              >
                {step.detail}
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ══════════════════════════════════════
         SECTION 2: AI Scoring System
         ══════════════════════════════════════ */}
      <div className="grid grid-cols-12 gap-4">
        {/* Channel Scoring — 5 cols */}
        <div className="col-span-5">
          <SectionWrapper
            title="채널별 AI 스코어링 기준"
            subtitle="크롤링 기반 인게이지먼트 자동 분석"
          >
            <div className="space-y-4">
              {channelScoringFormulas.map((ch) => (
                <div key={ch.platform} className="glass-card-elevated rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: ch.color }}
                    />
                    <span className="text-[12px] font-semibold text-text-1">{ch.platform}</span>
                  </div>
                  <div className="bg-surface rounded-md px-3 py-2 mb-2">
                    <p className="font-mono-data text-[11px] text-text-2">{ch.formula}</p>
                    {'subFormula' in ch && ch.subFormula && (
                      <p className="font-mono-data text-[10px] text-text-4 mt-1">{ch.subFormula}</p>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {ch.metrics.map((m) => (
                      <span
                        key={m}
                        className="text-[9px] px-2 py-0.5 rounded-full font-medium"
                        style={{
                          color: ch.color,
                          background: `${ch.color}12`,
                          border: `1px solid ${ch.color}25`,
                        }}
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </SectionWrapper>
        </div>

        {/* Scoring Weights + Category Distribution — 7 cols */}
        <div className="col-span-7 space-y-4">
          {/* Purpose-based Weights */}
          <SectionWrapper
            title="목적별 가중치 스코어링"
            subtitle="캠페인 목적에 따른 동적 가중치 적용"
          >
            <div className="grid grid-cols-2 gap-4">
              {scoringWeights.map((sw) => (
                <div key={sw.purpose} className="glass-card-elevated rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Target size={14} className="text-text-3" />
                    <span className="text-[12px] font-semibold text-text-1">{sw.purpose}</span>
                  </div>
                  <div className="space-y-2.5">
                    {sw.weights.map((w) => (
                      <div key={w.label} className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] text-text-2">{w.label}</span>
                          <span
                            className="font-mono-data text-[12px] font-bold"
                            style={{ color: w.color }}
                          >
                            {w.weight}%
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-surface overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-700"
                            style={{ width: `${w.weight}%`, backgroundColor: w.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </SectionWrapper>

          {/* AI Labeling / Category */}
          <SectionWrapper
            title="AI 라벨링 카테고리 분포"
            subtitle="크롤링 → 계정 분석 → 자동 카테고리 분류"
          >
            <div className="flex items-end gap-2 h-32">
              {categoryDistribution.map((cat) => {
                const maxCount = Math.max(...categoryDistribution.map((c) => c.count));
                const pct = (cat.count / maxCount) * 100;
                return (
                  <div key={cat.category} className="flex-1 flex flex-col items-center gap-1.5">
                    <span className="font-mono-data text-[11px] font-bold" style={{ color: cat.color }}>
                      {cat.count}
                    </span>
                    <div className="w-full rounded-t-md relative overflow-hidden" style={{ height: `${pct}%`, minHeight: '12px' }}>
                      <div
                        className="absolute inset-0 rounded-t-md"
                        style={{
                          backgroundColor: cat.color,
                          opacity: 0.25,
                        }}
                      />
                      <div
                        className="absolute bottom-0 left-0 right-0 h-1/2 rounded-t-md"
                        style={{
                          background: `linear-gradient(to top, ${cat.color}60, transparent)`,
                        }}
                      />
                    </div>
                    <span className="text-[9px] text-text-4 text-center leading-tight whitespace-nowrap">
                      {cat.category}
                    </span>
                  </div>
                );
              })}
            </div>
          </SectionWrapper>
        </div>
      </div>

      {/* ══════════════════════════════════════
         SECTION 3: Platform Distribution + Engagement Trends
         ══════════════════════════════════════ */}
      <div className="grid grid-cols-12 gap-4">
        {/* Platform Distribution — 4 cols */}
        <div className="col-span-4">
          <SectionWrapper title="플랫폼별 분포" subtitle="채널 구성 현황">
            <div className="space-y-4">
              {/* Donut Chart SVG */}
              <div className="flex justify-center">
                <svg width="140" height="140" viewBox="0 0 140 140">
                  {(() => {
                    const total = platformDistribution.reduce((s, p) => s + p.count, 0);
                    let cumAngle = -90;
                    return platformDistribution.map((p) => {
                      const angle = (p.count / total) * 360;
                      const startAngle = cumAngle;
                      cumAngle += angle;
                      const startRad = (startAngle * Math.PI) / 180;
                      const endRad = ((startAngle + angle) * Math.PI) / 180;
                      const r = 56;
                      const cx = 70,
                        cy = 70;
                      const x1 = cx + r * Math.cos(startRad);
                      const y1 = cy + r * Math.sin(startRad);
                      const x2 = cx + r * Math.cos(endRad);
                      const y2 = cy + r * Math.sin(endRad);
                      const largeArc = angle > 180 ? 1 : 0;
                      const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
                      return (
                        <path
                          key={p.platform}
                          d={d}
                          fill={p.color}
                          opacity={0.8}
                          stroke="rgba(15,21,38,0.9)"
                          strokeWidth="2"
                        />
                      );
                    });
                  })()}
                  <circle cx="70" cy="70" r="32" fill="rgba(15,21,38,0.95)" />
                  <text
                    x="70"
                    y="66"
                    textAnchor="middle"
                    fill="#EEF2F9"
                    fontSize="18"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                  >
                    {platformDistribution.reduce((s, p) => s + p.count, 0)}
                  </text>
                  <text
                    x="70"
                    y="82"
                    textAnchor="middle"
                    fill="#6E8199"
                    fontSize="9"
                  >
                    전체 엠버서더
                  </text>
                </svg>
              </div>

              {/* Legend */}
              <div className="space-y-2">
                {platformDistribution.map((p) => (
                  <div key={p.platform} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-sm"
                        style={{ backgroundColor: p.color }}
                      />
                      <span className="text-[11px] text-text-2">{p.platform}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono-data text-[12px] font-bold text-text-1">
                        {p.count}명
                      </span>
                      <span className="font-mono-data text-[10px] text-text-4">{p.percentage}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SectionWrapper>
        </div>

        {/* Engagement Trend — 8 cols */}
        <div className="col-span-8">
          <SectionWrapper
            title="월별 인게이지먼트 트렌드"
            subtitle="채널별 참여율 추이 (최근 6개월)"
            action={
              <div className="flex items-center gap-3">
                {[
                  { label: 'YouTube', color: '#FF4757' },
                  { label: 'Instagram', color: '#EC4899' },
                  { label: 'Blog', color: '#60A5FA' },
                ].map((c) => (
                  <span key={c.label} className="flex items-center gap-1 text-[9px] text-text-4">
                    <span className="w-2 h-0.5 rounded-full" style={{ backgroundColor: c.color }} />
                    {c.label}
                  </span>
                ))}
              </div>
            }
          >
            <div className="h-48 mt-2">
              <EngagementChart data={overallEngagementTrend} />
            </div>
          </SectionWrapper>
        </div>
      </div>

      {/* ══════════════════════════════════════
         SECTION 4: Conversion Funnel
         ══════════════════════════════════════ */}
      <SectionWrapper
        title="엠버서더 전환 퍼널"
        subtitle="콘텐츠 노출 → 가입 전환 전체 경로"
      >
        <div className="flex items-center gap-2">
          {ambassadorFunnel.map((stage, idx) => {
            const maxVal = ambassadorFunnel[0].value;
            const widthPct = Math.max(20, (stage.value / maxVal) * 100);
            const dropRate =
              idx > 0
                ? (
                    ((ambassadorFunnel[idx - 1].value - stage.value) /
                      ambassadorFunnel[idx - 1].value) *
                    100
                  ).toFixed(1)
                : null;
            return (
              <div key={stage.stage} className="flex items-center flex-1 gap-2">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] font-medium text-text-2">{stage.stage}</span>
                    <span className="font-mono-data text-[12px] font-bold" style={{ color: stage.color }}>
                      {formatCompact(stage.value)}
                    </span>
                  </div>
                  <div
                    className="rounded-lg overflow-hidden transition-all duration-700"
                    style={{ height: '28px', width: `${widthPct}%` }}
                  >
                    <div
                      className="h-full rounded-lg relative"
                      style={{ backgroundColor: `${stage.color}30` }}
                    >
                      <div
                        className="absolute inset-0 rounded-lg"
                        style={{
                          background: `linear-gradient(90deg, ${stage.color}50, ${stage.color}20)`,
                        }}
                      />
                    </div>
                  </div>
                  {dropRate && (
                    <span className="text-[9px] text-crit/70 font-mono-data mt-1 block">
                      -{dropRate}% 이탈
                    </span>
                  )}
                </div>
                {idx < ambassadorFunnel.length - 1 && (
                  <ArrowRight size={12} className="text-text-4/30 flex-shrink-0" />
                )}
              </div>
            );
          })}
        </div>
      </SectionWrapper>

      {/* ══════════════════════════════════════
         SECTION 5: Ambassador Ranking Table
         ══════════════════════════════════════ */}
      <SectionWrapper
        title="엠버서더 랭킹 & AI 스코어보드"
        subtitle="AI 스코어 기반 종합 랭킹"
        action={
          <div className="flex items-center gap-2">
            <Filter size={12} className="text-text-4" />
            <select
              value={filterPlatform}
              onChange={(e) => setFilterPlatform(e.target.value as AmbassadorPlatform | 'all')}
              className="bg-surface border border-border rounded-md px-2 py-1 text-[11px] text-text-2 outline-none focus:border-border-lit"
            >
              <option value="all">전체 플랫폼</option>
              <option value="youtube">YouTube</option>
              <option value="instagram">Instagram</option>
              <option value="blog">Blog</option>
            </select>
            <span className="text-[11px] text-text-4 bg-surface px-2 py-1 rounded-md border border-border">
              {filtered.length}명
            </span>
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 pr-3 text-text-4 font-medium w-6">#</th>
                <th className="text-left py-2 pr-3 text-text-4 font-medium">엠버서더</th>
                <th className="text-left py-2 pr-3 text-text-4 font-medium">플랫폼</th>
                <th className="text-left py-2 pr-3 text-text-4 font-medium">AI 라벨</th>
                <th className="text-left py-2 pr-3 text-text-4 font-medium">기수</th>
                <th className="text-left py-2 pr-3 text-text-4 font-medium">단계</th>
                <th
                  className="text-right py-2 pr-3 text-text-4 font-medium cursor-pointer hover:text-text-2 transition-colors"
                  onClick={() => toggleSort('score')}
                >
                  AI 스코어
                  <SortIcon k="score" />
                </th>
                <th
                  className="text-right py-2 pr-3 text-text-4 font-medium cursor-pointer hover:text-text-2 transition-colors"
                  onClick={() => toggleSort('totalReach')}
                >
                  도달
                  <SortIcon k="totalReach" />
                </th>
                <th
                  className="text-right py-2 pr-3 text-text-4 font-medium cursor-pointer hover:text-text-2 transition-colors"
                  onClick={() => toggleSort('totalConversions')}
                >
                  전환
                  <SortIcon k="totalConversions" />
                </th>
                <th
                  className="text-right py-2 pr-3 text-text-4 font-medium cursor-pointer hover:text-text-2 transition-colors"
                  onClick={() => toggleSort('conversionRate')}
                >
                  전환율
                  <SortIcon k="conversionRate" />
                </th>
                <th
                  className="text-right py-2 text-text-4 font-medium cursor-pointer hover:text-text-2 transition-colors"
                  onClick={() => toggleSort('roi')}
                >
                  ROI
                  <SortIcon k="roi" />
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((amb, idx) => {
                const platform = PLATFORM_CFG[amb.platform];
                const isExpanded = expandedId === amb.id;
                return (
                  <TableRow
                    key={amb.id}
                    amb={amb}
                    idx={idx}
                    platform={platform}
                    isExpanded={isExpanded}
                    onToggle={() => setExpandedId(isExpanded ? null : amb.id)}
                  />
                );
              })}
            </tbody>
          </table>
        </div>
      </SectionWrapper>

      {/* ══════════════════════════════════════
         SECTION 6: Performance Monitoring (Top Ambassadors)
         ══════════════════════════════════════ */}
      <SectionWrapper
        title="성과 모니터링 대시보드"
        subtitle="상위 엠버서더 월별 성과 추이"
        action={
          <span className="flex items-center gap-1 text-[10px] text-text-4">
            <Eye size={10} />
            최근 6개월
          </span>
        }
      >
        <div className="grid grid-cols-3 gap-4">
          {ambassadors
            .filter((a) => a.status === '모니터링')
            .sort((a, b) => b.score - a.score)
            .slice(0, 6)
            .map((amb) => (
              <MonitoringCard key={amb.id} amb={amb} />
            ))}
        </div>
      </SectionWrapper>

      {/* ══════════════════════════════════════
         SECTION 7: AI Insights Panel
         ══════════════════════════════════════ */}
      <SectionWrapper
        title="AI Next 인사이트"
        subtitle="다음 기수 선정 인사이트 + 콘텐츠 가이드라인"
        action={
          <span
            className="relative flex items-center gap-1 text-[9px] font-medium rounded-full px-2 py-0.5 overflow-hidden"
            style={{
              color: 'rgba(244,143,177,0.85)',
              background: 'rgba(224,64,251,0.06)',
              border: '1px solid rgba(224,64,251,0.15)',
            }}
          >
            <span
              className="pointer-events-none absolute inset-0 rounded-full"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.12) 50%, transparent 100%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 2.5s ease-in-out infinite',
              }}
            />
            <Sparkles size={8} className="relative" />
            <span className="relative">AI 생성</span>
          </span>
        }
      >
        <div className="grid grid-cols-1 gap-3">
          {aiInsights.map((insight) => (
            <AiInsightRow key={insight.id} insight={insight} />
          ))}
        </div>
      </SectionWrapper>

      {/* ──────── Bottom AI Insight ──────── */}
      <InsightCard
        title="엠버서더 프로세스 종합 인사이트"
        description="5단계 자동화 프로세스 도입으로 기존 수동 선정 대비 운영 효율이 68% 향상되었습니다. 3기 엠버서더의 평균 AI 스코어 78.4점은 업계 상위 15%에 해당하며, 특히 김지원(@jiwon_tech) 엠버서더의 YouTube 콘텐츠가 전환당비용(CPA) 14,620원으로 퍼포먼스 마케팅 대비 42% 효율적입니다. 4기 선정 시 테크+금융 카테고리 조합의 블로그 엠버서더를 추가하면 SEO 유입 기반 장기 전환율을 20% 이상 개선할 수 있을 것으로 예측됩니다."
        severity="high"
        action="4기 엠버서더 선정 전략 보기"
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   SUB-COMPONENTS
   ═══════════════════════════════════════════════════════════ */

/* ─── Table Row (expandable) ─── */
function TableRow({
  amb,
  idx,
  platform,
  isExpanded,
  onToggle,
}: {
  amb: AmbassadorProfile;
  idx: number;
  platform: { label: string; color: string; bg: string };
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const statusColors: Record<string, { text: string; bg: string; dot: string }> = {
    수집: { text: 'text-blue-400', bg: 'bg-blue-400/10', dot: 'bg-blue-400' },
    'AI 분석': { text: 'text-purple-400', bg: 'bg-purple-400/10', dot: 'bg-purple-400' },
    선정: { text: 'text-warn', bg: 'bg-warn/10', dot: 'bg-warn' },
    모니터링: { text: 'text-good', bg: 'bg-good/10', dot: 'bg-good' },
    'Next 인사이트': { text: 'text-pink-400', bg: 'bg-pink-400/10', dot: 'bg-pink-400' },
  };

  const sc = statusColors[amb.status] || statusColors['수집'];

  return (
    <>
      <tr
        className="border-b border-border/50 hover:bg-surface/50 transition-colors cursor-pointer"
        onClick={onToggle}
      >
        <td className="py-2.5 pr-3">
          <span
            className={`font-mono-data font-bold text-[11px] ${
              idx === 0
                ? 'text-warn'
                : idx === 1
                ? 'text-neutral'
                : idx === 2
                ? 'text-[#CD7F32]'
                : 'text-text-4'
            }`}
          >
            {idx + 1}
          </span>
        </td>
        <td className="py-2.5 pr-3">
          <div className="flex items-center gap-2">
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
              style={{ backgroundColor: amb.profileImage }}
            >
              {amb.name[0]}
            </div>
            <div>
              <span className="font-medium text-text-1 block leading-tight">{amb.name}</span>
              <span className="text-[9px] text-text-4 font-mono-data">{amb.handle}</span>
            </div>
          </div>
        </td>
        <td className="py-2.5 pr-3">
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${platform.bg}`}
            style={{ color: platform.color }}
          >
            {platform.label}
          </span>
        </td>
        <td className="py-2.5 pr-3">
          <div className="flex flex-wrap gap-1">
            {amb.aiLabels.slice(0, 2).map((label) => (
              <span
                key={label}
                className="text-[9px] px-1.5 py-0.5 rounded-full bg-surface text-text-3 border border-border"
              >
                {label}
              </span>
            ))}
          </div>
        </td>
        <td className="py-2.5 pr-3">
          <span className="font-mono-data text-[11px] text-text-2">{amb.cohort}기</span>
        </td>
        <td className="py-2.5 pr-3">
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${sc.bg} ${sc.text}`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${sc.dot} ${
                amb.status === '모니터링' ? 'animate-pulse' : ''
              }`}
            />
            {amb.status}
          </span>
        </td>
        <td className="py-2.5 pr-3 text-right">
          <ScoreBadge score={amb.score} />
        </td>
        <td className="py-2.5 pr-3 text-right font-mono-data text-text-2">
          {formatCompact(amb.totalReach)}
        </td>
        <td className="py-2.5 pr-3 text-right font-mono-data text-text-1 font-semibold">
          {formatNumber(amb.totalConversions)}
        </td>
        <td className="py-2.5 pr-3 text-right font-mono-data text-text-2">
          {amb.conversionRate.toFixed(1)}%
        </td>
        <td className="py-2.5 text-right font-mono-data font-bold text-good">
          {amb.roi}%
        </td>
      </tr>
      {/* Expanded Detail */}
      {isExpanded && (
        <tr>
          <td colSpan={11} className="py-0">
            <ExpandedDetail amb={amb} />
          </td>
        </tr>
      )}
    </>
  );
}

/* ─── Score Badge ─── */
function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 90
      ? '#2EE8A5'
      : score >= 80
      ? '#60A5FA'
      : score >= 70
      ? '#FFB020'
      : '#FF4757';
  return (
    <span
      className="font-mono-data text-[13px] font-bold px-2 py-0.5 rounded-md"
      style={{
        color,
        background: `${color}12`,
        border: `1px solid ${color}25`,
      }}
    >
      {score.toFixed(1)}
    </span>
  );
}

/* ─── Expanded Detail Row ─── */
function ExpandedDetail({ amb }: { amb: AmbassadorProfile }) {
  const dims = ['followers', 'engagement', 'contentQuality', 'brandFit', 'conversion'] as const;
  const dimLabels: Record<(typeof dims)[number], string> = {
    followers: '팔로워',
    engagement: '참여도',
    contentQuality: '콘텐츠',
    brandFit: '브랜드 적합',
    conversion: '전환',
  };

  return (
    <div className="bg-surface/30 border-t border-border/30 px-6 py-4 animate-fade-in">
      <div className="grid grid-cols-12 gap-6">
        {/* Radar Chart (SVG) */}
        <div className="col-span-3">
          <p className="text-[11px] text-text-3 font-medium mb-3">AI 스코어 상세</p>
          <div className="flex justify-center">
            <RadarChart breakdown={amb.scoreBreakdown} dims={dims} dimLabels={dimLabels} />
          </div>
        </div>

        {/* Channel Metrics */}
        <div className="col-span-4">
          <p className="text-[11px] text-text-3 font-medium mb-3">채널 메트릭스</p>
          <div className="space-y-2">
            {amb.channelMetrics.youtube && (
              <MetricRow label="구독자" value={formatCompact(amb.channelMetrics.youtube.subscribers)} color="#FF4757" />
            )}
            {amb.channelMetrics.youtube && (
              <MetricRow label="최근 좋아요" value={formatCompact(amb.channelMetrics.youtube.recentLikes)} color="#FF4757" />
            )}
            {amb.channelMetrics.youtube && (
              <MetricRow label="최근 댓글" value={formatCompact(amb.channelMetrics.youtube.recentComments)} color="#FF4757" />
            )}
            {amb.channelMetrics.instagram && (
              <MetricRow label="팔로워" value={formatCompact(amb.channelMetrics.instagram.followers)} color="#EC4899" />
            )}
            {amb.channelMetrics.instagram && (
              <MetricRow label="참여율(ER)" value={`${amb.channelMetrics.instagram.er}%`} color="#EC4899" />
            )}
            {amb.channelMetrics.instagram && (
              <MetricRow label="저장" value={formatCompact(amb.channelMetrics.instagram.saves)} color="#EC4899" />
            )}
            {amb.channelMetrics.blog && (
              <MetricRow label="방문자" value={formatCompact(amb.channelMetrics.blog.visitors)} color="#60A5FA" />
            )}
            {amb.channelMetrics.blog && (
              <MetricRow label="댓글" value={formatCompact(amb.channelMetrics.blog.comments)} color="#60A5FA" />
            )}
            {amb.channelMetrics.blog && (
              <MetricRow label="평균 체류시간" value={`${amb.channelMetrics.blog.avgVisitDuration}분`} color="#60A5FA" />
            )}
          </div>
        </div>

        {/* Recent Content */}
        <div className="col-span-5">
          <p className="text-[11px] text-text-3 font-medium mb-3">최근 콘텐츠</p>
          <div className="space-y-2">
            {amb.recentContent.map((c, i) => (
              <div key={i} className="flex items-center justify-between py-1.5 border-b border-border/30 last:border-0">
                <div className="flex-1 min-w-0 mr-3">
                  <p className="text-[11px] text-text-1 truncate">{c.title}</p>
                  <p className="text-[9px] text-text-4 font-mono-data">{c.date}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="text-[10px] text-text-3">
                    <Users size={9} className="inline mr-0.5" />
                    {formatCompact(c.reach)}
                  </span>
                  <span className="text-[10px] text-good font-mono-data">
                    <TrendingUp size={9} className="inline mr-0.5" />
                    {c.engagement}%
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* AI Labels */}
          <div className="mt-3">
            <p className="text-[10px] text-text-4 mb-1.5">AI 라벨</p>
            <div className="flex flex-wrap gap-1.5">
              {amb.aiLabels.map((label) => (
                <span
                  key={label}
                  className="text-[9px] px-2 py-0.5 rounded-full font-medium"
                  style={{
                    color: '#E040FB',
                    background: 'rgba(224,64,251,0.08)',
                    border: '1px solid rgba(224,64,251,0.2)',
                  }}
                >
                  {label}
                </span>
              ))}
              {amb.category.map((cat) => (
                <span
                  key={cat}
                  className="text-[9px] px-2 py-0.5 rounded-full font-medium text-text-3 bg-surface border border-border"
                >
                  #{cat}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Radar Chart ─── */
function RadarChart({
  breakdown,
  dims,
  dimLabels,
}: {
  breakdown: AmbassadorProfile['scoreBreakdown'];
  dims: readonly ('followers' | 'engagement' | 'contentQuality' | 'brandFit' | 'conversion')[];
  dimLabels: Record<string, string>;
}) {
  const size = 140;
  const cx = size / 2;
  const cy = size / 2;
  const r = 52;
  const levels = 5;
  const angleStep = (2 * Math.PI) / dims.length;

  function getPoint(dimIdx: number, value: number) {
    const angle = angleStep * dimIdx - Math.PI / 2;
    const dist = (value / 100) * r;
    return { x: cx + dist * Math.cos(angle), y: cy + dist * Math.sin(angle) };
  }

  return (
    <svg width={size} height={size}>
      {/* Grid */}
      {Array.from({ length: levels }).map((_, lvl) => {
        const lr = ((lvl + 1) / levels) * r;
        const pts = dims
          .map((_, i) => {
            const angle = angleStep * i - Math.PI / 2;
            return `${cx + lr * Math.cos(angle)},${cy + lr * Math.sin(angle)}`;
          })
          .join(' ');
        return (
          <polygon
            key={lvl}
            points={pts}
            fill="none"
            stroke="rgba(28,37,68,0.6)"
            strokeWidth="0.5"
          />
        );
      })}
      {/* Axes */}
      {dims.map((_, i) => {
        const angle = angleStep * i - Math.PI / 2;
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={cx + r * Math.cos(angle)}
            y2={cy + r * Math.sin(angle)}
            stroke="rgba(28,37,68,0.4)"
            strokeWidth="0.5"
          />
        );
      })}
      {/* Data polygon */}
      <polygon
        points={dims.map((d, i) => {
          const p = getPoint(i, breakdown[d]);
          return `${p.x},${p.y}`;
        }).join(' ')}
        fill="rgba(224,64,251,0.12)"
        stroke="#E040FB"
        strokeWidth="1.5"
      />
      {/* Data points + labels */}
      {dims.map((d, i) => {
        const p = getPoint(i, breakdown[d]);
        const labelP = getPoint(i, 115);
        return (
          <g key={d}>
            <circle cx={p.x} cy={p.y} r="2.5" fill="#E040FB" />
            <text
              x={labelP.x}
              y={labelP.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#8EA3BF"
              fontSize="8"
            >
              {dimLabels[d]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ─── Metric Row ─── */
function MetricRow({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="flex items-center justify-between py-1 border-b border-border/20 last:border-0">
      <span className="text-[10px] text-text-3">{label}</span>
      <span className="font-mono-data text-[11px] font-semibold" style={{ color }}>
        {value}
      </span>
    </div>
  );
}

/* ─── Monitoring Card ─── */
function MonitoringCard({ amb }: { amb: AmbassadorProfile }) {
  const platform = PLATFORM_CFG[amb.platform];
  const trend = amb.monthlyTrend;
  const lastMonth = trend[trend.length - 1];
  const prevMonth = trend[trend.length - 2];
  const engDelta = lastMonth && prevMonth ? ((lastMonth.engagement - prevMonth.engagement) / prevMonth.engagement * 100).toFixed(1) : '0';
  const convDelta = lastMonth && prevMonth ? ((lastMonth.conversions - prevMonth.conversions) / prevMonth.conversions * 100).toFixed(1) : '0';

  return (
    <div className="glass-card-elevated rounded-lg p-4 hover:border-border-lit transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
            style={{ backgroundColor: amb.profileImage }}
          >
            {amb.name[0]}
          </div>
          <div>
            <span className="text-[12px] font-semibold text-text-1 block leading-tight">{amb.name}</span>
            <span className="text-[9px] text-text-4 font-mono-data">{amb.handle}</span>
          </div>
        </div>
        <ScoreBadge score={amb.score} />
      </div>

      {/* Mini trend chart */}
      <div className="h-12 mb-3">
        <MiniTrendChart data={trend} color={platform.color} />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2">
        <div>
          <p className="text-[9px] text-text-4">참여율</p>
          <p className="font-mono-data text-[12px] font-bold text-text-1">
            {lastMonth?.engagement}%
          </p>
          <p className={`text-[9px] font-mono-data ${Number(engDelta) >= 0 ? 'text-good' : 'text-crit'}`}>
            {Number(engDelta) >= 0 ? '+' : ''}{engDelta}%
          </p>
        </div>
        <div>
          <p className="text-[9px] text-text-4">전환</p>
          <p className="font-mono-data text-[12px] font-bold text-text-1">
            {lastMonth?.conversions}
          </p>
          <p className={`text-[9px] font-mono-data ${Number(convDelta) >= 0 ? 'text-good' : 'text-crit'}`}>
            {Number(convDelta) >= 0 ? '+' : ''}{convDelta}%
          </p>
        </div>
        <div>
          <p className="text-[9px] text-text-4">ROI</p>
          <p className="font-mono-data text-[12px] font-bold text-good">{amb.roi}%</p>
          <p className="text-[9px] font-mono-data text-text-4">
            <span
              className="px-1 py-0 rounded text-[8px] font-semibold"
              style={{ color: platform.color, background: `${platform.color}15` }}
            >
              {platform.label}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─── Mini Trend Chart ─── */
function MiniTrendChart({
  data,
  color,
}: {
  data: AmbassadorProfile['monthlyTrend'];
  color: string;
}) {
  const values = data.map((d) => d.conversions);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  const h = 48;
  const w = 200;
  const padding = 4;

  const points = values
    .map((v, i) => {
      const x = padding + (i / (values.length - 1)) * (w - padding * 2);
      const y = padding + (1 - (v - min) / range) * (h - padding * 2);
      return `${x},${y}`;
    })
    .join(' ');

  const areaPoints = `${padding},${h - padding} ${points} ${w - padding},${h - padding}`;

  return (
    <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`grad-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={areaPoints} fill={`url(#grad-${color.replace('#', '')})`} />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ─── Engagement Chart (larger, for the trend section) ─── */
function EngagementChart({
  data,
}: {
  data: typeof overallEngagementTrend;
}) {
  const channels: { key: 'youtube' | 'instagram' | 'blog'; color: string }[] = [
    { key: 'youtube', color: '#FF4757' },
    { key: 'instagram', color: '#EC4899' },
    { key: 'blog', color: '#60A5FA' },
  ];

  const allValues = data.flatMap((d) => [d.youtube, d.instagram, d.blog]);
  const maxVal = Math.max(...allValues);
  const minVal = Math.min(...allValues);
  const range = maxVal - minVal || 1;

  const w = 600;
  const h = 180;
  const padL = 36;
  const padR = 12;
  const padT = 8;
  const padB = 28;
  const chartW = w - padL - padR;
  const chartH = h - padT - padB;

  function getX(i: number) {
    return padL + (i / (data.length - 1)) * chartW;
  }
  function getY(v: number) {
    return padT + (1 - (v - minVal) / range) * chartH;
  }

  // Y-axis labels
  const yTicks = 5;
  const yLabels = Array.from({ length: yTicks + 1 }).map((_, i) => {
    const val = minVal + (range / yTicks) * i;
    return { val, y: getY(val) };
  });

  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid meet">
      {/* Grid lines */}
      {yLabels.map((yl, i) => (
        <g key={i}>
          <line
            x1={padL}
            y1={yl.y}
            x2={w - padR}
            y2={yl.y}
            stroke="rgba(28,37,68,0.4)"
            strokeWidth="0.5"
            strokeDasharray="4,4"
          />
          <text
            x={padL - 6}
            y={yl.y + 3}
            textAnchor="end"
            fill="#6E8199"
            fontSize="9"
            fontFamily="var(--font-mono)"
          >
            {yl.val.toFixed(1)}%
          </text>
        </g>
      ))}

      {/* X-axis labels */}
      {data.map((d, i) => (
        <text
          key={d.month}
          x={getX(i)}
          y={h - 6}
          textAnchor="middle"
          fill="#6E8199"
          fontSize="9"
          fontFamily="var(--font-mono)"
        >
          {d.month.slice(5)}월
        </text>
      ))}

      {/* Lines */}
      {channels.map((ch) => {
        const points = data.map((d, i) => `${getX(i)},${getY(d[ch.key])}`).join(' ');
        return (
          <g key={ch.key}>
            <polyline
              points={points}
              fill="none"
              stroke={ch.color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {data.map((d, i) => (
              <circle
                key={i}
                cx={getX(i)}
                cy={getY(d[ch.key])}
                r="3"
                fill={ch.color}
                stroke="rgba(15,21,38,0.8)"
                strokeWidth="1.5"
              />
            ))}
          </g>
        );
      })}

      {/* Value labels on last point */}
      {channels.map((ch) => {
        const last = data[data.length - 1];
        return (
          <text
            key={`lbl-${ch.key}`}
            x={getX(data.length - 1) + 8}
            y={getY(last[ch.key]) + 3}
            fill={ch.color}
            fontSize="9"
            fontWeight="700"
            fontFamily="var(--font-mono)"
          >
            {last[ch.key]}%
          </text>
        );
      })}
    </svg>
  );
}

/* ─── AI Insight Row ─── */
function AiInsightRow({ insight }: { insight: typeof aiInsights[number] }) {
  const typeConfig: Record<string, { color: string; label: string; icon: React.ReactNode }> = {
    recommendation: { color: '#2EE8A5', label: '추천', icon: <Target size={12} /> },
    alert: { color: '#FFB020', label: '주의', icon: <Activity size={12} /> },
    guideline: { color: '#A78BFA', label: '가이드', icon: <BarChart3 size={12} /> },
    prediction: { color: '#60A5FA', label: '예측', icon: <TrendingUp size={12} /> },
  };

  const cfg = typeConfig[insight.type] || typeConfig.recommendation;
  const impactColors: Record<string, string> = {
    high: '#FF4757',
    medium: '#FFB020',
    low: '#2EE8A5',
  };

  return (
    <div className="glass-card-elevated rounded-lg p-4 flex items-start gap-3 hover:border-border-lit transition-all duration-300">
      {/* Icon */}
      <div
        className="flex items-center justify-center w-8 h-8 rounded-lg flex-shrink-0"
        style={{
          background: `${cfg.color}15`,
          border: `1px solid ${cfg.color}30`,
          color: cfg.color,
        }}
      >
        {cfg.icon}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[12px] font-semibold text-text-1">{insight.title}</span>
          <span
            className="text-[9px] font-medium px-1.5 py-0.5 rounded-full"
            style={{
              color: cfg.color,
              background: `${cfg.color}12`,
              border: `1px solid ${cfg.color}25`,
            }}
          >
            {cfg.label}
          </span>
          <span
            className="text-[9px] font-medium px-1.5 py-0.5 rounded-full"
            style={{
              color: impactColors[insight.impact],
              background: `${impactColors[insight.impact]}12`,
            }}
          >
            영향도: {insight.impact === 'high' ? '높음' : insight.impact === 'medium' ? '중간' : '낮음'}
          </span>
        </div>
        <p className="text-[11px] text-text-2 leading-relaxed mb-2">{insight.description}</p>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <span className="text-[9px] text-text-4">신뢰도</span>
            <div className="w-16 h-1.5 rounded-full bg-surface overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${insight.confidence}%`,
                  backgroundColor: cfg.color,
                }}
              />
            </div>
            <span className="font-mono-data text-[9px] font-bold" style={{ color: cfg.color }}>
              {insight.confidence}%
            </span>
          </div>
          <div className="flex items-center gap-1 ml-2">
            {insight.tags.map((tag) => (
              <span
                key={tag}
                className="text-[8px] px-1.5 py-0.5 rounded-full bg-surface text-text-4 border border-border"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
