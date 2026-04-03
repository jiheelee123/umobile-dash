'use client';

import React, { useState, useMemo } from 'react';
import KpiCard from '@/components/cards/KpiCard';
import InsightCard from '@/components/cards/InsightCard';
import SectionWrapper from '@/components/shared/SectionWrapper';
import AreaTrend from '@/components/charts/AreaTrend';
import DonutShare from '@/components/charts/DonutShare';
import {
  overviewKpis,
  channelSummaries,
  budgetShare,
  getDailyTotals,
  channelBenchmarks,
  budgetScenarios,
  optimizationLayers,
  userTypeMetrics,
  saThresholdConfig,
  growthImpactFactors,
} from '@/data/overview';
import type { BudgetScenario, SimulationChannel } from '@/data/overview';
import { formatNumber, formatCurrency, formatPercent } from '@/lib/utils';
import { CHANNEL_COLORS } from '@/lib/colors';

const systemStatus = [
  { label: '채널 연동', value: '8/8', color: '#10B981' },
  { label: 'AI 에이전트', value: '50/50', color: '#10B981' },
  { label: '데이터 파이프라인', value: '', color: '#10B981' },
  { label: '알림 3건', value: '', color: '#F59E0B' },
];

/* ─── SA/DA 비율에 따라 시나리오를 재계산하는 유틸 ─── */
function recalcScenario(base: BudgetScenario, saRatio: number): BudgetScenario {
  const daRatio = 100 - saRatio;
  const saChannels = base.channels.filter(c => c.type === 'SA');
  const daChannels = base.channels.filter(c => c.type === 'DA');
  const saOrigTotal = saChannels.reduce((s, c) => s + c.pct, 0);
  const daOrigTotal = daChannels.reduce((s, c) => s + c.pct, 0);

  const recalced: SimulationChannel[] = [
    ...saChannels.map(c => {
      const newPct = saOrigTotal > 0 ? Math.round((c.pct / saOrigTotal) * saRatio * 10) / 10 : 0;
      const amount = Math.round(base.total * newPct / 100);
      const conv = Math.round(amount / c.expectedCPA);
      return { ...c, pct: newPct, amount, expectedConversions: conv };
    }),
    ...daChannels.map(c => {
      const newPct = daOrigTotal > 0 ? Math.round((c.pct / daOrigTotal) * daRatio * 10) / 10 : 0;
      const amount = Math.round(base.total * newPct / 100);
      const conv = Math.round(amount / c.expectedCPA);
      return { ...c, pct: newPct, amount, expectedConversions: conv };
    }),
  ];

  const totalCost = recalced.reduce((s, c) => s + c.amount, 0);
  const totalConv = recalced.reduce((s, c) => s + c.expectedConversions, 0);

  return {
    ...base,
    saRatio,
    daRatio,
    channels: recalced,
    totalExpectedCPA: totalConv > 0 ? Math.round(totalCost / totalConv) : 0,
    totalExpectedConversions: totalConv,
  };
}

