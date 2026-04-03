'use client';

import KpiCard from '@/components/cards/KpiCard';
import InsightCard from '@/components/cards/InsightCard';
import SectionWrapper from '@/components/shared/SectionWrapper';
import { formatNumber, formatCurrency, formatPercent } from '@/lib/utils';
import {
  saKpis,
  journeyKeywords,
  bidWeightMatrix,
  planSegments,
  dayLabels,
  hourLabels,
  heatmapData,
  automationSolutions,
  automationSummary,
  crossChannelSynergy,
  channelOverlap,
  tdAssets,
  extensionAssets,
  competitorTds,
} from '@/data/sa-optimize';

/* ─── Helper: Heatmap cell color ─── */
function heatColor(v: number): string {
  if (v >= 90) return 'rgba(46, 232, 165, 0.85)';
  if (v >= 75) return 'rgba(46, 232, 165, 0.55)';
  if (v >= 60) return 'rgba(59, 130, 246, 0.55)';
  if (v >= 45) return 'rgba(59, 130, 246, 0.35)';
  if (v >= 30) return 'rgba(167, 139, 250, 0.35)';
  if (v >= 15) return 'rgba(167, 139, 250, 0.18)';
  return 'rgba(110, 129, 153, 0.12)';
}

/* ─── Helper: Competition badge color ─── */
function compColor(c: 'low' | 'medium' | 'high') {
  if (c === 'low') return { bg: 'bg-good/10', text: 'text-good', ring: 'ring-good/20' };
  if (c === 'medium') return { bg: 'bg-warn/10', text: 'text-warn', ring: 'ring-warn/20' };
  return { bg: 'bg-crit/10', text: 'text-crit', ring: 'ring-crit/20' };
}

/* ─── Section Heading ─── */
function SNum({ n, label }: { n: string; label: string }) {
  return (
    <p className="text-[10px] font-semibold mb-2 flex items-baseline gap-2">
      <span className="text-text-4 font-mono-data">{n}</span>
      <span className="text-text-1 uppercase tracking-wider text-[11px]">{label}</span>
    </p>
  );
}

