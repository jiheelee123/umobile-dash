'use client';

import { useState } from 'react';
import KpiCard from '@/components/cards/KpiCard';
import InsightCard from '@/components/cards/InsightCard';
import SectionWrapper from '@/components/shared/SectionWrapper';
import { formatNumber, formatPercent } from '@/lib/utils';
import {
  landingKpis,
  landingPageKpiCards,
  conversionFunnel,
  abTests,
  scrollDepthData,
  clickHotspots,
  layoutBefore,
  layoutAfter,
  segmentLandings,
  webVitals,
  speedMetrics,
} from '@/data/landing';
import type { ABTest, TestStatus } from '@/data/landing';

// ─── Status Colors ───
const STATUS_COLORS: Record<TestStatus, { bg: string; text: string; dot: string }> = {
  '진행중': { bg: 'rgba(46,232,165,0.10)', text: '#2EE8A5', dot: '#2EE8A5' },
  '완료': { bg: 'rgba(59,130,246,0.10)', text: '#60A5FA', dot: '#3B82F6' },
  '대기': { bg: 'rgba(255,176,32,0.10)', text: '#FFB020', dot: '#FFB020' },
};

const ENGAGEMENT_COLORS: Record<string, string> = {
  high: '#2EE8A5',
  medium: '#FBBF24',
  low: '#FF4757',
};