export default function OverviewPage() {
  const dailyTotals = getDailyTotals();
  const areas = [
    { key: 'naver_sa', label: '네이버 SA', color: CHANNEL_COLORS.naver_sa },
    { key: 'google_sa', label: '구글 SA', color: CHANNEL_COLORS.google_sa },
    { key: 'brand_search', label: '브랜드검색', color: CHANNEL_COLORS.brand_search },
    { key: 'pmax', label: 'PMAX', color: CHANNEL_COLORS.pmax },
    { key: 'toss', label: '토스', color: CHANNEL_COLORS.toss },
    { key: 'kakaopay', label: '카카오페이', color: CHANNEL_COLORS.kakaopay },
    { key: 'meta', label: '메타', color: CHANNEL_COLORS.meta },
    { key: 'gfa', label: 'GFA', color: CHANNEL_COLORS.gfa },
  ];

  // SA/DA 비율 슬라이더 state
  const [saRatio, setSaRatio] = useState(85);
  const daRatio = 100 - saRatio;

  // SA 경고 임계치 토글/슬라이더
  const [saAlertEnabled, setSaAlertEnabled] = useState(true);
  const [saThreshold, setSaThreshold] = useState(saThresholdConfig.defaultThreshold);

  // CPA 근거 펼치기
  const [expandedBenchmark, setExpandedBenchmark] = useState<string | null>(null);

  // 예산 시나리오 선택
  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);

  // Growth Impact 외부 요인
  const [activeFactors, setActiveFactors] = useState<Set<string>>(new Set());
  const toggleFactor = (id: string) => {
    setActiveFactors(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };
  const combinedCpaImpact = useMemo(
    () => growthImpactFactors.filter(f => activeFactors.has(f.id)).reduce((s, f) => s + f.cpaImpact, 0),
    [activeFactors],
  );
  const combinedConvImpact = useMemo(
    () => growthImpactFactors.filter(f => activeFactors.has(f.id)).reduce((s, f) => s + f.convImpact, 0),
    [activeFactors],
  );

  // 시나리오 재계산
  const baseScenarios = useMemo(
    () => budgetScenarios.map(s => recalcScenario(s, 85)),
    [],
  );
  const adjustedScenarios = useMemo(
    () => budgetScenarios.map(s => recalcScenario(s, saRatio)),
    [saRatio],
  );

  // SA 경고 상태 계산
  const currentSASeverity = useMemo(() => {
    if (!saAlertEnabled) return null;
    const sorted = [...saThresholdConfig.levels].sort((a, b) => b.threshold - a.threshold);
    for (const level of sorted) {
      if (saThresholdConfig.currentSARatio >= level.threshold) return level;
    }
    return saThresholdConfig.levels[0];
  }, [saAlertEnabled, saThreshold]);

  return (
    <div className="page-container space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <h1>Control Tower</h1>
        <p>U+ 유모바일 통합 마케팅 성과 대시보드</p>
      </div>

      {/* 시스템 요약 Status Bar */}
      <div className="glass-card py-1.5 px-4 flex justify-between items-center">
        {systemStatus.map((s) => (
          <div key={s.label} className="flex items-center gap-1.5">
            <span
              className="h-1.5 w-1.5 rounded-full flex-shrink-0"
              style={{ background: s.color, boxShadow: `0 0 4px ${s.color}` }}
            />
            <span className="text-[9px] text-text-3 font-mono-data">
              {s.label}{s.value ? ` ${s.value}` : ''}
            </span>
          </div>
        ))}
      </div>

      {/* 01 성과 요약 — KPI Strip */}
      <div>
        <p className="text-[10px] font-semibold mb-2 flex items-baseline gap-2">
          <span className="text-text-4 font-mono-data">01</span>
          <span className="text-text-1 uppercase tracking-wider text-[11px]">성과 요약</span>
        </p>
        <div className="grid grid-cols-5 gap-4">
          {overviewKpis.map((kpi) => (
            <KpiCard key={kpi.label} data={kpi} />
          ))}
        </div>
      </div>

      {/* 02 채널별 성과 요약 — Channel Performance Table */}
      <div>
        <p className="text-[10px] font-semibold mb-2 flex items-baseline gap-2">
          <span className="text-text-4 font-mono-data">02</span>
          <span className="text-text-1 uppercase tracking-wider text-[11px]">채널 성과</span>
        </p>
        <SectionWrapper title="채널별 성과 요약" subtitle="월간 누적 기준">
          <div className="overflow-x-auto">
            <table className="w-full text-[12px]">
              <thead>
                <tr className="border-b border-border text-text-4 text-left">
                  <th className="pb-3 pr-4 font-medium">채널</th>
                  <th className="pb-3 pr-4 font-medium text-right">노출</th>
                  <th className="pb-3 pr-4 font-medium text-right">클릭</th>
                  <th className="pb-3 pr-4 font-medium text-right">비용</th>
                  <th className="pb-3 pr-4 font-medium text-right">전환</th>
                  <th className="pb-3 pr-4 font-medium text-right">CPC</th>
                  <th className="pb-3 pr-4 font-medium text-right">CTR</th>
                  <th className="pb-3 pr-4 font-medium text-right">CVR</th>
                  <th className="pb-3 pr-4 font-medium text-right">CPA</th>
                  <th className="pb-3 font-medium text-right">ROAS</th>
                </tr>
              </thead>
              <tbody>
                {channelSummaries.map((ch) => (
                  <tr
                    key={ch.channel}
                    className="border-b border-border/50 hover:bg-white/[0.02] transition-colors"
                    style={{ borderLeft: `2px solid ${CHANNEL_COLORS[ch.channel]}` }}
                  >
                    <td className="py-3 pr-4 pl-3">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full" style={{ background: CHANNEL_COLORS[ch.channel] }} />
                        <span className="font-medium text-text-1">{ch.label}</span>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-right font-mono-data text-text-2">{formatNumber(ch.impressions)}</td>
                    <td className="py-3 pr-4 text-right font-mono-data text-text-2">{formatNumber(ch.clicks)}</td>
                    <td className="py-3 pr-4 text-right font-mono-data text-text-2">{formatCurrency(ch.cost)}</td>
                    <td className="py-3 pr-4 text-right font-mono-data font-semibold text-text-1">{formatNumber(ch.conversions)}</td>
                    <td className="py-3 pr-4 text-right font-mono-data text-text-2">{formatCurrency(ch.cpc)}</td>
                    <td className="py-3 pr-4 text-right font-mono-data text-text-2">{formatPercent(ch.ctr)}</td>
                    <td className="py-3 pr-4 text-right font-mono-data text-text-2">{formatPercent(ch.cvr)}</td>
                    <td className="py-3 pr-4 text-right font-mono-data text-warn">{formatCurrency(ch.cpa)}</td>
                    <td className="py-3 text-right font-mono-data text-good">{ch.roas}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionWrapper>
      </div>

      {/* ── 유저 유형별 성과 Strip ── */}
      <div>
        <p className="text-[10px] font-semibold mb-2 flex items-baseline gap-2">
          <span className="text-text-4 font-mono-data">03</span>
          <span className="text-text-1 uppercase tracking-wider text-[11px]">유저 유형별 전환 성과</span>
        </p>
        <div className="grid grid-cols-3 gap-4">
          {userTypeMetrics.map((ut) => (
            <div
              key={ut.type}
              className="glass-card p-4 relative overflow-hidden"
              style={{ borderTop: `2px solid ${ut.color}` }}
            >
              {/* Background type label */}
              <span
                className="absolute top-3 right-4 font-mono-data text-[48px] font-bold leading-none pointer-events-none select-none"
                style={{ color: ut.color, opacity: 0.06 }}
              >
                {ut.type}
              </span>

              <div className="flex items-center gap-2 mb-3">
                <span
                  className="inline-flex items-center justify-center h-6 w-6 rounded-md text-[11px] font-bold"
                  style={{ background: `${ut.color}22`, color: ut.color }}
                >
                  {ut.type}
                </span>
                <div>
                  <p className="text-[13px] font-semibold text-text-1">{ut.label}</p>
                  <p className="text-[10px] text-text-4">{ut.description}</p>
                </div>
              </div>

              {/* Share bar */}
              <div className="mb-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] text-text-3">전환 비중</span>
                  <span className="font-mono-data text-[12px] font-semibold" style={{ color: ut.color }}>
                    {ut.sharePercent}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-border overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${ut.sharePercent}%`, background: ut.color }}
                  />
                </div>
              </div>

              {/* Metrics grid */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                <div>
                  <p className="text-[9px] text-text-4">월 전환수</p>
                  <p className="font-mono-data text-[13px] font-semibold text-text-1">
                    {ut.monthlyConversions.toLocaleString()}건
                  </p>
                </div>
                <div>
                  <p className="text-[9px] text-text-4">평균 CPA</p>
                  <p className="font-mono-data text-[13px] font-semibold text-warn">
                    {formatCurrency(ut.avgCPA)}
                  </p>
                </div>
                <div>
                  <p className="text-[9px] text-text-4">전환율 (CVR)</p>
                  <p className="font-mono-data text-[13px] font-semibold text-good">
                    {ut.avgCVR}%
                  </p>
                </div>
                <div>
                  <p className="text-[9px] text-text-4">리텐션 (3개월)</p>
                  <p className="font-mono-data text-[13px] font-semibold text-text-1">
                    {ut.retentionRate}%
                  </p>
                </div>
              </div>

              {/* Top channels */}
              <div className="mt-3 pt-2 border-t border-border">
                <p className="text-[9px] text-text-4 mb-1">주요 유입 채널</p>
                <div className="flex flex-wrap gap-1">
                  {ut.channels.map(ch => (
                    <span
                      key={ch}
                      className="text-[9px] px-1.5 py-0.5 rounded-full bg-surface text-text-3 border border-border"
                    >
                      {ch}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 04 채널별 추이 + 예산 분석 */}
      <div>
        <p className="text-[10px] font-semibold mb-2 flex items-baseline gap-2">
          <span className="text-text-4 font-mono-data">04</span>
          <span className="text-text-1 uppercase tracking-wider text-[11px]">채널별 추이</span>
        </p>
        <div className="grid grid-cols-12 gap-4">
          {/* Area Trend - 8 cols */}
          <div className="col-span-8">
            <SectionWrapper title="채널별 일간 전환 추이" subtitle="2026년 3월 1일 - 31일">
              <AreaTrend data={dailyTotals} areas={areas} height={320} />
            </SectionWrapper>
          </div>

          {/* Donut + SA Alert - 4 cols */}
          <div className="col-span-4">
            <div>
              <p className="text-[10px] font-semibold mb-2 flex items-baseline gap-2">
                <span className="text-text-4 font-mono-data">05</span>
                <span className="text-text-1 uppercase tracking-wider text-[11px]">예산 분석</span>
              </p>
              <SectionWrapper title="예산 비중" subtitle="SA/DA 비중 모니터링">
                <DonutShare data={budgetShare} height={240} />

                {/* SA 집중도 — 조정 가능한 설정형 인사이트 */}
                <div className="mt-3 rounded-lg bg-surface border border-border p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-semibold text-text-2">SA 집중도 모니터링</span>
                    {/* Toggle */}
                    <button
                      onClick={() => setSaAlertEnabled(!saAlertEnabled)}
                      className={`relative w-8 h-4 rounded-full transition-colors ${saAlertEnabled ? 'bg-uplus/50' : 'bg-border'}`}
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 h-3 w-3 rounded-full bg-white transition-transform ${saAlertEnabled ? 'translate-x-4' : 'translate-x-0'}`}
                      />
                    </button>
                  </div>

                  {saAlertEnabled && (
                    <>
                      {/* Threshold slider */}
                      <div className="mb-2">
                        <div className="flex items-center justify-between text-[9px] text-text-4 mb-1">
                          <span>경고 임계치</span>
                          <span className="font-mono-data text-text-2">{saThreshold}%</span>
                        </div>
                        <input
                          type="range"
                          min={saThresholdConfig.min}
                          max={saThresholdConfig.max}
                          step={saThresholdConfig.step}
                          value={saThreshold}
                          onChange={e => setSaThreshold(Number(e.target.value))}
                          className="w-full h-1 rounded-full appearance-none cursor-pointer"
                          style={{
                            background: `linear-gradient(to right, var(--color-good) 0%, var(--color-warn) 50%, var(--color-crit) 100%)`,
                          }}
                        />
                      </div>

                      {/* Current status */}
                      {(() => {
                        const current = saThresholdConfig.currentSARatio;
                        const isOver = current >= saThreshold;
                        const severityColor = isOver ? 'var(--color-crit)' : 'var(--color-good)';
                        const severityBg = isOver ? 'rgba(255,71,87,0.08)' : 'rgba(46,232,165,0.08)';
                        return (
                          <div
                            className="rounded-md p-2"
                            style={{ background: severityBg, border: `1px solid ${severityColor}22` }}
                          >
                            <p className="text-[11px] font-medium" style={{ color: severityColor }}>
                              {isOver ? '⚠' : '✓'} 현재 SA 비중 {current}%
                              {isOver
                                ? ` — 임계치 ${saThreshold}% 초과`
                                : ` — 임계치 ${saThreshold}% 이내`}
                            </p>
                            <p className="text-[10px] text-text-3 mt-0.5">
                              {isOver
                                ? '운영 기조에 따라 임계치를 조정하거나 DA/콘텐츠 투자 확대를 검토하세요'
                                : '현재 SA/DA 비율이 설정 기준 내에서 운영되고 있습니다'}
                            </p>
                          </div>
                        );
                      })()}
                    </>
                  )}
                </div>
              </SectionWrapper>
            </div>
          </div>
        </div>
      </div>

      {/* ── 3-Layer 최적화 모델 ── */}
      <div>
        <p className="text-[10px] font-semibold mb-2 flex items-baseline gap-2">
          <span className="text-text-4 font-mono-data">06</span>
          <span className="text-text-1 uppercase tracking-wider text-[11px]">매드업 3-Layer 최적화 모델</span>
        </p>
        <div className="glass-card p-5">
          {/* Layer pipeline visualization */}
          <div className="grid grid-cols-3 gap-4 mb-4">
            {optimizationLayers.map((layer, idx) => (
              <div key={layer.layer} className="relative">
                <div
                  className="rounded-xl p-4 border transition-all hover:scale-[1.01]"
                  style={{
                    background: `linear-gradient(135deg, ${layer.color}08, ${layer.color}03)`,
                    borderColor: `${layer.color}30`,
                  }}
                >
                  {/* Layer number + name */}
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="inline-flex items-center justify-center h-7 w-7 rounded-lg font-mono-data text-[12px] font-bold"
                      style={{ background: `${layer.color}20`, color: layer.color }}
                    >
                      L{layer.layer}
                    </span>
                    <div>
                      <p className="text-[12px] font-semibold text-text-1">{layer.name}</p>
                    </div>
                  </div>

                  <p className="text-[10px] text-text-3 mb-3">{layer.description}</p>

                  {/* Impact badge */}
                  <div
                    className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 mb-3"
                    style={{ background: `${layer.color}15`, border: `1px solid ${layer.color}30` }}
                  >
                    <span className="font-mono-data text-[13px] font-bold" style={{ color: layer.color }}>
                      {layer.impact}
                    </span>
                  </div>

                  {/* Detail list */}
                  <ul className="space-y-1.5">
                    {layer.details.map((d, i) => (
                      <li key={i} className="flex items-start gap-1.5 text-[10px] text-text-3">
                        <span className="mt-0.5 h-1 w-1 rounded-full flex-shrink-0" style={{ background: layer.color }} />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Arrow connector */}
                {idx < optimizationLayers.length - 1 && (
                  <div className="absolute top-1/2 -right-3 -translate-y-1/2 z-10 text-text-4 text-[14px]">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Combined impact summary */}
          <div className="flex items-center justify-between rounded-lg border border-border-lit bg-surface/50 px-5 py-3">
            <div className="flex items-center gap-6">
              {optimizationLayers.map((layer) => (
                <div key={layer.layer} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ background: layer.color }} />
                  <span className="text-[10px] text-text-3">Layer {layer.layer}</span>
                  <span className="font-mono-data text-[11px] font-semibold" style={{ color: layer.color }}>
                    {layer.impact}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 border-l border-border pl-6">
              <span className="text-[11px] text-text-2 font-medium">통합 효과</span>
              <span className="font-mono-data text-[18px] font-bold text-good">
                CPA -25%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── 예산별 미디어믹스 시뮬레이션 (고도화) ── */}
      <div>
        <p className="text-[10px] font-semibold mb-2 flex items-baseline gap-2">
          <span className="text-text-4 font-mono-data">07</span>
          <span className="text-text-1 uppercase tracking-wider text-[11px]">예산별 미디어믹스 시뮬레이션</span>
        </p>

        {/* SA/DA 비율 슬라이더 */}
        <div className="glass-card p-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-[13px] font-semibold text-text-1">SA / DA 비율 조정</p>
              <p className="text-[10px] text-text-3 mt-0.5">RFP 기본 비율 SA 85% / DA 15% — 슬라이더로 시뮬레이션 비율을 조정하세요</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#3B82F6]" />
                <span className="font-mono-data text-[14px] font-bold text-[#3B82F6]">SA {saRatio}%</span>
              </div>
              <span className="text-text-4">/</span>
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E040FB]" />
                <span className="font-mono-data text-[14px] font-bold text-[#E040FB]">DA {daRatio}%</span>
              </div>
            </div>
          </div>

          {/* Slider track */}
          <div className="relative mb-2">
            <div className="h-3 rounded-full overflow-hidden flex">
              <div
                className="transition-all duration-200"
                style={{ width: `${saRatio}%`, background: 'linear-gradient(90deg, #3B82F6, #60A5FA)' }}
              />
              <div
                className="transition-all duration-200"
                style={{ width: `${daRatio}%`, background: 'linear-gradient(90deg, #E040FB, #F48FB1)' }}
              />
            </div>
            {/* 기본값(85%) 마커 */}
            <div
              className="absolute top-0 h-3 w-0.5 bg-white/60 pointer-events-none"
              style={{ left: `${((85 - 50) / (95 - 50)) * 100}%` }}
              title="RFP 기준 85%"
            />
            <input
              type="range"
              min={50}
              max={95}
              step={5}
              value={saRatio}
              onChange={e => setSaRatio(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
          <div className="flex justify-between text-[9px] text-text-4 font-mono-data">
            <span>SA 50%</span>
            <span>SA 85% (RFP 기준)</span>
            <span>SA 95%</span>
          </div>
        </div>

        {/* Growth Impact Factors */}
        <div className="glass-card p-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-[13px] font-semibold text-text-1">Growth Impact Model</p>
              <p className="text-[10px] text-text-3 mt-0.5">외부 요인을 선택하여 시뮬레이션에 반영하세요</p>
            </div>
            {activeFactors.size > 0 && (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 rounded-full px-2.5 py-1 bg-surface border border-border">
                  <span className="text-[9px] text-text-4">CPA 영향</span>
                  <span className={`font-mono-data text-[11px] font-bold ${combinedCpaImpact <= 0 ? 'text-good' : 'text-crit'}`}>
                    {combinedCpaImpact > 0 ? '+' : ''}{combinedCpaImpact}%
                  </span>
                </div>
                <div className="flex items-center gap-1.5 rounded-full px-2.5 py-1 bg-surface border border-border">
                  <span className="text-[9px] text-text-4">전환 영향</span>
                  <span className={`font-mono-data text-[11px] font-bold ${combinedConvImpact >= 0 ? 'text-good' : 'text-crit'}`}>
                    {combinedConvImpact > 0 ? '+' : ''}{combinedConvImpact}%
                  </span>
                </div>
              </div>
            )}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {growthImpactFactors.map((f) => {
              const isActive = activeFactors.has(f.id);
              return (
                <button
                  key={f.id}
                  onClick={() => toggleFactor(f.id)}
                  className={`text-left rounded-lg p-3 border transition-all ${
                    isActive
                      ? 'border-border-lit bg-surface shadow-md'
                      : 'border-border/50 bg-transparent hover:border-border hover:bg-surface/50'
                  }`}
                  style={isActive ? { borderColor: `${f.color}50`, boxShadow: `0 0 12px ${f.color}15` } : {}}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[14px]">{f.icon}</span>
                    <span className={`text-[11px] font-semibold ${isActive ? 'text-text-1' : 'text-text-3'}`}>{f.label}</span>
                  </div>
                  <p className="text-[9px] text-text-4 mb-2 line-clamp-1">{f.description}</p>
                  <div className="flex items-center gap-3">
                    <span className={`font-mono-data text-[10px] font-semibold ${f.cpaImpact <= 0 ? 'text-good' : 'text-crit'}`}>
                      CPA {f.cpaImpact > 0 ? '+' : ''}{f.cpaImpact}%
                    </span>
                    <span className={`font-mono-data text-[10px] font-semibold ${f.convImpact >= 0 ? 'text-good' : 'text-crit'}`}>
                      전환 {f.convImpact > 0 ? '+' : ''}{f.convImpact}%
                    </span>
                  </div>
                  <div className="mt-1.5">
                    <span className="text-[8px] px-1.5 py-0.5 rounded-full bg-surface border border-border text-text-4">{f.category}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Budget tabs */}
        <div className="flex gap-2 mb-4">
          {adjustedScenarios.map((scenario, idx) => (
            <button
              key={scenario.budget}
              onClick={() => setActiveScenarioIdx(idx)}
              className={`flex-1 py-2.5 px-4 rounded-lg font-mono-data text-[14px] font-bold transition-all border ${
                activeScenarioIdx === idx
                  ? 'border-border-lit bg-surface text-text-1 shadow-lg'
                  : 'border-border bg-transparent text-text-3 hover:border-border-lit hover:text-text-2'
              }`}
              style={
                activeScenarioIdx === idx
                  ? { boxShadow: `0 0 16px ${scenario.headerColor}20`, borderColor: `${scenario.headerColor}40` }
                  : {}
              }
            >
              <span style={{ color: activeScenarioIdx === idx ? scenario.headerColor : undefined }}>
                {scenario.budget}
              </span>
              <span className="text-[10px] font-normal text-text-4 ml-2">/ 월</span>
            </button>
          ))}
        </div>

        {/* Active scenario detail */}
        {(() => {
          const scenario = adjustedScenarios[activeScenarioIdx];
          const base = baseScenarios[activeScenarioIdx];
          const saChannels = scenario.channels.filter(c => c.type === 'SA');
          const daChannels = scenario.channels.filter(c => c.type === 'DA');

          // Growth Impact 적용
          const impactedCPA = activeFactors.size > 0
            ? Math.round(scenario.totalExpectedCPA * (1 + combinedCpaImpact / 100))
            : scenario.totalExpectedCPA;
          const impactedConv = activeFactors.size > 0
            ? Math.round(scenario.totalExpectedConversions * (1 + combinedConvImpact / 100))
            : scenario.totalExpectedConversions;

          const baseCPA = base.totalExpectedCPA;
          const baseConv = base.totalExpectedConversions;
          const cpaDelta = impactedCPA - baseCPA;
          const convDelta = impactedConv - baseConv;
          const hasChange = saRatio !== 85 || activeFactors.size > 0;

          return (
            <div className="glass-card p-5">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span
                    className="font-mono-data text-2xl font-bold"
                    style={{ color: scenario.headerColor }}
                  >
                    월 {scenario.budget}
                  </span>
                  <span className="text-[11px] text-text-3 ml-2">
                    SA {scenario.saRatio}% / DA {scenario.daRatio}%
                  </span>
                  {activeFactors.size > 0 && (
                    <span className="text-[10px] text-uplus-lite ml-2">+ Growth Impact {activeFactors.size}건</span>
                  )}
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-[9px] text-text-4">예상 통합 CPA</p>
                    <p className="font-mono-data text-[18px] font-bold text-warn">
                      {formatCurrency(impactedCPA)}
                    </p>
                    {hasChange && (
                      <p className={`font-mono-data text-[11px] font-semibold ${cpaDelta > 0 ? 'text-crit' : 'text-good'}`}>
                        {cpaDelta > 0 ? '▲' : '▼'} {cpaDelta > 0 ? '+' : ''}{formatCurrency(cpaDelta)} vs 기본
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] text-text-4">예상 월간 가입수</p>
                    <p className="font-mono-data text-[18px] font-bold text-good">
                      {impactedConv.toLocaleString()}건
                    </p>
                    {hasChange && (
                      <p className={`font-mono-data text-[11px] font-semibold ${convDelta >= 0 ? 'text-good' : 'text-crit'}`}>
                        {convDelta >= 0 ? '▲' : '▼'} {convDelta >= 0 ? '+' : ''}{convDelta.toLocaleString()}건 vs 기본
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Stacked bar */}
              <div className="flex h-4 rounded-full overflow-hidden w-full mb-5">
                {scenario.channels.map((item) => (
                  <div
                    key={item.channel}
                    className="transition-all duration-300 relative group"
                    style={{ width: `${item.pct}%`, background: item.color, minWidth: item.pct > 0 ? '2px' : '0' }}
                    title={`${item.channel} ${item.pct}%`}
                  />
                ))}
              </div>

              {/* SA / DA split tables */}
              <div className="grid grid-cols-2 gap-4">
                {/* SA channels */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
                    <span className="text-[11px] font-semibold text-text-2">SA 매체 ({scenario.saRatio}%)</span>
                  </div>
                  <div className="space-y-0">
                    <div className="grid grid-cols-12 gap-1 text-[9px] text-text-4 pb-1.5 border-b border-border mb-1">
                      <span className="col-span-3">매체</span>
                      <span className="col-span-2 text-right">비중</span>
                      <span className="col-span-2 text-right">예산</span>
                      <span className="col-span-2 text-right">예상CPA</span>
                      <span className="col-span-1 text-right">CVR</span>
                      <span className="col-span-2 text-right">가입수</span>
                    </div>
                    {saChannels.map((ch) => (
                      <div key={ch.channel} className="grid grid-cols-12 gap-1 py-1.5 border-b border-border/30 hover:bg-white/[0.02] transition-colors items-center">
                        <div className="col-span-3 flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ background: ch.color }} />
                          <span className="text-[11px] text-text-2 truncate">{ch.channel}</span>
                        </div>
                        <span className="col-span-2 text-right font-mono-data text-[11px] text-text-3">
                          {ch.pct.toFixed(1)}%
                        </span>
                        <span className="col-span-2 text-right font-mono-data text-[11px] text-text-2">
                          {Math.round(ch.amount / 10000).toLocaleString()}만
                        </span>
                        <span className="col-span-2 text-right font-mono-data text-[11px] text-warn">
                          {formatCurrency(ch.expectedCPA)}
                        </span>
                        <span className="col-span-1 text-right font-mono-data text-[10px] text-text-3">
                          {ch.expectedCVR}%
                        </span>
                        <span className="col-span-2 text-right font-mono-data text-[11px] text-good font-semibold">
                          {ch.expectedConversions.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* DA channels */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="h-2 w-2 rounded-full bg-[#E040FB]" />
                    <span className="text-[11px] font-semibold text-text-2">DA 매체 ({scenario.daRatio}%)</span>
                  </div>
                  <div className="space-y-0">
                    <div className="grid grid-cols-12 gap-1 text-[9px] text-text-4 pb-1.5 border-b border-border mb-1">
                      <span className="col-span-3">매체</span>
                      <span className="col-span-2 text-right">비중</span>
                      <span className="col-span-2 text-right">예산</span>
                      <span className="col-span-2 text-right">예상CPA</span>
                      <span className="col-span-1 text-right">CVR</span>
                      <span className="col-span-2 text-right">가입수</span>
                    </div>
                    {daChannels.map((ch) => (
                      <div key={ch.channel} className="grid grid-cols-12 gap-1 py-1.5 border-b border-border/30 hover:bg-white/[0.02] transition-colors items-center">
                        <div className="col-span-3 flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ background: ch.color }} />
                          <span className="text-[11px] text-text-2 truncate">{ch.channel}</span>
                        </div>
                        <span className="col-span-2 text-right font-mono-data text-[11px] text-text-3">
                          {ch.pct.toFixed(1)}%
                        </span>
                        <span className="col-span-2 text-right font-mono-data text-[11px] text-text-2">
                          {Math.round(ch.amount / 10000).toLocaleString()}만
                        </span>
                        <span className="col-span-2 text-right font-mono-data text-[11px] text-warn">
                          {formatCurrency(ch.expectedCPA)}
                        </span>
                        <span className="col-span-1 text-right font-mono-data text-[10px] text-text-3">
                          {ch.expectedCVR}%
                        </span>
                        <span className="col-span-2 text-right font-mono-data text-[11px] text-good font-semibold">
                          {ch.expectedConversions.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Total row */}
              <div className="mt-3 pt-3 border-t border-border-lit flex items-center justify-between">
                <span className="text-[11px] font-semibold text-text-2">합계</span>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <span className="text-[9px] text-text-4 mr-2">총 예산</span>
                    <span className="font-mono-data text-[12px] font-semibold text-text-1">
                      {formatCurrency(scenario.total)}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-text-4 mr-2">통합 CPA</span>
                    <span className="font-mono-data text-[12px] font-semibold text-warn">
                      {formatCurrency(scenario.totalExpectedCPA)}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-text-4 mr-2">총 가입수</span>
                    <span className="font-mono-data text-[12px] font-semibold text-good">
                      {scenario.totalExpectedConversions.toLocaleString()}건
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        <p className="text-[10px] text-text-3 mt-3">
          * 예상 CPA는 매드업 3-Layer 최적화 적용 시 3개월 차 목표치입니다. 현재 CPA 19,551원 대비 SA 입찰 최적화(요일/시간대 자동 조정) + 콘텐츠 간접 전환 반영으로 단계적 개선을 목표합니다.
        </p>
      </div>

      {/* ── CPA 산출 근거 (미디어믹스 벤치마크) ── */}
      <div>
        <p className="text-[10px] font-semibold mb-2 flex items-baseline gap-2">
          <span className="text-text-4 font-mono-data">08</span>
          <span className="text-text-1 uppercase tracking-wider text-[11px]">매체별 CPA 산출 근거</span>
        </p>
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-[13px] font-semibold text-text-1">시뮬레이션 CPA 산출 방법론</p>
              <p className="text-[10px] text-text-3 mt-0.5">
                각 매체의 업종 벤치마크 CPA x 매드업 최적화 계수 = 시뮬레이션 예상 CPA
              </p>
            </div>
            <div className="flex items-center gap-1.5 rounded-full px-2.5 py-1 bg-surface border border-border">
              <span className="text-[9px] text-text-4">산출 공식</span>
              <span className="font-mono-data text-[10px] text-uplus-lite">업종 평균 CPA x 매드업 최적화 계수</span>
            </div>
          </div>

          {/* Benchmark table */}
          <div className="overflow-x-auto">
            <table className="w-full text-[11px]">
              <thead>
                <tr className="border-b border-border text-text-4 text-left">
                  <th className="pb-2.5 pr-3 font-medium">매체</th>
                  <th className="pb-2.5 pr-3 font-medium">유형</th>
                  <th className="pb-2.5 pr-3 font-medium text-right">CPM</th>
                  <th className="pb-2.5 pr-3 font-medium text-right">CTR</th>
                  <th className="pb-2.5 pr-3 font-medium text-right">CPC</th>
                  <th className="pb-2.5 pr-3 font-medium text-right">CVR</th>
                  <th className="pb-2.5 pr-3 font-medium text-right">업종 CPA</th>
                  <th className="pb-2.5 pr-3 font-medium text-right">최적화 계수</th>
                  <th className="pb-2.5 font-medium text-right">적용 CPA</th>
                </tr>
              </thead>
              <tbody>
                {channelBenchmarks.map((bm) => (
                  <React.Fragment key={bm.channel}>
                    <tr
                      className="border-b border-border/30 hover:bg-white/[0.02] transition-colors cursor-pointer"
                      onClick={() => setExpandedBenchmark(expandedBenchmark === bm.channel ? null : bm.channel)}
                    >
                      <td className="py-2.5 pr-3">
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full" style={{ background: bm.color }} />
                          <span className="font-medium text-text-1">{bm.channel}</span>
                          <span className="text-text-4 text-[9px]">{expandedBenchmark === bm.channel ? '▼' : '▶'}</span>
                        </div>
                      </td>
                      <td className="py-2.5 pr-3">
                        <span
                          className="text-[9px] px-1.5 py-0.5 rounded-full font-medium"
                          style={{
                            background: bm.type === 'SA' ? 'rgba(59,130,246,0.12)' : 'rgba(224,64,251,0.12)',
                            color: bm.type === 'SA' ? '#60A5FA' : '#F48FB1',
                          }}
                        >
                          {bm.type}
                        </span>
                      </td>
                      <td className="py-2.5 pr-3 text-right font-mono-data text-text-3">
                        {bm.cpm >= 1 ? `${bm.cpm.toFixed(1)}` : bm.cpm.toFixed(3)}
                      </td>
                      <td className="py-2.5 pr-3 text-right font-mono-data text-text-3">{bm.ctr}%</td>
                      <td className="py-2.5 pr-3 text-right font-mono-data text-text-2">{formatCurrency(bm.cpc)}</td>
                      <td className="py-2.5 pr-3 text-right font-mono-data text-text-2">{bm.cvr}%</td>
                      <td className="py-2.5 pr-3 text-right font-mono-data text-text-3">{formatCurrency(bm.industryAvgCPA)}</td>
                      <td className="py-2.5 pr-3 text-right">
                        <span className="font-mono-data text-uplus-lite font-semibold">x{bm.madupCoefficient}</span>
                      </td>
                      <td className="py-2.5 text-right font-mono-data font-semibold text-warn">{formatCurrency(bm.optimizedCPA)}</td>
                    </tr>
                    {expandedBenchmark === bm.channel && (
                      <tr className="border-b border-border/30">
                        <td colSpan={9} className="py-2 px-4">
                          <div className="rounded-lg bg-surface/80 border border-border p-3 text-[10px]">
                            <div className="flex items-start gap-4">
                              <div className="flex-1">
                                <p className="text-text-4 mb-1 font-medium">산출 근거</p>
                                <p className="text-text-2">{bm.note}</p>
                              </div>
                              <div className="flex-1">
                                <p className="text-text-4 mb-1 font-medium">데이터 출처</p>
                                <p className="text-text-3">{bm.dataSource}</p>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* AI Insight */}
      <InsightCard
        title="3-Layer 최적화 적용 효과 예측"
        description="3-Layer 최적화 모델 시뮬레이션 결과, 월 2.5억 예산 기준 통합 CPA를 현재 19,551원에서 약 14,700원까지 25% 개선할 수 있습니다. Layer 1(매체 포트폴리오)에서 12%, Layer 2(SA/DA 배분)에서 8%, Layer 3(크로스채널 시너지)에서 5%의 단계적 개선이 예상됩니다. 특히 토스(CPA 8,742원)와 브랜드검색(CPA 10,800원) 매체의 전환 효율이 높아, 초기 테스트 후 비중 확대를 권장합니다."
        severity="medium"
        action="3-Layer 최적화 상세 보기"
      />

      {/* 09 연관 분석 바로가기 */}
      <div>
        <p className="text-[10px] font-semibold mb-2 flex items-baseline gap-2">
          <span className="text-text-4 font-mono-data">09</span>
          <span className="text-text-1 uppercase tracking-wider text-[11px]">연관 분석 바로가기</span>
        </p>
        <div className="grid grid-cols-2 gap-4">
          {[
            { href: '/content', label: '콘텐츠 기여도', metric: '3-Layer 기여 지수 38.4', color: '#E040FB', desc: 'Direct Assist + Behavioral Lift + Search Lift' },
            { href: '/funnel', label: '풀퍼널 시그널', metric: '전환임박군 4,212명', color: '#EF4444', desc: '시그널 스코어 7+ 유저 실시간 추적' },
            { href: '/geo-ai', label: 'GEO/AI 검색', metric: 'AI 노출률 68%', color: '#A78BFA', desc: 'ChatGPT·Gemini·Naver AI 모니터링' },
            { href: '/ai-agents', label: 'AI 에이전트', metric: '50명 24시간 가동', color: '#3B82F6', desc: '7개 전문팀 실시간 최적화 엔진' },
          ].map((card) => (
            <a key={card.href} href={card.href} className="glass-card glass-card-hover p-4 group">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[13px] font-semibold text-text-1 group-hover:text-uplus transition-colors">{card.label}</span>
                <span className="text-[10px] text-text-4 group-hover:text-text-2 transition-colors">{'\u2192'}</span>
              </div>
              <div className="font-mono-data text-lg font-bold mb-1" style={{ color: card.color }}>{card.metric}</div>
              <p className="text-[10px] text-text-3">{card.desc}</p>
            </a>
          ))}
        </div>
      </div>

      {/* Footer — 데이터 동기화 */}
      <div className="text-[10px] text-text-4 font-mono-data text-center pb-2">
        마지막 데이터 동기화: 2026-03-31 14:32:07 KST&nbsp;&nbsp;|&nbsp;&nbsp;다음 동기화: 5분 후
      </div>
    </div>
  );
}
