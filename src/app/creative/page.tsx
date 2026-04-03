'use client';

import { useState } from 'react';
import KpiCard from '@/components/cards/KpiCard';
import InsightCard from '@/components/cards/InsightCard';
import SectionWrapper from '@/components/shared/SectionWrapper';
import { cn } from '@/lib/utils';
import { CHANNEL_LABELS, CHANNEL_COLORS } from '@/lib/colors';
import {
  creativeKpis,
  creativeAssets,
  getFatigueStatus,
  FATIGUE_THRESHOLD,
  FATIGUE_CRITICAL,
  competitorCreatives,
  fatigueLifecycle,
  winningFramework,
  creativeLabels,
  productionPipeline,
  creativeTypePerf,
} from '@/data/creative';
import type { CreativeAsset } from '@/lib/types';

const TYPE_LABELS: Record<string, string> = {
  image: '이미지',
  video: '영상',
  carousel: '캐러셀',
};

const TYPE_COLORS: Record<string, string> = {
  image: '#3B82F6',
  video: '#FF4757',
  carousel: '#E040FB',
};

/* ─── Creative Card ─── */
function CreativeCard({ asset }: { asset: CreativeAsset }) {
  const fatigue = getFatigueStatus(asset.fatigueIndex);
  const channelColor = CHANNEL_COLORS[asset.channel] ?? '#6B809C';

  return (
    <div className="glass-card glass-card-hover overflow-hidden animate-fade-in flex flex-col">
      {/* Thumbnail */}
      <div
        className="relative h-28 w-full flex items-center justify-center overflow-hidden"
        style={{ backgroundColor: asset.thumbnailColor + '22' }}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `linear-gradient(135deg, ${asset.thumbnailColor}44 0%, transparent 60%)`,
          }}
        />
        <div
          className="h-12 w-12 rounded-xl flex items-center justify-center text-2xl font-bold"
          style={{ backgroundColor: asset.thumbnailColor + '33', color: asset.thumbnailColor }}
        >
          {asset.type === 'video' ? '▶' : asset.type === 'carousel' ? '⊞' : '◻'}
        </div>
        {/* Type badge */}
        <div
          className="absolute top-2 left-2 rounded-full px-2 py-0.5 text-[10px] font-semibold"
          style={{
            backgroundColor: TYPE_COLORS[asset.type] + '22',
            color: TYPE_COLORS[asset.type],
            border: `1px solid ${TYPE_COLORS[asset.type]}44`,
          }}
        >
          {TYPE_LABELS[asset.type]}
        </div>
        {/* Channel badge */}
        <div
          className="absolute top-2 right-2 rounded-full px-2 py-0.5 text-[10px] font-semibold"
          style={{
            backgroundColor: channelColor + '22',
            color: channelColor,
            border: `1px solid ${channelColor}44`,
          }}
        >
          {CHANNEL_LABELS[asset.channel]}
        </div>
        {/* Fatigue critical overlay */}
        {asset.fatigueIndex >= FATIGUE_CRITICAL && (
          <div className="absolute bottom-0 inset-x-0 bg-crit/20 text-crit text-[10px] font-bold text-center py-1">
            교체 필요
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-3 flex flex-col gap-2 flex-1">
        <div
          className="text-[12px] font-medium text-text-1 leading-tight line-clamp-2"
          title={asset.name}
        >
          {asset.name}
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px]">
          <div>
            <span className="text-text-4">CTR</span>
            <span
              className="font-mono-data ml-1.5 font-bold"
              style={{ color: asset.thumbnailColor }}
            >
              {asset.ctr.toFixed(2)}%
            </span>
          </div>
          <div>
            <span className="text-text-4">전환</span>
            <span className="font-mono-data ml-1.5 text-text-2">
              {asset.conversions.toLocaleString('ko-KR')}
            </span>
          </div>
          <div>
            <span className="text-text-4">노출</span>
            <span className="font-mono-data ml-1.5 text-text-3">
              {(asset.impressions / 10000).toFixed(0)}만
            </span>
          </div>
          <div>
            <span className="text-text-4">시작</span>
            <span className="ml-1.5 text-text-3">{asset.launchDate.slice(5)}</span>
          </div>
        </div>

        {/* Fatigue bar */}
        <div className="mt-auto space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-text-4">피로도</span>
            <span
              className="text-[10px] font-semibold rounded-full px-1.5 py-0.5"
              style={{ color: fatigue.color, backgroundColor: fatigue.bg }}
            >
              {asset.fatigueIndex}% · {fatigue.label}
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-border overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${asset.fatigueIndex}%`,
                backgroundColor:
                  asset.fatigueIndex >= FATIGUE_CRITICAL
                    ? '#FF4757'
                    : asset.fatigueIndex >= FATIGUE_THRESHOLD
                    ? '#FFB020'
                    : '#2EE8A5',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Fatigue Heatmap ─── */
function FatigueHeatmap() {
  const topCreatives = creativeAssets.slice(0, 6);
  const days = topCreatives[0]?.dailyCtr ?? [];

  function ctrToColor(ctr: number, max: number, min: number): string {
    const norm = (ctr - min) / (max - min || 1);
    if (norm > 0.7) return `rgba(46,232,165,${0.3 + norm * 0.7})`;
    if (norm > 0.4) return `rgba(255,176,32,${0.3 + norm * 0.5})`;
    return `rgba(255,71,87,${0.25 + (1 - norm) * 0.55})`;
  }

  const allCtrs = topCreatives.flatMap((c) => c.dailyCtr.map((d) => d.ctr));
  const globalMax = Math.max(...allCtrs);
  const globalMin = Math.min(...allCtrs);

  return (
    <SectionWrapper
      title="CTR 피로도 히트맵"
      subtitle="소재별 14일간 CTR 변화 (색상: 고→녹, 중→황, 저→적)"
    >
      <div className="overflow-x-auto">
        <div className="min-w-[600px]">
          {/* Day labels */}
          <div className="flex gap-1 mb-1 ml-32">
            {days.map((d) => (
              <div
                key={d.date}
                className="flex-1 text-center text-[9px] text-text-4 truncate"
              >
                {d.date.slice(8)}일
              </div>
            ))}
          </div>

          {/* Rows */}
          {topCreatives.map((asset) => (
            <div key={asset.creativeId} className="flex items-center gap-1 mb-1">
              <div className="w-32 truncate text-[11px] text-text-2 pr-2 text-right">
                {asset.name.split(' - ')[0]}
              </div>
              {asset.dailyCtr.map((d, i) => (
                <div
                  key={i}
                  className="flex-1 h-7 rounded flex items-center justify-center text-[9px] font-mono-data font-bold transition-all"
                  style={{
                    backgroundColor: ctrToColor(d.ctr, globalMax, globalMin),
                    color: 'rgba(255,255,255,0.7)',
                  }}
                  title={`${d.date}: CTR ${d.ctr.toFixed(2)}%`}
                >
                  {d.ctr.toFixed(1)}
                </div>
              ))}
            </div>
          ))}

          {/* Legend */}
          <div className="flex items-center gap-3 mt-3 justify-end">
            <span className="text-[10px] text-text-4">낮음</span>
            {[0, 0.2, 0.4, 0.6, 0.8, 1].map((v) => (
              <div
                key={v}
                className="h-3 w-6 rounded-sm"
                style={{
                  backgroundColor: ctrToColor(
                    globalMin + v * (globalMax - globalMin),
                    globalMax,
                    globalMin
                  ),
                }}
              />
            ))}
            <span className="text-[10px] text-text-4">높음</span>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

/* ─── Scatter Chart ─── */
function ScatterChart() {
  const w = 400;
  const h = 240;
  const padX = 48;
  const padY = 32;

  const maxImp = Math.max(...creativeAssets.map((c) => c.impressions));
  const minImp = Math.min(...creativeAssets.map((c) => c.impressions));
  const maxCtr = Math.max(...creativeAssets.map((c) => c.ctr));
  const minCtr = Math.min(...creativeAssets.map((c) => c.ctr));

  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <SectionWrapper title="성과 산포도" subtitle="CTR vs 노출량 (원 크기: 전환 수)">
      <div className="overflow-x-auto">
        <svg
          width={w}
          height={h}
          className="w-full"
          viewBox={`0 0 ${w} ${h}`}
          style={{ maxHeight: h }}
        >
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((t) => (
            <g key={t}>
              <line
                x1={padX}
                y1={padY + t * (h - padY * 2)}
                x2={w - padX}
                y2={padY + t * (h - padY * 2)}
                stroke="var(--color-border)"
                strokeWidth={0.5}
              />
              <text
                x={padX - 4}
                y={padY + t * (h - padY * 2) + 4}
                textAnchor="end"
                fill="var(--color-text-4)"
                fontSize={9}
              >
                {(maxCtr - t * (maxCtr - minCtr)).toFixed(1)}%
              </text>
            </g>
          ))}

          {/* Axis labels */}
          <text
            x={w / 2}
            y={h - 2}
            textAnchor="middle"
            fill="var(--color-text-4)"
            fontSize={9}
          >
            노출량
          </text>

          {/* Data points */}
          {creativeAssets.map((asset) => {
            const cx =
              padX +
              ((asset.impressions - minImp) / (maxImp - minImp || 1)) * (w - padX * 2);
            const cy =
              padY +
              (1 - (asset.ctr - minCtr) / (maxCtr - minCtr || 1)) * (h - padY * 2);
            const r = 4 + (asset.conversions / 3500) * 12;
            const color = CHANNEL_COLORS[asset.channel] ?? '#6B809C';
            const isHov = hovered === asset.creativeId;

            return (
              <g key={asset.creativeId}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={isHov ? r + 3 : r}
                  fill={color}
                  fillOpacity={isHov ? 0.9 : 0.6}
                  stroke={color}
                  strokeWidth={isHov ? 2 : 1}
                  style={{ cursor: 'pointer', transition: 'all 0.15s' }}
                  onMouseEnter={() => setHovered(asset.creativeId)}
                  onMouseLeave={() => setHovered(null)}
                />
                {isHov && (
                  <text
                    x={cx + r + 4}
                    y={cy + 4}
                    fill="var(--color-text-1)"
                    fontSize={9}
                  >
                    {asset.name.slice(0, 12)}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend */}
      <div className="mt-2 flex flex-wrap gap-3">
        {Object.entries(CHANNEL_LABELS).map(([key, label]) => {
          const hasAssets = creativeAssets.some((a) => a.channel === key);
          if (!hasAssets) return null;
          return (
            <div key={key} className="flex items-center gap-1.5">
              <div
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor:
                    CHANNEL_COLORS[key as keyof typeof CHANNEL_COLORS],
                }}
              />
              <span className="text-[10px] text-text-3">{label}</span>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}

/* ═══════════════════════════════════════ */
/* Main Page                               */
/* ═══════════════════════════════════════ */
export default function CreativePage() {
  const [sortBy, setSortBy] = useState<'ctr' | 'fatigue' | 'conversions'>('ctr');

  const sorted = [...creativeAssets].sort((a, b) => {
    if (sortBy === 'ctr') return b.ctr - a.ctr;
    if (sortBy === 'fatigue') return b.fatigueIndex - a.fatigueIndex;
    return b.conversions - a.conversions;
  });

  const criticalCount = creativeAssets.filter(
    (a) => a.fatigueIndex >= FATIGUE_CRITICAL
  ).length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-bold text-text-1">크리에이티브 성과 분석</h1>
          <p className="text-[12px] text-text-3 mt-1">
            Xpert 소재 피로도 모니터링 + 위닝 프레임워크 + 무한 생산 체계
          </p>
        </div>
        {criticalCount > 0 && (
          <div className="flex items-center gap-2 rounded-lg px-3 py-2 bg-crit/10 border border-crit/30">
            <span className="text-crit text-[18px]">⚠</span>
            <div>
              <div className="text-[12px] font-bold text-crit">교체 필요 소재</div>
              <div className="text-[10px] text-crit/70">
                {criticalCount}개 소재 피로도 임계치 초과
              </div>
            </div>
          </div>
        )}
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-4 gap-4">
        {creativeKpis.map((kpi) => (
          <KpiCard key={kpi.label} data={kpi} />
        ))}
      </div>

      {/* ============================================ */}
      {/* SECTION 1: Competitor Creative Monitoring */}
      {/* ============================================ */}
      <SectionWrapper
        title="경쟁사 크리에이티브 모니터링"
        subtitle="경쟁사 신규/중단 소재 추적 + 위닝 포인트 하이재킹 전략"
      >
        <div className="grid grid-cols-3 gap-4">
          {competitorCreatives.map((comp) => (
            <div
              key={comp.competitor}
              className="glass-card-elevated p-4 flex flex-col gap-3"
              style={{ borderTop: `3px solid ${comp.color}` }}
            >
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="h-8 w-8 rounded-lg flex items-center justify-center text-[12px] font-bold"
                    style={{ background: `${comp.color}20`, color: comp.color }}
                  >
                    {comp.competitor.charAt(0)}
                  </div>
                  <div>
                    <div className="text-[13px] font-bold text-text-1">{comp.competitor}</div>
                    <div className="text-[10px] text-text-4">
                      총 {comp.totalCreatives}개 소재 운영
                    </div>
                  </div>
                </div>
                <div className="text-right font-mono-data text-[10px]">
                  <div>
                    <span className="text-good">+{comp.newThisWeek}</span>
                    <span className="text-text-4 mx-1">/</span>
                    <span className="text-crit">-{comp.stoppedThisWeek}</span>
                  </div>
                  <div className="text-text-4">이번 주</div>
                </div>
              </div>

              {/* Format Distribution */}
              <div>
                <div className="text-[9px] text-text-4 uppercase tracking-wide mb-1.5">소재 포맷 비율</div>
                <div className="h-2 rounded-full bg-border overflow-hidden flex">
                  {comp.topFormats.map((f, i) => (
                    <div
                      key={f.format}
                      className="h-full transition-all"
                      style={{
                        width: `${f.pct}%`,
                        background: comp.color,
                        opacity: 1 - i * 0.25,
                      }}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-3 mt-1">
                  {comp.topFormats.map((f) => (
                    <span key={f.format} className="text-[9px] text-text-4">
                      {f.format} {f.pct}%
                    </span>
                  ))}
                </div>
              </div>

              {/* Avg Lifespan */}
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-text-4">평균 소재 수명</span>
                <span className="font-mono-data font-bold text-text-2">{comp.avgLifespan}일</span>
              </div>

              {/* Winning Points */}
              <div>
                <div className="text-[9px] text-text-4 uppercase tracking-wide mb-1.5">위닝 포인트</div>
                <div className="flex flex-wrap gap-1">
                  {comp.winningPoints.map((wp) => (
                    <span
                      key={wp}
                      className="text-[9px] px-1.5 py-0.5 rounded"
                      style={{ background: `${comp.color}15`, color: `${comp.color}CC` }}
                    >
                      {wp}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hijack Strategy */}
              <div
                className="rounded-lg p-2.5 mt-auto"
                style={{ background: `${comp.color}08`, border: `1px solid ${comp.color}20` }}
              >
                <div className="text-[9px] text-text-4 uppercase tracking-wide mb-1">하이재킹 전략</div>
                <div className="text-[10px] leading-relaxed" style={{ color: `${comp.color}CC` }}>
                  {comp.hijackOpportunity}
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* ============================================ */}
      {/* SECTION 2: Fatigue Lifecycle Model */}
      {/* ============================================ */}
      <SectionWrapper
        title="소재 피로도 수명 주기 모델"
        subtitle="CTR 하락 사전 방지 로직 + 소재별 수명 주기 + 자동 교체 기준선"
      >
        {/* Lifecycle Timeline */}
        <div className="relative">
          {/* Timeline bar */}
          <div className="absolute left-0 right-0 top-[28px] h-1 rounded-full overflow-hidden flex">
            {fatigueLifecycle.map((phase) => (
              <div
                key={phase.phase}
                className="h-full flex-1"
                style={{ background: phase.color }}
              />
            ))}
          </div>

          {/* Phase cards */}
          <div className="grid grid-cols-5 gap-2 relative z-10">
            {fatigueLifecycle.map((phase, i) => (
              <div key={phase.phase} className="flex flex-col items-center">
                {/* Node */}
                <div
                  className="h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white mb-4"
                  style={{ background: phase.color, boxShadow: `0 0 12px ${phase.color}55` }}
                >
                  {i + 1}
                </div>

                {/* Card */}
                <div
                  className="glass-card-elevated p-3 w-full text-center flex flex-col gap-1.5"
                  style={{ borderTop: `2px solid ${phase.color}` }}
                >
                  <div className="text-[11px] font-bold text-text-1">{phase.phase}</div>
                  <div className="font-mono-data text-[10px]" style={{ color: phase.color }}>
                    {phase.dayRange}
                  </div>
                  <div className="text-[9px] text-text-3">{phase.ctrRange}</div>
                  <div
                    className="text-[9px] font-semibold px-2 py-0.5 rounded-full mt-1 inline-block mx-auto"
                    style={{ background: `${phase.color}18`, color: phase.color }}
                  >
                    {phase.action}
                  </div>
                  <p className="text-[9px] text-text-4 leading-relaxed mt-1">{phase.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Auto-replace threshold info */}
        <div className="glass-card p-3 flex items-start gap-3 mt-4">
          <span className="text-[11px] text-warn font-semibold shrink-0">자동 교체 기준</span>
          <p className="text-[10px] text-text-3">
            피로도 60% 도달 시 교체 소재 자동 브리프 생성 → 80% 도달 시 매도비 AI 신규 소재 자동 투입 →
            CTR이 D+0 대비 50% 하락 시 강제 OFF 처리. 모든 임계치는 채널별/소재 유형별 커스터마이징 가능합니다.
          </p>
        </div>
      </SectionWrapper>

      {/* ============================================ */}
      {/* SECTION 3: Winning Creative Framework */}
      {/* ============================================ */}
      <SectionWrapper
        title="위닝 크리에이티브 프레임워크"
        subtitle="Plan → Do → See 3배 단축 프로세스 + 매도비 AI 연동"
      >
        {/* Framework Timeline */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {winningFramework.map((phase, i) => (
            <div
              key={phase.phase}
              className="glass-card-elevated p-4 flex flex-col gap-3 relative overflow-hidden"
              style={{ borderLeft: `3px solid ${phase.color}` }}
            >
              {/* Background letter */}
              <div
                className="absolute top-2 right-3 text-[64px] font-bold leading-none pointer-events-none select-none"
                style={{ color: `${phase.color}08` }}
              >
                {phase.icon}
              </div>

              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-2">
                  <div
                    className="h-8 w-8 rounded-lg flex items-center justify-center text-[14px] font-bold"
                    style={{ background: `${phase.color}20`, color: phase.color }}
                  >
                    {phase.icon}
                  </div>
                  <div>
                    <div className="text-[13px] font-bold text-text-1">{phase.label}</div>
                    <div className="text-[10px] text-text-4">{phase.phase} Phase</div>
                  </div>
                </div>
              </div>

              {/* Duration comparison */}
              <div className="flex items-center gap-3 relative z-10">
                <div className="flex-1">
                  <div className="text-[9px] text-text-4 mb-1">매드업 AI</div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 rounded-full overflow-hidden flex-1 bg-border">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${(parseInt(phase.duration) / parseInt(phase.conventionalDuration)) * 100}%`,
                          background: phase.color,
                        }}
                      />
                    </div>
                    <span className="font-mono-data text-[12px] font-bold" style={{ color: phase.color }}>
                      {phase.duration}
                    </span>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="text-[9px] text-text-4 mb-1">기존 방식</div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 rounded-full overflow-hidden flex-1 bg-border">
                      <div className="h-full rounded-full bg-text-4/30 w-full" />
                    </div>
                    <span className="font-mono-data text-[12px] text-text-4">
                      {phase.conventionalDuration}
                    </span>
                  </div>
                </div>
              </div>

              {/* Steps */}
              <div className="space-y-1.5 relative z-10">
                {phase.steps.map((step, j) => (
                  <div key={j} className="flex items-start gap-1.5 text-[10px] text-text-2">
                    <span
                      className="mt-0.5 shrink-0 h-3.5 w-3.5 rounded flex items-center justify-center text-[8px] font-bold"
                      style={{ background: `${phase.color}20`, color: phase.color }}
                    >
                      {j + 1}
                    </span>
                    {step}
                  </div>
                ))}
              </div>

              {/* Arrow connector (not last) */}
              {i < winningFramework.length - 1 && (
                <div className="absolute -right-3 top-1/2 -translate-y-1/2 z-20 text-text-4 text-[16px]">
                  →
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Total comparison */}
        <div className="glass-card p-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-[11px] text-text-4">총 소요 기간:</span>
            <div className="flex items-center gap-2">
              <span className="font-mono-data text-[16px] font-bold text-uplus">7일</span>
              <span className="text-[10px] text-text-4">매드업 AI</span>
            </div>
            <span className="text-text-4 text-[11px]">vs</span>
            <div className="flex items-center gap-2">
              <span className="font-mono-data text-[16px] font-bold text-text-4">22일</span>
              <span className="text-[10px] text-text-4">기존 방식</span>
            </div>
          </div>
          <div
            className="text-[11px] font-bold px-3 py-1.5 rounded-lg"
            style={{ background: 'rgba(46,232,165,0.1)', color: '#2EE8A5', border: '1px solid rgba(46,232,165,0.2)' }}
          >
            3.1배 단축
          </div>
        </div>
      </SectionWrapper>

      {/* ============================================ */}
      {/* SECTION 4: Creative Label Performance Matrix */}
      {/* ============================================ */}
      <SectionWrapper
        title="소재 레이블링 성과 매트릭스"
        subtitle="소재 레이블 유형별 위닝 검증 결과"
      >
        <div className="space-y-3">
          {creativeLabels.map((cl) => {
            const maxCtr = Math.max(...creativeLabels.map((l) => l.avgCtr));
            return (
              <div
                key={cl.label}
                className="glass-card-elevated p-4 flex items-center gap-4"
                style={{ borderLeft: `3px solid ${cl.color}` }}
              >
                {/* Label name + count */}
                <div className="w-28 shrink-0">
                  <div className="text-[12px] font-bold text-text-1">{cl.label}</div>
                  <div className="text-[10px] text-text-4">{cl.count}개 소재</div>
                </div>

                {/* Metrics grid */}
                <div className="flex-1 grid grid-cols-4 gap-4">
                  <div>
                    <div className="text-[9px] text-text-4 mb-1">평균 CTR</div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 rounded-full bg-border overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${(cl.avgCtr / maxCtr) * 100}%`,
                            background: cl.color,
                          }}
                        />
                      </div>
                      <span className="font-mono-data text-[11px] font-bold" style={{ color: cl.color }}>
                        {cl.avgCtr.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                  <div>
                    <div className="text-[9px] text-text-4 mb-1">평균 전환</div>
                    <span className="font-mono-data text-[12px] font-bold text-text-1">
                      {cl.avgConversions.toLocaleString('ko-KR')}
                    </span>
                  </div>
                  <div>
                    <div className="text-[9px] text-text-4 mb-1">평균 수명</div>
                    <span className="font-mono-data text-[12px] font-bold text-text-2">
                      {cl.avgLifespan}일
                    </span>
                  </div>
                  <div>
                    <div className="text-[9px] text-text-4 mb-1">위닝률</div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 rounded-full bg-border overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${cl.winRate}%`,
                            background:
                              cl.winRate >= 70 ? '#2EE8A5' : cl.winRate >= 50 ? '#FFB020' : '#FF4757',
                          }}
                        />
                      </div>
                      <span
                        className="font-mono-data text-[11px] font-bold"
                        style={{
                          color:
                            cl.winRate >= 70 ? '#2EE8A5' : cl.winRate >= 50 ? '#FFB020' : '#FF4757',
                        }}
                      >
                        {cl.winRate}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Example tags */}
                <div className="w-40 shrink-0 flex flex-wrap gap-1 justify-end">
                  {cl.examples.map((ex) => (
                    <span
                      key={ex}
                      className="text-[9px] px-1.5 py-0.5 rounded bg-border/60 text-text-3"
                    >
                      {ex}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </SectionWrapper>

      {/* ============================================ */}
      {/* SECTION 5: Creative Gallery */}
      {/* ============================================ */}
      <SectionWrapper
        title="소재 갤러리"
        subtitle={`전체 ${creativeAssets.length}개 운영 소재`}
        action={
          <div className="flex items-center gap-1 rounded-lg bg-border/50 p-0.5">
            {(['ctr', 'fatigue', 'conversions'] as const).map((key) => (
              <button
                key={key}
                onClick={() => setSortBy(key)}
                className={cn(
                  'rounded px-2.5 py-1 text-[11px] font-medium transition-all',
                  sortBy === key
                    ? 'bg-uplus text-white'
                    : 'text-text-3 hover:text-text-2'
                )}
              >
                {key === 'ctr' ? 'CTR 순' : key === 'fatigue' ? '피로도 순' : '전환 순'}
              </button>
            ))}
          </div>
        }
      >
        <div className="grid grid-cols-3 gap-4">
          {sorted.map((asset) => (
            <CreativeCard key={asset.creativeId} asset={asset} />
          ))}
        </div>
      </SectionWrapper>

      {/* ============================================ */}
      {/* SECTION 6: Heatmap + Scatter */}
      {/* ============================================ */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-7">
          <FatigueHeatmap />
        </div>
        <div className="col-span-5">
          <ScatterChart />
        </div>
      </div>

      {/* ============================================ */}
      {/* SECTION 7: Infinite Creative Production Pipeline */}
      {/* ============================================ */}
      <SectionWrapper
        title="무한 크리에이티브 생산 체계"
        subtitle="매도비 + Xpert 솔루션 파이프라인 | AI 기반 소재 자동 생산 → 배포 → 최적화"
      >
        {/* Pipeline Stages */}
        <div className="relative">
          {/* Connector line */}
          <div className="absolute left-0 right-0 top-[40px] h-0.5 bg-border z-0" />

          <div className="grid grid-cols-5 gap-3 relative z-10">
            {productionPipeline.map((stage, i) => (
              <div key={stage.stage} className="flex flex-col items-center">
                {/* Node circle */}
                <div
                  className="h-10 w-10 rounded-full flex items-center justify-center text-[12px] font-bold text-white mb-3 relative"
                  style={{
                    background: `linear-gradient(135deg, ${stage.color}, ${stage.color}88)`,
                    boxShadow: `0 0 16px ${stage.color}44`,
                  }}
                >
                  {i + 1}
                  {/* Arrow to next */}
                  {i < productionPipeline.length - 1 && (
                    <div
                      className="absolute -right-[calc(50%+6px)] top-1/2 -translate-y-1/2 text-text-4 text-[14px]"
                    >
                      →
                    </div>
                  )}
                </div>

                {/* Card */}
                <div
                  className="glass-card-elevated p-3 w-full flex flex-col gap-2"
                  style={{ borderTop: `2px solid ${stage.color}` }}
                >
                  <div className="text-[11px] font-bold text-text-1 text-center">{stage.stage}</div>
                  <div
                    className="text-[10px] font-semibold text-center px-2 py-0.5 rounded-full mx-auto"
                    style={{ background: `${stage.color}18`, color: stage.color }}
                  >
                    {stage.tool}
                  </div>
                  <p className="text-[9px] text-text-4 text-center leading-relaxed">
                    {stage.description}
                  </p>

                  {/* Metrics */}
                  <div className="pt-2 border-t border-border space-y-1.5">
                    <div className="flex items-center justify-between text-[9px]">
                      <span className="text-text-4">일 산출량</span>
                      <span className="font-mono-data font-bold text-text-2">
                        {stage.outputPerDay}건
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-[9px] mb-0.5">
                        <span className="text-text-4">자동화율</span>
                        <span className="font-mono-data font-bold" style={{ color: stage.color }}>
                          {stage.automationRate}%
                        </span>
                      </div>
                      <div className="h-1 rounded-full bg-border overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${stage.automationRate}%`,
                            background: stage.color,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary stats */}
        <div className="grid grid-cols-3 gap-4 mt-4">
          {creativeTypePerf.map((tp) => (
            <div
              key={tp.type}
              className="glass-card p-3 flex items-center gap-3"
              style={{ borderLeft: `3px solid ${tp.color}` }}
            >
              <div
                className="h-10 w-10 rounded-lg flex items-center justify-center text-[14px] font-bold shrink-0"
                style={{ background: `${tp.color}18`, color: tp.color }}
              >
                {tp.count}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[12px] font-bold text-text-1">{tp.label}</div>
                <div className="grid grid-cols-3 gap-2 mt-1 text-[9px]">
                  <div>
                    <span className="text-text-4 block">평균 CTR</span>
                    <span className="font-mono-data font-bold" style={{ color: tp.color }}>
                      {tp.avgCtr.toFixed(2)}%
                    </span>
                  </div>
                  <div>
                    <span className="text-text-4 block">평균 전환</span>
                    <span className="font-mono-data font-bold text-text-2">
                      {tp.avgConversions.toLocaleString('ko-KR')}
                    </span>
                  </div>
                  <div>
                    <span className="text-text-4 block">최적 채널</span>
                    <span className="text-text-2 font-semibold">{tp.bestChannel}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* ============================================ */}
      {/* AI Insight */}
      {/* ============================================ */}
      <InsightCard
        title="크리에이티브 종합 분석 & 전략 권고"
        description={`현재 ${criticalCount}개 소재가 피로도 80%를 초과하여 즉시 교체가 필요합니다. 경쟁사 모니터링 결과 리브모바일이 이번 주 8개 신규 소재를 투입하며 "최저가" 키워드 공세를 강화 중이므로, 네트워크 품질+가격 복합 소구 대응 소재를 48시간 내 제작 권장합니다. 소재 레이블 분석에서 "긴급성/한정" 유형이 위닝률 83%로 최고 성과를 보이고 있으나 수명이 12일로 짧아, 매도비 AI를 통한 주 2회 자동 갱신 세팅을 추천합니다. Plan→Do→See 7일 사이클로 전환하면 월간 소재 생산량을 현재 48개에서 120개로 확대 가능하며, 피로도 관리 자동화와 결합 시 평균 CTR 0.5%p 추가 상승이 예측됩니다.`}
        severity="high"
        action="소재 교체 계획 + 경쟁 대응 소재 생성"
      />
    </div>
  );
}