/* ─── Mini Bar (inline horizontal bar) ─── */
function MiniBar({ pct, color }: { pct: number; color: string }) {
  return (
    <div className="progress-thin w-full">
      <div className="progress-thin-fill" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

export default function SaOptimizePage() {
  /* Journey funnel total for percentage calc */
  const journeyTotal = journeyKeywords.reduce((s, j) => s + j.keywordCount, 0);

  return (
    <div className="page-container space-y-6 animate-fade-in">
      {/* ═══ Page Header ═══ */}
      <div className="page-header">
        <h1>SA 최적화 전략</h1>
        <p>검색광고 구매 여정 기반 키워드 관리 + 입찰 효율 고도화 + 자동화 솔루션</p>
      </div>

      {/* System status bar */}
      <div className="glass-card py-1.5 px-4 flex justify-between items-center">
        {[
          { label: 'SA 예산 비중', value: '85%', color: '#E040FB' },
          { label: '활성 키워드', value: '2,847', color: '#3B82F6' },
          { label: '자동입찰 적용', value: '78%', color: '#2EE8A5' },
          { label: '마일럿 연동', value: '정상', color: '#10B981' },
          { label: '실시간 순위 모니터링', value: 'ON', color: '#10B981' },
        ].map((s) => (
          <div key={s.label} className="flex items-center gap-1.5">
            <span
              className="h-1.5 w-1.5 rounded-full flex-shrink-0"
              style={{ background: s.color, boxShadow: `0 0 4px ${s.color}` }}
            />
            <span className="text-[9px] text-text-3 font-mono-data">
              {s.label} {s.value}
            </span>
          </div>
        ))}
      </div>

      {/* ═══ 00 KPI Strip ═══ */}
      <div>
        <SNum n="00" label="SA 핵심 성과" />
        <div className="grid grid-cols-5 gap-4">
          {saKpis.map((kpi) => (
            <KpiCard key={kpi.label} data={kpi} />
          ))}
        </div>
      </div>

      {/* ═══ 01 구매 여정 기반 키워드 관리 ═══ */}
      <div>
        <SNum n="01" label="구매 여정 기반 키워드 관리" />

        {/* Journey pipeline visualization */}
        <SectionWrapper title="구매 여정 파이프라인" subtitle="5단계 키워드 전략 × 예산 배분">
          {/* Pipeline flow - horizontal stages */}
          <div className="relative">
            {/* Connection line */}
            <div className="absolute top-[38px] left-[5%] right-[5%] h-[2px] z-0">
              <svg width="100%" height="2" className="overflow-visible">
                <line x1="0" y1="1" x2="100%" y2="1" stroke="#1c2544" strokeWidth="2" />
                <line
                  x1="0" y1="1" x2="100%" y2="1"
                  stroke="url(#pipeGrad)" strokeWidth="2"
                  strokeDasharray="6 4"
                  style={{ animation: 'dot-flow 2s linear infinite' }}
                />
                <defs>
                  <linearGradient id="pipeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#60A5FA" />
                    <stop offset="25%" stopColor="#3B82F6" />
                    <stop offset="50%" stopColor="#A78BFA" />
                    <stop offset="75%" stopColor="#2EE8A5" />
                    <stop offset="100%" stopColor="#FFB020" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div className="grid grid-cols-5 gap-3 relative z-10">
              {journeyKeywords.map((stage) => (
                <div
                  key={stage.stage}
                  className="glass-card-elevated p-3 flex flex-col gap-2 group hover:border-[color:var(--hover-c)] transition-all duration-300"
                  style={{ '--hover-c': stage.color } as React.CSSProperties}
                >
                  {/* Stage header */}
                  <div className="flex items-center gap-2">
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-sm shrink-0"
                      style={{ background: `${stage.color}18`, border: `1px solid ${stage.color}30` }}
                    >
                      {stage.icon}
                    </div>
                    <div>
                      <div className="text-[12px] font-semibold text-text-1">{stage.label}</div>
                      <div className="text-[9px] text-text-4">{stage.description}</div>
                    </div>
                  </div>

                  {/* Strategy tag */}
                  <div
                    className="text-[9px] px-2 py-1 rounded-md leading-tight"
                    style={{ background: `${stage.color}10`, color: stage.color, border: `1px solid ${stage.color}20` }}
                  >
                    {stage.strategy}
                  </div>

                  {/* Keywords sample */}
                  <div className="flex flex-wrap gap-1">
                    {stage.keywords.slice(0, 3).map((kw) => (
                      <span key={kw} className="text-[9px] bg-white/[0.04] text-text-3 rounded px-1.5 py-0.5 border border-border/50">
                        {kw}
                      </span>
                    ))}
                    {stage.keywords.length > 3 && (
                      <span className="text-[9px] text-text-4">+{stage.keywords.length - 3}</span>
                    )}
                  </div>

                  {/* Metrics */}
                  <div className="border-t border-border/40 pt-2 space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] text-text-4">키워드</span>
                      <span className="font-mono-data text-[11px] font-semibold text-text-1">{formatNumber(stage.keywordCount)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] text-text-4">평균 CPC</span>
                      <span className="font-mono-data text-[11px] text-text-2">{formatCurrency(stage.avgCpc)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] text-text-4">CVR</span>
                      <span className="font-mono-data text-[11px]" style={{ color: stage.color }}>{formatPercent(stage.cvr)}</span>
                    </div>

                    {/* Budget bar */}
                    <div>
                      <div className="flex justify-between items-center mb-0.5">
                        <span className="text-[9px] text-text-4">예산</span>
                        <span className="font-mono-data text-[10px] font-semibold" style={{ color: stage.color }}>{stage.budgetPct}%</span>
                      </div>
                      <MiniBar pct={stage.budgetPct * (100 / 35)} color={stage.color} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary row */}
          <div className="mt-4 grid grid-cols-4 gap-3">
            {[
              { label: '총 관리 키워드', value: formatNumber(journeyTotal), color: '#3B82F6' },
              { label: '정보탐색+구매확정 집중률', value: '63%', color: '#2EE8A5' },
              { label: '구매확정 CVR', value: '8.7%', color: '#E040FB' },
              { label: '단계별 CPC 편차', value: '₩680~₩2,180', color: '#FFB020' },
            ].map((item) => (
              <div key={item.label} className="glass-card-elevated p-3 text-center">
                <div className="font-mono-data text-lg font-bold" style={{ color: item.color }}>{item.value}</div>
                <div className="text-[10px] text-text-3 mt-0.5">{item.label}</div>
              </div>
            ))}
          </div>
        </SectionWrapper>
      </div>

      {/* ═══ 02 입찰 효율 고도화 ═══ */}
      <div>
        <SNum n="02" label="입찰 효율 고도화" />
        <div className="grid grid-cols-12 gap-4">

          {/* 2-A: 입찰 가중치 매트릭스 — 5 cols */}
          <div className="col-span-5">
            <SectionWrapper title="연령/성별/디바이스 입찰 가중치" subtitle="세그먼트별 가중치 매트릭스 (기준: 1.0)">
              <div className="overflow-x-auto">
                <table className="w-full text-[11px]">
                  <thead>
                    <tr className="border-b border-border text-text-4 text-left">
                      <th className="pb-2.5 pr-3 font-medium">세그먼트</th>
                      <th className="pb-2.5 pr-3 font-medium text-center">📱 모바일</th>
                      <th className="pb-2.5 pr-3 font-medium text-center">🖥️ PC</th>
                      <th className="pb-2.5 font-medium text-center">📟 태블릿</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bidWeightMatrix.map((row) => (
                      <tr key={row.segment} className="border-b border-border/30 table-row-hover">
                        <td className="py-2 pr-3 text-text-2 font-medium">{row.segment}</td>
                        {[row.mobile, row.desktop, row.tablet].map((val, i) => {
                          const intensity = Math.min((val - 0.5) / 1.2, 1);
                          const bg = val >= 1.3
                            ? `rgba(46, 232, 165, ${intensity * 0.25})`
                            : val >= 1.0
                              ? `rgba(59, 130, 246, ${intensity * 0.2})`
                              : `rgba(255, 71, 87, ${(1 - val) * 0.2})`;
                          return (
                            <td
                              key={i}
                              className="py-2 px-2 text-center font-mono-data font-semibold"
                              style={{ background: bg, color: val >= 1.3 ? '#2EE8A5' : val >= 1.0 ? '#60A5FA' : '#FF4757' }}
                            >
                              ×{val.toFixed(1)}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[9px] text-text-4 mt-2">
                * 여성 30대 모바일(×1.6)이 최고 효율 세그먼트 — 입찰가 60% 상향 권장
              </p>
            </SectionWrapper>
          </div>

          {/* 2-B: 요금제별 세그먼트 성과 — 7 cols */}
          <div className="col-span-7">
            <SectionWrapper title="요금제별 세그먼트 성과" subtitle="요금대별 전환 효율 비교">
              <div className="space-y-3">
                {planSegments.map((plan) => (
                  <div key={plan.plan} className="glass-card-elevated p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: plan.color }} />
                        <span className="text-[12px] font-semibold text-text-1">{plan.plan}</span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-white/[0.04] text-text-3 border border-border/40">
                          예산 {plan.budgetPct}%
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="text-[9px] text-text-4">CPA</div>
                          <div className="font-mono-data text-[12px] font-semibold text-warn">{formatCurrency(plan.cpa)}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-[9px] text-text-4">CVR</div>
                          <div className="font-mono-data text-[12px] font-semibold text-good">{formatPercent(plan.cvr)}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-[9px] text-text-4">전환</div>
                          <div className="font-mono-data text-[12px] font-semibold text-text-1">{formatNumber(plan.conversions)}</div>
                        </div>
                      </div>
                    </div>
                    {/* Stacked bar showing impressions -> clicks -> conversions funnel */}
                    <div className="flex h-2 rounded-full overflow-hidden">
                      <div style={{ width: '100%', background: `${plan.color}20` }} className="relative rounded-full overflow-hidden">
                        <div
                          style={{ width: `${(plan.clicks / plan.impressions) * 100 * 3}%`, background: `${plan.color}50` }}
                          className="absolute left-0 top-0 h-full rounded-full"
                        />
                        <div
                          style={{ width: `${(plan.conversions / plan.impressions) * 100 * 30}%`, background: plan.color }}
                          className="absolute left-0 top-0 h-full rounded-full"
                        />
                      </div>
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className="text-[9px] text-text-4">노출 {formatNumber(plan.impressions)}</span>
                      <span className="text-[9px] text-text-4">클릭 {formatNumber(plan.clicks)}</span>
                      <span className="text-[9px] text-text-4">전환 {formatNumber(plan.conversions)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </SectionWrapper>
          </div>
        </div>

        {/* 2-C & 2-D row */}
        <div className="grid grid-cols-12 gap-4 mt-4">

          {/* 2-C: 시간대별 성과 히트맵 — full width */}
          <div className="col-span-12">
            <SectionWrapper title="시간대별 CPA 효율 히트맵" subtitle="요일 × 시간 | 월·화 높은 성과, 주말 효율 감소">
              <div className="overflow-x-auto">
                <table className="w-full border-separate" style={{ borderSpacing: '2px' }}>
                  <thead>
                    <tr>
                      <th className="text-[9px] text-text-4 font-medium w-8 pb-1" />
                      {hourLabels.map((h) => (
                        <th key={h} className="text-[9px] text-text-4 font-medium text-center pb-1 font-mono-data">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {dayLabels.map((day, di) => (
                      <tr key={day}>
                        <td className="text-[10px] text-text-3 font-medium pr-1 text-right">{day}</td>
                        {heatmapData[di].map((val, hi) => (
                          <td
                            key={hi}
                            className="w-[3.2%] aspect-square rounded-[3px] relative group cursor-default"
                            style={{ background: heatColor(val) }}
                            title={`${day} ${hourLabels[hi]}시 — 효율: ${val}`}
                          >
                            {/* Tooltip on hover */}
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block z-20">
                              <div className="glass-card px-2 py-1 text-[9px] text-text-2 whitespace-nowrap font-mono-data shadow-xl">
                                {day} {hourLabels[hi]}시 효율:{val}
                              </div>
                            </div>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Legend */}
              <div className="flex items-center gap-1.5 mt-3 justify-end">
                <span className="text-[9px] text-text-4">낮음</span>
                {[12, 30, 45, 60, 75, 90].map((v) => (
                  <span key={v} className="h-3 w-5 rounded-[2px]" style={{ background: heatColor(v) }} />
                ))}
                <span className="text-[9px] text-text-4">높음</span>
              </div>
              <div className="mt-2 rounded-lg bg-madup/5 border border-madup/20 p-2.5">
                <p className="text-[10px] text-madup-lite font-medium">
                  💡 월·화 09-11시, 14-16시가 최고 효율 구간 — 해당 시간대 입찰가 +20% 자동 가중 적용 중
                </p>
                <p className="text-[9px] text-text-3 mt-0.5">
                  주말(토·일) 전체 시간대 효율 50% 이하 — 입찰가 자동 감액(-40%) 적용
                </p>
              </div>
            </SectionWrapper>
          </div>

        </div>
      </div>

      {/* ═══ 03 자동화 솔루션 연동 ═══ */}
      <div>
        <SNum n="03" label="자동화 솔루션 연동" />

        {/* Summary strip */}
        <div className="grid grid-cols-4 gap-3 mb-4">
          {[
            { label: '자동화 비율', value: `${automationSummary.totalAutomated}%`, color: '#3B82F6' },
            { label: '월간 절감 공수', value: `${automationSummary.manualHoursSaved}시간`, color: '#2EE8A5' },
            { label: '비용 절감률', value: `${automationSummary.costSavingPct}%`, color: '#E040FB' },
            { label: '평균 대응 시간', value: `${automationSummary.responseTime}분`, color: '#FFB020' },
          ].map((item) => (
            <div key={item.label} className="glass-card-elevated p-3 text-center">
              <div className="font-mono-data text-xl font-bold" style={{ color: item.color }}>{item.value}</div>
              <div className="text-[10px] text-text-3 mt-0.5">{item.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3">
          {automationSolutions.map((sol) => (
            <div key={sol.name} className="glass-card p-4 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold text-text-1">{sol.name}</span>
                <span
                  className={`text-[9px] font-medium px-1.5 py-0.5 rounded-full ring-1 ${
                    sol.status === 'active'
                      ? 'bg-good/[0.08] text-good/90 ring-good/20'
                      : sol.status === 'pilot'
                        ? 'bg-warn/[0.08] text-warn/90 ring-warn/20'
                        : 'bg-neutral/[0.08] text-neutral/90 ring-neutral/20'
                  }`}
                >
                  {sol.status === 'active' ? '운영중' : sol.status === 'pilot' ? '파일럿' : '예정'}
                </span>
              </div>
              <p className="text-[10px] text-text-3 leading-relaxed">{sol.description}</p>
              <div className="border-t border-border/40 pt-2 flex items-center justify-between">
                <span className="text-[9px] text-text-4">{sol.metric}</span>
                <span className="font-mono-data text-[14px] font-bold" style={{ color: sol.color }}>{sol.metricValue}</span>
              </div>
              {/* Improvement bar */}
              <MiniBar pct={Math.min(sol.improvement * 1.1, 100)} color={sol.color} />
            </div>
          ))}
        </div>
      </div>


      {/* ═══ 04 SA ↔ DA 시너지 ═══ */}
      <div>
        <SNum n="04" label="SA ↔ DA 크로스채널 시너지" />
        <div className="grid grid-cols-12 gap-4">

          {/* 5-A: 시너지 성과 비교 — 7 cols */}
          <div className="col-span-7">
            <SectionWrapper title="SA+DA 시너지 성과" subtitle="단독 운영 vs 크로스채널 연동 효과">
              <div className="overflow-x-auto">
                <table className="w-full text-[11px]">
                  <thead>
                    <tr className="border-b border-border text-text-4 text-left">
                      <th className="pb-2.5 pr-4 font-medium">지표</th>
                      <th className="pb-2.5 pr-4 font-medium text-right">SA 단독</th>
                      <th className="pb-2.5 pr-4 font-medium text-right">DA 단독</th>
                      <th className="pb-2.5 pr-4 font-medium text-right">SA + DA</th>
                      <th className="pb-2.5 font-medium text-right">시너지</th>
                    </tr>
                  </thead>
                  <tbody>
                    {crossChannelSynergy.map((row) => (
                      <tr key={row.metric} className="border-b border-border/30 table-row-hover">
                        <td className="py-2.5 pr-4 font-medium text-text-1">{row.metric}</td>
                        <td className="py-2.5 pr-4 text-right font-mono-data text-text-3">
                          {row.unit === '원' ? formatCurrency(row.saOnly) : row.unit === '%' && row.saOnly > 100 ? `${row.saOnly}%` : row.unit === '건' ? `${formatNumber(row.saOnly)}건` : `${row.saOnly}%`}
                        </td>
                        <td className="py-2.5 pr-4 text-right font-mono-data text-text-4">
                          {row.unit === '원' ? formatCurrency(row.daOnly) : row.unit === '건' ? `${formatNumber(row.daOnly)}건` : `${row.daOnly}%`}
                        </td>
                        <td className="py-2.5 pr-4 text-right font-mono-data font-semibold text-text-1">
                          {row.unit === '원' ? formatCurrency(row.saPlusDa) : row.unit === '건' ? `${formatNumber(row.saPlusDa)}건` : `${row.saPlusDa}%`}
                        </td>
                        <td className={`py-2.5 text-right font-mono-data font-semibold ${row.synergy > 0 ? 'text-good' : 'text-crit'}`}>
                          {row.synergy > 0 ? '+' : ''}{row.synergy}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-3 rounded-lg bg-good/5 border border-good/20 p-2.5">
                <p className="text-[10px] text-good font-medium">
                  SA+DA 연동 시 CPA 13.8% 절감, CVR 21.4% 상승 — 크로스채널 시너지 효과 확인
                </p>
              </div>
            </SectionWrapper>
          </div>

          {/* 5-B: 채널 도달 커버리지 — 5 cols */}
          <div className="col-span-5">
            <SectionWrapper title="채널 도달 커버리지" subtitle="SA가 커버 못하는 잠재유저 → DA 선제 터치">
              {/* Venn-diagram style SVG */}
              <div className="flex justify-center mt-2">
                <svg width="240" height="180" viewBox="0 0 240 180" className="overflow-visible">
                  {/* SA circle */}
                  <circle cx="95" cy="90" r="65" fill="rgba(59, 130, 246, 0.12)" stroke="#3B82F6" strokeWidth="1.5" />
                  <text x="65" y="88" className="text-[10px] font-semibold" fill="#3B82F6">SA</text>
                  <text x="65" y="102" className="text-[9px]" fill="#6E8199">{channelOverlap.saReach}%</text>

                  {/* DA circle */}
                  <circle cx="145" cy="90" r="55" fill="rgba(255, 176, 32, 0.12)" stroke="#FFB020" strokeWidth="1.5" />
                  <text x="160" y="88" className="text-[10px] font-semibold" fill="#FFB020">DA</text>
                  <text x="160" y="102" className="text-[9px]" fill="#6E8199">{channelOverlap.daReach}%</text>

                  {/* Overlap zone */}
                  <text x="118" y="85" textAnchor="middle" className="text-[9px] font-semibold" fill="#E040FB">중복</text>
                  <text x="118" y="98" textAnchor="middle" className="text-[10px] font-bold font-mono-data" fill="#E040FB">{channelOverlap.overlap}%</text>

                  {/* DA incremental reach arrow */}
                  <path d="M 180 60 Q 210 40 220 65" fill="none" stroke="#2EE8A5" strokeWidth="1.5" markerEnd="url(#arr)" />
                  <defs>
                    <marker id="arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                      <path d="M 0 0 L 6 3 L 0 6 Z" fill="#2EE8A5" />
                    </marker>
                  </defs>
                  <text x="222" y="55" className="text-[8px]" fill="#2EE8A5">DA 추가 도달</text>
                  <text x="222" y="67" className="text-[9px] font-bold font-mono-data" fill="#2EE8A5">+{channelOverlap.daIncrementalReach}%</text>

                  {/* Control label */}
                  <text x="120" y="168" textAnchor="middle" className="text-[9px]" fill="#6E8199">매체 중복률 {channelOverlap.overlap}% 제어 중</text>
                </svg>
              </div>

              <div className="space-y-2 mt-3">
                {[
                  { label: 'SA 전용 도달', value: `${channelOverlap.saUnreachedByDa}%`, color: '#3B82F6' },
                  { label: 'DA 추가 도달', value: `${channelOverlap.daIncrementalReach}%`, color: '#FFB020' },
                  { label: 'SA+DA 중복', value: `${channelOverlap.overlap}%`, color: '#E040FB' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between text-[10px]">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full" style={{ background: item.color }} />
                      <span className="text-text-2">{item.label}</span>
                    </div>
                    <span className="font-mono-data font-semibold" style={{ color: item.color }}>{item.value}</span>
                  </div>
                ))}
              </div>
            </SectionWrapper>
          </div>
        </div>
      </div>

      {/* ═══ 05 T&D 소재 운영 ═══ */}
      <div>
        <SNum n="05" label="T&D 소재 운영" />
        <div className="grid grid-cols-12 gap-4">

          {/* 6-A: 소재 성과 — 8 cols */}
          <div className="col-span-8">
            <SectionWrapper title="T&D 소재 성과" subtitle="할인율 포함 T&D + 확장소재 현황">
              <div className="space-y-2">
                {tdAssets.map((td) => (
                  <div key={td.id} className="glass-card-elevated p-3 table-row-hover">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-[8px] font-medium px-1.5 py-0.5 rounded ${
                            td.type === 'discount' ? 'bg-crit/10 text-crit' :
                            td.type === 'promo' ? 'bg-warn/10 text-warn' :
                            td.type === 'extension' ? 'bg-uplus/10 text-uplus-lite' :
                            'bg-white/[0.05] text-text-3'
                          }`}>
                            {td.type === 'discount' ? '할인' : td.type === 'promo' ? '프로모션' : td.type === 'extension' ? '확장' : '일반'}
                          </span>
                          <span className={`text-[8px] font-medium px-1.5 py-0.5 rounded-full ${
                            td.status === 'active' ? 'bg-good/[0.08] text-good' :
                            td.status === 'testing' ? 'bg-warn/[0.08] text-warn' :
                            'bg-neutral/[0.08] text-neutral'
                          }`}>
                            {td.status === 'active' ? '운영중' : td.status === 'testing' ? '테스트' : '일시중지'}
                          </span>
                        </div>
                        <p className="text-[12px] font-semibold text-text-1 truncate">{td.title}</p>
                        <p className="text-[10px] text-text-3 mt-0.5 truncate">{td.description}</p>
                      </div>
                      <div className="flex items-center gap-4 shrink-0">
                        <div className="text-right">
                          <div className="text-[9px] text-text-4">CTR</div>
                          <div className="font-mono-data text-[13px] font-semibold text-madup">{td.ctr}%</div>
                        </div>
                        <div className="text-right">
                          <div className="text-[9px] text-text-4">CVR</div>
                          <div className="font-mono-data text-[13px] font-semibold text-good">{td.cvr}%</div>
                        </div>
                        <div className="text-right">
                          <div className="text-[9px] text-text-4">노출</div>
                          <div className="font-mono-data text-[11px] text-text-2">{formatNumber(td.impressions)}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </SectionWrapper>
          </div>

          {/* 6-B: 확장소재 + 경쟁사 모니터링 — 4 cols */}
          <div className="col-span-4 space-y-4">
            {/* Extension assets */}
            <SectionWrapper title="확장소재 운영" subtitle="CTR 리프트 효과">
              <div className="space-y-2">
                {extensionAssets.map((ext) => (
                  <div key={ext.type} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`h-1.5 w-1.5 rounded-full ${ext.status === 'active' ? 'bg-good' : 'bg-neutral'}`} />
                      <span className="text-[11px] text-text-2">{ext.type}</span>
                      <span className="text-[9px] text-text-4 font-mono-data">{ext.count}개</span>
                    </div>
                    <span className="font-mono-data text-[11px] font-semibold text-good">+{ext.avgCtrLift}%</span>
                  </div>
                ))}
              </div>
            </SectionWrapper>

            {/* Competitor T&D monitoring */}
            <SectionWrapper title="경쟁사 T&D 모니터링" subtitle="주요 경쟁사 소재 현황">
              <div className="space-y-2.5">
                {competitorTds.map((comp) => (
                  <div key={comp.competitor} className="glass-card-elevated p-2.5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-semibold" style={{ color: comp.color }}>{comp.competitor}</span>
                      <span className="text-[9px] text-text-4 font-mono-data">평균 {comp.avgPosition}위</span>
                    </div>
                    <p className="text-[10px] text-text-2 truncate">{comp.mainTitle}</p>
                    <span className="text-[9px] text-text-4 mt-0.5 inline-block">{comp.emphasis}</span>
                  </div>
                ))}
              </div>
            </SectionWrapper>
          </div>
        </div>
      </div>

      {/* ═══ AI Insight ═══ */}
      <InsightCard
        title="SA 최적화 종합 권고"
        description="현재 SA 예산 85% 중 정보탐색+구매확정 단계에 63%를 집중 배분하여 CVR 3.4%를 달성했습니다. 추가 개선 포인트: (1) 여성 30대 모바일 세그먼트 입찰가 +60% 상향으로 CPA 12% 추가 절감 예상, (2) 월·화 09-16시 입찰 강화로 주간 효율 18% 개선 가능, (3) 롱테일 '시니어/프로모션' 클러스터에서 저경쟁 고전환 키워드 48개 추가 발굴 권장. SA+DA 크로스채널 연동 시너지를 유지하면서 전체 CPA를 15,200원까지 낮출 수 있습니다."
        severity="medium"
        action="최적화 시뮬레이션 실행"
      />

      {/* ═══ Footer ═══ */}
      <div className="text-[10px] text-text-4 font-mono-data text-center pb-2">
        마지막 데이터 동기화: 2026-03-31 14:32:07 KST&nbsp;&nbsp;|&nbsp;&nbsp;SA 자동입찰 엔진 v2.4.1&nbsp;&nbsp;|&nbsp;&nbsp;다음 입찰 조정: 3분 후
      </div>
    </div>
  );
}
