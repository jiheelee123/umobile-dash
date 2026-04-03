'use client';

import { useState } from 'react';
import KpiCard from '@/components/cards/KpiCard';
import InsightCard from '@/components/cards/InsightCard';
import SectionWrapper from '@/components/shared/SectionWrapper';
import { cn } from '@/lib/utils';
import { AI_PLATFORM_COLORS } from '@/lib/colors';
import {
  platformMetrics,
  geoKpis,
  keywordResults,
  aiResponseSamples,
  competitorMentions,
  contentLiftData,
  eeatScores,
  tagAuditData,
  onboardingRoadmap,
} from '@/data/geo-ai';

/* ────────────────────────────────────────────
   Sub-components
   ──────────────────────────────────────────── */

function PlatformCard({ metric }: { metric: typeof platformMetrics[0] }) {
  const trendPositive = metric.trend > 0;
  const max = Math.max(...metric.weeklyMentions);
  const min = Math.min(...metric.weeklyMentions);
  const range = max - min || 1;
  const w = 120;
  const h = 32;
  const points = metric.weeklyMentions
    .map((v, i) => {
      const x = (i / (metric.weeklyMentions.length - 1)) * w;
      const y = h - ((v - min) / range) * h;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div
      className="glass-card glass-card-hover p-5 flex flex-col gap-3 animate-fade-in"
      style={{ borderTop: `2px solid ${metric.color}` }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="h-2.5 w-2.5 rounded-full animate-pulse-slow"
            style={{ backgroundColor: metric.color }}
          />
          <span className="text-[13px] font-semibold text-text-1">{metric.label}</span>
        </div>
        <div
          className={cn(
            'flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold',
            trendPositive ? 'bg-good/10 text-good' : 'bg-crit/10 text-crit'
          )}
        >
          <span>{trendPositive ? '▲' : '▼'}</span>
          <span>{Math.abs(metric.trend).toFixed(1)}%</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <span className="text-[10px] text-text-4 uppercase tracking-wide">언급률</span>
          <div
            className="font-mono-data text-2xl font-bold mt-0.5"
            style={{ color: metric.color }}
          >
            {metric.mentionRate.toFixed(1)}%
          </div>
        </div>
        <div>
          <span className="text-[10px] text-text-4 uppercase tracking-wide">평균 순위</span>
          <div className="font-mono-data text-2xl font-bold text-text-1 mt-0.5">
            #{metric.avgRank.toFixed(1)}
          </div>
        </div>
      </div>

      <div>
        <span className="text-[10px] text-text-4 mb-1 block">주간 언급 추이</span>
        <svg width={w} height={h} className="w-full" viewBox={`0 0 ${w} ${h}`}>
          <defs>
            <linearGradient id={`grad-${metric.platform}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={metric.color} stopOpacity="0.3" />
              <stop offset="100%" stopColor={metric.color} stopOpacity="1" />
            </linearGradient>
          </defs>
          <polyline
            points={points}
            fill="none"
            stroke={`url(#grad-${metric.platform})`}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {metric.weeklyMentions.map((v, i) => {
            const x = (i / (metric.weeklyMentions.length - 1)) * w;
            const y = h - ((v - min) / range) * h;
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={i === metric.weeklyMentions.length - 1 ? 3 : 2}
                fill={metric.color}
                opacity={i === metric.weeklyMentions.length - 1 ? 1 : 0.5}
              />
            );
          })}
        </svg>
      </div>

      <div className="text-[10px] text-text-4">
        추적 쿼리 {metric.queriesTracked}개 기준
      </div>
    </div>
  );
}

function MentionDot({
  mentioned,
  rank,
  color,
}: {
  mentioned: boolean;
  rank: number | null;
  color: string;
}) {
  if (!mentioned) {
    return (
      <div className="flex items-center justify-center w-full">
        <span className="text-[12px] text-text-4">&#10005;</span>
      </div>
    );
  }
  return (
    <div className="flex items-center justify-center gap-1 w-full">
      <div className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
      <span className="font-mono-data text-[11px]" style={{ color }}>
        #{rank}
      </span>
    </div>
  );
}