// ═══════════════════════════════════════════
// Section 1: Before / After KPI Strip
// ═══════════════════════════════════════════
function BeforeAfterStrip() {
  return (
    <SectionWrapper
      title="랜딩페이지 현황 진단"
      subtitle="현재(Before) vs 최적화 후(After) 핵심 KPI 비교"
    >
      <div className="grid grid-cols-5 gap-3">
        {landingKpis.map((kpi) => {
          const delta = kpi.improved
            ? ((kpi.after - kpi.before) / kpi.before) * 100
            : ((kpi.before - kpi.after) / kpi.before) * 100;
          const isGood = delta > 0;
          return (
            <div key={kpi.label} className="glass-card-elevated p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-text-3 uppercase tracking-wide">{kpi.label}</span>
                <span
                  className="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                  style={{
                    color: isGood ? '#2EE8A5' : '#FF4757',
                    background: isGood ? 'rgba(46,232,165,0.12)' : 'rgba(255,71,87,0.12)',
                  }}
                >
                  {isGood ? '▲' : '▼'} {Math.abs(delta).toFixed(1)}%
                </span>
              </div>

              {/* Before */}
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-[9px] text-text-4 mb-0.5">Before</div>
                  <span className="font-mono-data text-[18px] font-bold text-crit/80">
                    {kpi.format === 'seconds' ? kpi.before.toFixed(1) : kpi.format === 'decimal' ? kpi.before.toFixed(1) : kpi.before.toFixed(1)}
                    <span className="text-[11px] text-text-4 ml-0.5">{kpi.unit}</span>
                  </span>
                </div>
                <svg width="20" height="20" className="text-text-4 shrink-0 mb-1">
                  <path d="M4 10 L16 10 M12 6 L16 10 L12 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-right">
                  <div className="text-[9px] text-text-4 mb-0.5">After</div>
                  <span className="font-mono-data text-[18px] font-bold" style={{ color: kpi.color }}>
                    {kpi.format === 'seconds' ? kpi.after.toFixed(1) : kpi.format === 'decimal' ? kpi.after.toFixed(1) : kpi.after.toFixed(1)}
                    <span className="text-[11px] text-text-4 ml-0.5">{kpi.unit}</span>
                  </span>
                </div>
              </div>

              {/* Progress comparison */}
              <div className="space-y-1">
                <div className="h-1.5 rounded-full bg-border overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${Math.min((kpi.improved ? kpi.before : kpi.after) / (kpi.improved ? kpi.after : kpi.before) * 100, 100)}%`,
                      background: 'rgba(255,71,87,0.5)',
                    }}
                  />
                </div>
                <div className="h-1.5 rounded-full bg-border overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: '100%', background: `${kpi.color}CC` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}

// ═══════════════════════════════════════════
// Section 2: Conversion Path Funnel
// ═══════════════════════════════════════════
function ConversionFunnelViz() {
  const maxUsers = conversionFunnel[0].users;

  return (
    <SectionWrapper
      title="전환 경로 최적화"
      subtitle="광고 인입 유저의 가입 완료까지 최적 경로 분석"
    >
      <div className="space-y-2">
        {conversionFunnel.map((step, idx) => {
          const widthPct = (step.users / maxUsers) * 100;
          return (
            <div key={step.step}>
              <div className="flex items-center gap-4">
                {/* Step number */}
                <div className="w-6 shrink-0 text-center">
                  <span
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold"
                    style={{ background: `${step.color}20`, color: step.color, border: `1px solid ${step.color}40` }}
                  >
                    {idx + 1}
                  </span>
                </div>

                {/* Label */}
                <div className="w-20 shrink-0">
                  <span className="text-[12px] font-semibold" style={{ color: step.color }}>{step.step}</span>
                </div>

                {/* Bar */}
                <div className="flex-1 relative">
                  <div className="h-10 rounded-lg bg-border overflow-hidden">
                    <div
                      className="h-full rounded-lg flex items-center px-3 transition-all duration-700"
                      style={{
                        width: `${Math.max(widthPct, 4)}%`,
                        background: `linear-gradient(90deg, ${step.color}CC, ${step.color}44)`,
                        border: `1px solid ${step.color}30`,
                      }}
                    >
                      <span className="font-mono-data text-[12px] font-bold text-white whitespace-nowrap">
                        {formatNumber(step.users)}명
                      </span>
                    </div>
                  </div>
                </div>

                {/* Drop rate */}
                <div className="w-20 shrink-0 text-right">
                  {idx > 0 && (
                    <div>
                      <div className="text-[9px] text-text-4">이탈률</div>
                      <span className="font-mono-data text-[13px] font-bold text-crit">
                        {formatPercent(step.dropRate)}
                      </span>
                    </div>
                  )}
                  {idx === 0 && <span className="text-[10px] text-text-4">기준 모수</span>}
                </div>
              </div>

              {/* Drop reason + improvement */}
              {idx > 0 && (
                <div className="ml-[124px] mt-1 mb-2 flex gap-3">
                  <div className="flex-1 rounded-md px-3 py-1.5 text-[10px]" style={{ background: 'rgba(255,71,87,0.06)', border: '1px solid rgba(255,71,87,0.15)' }}>
                    <span className="text-crit/70 font-semibold">이탈 사유: </span>
                    <span className="text-text-3">{step.dropReason}</span>
                  </div>
                  <div className="flex-1 rounded-md px-3 py-1.5 text-[10px]" style={{ background: 'rgba(46,232,165,0.06)', border: '1px solid rgba(46,232,165,0.15)' }}>
                    <span className="text-good/70 font-semibold">개선안: </span>
                    <span className="text-text-3">{step.improvement}</span>
                  </div>
                </div>
              )}

              {/* Connector arrow */}
              {idx < conversionFunnel.length - 1 && (
                <div className="ml-[14px] h-3 flex items-center">
                  <div className="w-[1px] h-full" style={{ background: `${conversionFunnel[idx + 1].color}40` }} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Overall conversion summary */}
      <div className="mt-4 grid grid-cols-3 gap-3">
        {[
          { label: '전체 전환률', value: `${((conversionFunnel[4].users / conversionFunnel[0].users) * 100).toFixed(2)}%`, color: '#E040FB' },
          { label: '최대 이탈 구간', value: '요금제 탐색 → 가입 시작', color: '#FF4757' },
          { label: '개선 후 예상 전환률', value: '4.6%', color: '#2EE8A5' },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-lg p-3 text-center"
            style={{ background: `${item.color}08`, border: `1px solid ${item.color}25` }}
          >
            <div className="text-[10px] text-text-4 mb-1">{item.label}</div>
            <div className="font-mono-data text-[14px] font-bold" style={{ color: item.color }}>{item.value}</div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

// ═══════════════════════════════════════════
// Section 3: A/B Test Dashboard
// ═══════════════════════════════════════════
function ABTestDashboard() {
  const [filter, setFilter] = useState<TestStatus | '전체'>('전체');

  const filtered = filter === '전체' ? abTests : abTests.filter((t) => t.status === filter);
  const counts: Record<string, number> = {
    '전체': abTests.length,
    '진행중': abTests.filter((t) => t.status === '진행중').length,
    '완료': abTests.filter((t) => t.status === '완료').length,
    '대기': abTests.filter((t) => t.status === '대기').length,
  };

  return (
    <SectionWrapper
      title="A/B 테스트 대시보드"
      subtitle="랜딩페이지 변인별 성과 비교 및 통계적 유의성 분석"
      action={
        <div className="flex items-center gap-1 rounded-lg bg-border/50 p-0.5">
          {(['전체', '진행중', '완료', '대기'] as const).map((key) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`rounded px-2.5 py-1 text-[11px] font-medium transition-all ${
                filter === key
                  ? 'bg-uplus text-white'
                  : 'text-text-3 hover:text-text-2'
              }`}
            >
              {key} ({counts[key]})
            </button>
          ))}
        </div>
      }
    >
      <div className="space-y-3">
        {filtered.map((test) => (
          <ABTestRow key={test.id} test={test} />
        ))}
      </div>
    </SectionWrapper>
  );
}

function ABTestRow({ test }: { test: ABTest }) {
  const statusStyle = STATUS_COLORS[test.status];
  const maxCvr = Math.max(test.variantA.conversionRate, test.variantB.conversionRate, 0.01);
  const isSignificant = test.confidence >= 95;

  return (
    <div className="glass-card-elevated p-4 space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-mono-data text-[10px] text-text-4">{test.id}</span>
          <span className="text-[13px] font-semibold text-text-1">{test.name}</span>
          <span
            className="flex items-center gap-1.5 text-[10px] font-semibold px-2 py-0.5 rounded-full"
            style={{ background: statusStyle.bg, color: statusStyle.text }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: statusStyle.dot }} />
            {test.status}
          </span>
        </div>
        <div className="flex items-center gap-4 text-[10px] text-text-4">
          <span>변인: <span className="text-text-2 font-medium">{test.variable}</span></span>
          <span>{test.startDate} ~ {test.endDate ?? '진행중'}</span>
        </div>
      </div>

      {/* Variant comparison */}
      {test.status !== '대기' ? (
        <div className="grid grid-cols-2 gap-4">
          {/* Variant A */}
          <div className={`rounded-lg p-3 ${test.winner === 'A' ? 'ring-1 ring-good/40' : ''}`} style={{ background: 'rgba(59,130,246,0.06)', border: '1px solid rgba(59,130,246,0.15)' }}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-madup-lite bg-madup/20 px-1.5 py-0.5 rounded">A</span>
                <span className="text-[11px] text-text-2">{test.variantA.label}</span>
              </div>
              {test.winner === 'A' && (
                <span className="text-[9px] font-bold text-good bg-good/15 px-1.5 py-0.5 rounded-full">WINNER</span>
              )}
            </div>
            <div className="flex items-end gap-2">
              <span className="font-mono-data text-[22px] font-bold text-madup-lite">{test.variantA.conversionRate.toFixed(1)}%</span>
              <span className="text-[10px] text-text-4 mb-1">CVR</span>
            </div>
            <div className="mt-1.5 h-2 rounded-full bg-border overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{ width: `${(test.variantA.conversionRate / maxCvr) * 100}%`, background: '#3B82F6' }}
              />
            </div>
            <div className="mt-1 text-[9px] text-text-4">n = {formatNumber(test.variantA.sampleSize)}</div>
          </div>

          {/* Variant B */}
          <div className={`rounded-lg p-3 ${test.winner === 'B' ? 'ring-1 ring-good/40' : ''}`} style={{ background: 'rgba(224,64,251,0.06)', border: '1px solid rgba(224,64,251,0.15)' }}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-uplus-lite bg-uplus/20 px-1.5 py-0.5 rounded">B</span>
                <span className="text-[11px] text-text-2">{test.variantB.label}</span>
              </div>
              {test.winner === 'B' && (
                <span className="text-[9px] font-bold text-good bg-good/15 px-1.5 py-0.5 rounded-full">WINNER</span>
              )}
            </div>
            <div className="flex items-end gap-2">
              <span className="font-mono-data text-[22px] font-bold text-uplus-lite">{test.variantB.conversionRate.toFixed(1)}%</span>
              <span className="text-[10px] text-text-4 mb-1">CVR</span>
            </div>
            <div className="mt-1.5 h-2 rounded-full bg-border overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{ width: `${(test.variantB.conversionRate / maxCvr) * 100}%`, background: '#E040FB' }}
              />
            </div>
            <div className="mt-1 text-[9px] text-text-4">n = {formatNumber(test.variantB.sampleSize)}</div>
          </div>
        </div>
      ) : (
        <div className="rounded-lg p-4 text-center text-[12px] text-text-4" style={{ background: 'rgba(255,176,32,0.05)', border: '1px dashed rgba(255,176,32,0.25)' }}>
          테스트 대기 중 &mdash; {test.startDate} 시작 예정
        </div>
      )}

      {/* Confidence + Uplift */}
      {test.status !== '대기' && (
        <div className="flex items-center gap-6 pt-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-text-4">통계적 유의성</span>
            <span
              className="font-mono-data text-[12px] font-bold"
              style={{ color: isSignificant ? '#2EE8A5' : '#FFB020' }}
            >
              {test.confidence.toFixed(1)}%
            </span>
            {isSignificant && (
              <span className="text-[8px] font-bold text-good bg-good/15 px-1 py-0.5 rounded">p &lt; 0.05</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-text-4">Uplift</span>
            <span className="font-mono-data text-[12px] font-bold text-good">
              +{test.uplift.toFixed(1)}%
            </span>
          </div>
          <div className="flex-1" />
          {/* Confidence progress bar */}
          <div className="w-32 flex items-center gap-2">
            <div className="flex-1 h-1.5 rounded-full bg-border overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${test.confidence}%`,
                  background: isSignificant
                    ? 'linear-gradient(90deg, #2EE8A5, #2EE8A5CC)'
                    : 'linear-gradient(90deg, #FFB020, #FFB020CC)',
                }}
              />
            </div>
            <span className="text-[9px] text-text-4">95%</span>
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════
// Section 4: User Behavior Analysis
// ═══════════════════════════════════════════
function UserBehaviorAnalysis() {
  return (
    <div className="grid grid-cols-12 gap-4">
      {/* Scroll Depth Heatmap */}
      <div className="col-span-7">
        <SectionWrapper
          title="스크롤 히트맵 시뮬레이션"
          subtitle="구간별 유저 관여도 분석 (0~100% 스크롤 깊이)"
        >
          <div className="space-y-1.5">
            {scrollDepthData.map((zone) => (
              <div key={zone.zone} className="flex items-center gap-3">
                {/* Zone label */}
                <div className="w-28 shrink-0 text-right">
                  <span className="text-[11px] text-text-2">{zone.zone}</span>
                </div>

                {/* Engagement bar */}
                <div className="flex-1 h-8 rounded-md bg-border overflow-hidden relative">
                  <div
                    className="h-full rounded-md flex items-center px-3 transition-all duration-700"
                    style={{
                      width: `${zone.engagement}%`,
                      background: `linear-gradient(90deg, ${zone.color}CC, ${zone.color}44)`,
                      border: `1px solid ${zone.color}30`,
                    }}
                  >
                    <span className="font-mono-data text-[10px] font-bold text-white whitespace-nowrap">
                      {zone.engagement}%
                    </span>
                  </div>
                </div>

                {/* Stats */}
                <div className="w-32 shrink-0 grid grid-cols-2 gap-1 text-center">
                  <div>
                    <div className="text-[8px] text-text-4">체류</div>
                    <div className="font-mono-data text-[10px] text-text-2">{zone.avgTime}s</div>
                  </div>
                  <div>
                    <div className="text-[8px] text-text-4">클릭률</div>
                    <div className="font-mono-data text-[10px]" style={{ color: zone.color }}>{zone.clickRate}%</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="mt-3 flex items-center gap-4 text-[10px] text-text-4 border-t border-border pt-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-6 rounded-sm" style={{ background: '#2EE8A5CC' }} />
              <span>고관여</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-6 rounded-sm" style={{ background: '#FBBF24CC' }} />
              <span>중관여</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-6 rounded-sm" style={{ background: '#FF4757CC' }} />
              <span>저관여</span>
            </div>
            <span className="ml-auto">※ 막대 길이 = 관여도 지수 (0~100)</span>
          </div>
        </SectionWrapper>
      </div>

      {/* Click Hotspots */}
      <div className="col-span-5">
        <SectionWrapper
          title="클릭 핫스팟"
          subtitle="주요 CTA/요소별 클릭률 순위"
        >
          <div className="space-y-2">
            {clickHotspots.map((spot, idx) => {
              const maxCtr = clickHotspots[0].ctr;
              const barW = (spot.ctr / maxCtr) * 100;
              const barColor = idx < 2 ? '#2EE8A5' : idx < 4 ? '#FBBF24' : '#6B809C';
              return (
                <div key={spot.element} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-flex h-5 w-5 items-center justify-center rounded text-[9px] font-bold"
                        style={{ background: `${barColor}20`, color: barColor }}
                      >
                        {idx + 1}
                      </span>
                      <span className="text-[11px] text-text-2">{spot.element}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className="text-[9px] font-semibold"
                        style={{ color: spot.trend >= 0 ? '#2EE8A5' : '#FF4757' }}
                      >
                        {spot.trend >= 0 ? '▲' : '▼'} {Math.abs(spot.trend).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 rounded-full bg-border overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${barW}%`, background: barColor }}
                      />
                    </div>
                    <span className="font-mono-data text-[11px] font-bold w-12 text-right" style={{ color: barColor }}>
                      {spot.ctr}%
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-[9px] text-text-4">
                    <span>{formatNumber(spot.clicks)} clicks</span>
                    <span>{spot.position}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </SectionWrapper>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════
// Section 5: Anchor Link / Layout Comparison
// ═══════════════════════════════════════════
function AnchorLinkStructure() {
  return (
    <SectionWrapper
      title="앵커링크 구조 최적화"
      subtitle="페인포인트 해결 상단 배치 + 앵커링크 네비게이션 도입"
    >
      <div className="grid grid-cols-2 gap-6">
        {/* Before */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[10px] font-bold text-crit bg-crit/15 px-2 py-0.5 rounded-full">BEFORE</span>
            <span className="text-[11px] text-text-3">현재 랜딩 구조</span>
          </div>
          <div className="space-y-1">
            {layoutBefore.map((section) => {
              const engColor = ENGAGEMENT_COLORS[section.engagement];
              return (
                <div
                  key={`before-${section.order}`}
                  className="rounded-md px-3 py-2 flex items-center justify-between transition-all"
                  style={{
                    height: `${Math.max(section.height * 2.5, 28)}px`,
                    background: `${engColor}08`,
                    border: `1px solid ${engColor}25`,
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono-data text-[9px] text-text-4">{section.order}</span>
                    <span className="text-[11px] text-text-2">{section.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: engColor }} />
                    <span className="text-[9px]" style={{ color: engColor }}>
                      {section.engagement === 'high' ? '고' : section.engagement === 'medium' ? '중' : '저'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-2 rounded-md px-3 py-2 text-[10px] text-crit/70" style={{ background: 'rgba(255,71,87,0.06)', border: '1px solid rgba(255,71,87,0.15)' }}>
            문제: 분절된 혜택 → 불필요 스크롤 → 34% 스크롤 깊이에서 대량 이탈
          </div>
        </div>

        {/* After */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[10px] font-bold text-good bg-good/15 px-2 py-0.5 rounded-full">AFTER</span>
            <span className="text-[11px] text-text-3">최적화 후 구조</span>
          </div>
          <div className="space-y-1">
            {layoutAfter.map((section) => {
              const engColor = ENGAGEMENT_COLORS[section.engagement];
              return (
                <div
                  key={`after-${section.order}`}
                  className="rounded-md px-3 py-2 flex items-center justify-between transition-all"
                  style={{
                    height: section.height === 0 ? '28px' : `${Math.max(section.height * 2.5, 28)}px`,
                    background: `${engColor}08`,
                    border: `1px solid ${engColor}25`,
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono-data text-[9px] text-text-4">{section.order}</span>
                    <span className="text-[11px] text-text-2">{section.name}</span>
                    {section.hasAnchor && (
                      <span className="text-[8px] font-bold text-uplus bg-uplus/15 px-1 py-0.5 rounded">
                        ANCHOR
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: engColor }} />
                    <span className="text-[9px]" style={{ color: engColor }}>
                      {section.engagement === 'high' ? '고' : section.engagement === 'medium' ? '중' : '저'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-2 rounded-md px-3 py-2 text-[10px] text-good/70" style={{ background: 'rgba(46,232,165,0.06)', border: '1px solid rgba(46,232,165,0.15)' }}>
            개선: 핵심 혜택 상단 통합 + 앵커 네비게이션 → 스크롤 깊이 72%로 개선
          </div>
        </div>
      </div>

      {/* Information Architecture Summary */}
      <div className="mt-4 grid grid-cols-4 gap-3">
        {[
          { label: '정보 밀도', before: '낮음 (분산)', after: '높음 (통합)', color: '#3B82F6' },
          { label: '탐색 효율', before: '선형 스크롤', after: '앵커 점프', color: '#A78BFA' },
          { label: 'CTA 노출', before: '하단 1회', after: '플로팅 상시', color: '#E040FB' },
          { label: '이탈 방지', before: '없음', after: '앵커 네비바', color: '#2EE8A5' },
        ].map((item) => (
          <div key={item.label} className="glass-card-elevated p-3 space-y-2">
            <div className="text-[10px] text-text-4 font-medium">{item.label}</div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-crit/70 line-through">{item.before}</span>
              <svg width="16" height="10">
                <path d="M2 5 L14 5 M10 2 L14 5 L10 8" fill="none" stroke={item.color} strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <span className="text-[11px] font-semibold" style={{ color: item.color }}>{item.after}</span>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

// ═══════════════════════════════════════════
// Section 6: User Segment Landings
// ═══════════════════════════════════════════
function SegmentLandingSection() {
  return (
    <SectionWrapper
      title="유저 세그먼트별 맞춤 랜딩"
      subtitle="유입 경로/기존 통신사별 차별화 랜딩 전략"
    >
      <div className="grid grid-cols-3 gap-4">
        {segmentLandings.map((seg) => (
          <div key={seg.type} className="glass-card glass-card-hover p-5 flex flex-col gap-3 animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ background: seg.color, boxShadow: `0 0 8px ${seg.color}80` }}
                />
                <span className="text-[14px] font-bold text-text-1">{seg.type}</span>
              </div>
              <span
                className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                style={{ background: `${seg.color}15`, color: seg.color, border: `1px solid ${seg.color}30` }}
              >
                {seg.landingTheme}
              </span>
            </div>

            {/* Segment info */}
            <div>
              <div className="text-[12px] font-semibold text-text-2">{seg.label}</div>
              <div className="text-[10px] text-text-4 mt-0.5">{seg.description}</div>
            </div>

            {/* Key message */}
            <div
              className="rounded-md px-3 py-2 text-[11px] font-medium text-center"
              style={{ background: `${seg.color}10`, border: `1px solid ${seg.color}25`, color: seg.color }}
            >
              &ldquo;{seg.keyMessage}&rdquo;
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-2">
              <div className="text-center">
                <div className="text-[9px] text-text-4">전환률</div>
                <div className="font-mono-data text-[16px] font-bold" style={{ color: seg.color }}>
                  {seg.conversionRate}%
                </div>
              </div>
              <div className="text-center">
                <div className="text-[9px] text-text-4">이탈률</div>
                <div className="font-mono-data text-[16px] font-bold text-crit/80">
                  {seg.bounceRate}%
                </div>
              </div>
              <div className="text-center">
                <div className="text-[9px] text-text-4">체류</div>
                <div className="font-mono-data text-[16px] font-bold text-text-2">
                  {seg.avgSessionTime}s
                </div>
              </div>
            </div>

            {/* Conversion bar */}
            <div>
              <div className="h-2 rounded-full bg-border overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${(seg.conversionRate / 8) * 100}%`, background: `linear-gradient(90deg, ${seg.color}CC, ${seg.color}66)` }}
                />
              </div>
            </div>

            {/* Top features */}
            <div className="border-t border-border pt-2 space-y-1">
              <div className="text-[9px] text-text-4 font-semibold uppercase tracking-wide">핵심 기능</div>
              {seg.topFeatures.map((feat) => (
                <div key={feat} className="flex items-center gap-1.5 text-[10px] text-text-3">
                  <span className="h-1 w-1 rounded-full" style={{ background: seg.color }} />
                  {feat}
                </div>
              ))}
            </div>

            {/* Source */}
            <div className="text-[9px] text-text-4">
              유입 소스: <span className="text-text-3">{seg.source}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Segment comparison chart */}
      <div className="mt-4 rounded-lg px-4 py-3 text-[12px] text-text-2 leading-relaxed" style={{ background: 'rgba(224,64,251,0.06)', border: '1px solid rgba(224,64,251,0.15)' }}>
        <span className="font-semibold text-uplus-lite">세그먼트 인사이트: </span>
        Type C (U+ → 유모바일) 세그먼트가 6.2% 최고 전환률을 기록하며, 기존 고객 간편 전환 전략의 유효성을 확인합니다. Type B (3사 → 알뜰폰)은 52.8% 이탈률로 &ldquo;품질 불안&rdquo; 해소가 핵심 과제입니다. 품질 보증 배지 + 실측 속도 데이터 노출 시 이탈률 15%p 개선이 예상됩니다.
      </div>
    </SectionWrapper>
  );
}

// ═══════════════════════════════════════════
// Section 7: Page Speed / Core Web Vitals
// ═══════════════════════════════════════════
function PageSpeedSection() {
  function getVitalColor(value: number, good: number, poor: number): string {
    if (value <= good) return '#2EE8A5';
    if (value <= poor) return '#FFB020';
    return '#FF4757';
  }

  function getVitalLabel(value: number, good: number, poor: number): string {
    if (value <= good) return 'Good';
    if (value <= poor) return 'Needs Improvement';
    return 'Poor';
  }

  return (
    <SectionWrapper
      title="페이지 속도 최적화"
      subtitle="Core Web Vitals + Mobile vs Desktop 성과 비교"
    >
      {/* Core Web Vitals */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {webVitals.map((vital) => {
          const mobileBeforeColor = getVitalColor(vital.mobileBefore, vital.goodThreshold, vital.poorThreshold);
          const mobileAfterColor = getVitalColor(vital.mobileAfter, vital.goodThreshold, vital.poorThreshold);
          const desktopAfterColor = getVitalColor(vital.desktopAfter, vital.goodThreshold, vital.poorThreshold);
          const mobileAfterLabel = getVitalLabel(vital.mobileAfter, vital.goodThreshold, vital.poorThreshold);

          return (
            <div key={vital.metric} className="glass-card-elevated p-4 space-y-3">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono-data text-[14px] font-bold text-text-1">{vital.metric}</span>
                  <span className="text-[9px] text-text-4 ml-2">{vital.fullName}</span>
                </div>
                <span
                  className="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                  style={{ color: mobileAfterColor, background: `${mobileAfterColor}15` }}
                >
                  {mobileAfterLabel}
                </span>
              </div>

              {/* Mobile Before → After */}
              <div>
                <div className="text-[9px] text-text-4 mb-1.5 flex items-center gap-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <rect x="5" y="2" width="14" height="20" rx="2" /><line x1="12" y1="18" x2="12" y2="18.01" />
                  </svg>
                  Mobile
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-end gap-1">
                    <span className="font-mono-data text-[16px] font-bold line-through" style={{ color: mobileBeforeColor }}>
                      {vital.mobileBefore}{vital.unit}
                    </span>
                  </div>
                  <svg width="16" height="10">
                    <path d="M2 5 L14 5 M10 2 L14 5 L10 8" fill="none" stroke="#2EE8A5" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  <span className="font-mono-data text-[20px] font-bold" style={{ color: mobileAfterColor }}>
                    {vital.mobileAfter}{vital.unit}
                  </span>
                </div>
              </div>

              {/* Desktop After */}
              <div>
                <div className="text-[9px] text-text-4 mb-1 flex items-center gap-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                  Desktop
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono-data text-[14px] font-semibold" style={{ color: desktopAfterColor }}>
                    {vital.desktopAfter}{vital.unit}
                  </span>
                  <span className="text-[9px] text-text-4">(Before: {vital.desktopBefore}{vital.unit})</span>
                </div>
              </div>

              {/* Threshold indicators */}
              <div className="flex items-center gap-1 text-[8px]">
                <span className="px-1.5 py-0.5 rounded" style={{ background: 'rgba(46,232,165,0.12)', color: '#2EE8A5' }}>
                  Good: ≤{vital.goodThreshold}{vital.unit}
                </span>
                <span className="px-1.5 py-0.5 rounded" style={{ background: 'rgba(255,176,32,0.12)', color: '#FFB020' }}>
                  NI: ≤{vital.poorThreshold}{vital.unit}
                </span>
                <span className="px-1.5 py-0.5 rounded" style={{ background: 'rgba(255,71,87,0.12)', color: '#FF4757' }}>
                  Poor: &gt;{vital.poorThreshold}{vital.unit}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Speed Metrics Comparison */}
      <div className="border-t border-border pt-4">
        <div className="text-[12px] font-semibold text-text-2 mb-3">추가 성능 지표 (Mobile vs Desktop)</div>
        <div className="space-y-2">
          {speedMetrics.map((metric) => {
            const maxVal = Math.max(metric.mobile, metric.desktop);
            return (
              <div key={metric.label} className="flex items-center gap-3">
                <div className="w-24 shrink-0">
                  <span className="font-mono-data text-[11px] font-semibold" style={{ color: metric.color }}>{metric.label}</span>
                </div>
                <div className="flex-1 space-y-0.5">
                  {/* Mobile */}
                  <div className="flex items-center gap-2">
                    <span className="text-[8px] text-text-4 w-12">Mobile</span>
                    <div className="flex-1 h-2 rounded-full bg-border overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${(metric.mobile / (maxVal * 1.3)) * 100}%`, background: `${metric.color}CC` }}
                      />
                    </div>
                    <span className="font-mono-data text-[10px] text-text-2 w-14 text-right">{metric.mobile}{metric.unit}</span>
                  </div>
                  {/* Desktop */}
                  <div className="flex items-center gap-2">
                    <span className="text-[8px] text-text-4 w-12">Desktop</span>
                    <div className="flex-1 h-2 rounded-full bg-border overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${(metric.desktop / (maxVal * 1.3)) * 100}%`, background: `${metric.color}66` }}
                      />
                    </div>
                    <span className="font-mono-data text-[10px] text-text-3 w-14 text-right">{metric.desktop}{metric.unit}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Performance Score */}
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="rounded-lg p-4 text-center" style={{ background: 'rgba(255,71,87,0.06)', border: '1px solid rgba(255,71,87,0.20)' }}>
          <div className="text-[10px] text-text-4 mb-1">Before - Lighthouse Score</div>
          <div className="flex items-center justify-center gap-3">
            <svg width="64" height="64" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="28" fill="none" stroke="#1c2544" strokeWidth="4" />
              <circle
                cx="32" cy="32" r="28" fill="none" stroke="#FF4757" strokeWidth="4"
                strokeDasharray={`${38 * 1.76} ${176}`}
                strokeLinecap="round"
                transform="rotate(-90 32 32)"
                style={{ transition: 'stroke-dasharray 1s ease-out' }}
              />
              <text x="32" y="36" textAnchor="middle" fill="#FF4757" fontSize="16" fontWeight="bold" fontFamily="var(--font-mono)">38</text>
            </svg>
            <div className="text-left">
              <div className="text-[11px] font-bold text-crit">Poor</div>
              <div className="text-[9px] text-text-4">Mobile Performance</div>
            </div>
          </div>
        </div>
        <div className="rounded-lg p-4 text-center" style={{ background: 'rgba(46,232,165,0.06)', border: '1px solid rgba(46,232,165,0.20)' }}>
          <div className="text-[10px] text-text-4 mb-1">After - Lighthouse Score</div>
          <div className="flex items-center justify-center gap-3">
            <svg width="64" height="64" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="28" fill="none" stroke="#1c2544" strokeWidth="4" />
              <circle
                cx="32" cy="32" r="28" fill="none" stroke="#2EE8A5" strokeWidth="4"
                strokeDasharray={`${91 * 1.76} ${176}`}
                strokeLinecap="round"
                transform="rotate(-90 32 32)"
                style={{ transition: 'stroke-dasharray 1s ease-out' }}
              />
              <text x="32" y="36" textAnchor="middle" fill="#2EE8A5" fontSize="16" fontWeight="bold" fontFamily="var(--font-mono)">91</text>
            </svg>
            <div className="text-left">
              <div className="text-[11px] font-bold text-good">Good</div>
              <div className="text-[9px] text-text-4">Mobile Performance</div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// ═══════════════════════════════════════════
// Main Page
// ═══════════════════════════════════════════
export default function LandingPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-bold text-text-1">랜딩페이지 최적화</h1>
        <p className="text-[12px] text-text-3 mt-1">
          유모바일 랜딩 전환률 개선 전략 &mdash; 분절된 혜택 통합, 앵커링크 구조, 세그먼트 맞춤 랜딩
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        {landingPageKpiCards.map((kpi) => (
          <KpiCard key={kpi.label} data={kpi} />
        ))}
      </div>

      {/* Section 1: Before / After Diagnosis */}
      <BeforeAfterStrip />

      {/* Section 2: Conversion Path */}
      <ConversionFunnelViz />

      {/* Section 3: A/B Test Dashboard */}
      <ABTestDashboard />

      {/* Section 4: User Behavior */}
      <UserBehaviorAnalysis />

      {/* Section 5: Anchor Link Structure */}
      <AnchorLinkStructure />

      {/* Section 6: Segment Landings */}
      <SegmentLandingSection />

      {/* Section 7: Page Speed */}
      <PageSpeedSection />

      {/* AI Insight */}
      <InsightCard
        title="랜딩페이지 종합 최적화 권고"
        description="현재 유모바일 랜딩의 핵심 병목은 '요금제 탐색 → 가입 시작' 구간으로, 80% 이탈이 발생합니다. A/B 테스트 결과 CTA 듀얼 배치(+77.8% uplift)와 혜택 소구 헤드라인(+58.3% uplift)이 통계적으로 유의미한 개선을 보였습니다. 즉시 적용 가능한 3대 액션: (1) 앵커링크 네비게이션 도입으로 스크롤 깊이 34%→72% 개선, (2) 분절 혜택 3개 섹션을 통합 비교 테이블로 재구성, (3) Type B(3사→알뜰폰) 세그먼트 전용 품질 안심 랜딩 구축. 이 3가지 시행 시 전체 전환률 1.8%→4.6% 달성이 가능하며, CPA는 42,800원→18,200원으로 57.5% 절감됩니다."
        severity="high"
        action="최적화 실행 계획 보기"
      />
    </div>
  );
}