function HighlightedResponse({ text }: { text: string }) {
  const parts = text.split(/(\*\*유모바일\*\*)/g);
  return (
    <span className="text-[12px] text-text-2 leading-relaxed">
      {parts.map((part, i) =>
        part === '**유모바일**' ? (
          <span
            key={i}
            className="font-bold px-1 rounded"
            style={{ color: '#E040FB', backgroundColor: 'rgba(224,64,251,0.12)' }}
          >
            유모바일
          </span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </span>
  );
}

function InfoTooltip({ text }: { text: string }) {
  const [show, setShow] = useState(false);
  return (
    <span
      className="relative inline-flex items-center cursor-help"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      <span className="inline-flex items-center justify-center h-4 w-4 rounded-full bg-border text-[9px] text-text-3 font-bold ml-1">
        ?
      </span>
      {show && (
        <span className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-2.5 rounded-lg text-[10px] text-text-2 leading-relaxed glass-card-elevated shadow-xl">
          {text}
          <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-px w-2 h-2 rotate-45 bg-[rgba(22,30,54,0.90)] border-r border-b border-border-lit" />
        </span>
      )}
    </span>
  );
}

/** Tiny bar for E-E-A-T scores */
function EeatBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="flex items-center gap-1.5 w-full">
      <div className="h-1.5 flex-1 rounded-full bg-border overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${value}%`, backgroundColor: color }}
        />
      </div>
      <span className="font-mono-data text-[10px] text-text-3 w-7 text-right">{value}</span>
    </div>
  );
}

const PLATFORM_LABELS: Record<string, string> = {
  chatgpt: 'ChatGPT',
  gemini: 'Gemini',
  naver_ai: 'Naver AI',
};

const SENTIMENT_CONFIG = {
  positive: { label: '긍정', color: '#2EE8A5', bg: 'rgba(46,232,165,0.1)' },
  neutral: { label: '중립', color: '#FFB020', bg: 'rgba(255,176,32,0.1)' },
  negative: { label: '부정', color: '#FF4757', bg: 'rgba(255,71,87,0.1)' },
};

const CONTENT_TYPE_CONFIG: Record<string, { label: string; color: string }> = {
  blog: { label: '블로그', color: '#3B82F6' },
  video: { label: '영상', color: '#EF4444' },
  review: { label: '리뷰', color: '#F59E0B' },
  infographic: { label: '인포그래픽', color: '#8B5CF6' },
  landing: { label: '랜딩페이지', color: '#06B6D4' },
};

/* ────────────────────────────────────────────
   Main Page
   ──────────────────────────────────────────── */

export default function GeoAiPage() {
  const [expandedSample, setExpandedSample] = useState<string | null>(null);
  const [liftTab, setLiftTab] = useState<'search' | 'behavior' | 'ai'>('search');
  const maxMentions = Math.max(...competitorMentions.map((c) => c.mentions));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-bold text-text-1">GEO / AI 검색 모니터링</h1>
        <p className="text-[12px] text-text-3 mt-1">
          AI 플랫폼 내 유모바일 언급률 및 브랜드 노출 현황
        </p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-4 gap-4">
        {geoKpis.map((kpi) => (
          <KpiCard key={kpi.label} data={kpi} />
        ))}
      </div>

      {/* Platform Cards */}
      <div className="grid grid-cols-3 gap-4">
        {platformMetrics.map((metric) => (
          <PlatformCard key={metric.platform} metric={metric} />
        ))}
      </div>

      {/* Data Source Info Box */}
      <div className="glass-card p-4 space-y-3">
        <div className="flex items-center gap-2">
          <div className="h-5 w-5 rounded-md flex items-center justify-center text-[10px] font-bold"
            style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.3), rgba(167,139,250,0.3))', border: '1px solid rgba(59,130,246,0.2)' }}>
            i
          </div>
          <span className="text-[12px] font-semibold text-text-1">데이터 소스 안내</span>
          <span className="text-[9px] text-madup font-semibold rounded-full px-2 py-0.5" style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)' }}>
            매드업 자체 GEO 모니터링 파이프라인
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-lg p-3" style={{ background: 'rgba(16,163,127,0.06)', border: '1px solid rgba(16,163,127,0.15)' }}>
            <div className="text-[10px] font-semibold text-good mb-1">AI 플랫폼 내 언급률</div>
            <p className="text-[10px] text-text-3 leading-relaxed">
              ChatGPT/Gemini/Naver AI에서 타겟 쿼리 검색 시 유모바일이 응답에 포함되는 비율. Playwright 기반 헤드리스 브라우저로 일 2회 자동 크롤링.
            </p>
          </div>
          <div className="rounded-lg p-3" style={{ background: 'rgba(59,130,246,0.06)', border: '1px solid rgba(59,130,246,0.15)' }}>
            <div className="text-[10px] font-semibold text-madup mb-1">전통 검색 볼륨</div>
            <p className="text-[10px] text-text-3 leading-relaxed">
              네이버/구글 검색광고 API 기반 월간 검색량. AI 플랫폼 자체 검색량과는 별개의 지표이며, 키워드 시장 규모 판단에 활용.
            </p>
          </div>
          <div className="rounded-lg p-3" style={{ background: 'rgba(167,139,250,0.06)', border: '1px solid rgba(167,139,250,0.15)' }}>
            <div className="text-[10px] font-semibold text-[#A78BFA] mb-1">추적 방법론</div>
            <p className="text-[10px] text-text-3 leading-relaxed">
              48개 타겟 쿼리 x 3개 플랫폼, 일 2회 크롤링. 응답 파싱 후 브랜드 언급 여부, 순위, 감성 분석을 자동 수행합니다.
            </p>
          </div>
        </div>
      </div>

      {/* Keyword Performance Table */}
      <SectionWrapper
        title="키워드별 AI 언급 현황"
        subtitle="플랫폼별 유모바일 언급 여부 및 노출 순위"
        action={
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-[9px] text-text-4">
              <span className="inline-block h-2 w-2 rounded-full bg-madup" /> 전통 검색 볼륨
            </span>
            <span className="flex items-center gap-1 text-[9px] text-text-4">
              <span className="inline-block h-2 w-2 rounded-full bg-[#A78BFA]" /> AI 내 언급 빈도
            </span>
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-border text-text-4 text-left">
                <th className="pb-3 pr-4 font-medium">키워드</th>
                <th className="pb-3 pr-4 font-medium">카테고리</th>
                <th className="pb-3 pr-4 font-medium text-center">
                  <span style={{ color: AI_PLATFORM_COLORS.chatgpt }}>ChatGPT</span>
                </th>
                <th className="pb-3 pr-4 font-medium text-center">
                  <span style={{ color: AI_PLATFORM_COLORS.gemini }}>Gemini</span>
                </th>
                <th className="pb-3 pr-4 font-medium text-center">
                  <span style={{ color: AI_PLATFORM_COLORS.naver_ai }}>Naver AI</span>
                </th>
                <th className="pb-3 pr-4 font-medium text-right">
                  월간 검색량
                  <InfoTooltip text="네이버/구글 검색광고 API 기반 월간 검색량입니다. AI 플랫폼 내 검색량이 아닌, 전통 검색엔진 기준 시장 규모를 나타냅니다." />
                </th>
                <th className="pb-3 font-medium text-right">트렌드</th>
              </tr>
            </thead>
            <tbody>
              {keywordResults.map((kw, idx) => (
                <tr
                  key={kw.keyword}
                  className={cn(
                    'border-b border-border/50 transition-colors hover:bg-surface/50',
                    idx % 2 === 0 ? '' : 'bg-surface/20'
                  )}
                >
                  <td className="py-2.5 pr-4 font-medium text-text-1">{kw.keyword}</td>
                  <td className="py-2.5 pr-4">
                    <span className="rounded-full px-2 py-0.5 text-[10px] bg-border text-text-3">
                      {kw.category}
                    </span>
                  </td>
                  <td className="py-2.5 pr-4">
                    <MentionDot
                      mentioned={kw.chatgptMention}
                      rank={kw.chatgptRank}
                      color={AI_PLATFORM_COLORS.chatgpt}
                    />
                  </td>
                  <td className="py-2.5 pr-4">
                    <MentionDot
                      mentioned={kw.geminiMention}
                      rank={kw.geminiRank}
                      color={AI_PLATFORM_COLORS.gemini}
                    />
                  </td>
                  <td className="py-2.5 pr-4">
                    <MentionDot
                      mentioned={kw.naverMention}
                      rank={kw.naverRank}
                      color={AI_PLATFORM_COLORS.naver_ai}
                    />
                  </td>
                  <td className="py-2.5 pr-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <span className="font-mono-data text-text-2">
                        {kw.searchVolume.toLocaleString('ko-KR')}
                      </span>
                      <span
                        className="inline-block h-1.5 w-1.5 rounded-full"
                        style={{
                          backgroundColor: kw.volumeSource === 'traditional' ? '#3B82F6' : '#A78BFA',
                        }}
                        title={kw.volumeSource === 'traditional' ? '전통 검색 볼륨' : 'AI 내 언급 빈도'}
                      />
                    </div>
                  </td>
                  <td className="py-2.5 text-right">
                    <span
                      className={cn(
                        'font-mono-data text-[11px] font-semibold',
                        kw.trend > 0 ? 'text-good' : 'text-crit'
                      )}
                    >
                      {kw.trend > 0 ? '▲' : '▼'} {Math.abs(kw.trend).toFixed(1)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionWrapper>

      {/* AI Response Samples + Competitor Comparison */}
      <div className="grid grid-cols-12 gap-4">
        {/* AI Response Samples - 8 cols */}
        <div className="col-span-8">
          <SectionWrapper
            title="AI 응답 샘플"
            subtitle="실제 AI 응답에서 유모바일 언급 사례"
          >
            <div className="space-y-3">
              {aiResponseSamples.map((sample) => {
                const isExpanded = expandedSample === sample.sampleId;
                const platformColor =
                  AI_PLATFORM_COLORS[sample.platform as keyof typeof AI_PLATFORM_COLORS];
                const sentiment = SENTIMENT_CONFIG[sample.sentiment];

                return (
                  <div
                    key={sample.sampleId}
                    className={cn(
                      'rounded-xl border transition-all duration-200 overflow-hidden',
                      isExpanded ? 'border-border-lit' : 'border-border hover:border-border-lit'
                    )}
                    style={{ backgroundColor: 'var(--color-surface)' }}
                  >
                    <button
                      className="w-full p-3 text-left"
                      onClick={() =>
                        setExpandedSample(isExpanded ? null : sample.sampleId)
                      }
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 min-w-0">
                          <div
                            className="h-5 w-1 rounded-full shrink-0"
                            style={{ backgroundColor: platformColor }}
                          />
                          <span
                            className="text-[10px] font-semibold shrink-0"
                            style={{ color: platformColor }}
                          >
                            {PLATFORM_LABELS[sample.platform]}
                          </span>
                          <span className="text-[12px] font-medium text-text-1 truncate">
                            &quot;{sample.query}&quot;
                          </span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span
                            className="text-[10px] font-medium rounded-full px-2 py-0.5"
                            style={{ color: sentiment.color, backgroundColor: sentiment.bg }}
                          >
                            {sentiment.label}
                          </span>
                          {sample.mentionPosition && (
                            <span className="font-mono-data text-[10px] text-text-3">
                              #{sample.mentionPosition} 언급
                            </span>
                          )}
                          <span className="text-text-4 text-[10px]">
                            {isExpanded ? '▲' : '▼'}
                          </span>
                        </div>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="px-3 pb-3 space-y-2 border-t border-border">
                        <div className="pt-3 rounded-lg p-3" style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}>
                          <HighlightedResponse text={sample.responseSnippet} />
                        </div>
                        {sample.competitorsMentioned.length > 0 && (
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-text-4">경쟁사 동반 언급:</span>
                            {sample.competitorsMentioned.map((c) => (
                              <span
                                key={c}
                                className="text-[10px] rounded-full px-2 py-0.5 bg-crit/10 text-crit"
                              >
                                {c}
                              </span>
                            ))}
                          </div>
                        )}
                        <div className="text-[10px] text-text-4">{sample.date}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </SectionWrapper>
        </div>

        {/* Competitor Comparison - 4 cols */}
        <div className="col-span-4 space-y-4">
          <SectionWrapper title="경쟁사 언급 빈도" subtitle="AI 플랫폼 전체 기준">
            <div className="space-y-3">
              {competitorMentions.map((comp) => {
                const barWidth = (comp.mentions / maxMentions) * 100;
                const isYumobile = comp.name === '유모바일';
                return (
                  <div key={comp.name} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        {isYumobile && (
                          <div
                            className="h-1.5 w-1.5 rounded-full animate-pulse-slow"
                            style={{ backgroundColor: comp.color }}
                          />
                        )}
                        <span
                          className={cn(
                            'text-[12px]',
                            isYumobile ? 'font-bold text-text-1' : 'text-text-2'
                          )}
                          style={isYumobile ? { color: comp.color } : {}}
                        >
                          {comp.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono-data text-[11px] text-text-3">
                          {comp.mentions}회
                        </span>
                        <span
                          className="font-mono-data text-[11px] font-semibold"
                          style={{ color: comp.color }}
                        >
                          {comp.mentionRate.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                    <div className="h-2 rounded-full bg-border overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${barWidth}%`,
                          backgroundColor: comp.color,
                          boxShadow: isYumobile
                            ? `0 0 8px ${comp.color}60`
                            : undefined,
                        }}
                      />
                    </div>
                    <div className="text-[10px] text-text-4">
                      평균 {comp.avgPosition.toFixed(1)}순위 노출
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionWrapper>

          {/* AI Insight */}
          <InsightCard
            title="GEO 최적화 권고"
            description="유모바일의 ChatGPT 언급률 62.5%는 경쟁사 대비 양호하나, Gemini 최적화가 미흡합니다. '5G 알뜰폰 가성비' 키워드에서 Gemini 4위에 그치고 있어 관련 콘텐츠 보강이 필요합니다. 브랜드 검색 쿼리의 Naver AI 1위 유지는 강점으로, 비브랜드 쿼리 확장에 집중하세요."
            severity="medium"
            action="Gemini 최적화 액션 플랜 보기"
          />
        </div>
      </div>

      {/* ── NEW: 콘텐츠별 리프트 분석 ── */}
      <SectionWrapper
        title="콘텐츠별 리프트 분석"
        subtitle="개별 콘텐츠가 검색/행동/AI 언급에 미치는 영향"
        action={
          <div className="flex rounded-lg overflow-hidden border border-border">
            {[
              { key: 'search' as const, label: '검색 리프트' },
              { key: 'behavior' as const, label: '행동 리프트' },
              { key: 'ai' as const, label: 'AI 언급' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setLiftTab(tab.key)}
                className={cn(
                  'px-3 py-1 text-[10px] font-medium transition-colors',
                  liftTab === tab.key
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
        {/* Info banner */}
        <div className="mb-4 rounded-lg p-2.5 flex items-start gap-2" style={{ background: 'rgba(167,139,250,0.06)', border: '1px solid rgba(167,139,250,0.12)' }}>
          <span className="text-[10px] text-[#A78BFA] font-semibold shrink-0 mt-0.5">NOTE</span>
          <p className="text-[10px] text-text-3 leading-relaxed">
            브랜드 전체 쿼리가 아닌 <span className="text-text-1 font-medium">개별 콘텐츠 발행 전후</span>의 키워드별 검색량/행동/AI 언급 변화를 측정합니다. 콘텐츠 발행일 기준 +-7일 윈도우로 리프트를 산출하며, 외부 변수(시즌, 이벤트)는 보정 처리됩니다.
          </p>
        </div>

        <div className="space-y-3">
          {contentLiftData.map((item) => {
            const typeConfig = CONTENT_TYPE_CONFIG[item.type] || { label: item.type, color: '#6B809C' };
            const liftValue =
              liftTab === 'search' ? item.searchLift :
              liftTab === 'behavior' ? item.behaviorLift :
              item.aiMentionLift;
            const maxLift = Math.max(...contentLiftData.map((d) =>
              liftTab === 'search' ? d.searchLift :
              liftTab === 'behavior' ? d.behaviorLift :
              d.aiMentionLift
            ));

            return (
              <div key={item.contentId} className="rounded-xl border border-border p-4 hover:border-border-lit transition-all" style={{ backgroundColor: 'var(--color-surface)' }}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span
                        className="text-[9px] font-semibold rounded-full px-2 py-0.5"
                        style={{ color: typeConfig.color, backgroundColor: `${typeConfig.color}18` }}
                      >
                        {typeConfig.label}
                      </span>
                      <span className="text-[10px] text-text-4">{item.publishDate}</span>
                    </div>
                    <h4 className="text-[13px] font-semibold text-text-1 mb-2">{item.title}</h4>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {item.liftedKeywords.map((kw) => (
                        <span key={kw} className="text-[9px] rounded px-1.5 py-0.5 bg-border text-text-3">
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono-data text-2xl font-bold text-good">
                      +{liftValue.toFixed(1)}%
                    </div>
                    <div className="text-[9px] text-text-4 mt-0.5">
                      {liftTab === 'search' ? '검색량 증가' : liftTab === 'behavior' ? '행동 증가' : 'AI 언급 증가'}
                    </div>
                    <div className="text-[10px] text-text-3 mt-1">
                      {(item.totalImpressions / 10000).toFixed(1)}만 노출
                    </div>
                  </div>
                </div>
                {/* Lift bar */}
                <div className="mt-3 h-1.5 rounded-full bg-border overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${(liftValue / maxLift) * 100}%`,
                      background: `linear-gradient(90deg, ${typeConfig.color}80, #2EE8A5)`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </SectionWrapper>

      {/* ── NEW: E-E-A-T 기반 GEO 전략 ── */}
      <SectionWrapper
        title="E-E-A-T 기반 GEO 최적화 전략"
        subtitle="AI 검색 노출 향상을 위한 페이지별 E-E-A-T 스코어"
      >
        {/* E-E-A-T Explanation */}
        <div className="mb-4 grid grid-cols-4 gap-2">
          {[
            { label: 'Experience', sub: '경험', color: '#2EE8A5', desc: '실제 사용 경험 기반 콘텐츠' },
            { label: 'Expertise', sub: '전문성', color: '#3B82F6', desc: '주제 전문 지식 수준' },
            { label: 'Authority', sub: '권위', color: '#A78BFA', desc: '외부 인용 및 백링크' },
            { label: 'Trust', sub: '신뢰', color: '#E040FB', desc: '정보 정확성 및 투명성' },
          ].map((item) => (
            <div key={item.label} className="rounded-lg p-2.5 text-center" style={{ background: `${item.color}08`, border: `1px solid ${item.color}20` }}>
              <div className="text-[11px] font-bold" style={{ color: item.color }}>{item.label}</div>
              <div className="text-[9px] text-text-3">{item.sub}</div>
              <div className="text-[9px] text-text-4 mt-1">{item.desc}</div>
            </div>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-border text-text-4 text-left">
                <th className="pb-3 pr-4 font-medium">페이지</th>
                <th className="pb-3 pr-3 font-medium w-24">
                  <span className="text-good">E</span>xperience
                </th>
                <th className="pb-3 pr-3 font-medium w-24">
                  <span className="text-madup">E</span>xpertise
                </th>
                <th className="pb-3 pr-3 font-medium w-24">
                  <span className="text-[#A78BFA]">A</span>uthority
                </th>
                <th className="pb-3 pr-3 font-medium w-24">
                  <span className="text-uplus">T</span>rust
                </th>
                <th className="pb-3 pr-4 font-medium text-center">종합</th>
                <th className="pb-3 font-medium">주요 개선점</th>
              </tr>
            </thead>
            <tbody>
              {eeatScores.map((page, idx) => {
                const overallColor =
                  page.overall >= 75 ? '#2EE8A5' :
                  page.overall >= 60 ? '#FFB020' : '#FF4757';
                return (
                  <tr
                    key={page.url}
                    className={cn(
                      'border-b border-border/50 transition-colors hover:bg-surface/50',
                      idx % 2 === 0 ? '' : 'bg-surface/20'
                    )}
                  >
                    <td className="py-3 pr-4">
                      <div className="font-medium text-text-1">{page.page}</div>
                      <div className="text-[10px] text-text-4 font-mono-data">{page.url}</div>
                    </td>
                    <td className="py-3 pr-3"><EeatBar value={page.experience} color="#2EE8A5" /></td>
                    <td className="py-3 pr-3"><EeatBar value={page.expertise} color="#3B82F6" /></td>
                    <td className="py-3 pr-3"><EeatBar value={page.authoritativeness} color="#A78BFA" /></td>
                    <td className="py-3 pr-3"><EeatBar value={page.trustworthiness} color="#E040FB" /></td>
                    <td className="py-3 pr-4 text-center">
                      <span
                        className="font-mono-data text-[14px] font-bold"
                        style={{ color: overallColor }}
                      >
                        {page.overall}
                      </span>
                    </td>
                    <td className="py-3">
                      <div className="space-y-0.5">
                        {page.recommendations.slice(0, 2).map((rec, i) => (
                          <div key={i} className="flex items-center gap-1 text-[10px] text-text-3">
                            <span className="text-warn shrink-0">&#8226;</span>
                            {rec}
                          </div>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          <div className="rounded-lg p-3" style={{ background: 'rgba(46,232,165,0.06)', border: '1px solid rgba(46,232,165,0.15)' }}>
            <div className="text-[10px] font-semibold text-good mb-1">평균 E-E-A-T: {(eeatScores.reduce((s, p) => s + p.overall, 0) / eeatScores.length).toFixed(0)}점</div>
            <p className="text-[10px] text-text-3">AI 검색엔진의 응답 소스 선호도와 직결됩니다. 70점 이상 유지 시 AI 플랫폼 내 우선 인용 확률이 높아집니다.</p>
          </div>
          <div className="rounded-lg p-3" style={{ background: 'rgba(255,176,32,0.06)', border: '1px solid rgba(255,176,32,0.15)' }}>
            <div className="text-[10px] font-semibold text-warn mb-1">최우선 개선 대상</div>
            <p className="text-[10px] text-text-3">가입 안내 페이지(54점), FAQ(58점)의 E-E-A-T 점수 개선이 가장 시급합니다. 구조화 데이터와 상세 가이드 추가를 권장합니다.</p>
          </div>
          <div className="rounded-lg p-3" style={{ background: 'rgba(59,130,246,0.06)', border: '1px solid rgba(59,130,246,0.15)' }}>
            <div className="text-[10px] font-semibold text-madup mb-1">AI 크롤러 최적화</div>
            <p className="text-[10px] text-text-3">llms.txt 파일 추가, Schema.org 마크업 강화, AI 친화적 콘텐츠 구조로 전환하면 AI 검색 언급률 +15% 이상 개선 가능합니다.</p>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Enhanced: 사이트 태그 점검 ── */}
      {(() => {
        const statusConfig = {
          installed: { dot: 'bg-good', text: 'text-good', label: '설치' },
          missing: { dot: 'bg-crit', text: 'text-crit', label: '미설치' },
          warning: { dot: 'bg-warn', text: 'text-warn', label: '주의' },
        };

        const priorityConfig = {
          critical: { color: '#FF4757', label: 'CRITICAL' },
          high: { color: '#FFB020', label: 'HIGH' },
          medium: { color: '#3B82F6', label: 'MEDIUM' },
          low: { color: '#6B809C', label: 'LOW' },
        };

        const installedCount = tagAuditData.filter((t) => t.status === 'installed').length;
        const missingCount = tagAuditData.filter((t) => t.status === 'missing').length;
        const warningCount = tagAuditData.filter((t) => t.status === 'warning').length;

        return (
          <>
            <SectionWrapper
              title="사이트 태그 점검"
              subtitle="uplusumobile.com 실사 분석 결과"
              action={
                <div className="flex items-center gap-3 text-[10px]">
                  <span className="text-good font-semibold">설치 {installedCount}/{tagAuditData.length}</span>
                  <span className="text-crit font-semibold">미설치 {missingCount}/{tagAuditData.length}</span>
                  <span className="text-warn font-semibold">주의 {warningCount}/{tagAuditData.length}</span>
                </div>
              }
            >
              <div className="overflow-x-auto">
                <table className="w-full text-[12px]">
                  <thead>
                    <tr className="border-b border-border text-text-4 text-left">
                      <th className="pb-3 pr-4 font-medium">태그</th>
                      <th className="pb-3 pr-4 font-medium">ID</th>
                      <th className="pb-3 pr-4 font-medium">상태</th>
                      <th className="pb-3 pr-4 font-medium">우선순위</th>
                      <th className="pb-3 pr-4 font-medium">로드맵</th>
                      <th className="pb-3 font-medium">비고</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tagAuditData.map((row, idx) => {
                      const cfg = statusConfig[row.status];
                      const pri = priorityConfig[row.priority];
                      return (
                        <tr
                          key={row.tag}
                          className={cn(
                            'border-b border-border/50 transition-colors hover:bg-surface/50',
                            idx % 2 === 0 ? '' : 'bg-surface/20'
                          )}
                        >
                          <td className="py-2.5 pr-4 font-medium text-text-1">{row.tag}</td>
                          <td className="py-2.5 pr-4 font-mono-data text-text-3">{row.id}</td>
                          <td className="py-2.5 pr-4">
                            <div className="flex items-center gap-1.5">
                              <div className={cn('h-2 w-2 rounded-full', cfg.dot)} />
                              <span className={cn('font-semibold', cfg.text)}>{cfg.label}</span>
                            </div>
                          </td>
                          <td className="py-2.5 pr-4">
                            <span
                              className="font-mono-data text-[9px] font-bold rounded px-1.5 py-0.5"
                              style={{ color: pri.color, backgroundColor: `${pri.color}15` }}
                            >
                              {pri.label}
                            </span>
                          </td>
                          <td className="py-2.5 pr-4">
                            <span className="text-[10px] text-text-3">
                              W{row.roadmapWeek} ({row.estimatedHours}h)
                            </span>
                          </td>
                          <td className="py-2.5 text-text-3 text-[11px]">{row.note}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </SectionWrapper>

            {/* ── NEW: 매드업 온보딩 로드맵 ── */}
            <SectionWrapper
              title="매드업 온보딩 시 해결 로드맵"
              subtitle="4주 내 데이터 인프라 완성 계획"
            >
              <div className="grid grid-cols-4 gap-3">
                {onboardingRoadmap.map((phase) => {
                  const statusColor =
                    phase.status === 'ready' ? '#2EE8A5' :
                    phase.status === 'pending' ? '#FFB020' : '#6B809C';
                  const statusLabel =
                    phase.status === 'ready' ? '즉시 착수' :
                    phase.status === 'pending' ? '대기중' : '예정';

                  return (
                    <div
                      key={phase.week}
                      className="rounded-xl border border-border p-4 hover:border-border-lit transition-all relative overflow-hidden"
                      style={{ backgroundColor: 'var(--color-surface)' }}
                    >
                      {/* Week number */}
                      <div className="absolute top-0 right-0 px-2.5 py-1 rounded-bl-lg text-[10px] font-bold"
                        style={{ backgroundColor: `${statusColor}15`, color: statusColor }}>
                        W{phase.week}
                      </div>

                      {/* Status */}
                      <div className="flex items-center gap-1.5 mb-2">
                        <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: statusColor }} />
                        <span className="text-[9px] font-semibold" style={{ color: statusColor }}>{statusLabel}</span>
                      </div>

                      <h4 className="text-[12px] font-semibold text-text-1 mb-2 pr-8">{phase.title}</h4>

                      <div className="space-y-1.5 mb-3">
                        {phase.tasks.map((task, i) => (
                          <div key={i} className="flex items-start gap-1.5 text-[10px] text-text-3">
                            <span className="text-text-4 shrink-0 mt-0.5">
                              {phase.status === 'ready' ? '>' : '-'}
                            </span>
                            {task}
                          </div>
                        ))}
                      </div>

                      {/* Impact */}
                      <div className="rounded-lg p-2 mt-auto" style={{ background: `${statusColor}08`, border: `1px solid ${statusColor}15` }}>
                        <span className="text-[9px] font-semibold" style={{ color: statusColor }}>IMPACT: </span>
                        <span className="text-[9px] text-text-3">{phase.impact}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Total timeline bar */}
              <div className="mt-4 rounded-lg p-3" style={{ background: 'rgba(224,64,251,0.04)', border: '1px solid rgba(224,64,251,0.12)' }}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-semibold text-text-1">총 예상 소요: 4주</span>
                  <span className="text-[10px] text-text-3">
                    총 {tagAuditData.reduce((s, t) => s + t.estimatedHours, 0)}시간 예상
                  </span>
                </div>
                <div className="h-2 rounded-full bg-border overflow-hidden flex">
                  <div className="h-full" style={{ width: '40%', background: 'linear-gradient(90deg, #2EE8A5, #2EE8A580)' }} />
                  <div className="h-full" style={{ width: '25%', background: 'linear-gradient(90deg, #FFB020, #FFB02080)' }} />
                  <div className="h-full" style={{ width: '20%', background: 'linear-gradient(90deg, #3B82F6, #3B82F680)' }} />
                  <div className="h-full" style={{ width: '15%', background: 'linear-gradient(90deg, #A78BFA, #A78BFA80)' }} />
                </div>
                <div className="flex justify-between mt-1.5 text-[9px] text-text-4">
                  <span>W1: 핵심 태그</span>
                  <span>W2: UTM</span>
                  <span>W3: MMP</span>
                  <span>W4: GEO</span>
                </div>
              </div>
            </SectionWrapper>

            <InsightCard
              title="태그 & GEO 종합 진단"
              description="유모바일 사이트에 GA4(G-ZMPGSHJSGP)와 GTM(GTM-PBNTSJ)이 확인되었으나, Meta Pixel/Naver 전환추적/Kakao Pixel이 미설치 상태입니다. 현재 전환 추적 커버리지는 28%에 불과하여, DA 리타겟팅과 SA 전환 최적화가 심각하게 제한됩니다. 매드업 온보딩 1주차에 핵심 태그 세팅을 완료하여 전환 추적 커버리지를 95%로 끌어올리고, 4주차까지 E-E-A-T 최적화와 AI 크롤러 대응을 완성합니다. 이를 통해 AI 검색 언급률 +15%, 전환 데이터 정확도 +67%p 개선이 가능합니다."
              severity="high"
              action="온보딩 로드맵 상세 보기"
            />
          </>
        );
      })()}
    </div>
  );
}
