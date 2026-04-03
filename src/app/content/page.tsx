'use client';

import { useState } from 'react';
import InsightCard from '@/components/cards/InsightCard';
import SectionWrapper from '@/components/shared/SectionWrapper';
import {
  attributionLayers,
  layerSpecs,
  contentItems,
  contentScores,
  repurposeMatrix,
  ownedChannels,
  getTypeSummaries,
} from '@/data/content';
import { formatCurrency, formatNumber } from '@/lib/utils';

const LAYER_COLORS: Record<string, string> = {
  directAssist: '#E040FB',
  behavioralLift: '#3B82F6',
  searchLift: '#2EE8A5',
};

const LAYER_ICONS: Record<string, string> = {
  directAssist: '⚡',
  behavioralLift: '📈',
  searchLift: '🔍',
};

type SortKey = 'totalContribution' | 'views' | 'directAssist' | 'behavioralLift' | 'searchLift';

const TYPE_LABELS: Record<string, string> = {
  blog: '블로그',
  video: '영상',
  infographic: '인포그래픽',
  review: '리뷰',
  social: '소셜',
};

const TYPE_COLORS: Record<string, string> = {
  blog: '#3B82F6',
  video: '#E040FB',
  infographic: '#2EE8A5',
  review: '#FFB020',
  social: '#F43F5E',
};

const SCORE_REC_COLORS: Record<string, string> = {
  shortform: '#E040FB',
  variation_test: '#3B82F6',
  community: '#2EE8A5',
  maintain: '#97A8C0',
  boost: '#FFB020',
};

const targetTypes = [
  {
    type: 'Type A',
    label: '알뜰폰 → 알뜰폰 갈아타기',
    color: '#FFB020',
    pct: 45,
    motivation: '더 나은 혜택/가격',
    pain: '기존 브랜드 혜택 종료, 프로모션 만료',
    keyContent: ['요금제 비교 콘텐츠', '제휴혜택 소구 (다이소/올영)', '번호이동 간편 가이드'],
    conversionPath: 'SA 비교 키워드 → 혜택 비교 콘텐츠 → 제휴 랜딩',
    touchpoints: ['네이버 SA', 'GFA 배너', '블로그 비교'],
    conversionDays: 3.2,
    avgCpa: 14200,
  },
  {
    type: 'Type B',
    label: '3사 MNO → 알뜰폰 첫 전환',
    color: '#3B82F6',
    pct: 35,
    motivation: '통신비 절감 욕구',
    pain: '알뜰폰 품질 불안, 정보 부족',
    keyContent: ['알뜰폰 불안 해소 콘텐츠', 'LG U+ 네트워크 품질 강조', '실사용 후기/리뷰'],
    conversionPath: '콘텐츠(불안해소) → DA 리타겟 → SA 브랜드 검색',
    touchpoints: ['유튜브 리뷰', 'GDN 리타겟', '블로그 후기'],
    conversionDays: 8.5,
    avgCpa: 22500,
  },
  {
    type: 'Type C',
    label: 'LG U+ 자회사 → 유모바일',
    color: '#E040FB',
    pct: 20,
    motivation: '같은 네트워크, 저렴한 요금',
    pain: '혜택 차이 인지 부족',
    keyContent: ['U+ 네트워크 동일 품질 소구', '자회사 전용 혜택', '원클릭 전환 가이드'],
    conversionPath: 'DA 타겟팅(U+ 기가입자) → 전용 랜딩 → 간편 전환',
    touchpoints: ['메타 DA', '카카오 비즈보드', '앱 푸시'],
    conversionDays: 1.8,
    avgCpa: 11800,
  },
];

export default function ContentPage() {
  const [sortKey, setSortKey] = useState<SortKey>('totalContribution');
  const [activeLayer, setActiveLayer] = useState<string | null>(null);
  const typeSummaries = getTypeSummaries();
  const maxContribution = Math.max(...typeSummaries.map((t) => t.avgTotalContribution));
  const maxViews = Math.max(...typeSummaries.map((t) => t.totalViews));

  const sorted = [...contentItems].sort(
    (a, b) => (b[sortKey] as number) - (a[sortKey] as number)
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-text-1">콘텐츠 기여도 분석</h1>
        <p className="text-[12px] text-text-3 mt-1">
          3-Layer Attribution 모델 기반 콘텐츠 → 가입 실적 기여 증명 체계
        </p>
      </div>

      {/* ============================================ */}
      {/* SECTION 1: 3-Layer Attribution Model (Enhanced) */}
      {/* ============================================ */}
      <div className="grid grid-cols-3 gap-4">
        {attributionLayers.map((layer, idx) => {
          const color = LAYER_COLORS[layer.name] ?? '#6B809C';
          const icon = LAYER_ICONS[layer.name] ?? '●';
          const spec = layerSpecs[idx];
          const isActive = activeLayer === layer.name;
          return (
            <div
              key={layer.name}
              className="glass-card glass-card-hover p-5 flex flex-col gap-4 animate-fade-in cursor-pointer"
              style={{ borderTop: `3px solid ${color}` }}
              onClick={() => setActiveLayer(isActive ? null : layer.name)}
            >
              {/* Title row */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">{icon}</span>
                    <span className="text-[13px] font-bold text-text-1">{layer.label}</span>
                  </div>
                  <div
                    className="text-[10px] font-medium px-2 py-0.5 rounded-full inline-block"
                    style={{ background: `${color}18`, color }}
                  >
                    기여 레이어 {idx + 1}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono-data text-3xl font-bold" style={{ color }}>
                    {layer.value.toFixed(1)}
                  </div>
                  <div className="text-[10px] text-text-4">기여 지수</div>
                </div>
              </div>

              {/* Value bar */}
              <div className="h-1.5 rounded-full bg-border overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${(layer.value / 50) * 100}%`, background: color }}
                />
              </div>

              {/* Formula */}
              <div
                className="rounded-lg p-3 font-mono-data text-[10px] leading-relaxed"
                style={{ background: `${color}08`, border: `1px solid ${color}20` }}
              >
                <div className="text-[9px] text-text-4 mb-1 uppercase tracking-wide">공식</div>
                <div style={{ color: `${color}CC` }}>{layer.formula}</div>
              </div>

              {/* Description */}
              <p className="text-[11px] text-text-3 leading-relaxed">{layer.description}</p>

              {/* Expandable Spec Detail */}
              {spec && isActive && (
                <div
                  className="rounded-lg p-3 space-y-2.5 animate-fade-in"
                  style={{ background: `${color}06`, border: `1px solid ${color}15` }}
                >
                  <div>
                    <div className="text-[9px] text-text-4 uppercase tracking-wide mb-1">데이터 소스</div>
                    <div className="flex flex-wrap gap-1">
                      {spec.dataSources.map((ds) => (
                        <span
                          key={ds}
                          className="text-[9px] px-1.5 py-0.5 rounded"
                          style={{ background: `${color}15`, color: `${color}CC` }}
                        >
                          {ds}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-[9px] text-text-4 uppercase tracking-wide mb-1">측정 주기</div>
                    <div className="text-[10px] text-text-2">{spec.measureCycle}</div>
                  </div>
                  <div>
                    <div className="text-[9px] text-text-4 uppercase tracking-wide mb-1">KPI 지표</div>
                    <div className="space-y-0.5">
                      {spec.kpis.map((kpi) => (
                        <div key={kpi} className="flex items-center gap-1.5 text-[10px] text-text-2">
                          <span style={{ color }} className="text-[8px]">●</span>
                          {kpi}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-1 border-t" style={{ borderColor: `${color}15` }}>
                    <span className="text-[9px] text-text-4">세팅 완료</span>
                    <span className="text-[10px] font-semibold" style={{ color }}>{spec.setupWeek}</span>
                  </div>
                </div>
              )}

              {!isActive && (
                <div className="text-[9px] text-text-4 text-center pt-1">클릭하여 상세 스펙 보기</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Implementation Infrastructure */}
      <div className="glass-card p-3 flex items-start gap-3 mt-2">
        <span className="text-[11px] text-madup font-semibold shrink-0">구현 인프라</span>
        <p className="text-[10px] text-text-3">
          GA4 + BigQuery Export + Search Console API를 연동하여 매드업 자체 어트리뷰션 엔진에서 처리합니다.
          Behavioral Lift는 GA4 코호트 분석 기반 준실험 설계(Propensity Score Matching)로 측정하며,
          온보딩 2주차에 세팅 완료됩니다. 추가 비용 없음 (BigQuery 무료 티어 범위).
          GEO Monitor는 ChatGPT/Gemini 자동 모니터링을 포함합니다.
        </p>
      </div>

      {/* ============================================ */}
      {/* SECTION 2: AI Content Scoring */}
      {/* ============================================ */}
      <SectionWrapper
        title="AI 콘텐츠 스코어링"
        subtitle="AI가 반응 가능성 예측 → 위닝 콘텐츠 판별 + 액션 추천"
      >
        <div className="space-y-3">
          {contentScores.map((cs, idx) => {
            const recColor = SCORE_REC_COLORS[cs.recommendation] ?? '#97A8C0';
            const typeColor = TYPE_COLORS[cs.type] ?? '#6B809C';
            return (
              <div
                key={cs.contentId}
                className="glass-card-elevated p-4 flex flex-col gap-3 animate-fade-in"
                style={{
                  animationDelay: `${idx * 80}ms`,
                  borderLeft: `3px solid ${recColor}`,
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono-data text-[10px] text-text-4">#{idx + 1}</span>
                      <span
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                        style={{ background: `${typeColor}18`, color: typeColor }}
                      >
                        {TYPE_LABELS[cs.type]}
                      </span>
                      <span className="text-[12px] font-medium text-text-1 truncate">{cs.title}</span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap mt-1">
                      {cs.winningFactors.map((wf) => (
                        <span
                          key={wf}
                          className="text-[9px] px-1.5 py-0.5 rounded bg-border/60 text-text-3"
                        >
                          {wf}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    <div
                      className="text-[10px] font-semibold px-2.5 py-1 rounded-lg"
                      style={{ background: `${recColor}18`, color: recColor, border: `1px solid ${recColor}30` }}
                    >
                      {cs.recommendationLabel}
                    </div>
                  </div>
                </div>

                {/* Score Bars */}
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[9px] text-text-4">참여 스코어</span>
                      <span className="font-mono-data text-[11px] font-bold text-text-1">
                        {cs.engagementScore}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-border overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${cs.engagementScore}%`,
                          background: `linear-gradient(90deg, #3B82F6, #60A5FA)`,
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[9px] text-text-4">전환 잠재력</span>
                      <span className="font-mono-data text-[11px] font-bold text-text-1">
                        {cs.conversionPotential}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-border overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${cs.conversionPotential}%`,
                          background: `linear-gradient(90deg, #E040FB, #F48FB1)`,
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[9px] text-text-4">바이럴 계수</span>
                      <span className="font-mono-data text-[11px] font-bold text-text-1">
                        {cs.viralCoefficient.toFixed(1)}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-border overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${cs.viralCoefficient * 10}%`,
                          background: `linear-gradient(90deg, #2EE8A5, #6EE7B7)`,
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[9px] text-text-4">예측 CTR</span>
                      <span className="font-mono-data text-[11px] font-bold" style={{ color: recColor }}>
                        {cs.aiPredictedCtr.toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-border overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${Math.min(cs.aiPredictedCtr * 10, 100)}%`,
                          background: `linear-gradient(90deg, ${recColor}, ${recColor}88)`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Scoring Legend */}
        <div className="mt-4 flex items-center flex-wrap gap-4 border-t border-border pt-3">
          <span className="text-[10px] text-text-4">추천 액션:</span>
          {Object.entries(SCORE_REC_COLORS).map(([key, color]) => {
            const labels: Record<string, string> = {
              shortform: '숏폼화',
              variation_test: 'A/B 테스트',
              community: '커뮤니티 배포',
              maintain: '현행 유지',
              boost: '부스트 집행',
            };
            return (
              <div key={key} className="flex items-center gap-1.5 text-[10px] text-text-3">
                <span className="h-2 w-2 rounded-sm" style={{ background: color }} />
                <span>{labels[key]}</span>
              </div>
            );
          })}
        </div>
      </SectionWrapper>

      {/* ============================================ */}
      {/* SECTION 3: Asset Repurposing Matrix */}
      {/* ============================================ */}
      <SectionWrapper
        title="원소스 멀티유즈 매트릭스"
        subtitle="고스코어 콘텐츠 → 숏폼/이미지/커뮤니티형 재가공 추천"
      >
        <div className="space-y-4">
          {repurposeMatrix.map((item) => {
            const typeColor = TYPE_COLORS[item.sourceType] ?? '#6B809C';
            return (
              <div key={item.sourceId} className="glass-card-elevated p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="h-9 w-9 rounded-lg flex items-center justify-center font-mono-data text-[11px] font-bold"
                      style={{ background: `${typeColor}20`, color: typeColor }}
                    >
                      {item.score}
                    </div>
                    <div>
                      <div className="text-[12px] font-semibold text-text-1">{item.sourceTitle}</div>
                      <div className="text-[10px] text-text-4">
                        원본: {TYPE_LABELS[item.sourceType] ?? item.sourceType} | Score: {item.score}/100
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono-data text-text-4">
                    {item.targets.length}가지 재가공 가능
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {item.targets.map((t, i) => {
                    const effortColor =
                      t.effort === 'low' ? '#2EE8A5' : t.effort === 'medium' ? '#FFB020' : '#FF4757';
                    return (
                      <div
                        key={i}
                        className="rounded-lg p-3 flex flex-col gap-1.5"
                        style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--color-border)' }}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-semibold text-text-1">{t.format}</span>
                          <span
                            className="text-[8px] px-1.5 py-0.5 rounded-full font-semibold"
                            style={{ background: `${effortColor}18`, color: effortColor }}
                          >
                            {t.effort === 'low' ? '쉬움' : t.effort === 'medium' ? '보통' : '복잡'}
                          </span>
                        </div>
                        <div className="text-[9px] text-text-3">{t.platform}</div>
                        <div className="text-[11px] font-mono-data font-bold text-text-2">
                          {(t.estimatedReach / 10000).toFixed(1)}만 도달 예상
                        </div>
                        <div className="flex items-center gap-1 mt-auto">
                          <span className="text-[8px] text-text-4">우선순위</span>
                          <div className="flex gap-0.5">
                            {[1, 2, 3, 4].map((p) => (
                              <div
                                key={p}
                                className="h-1 w-3 rounded-full"
                                style={{
                                  background: p <= t.priority ? typeColor : 'var(--color-border)',
                                  opacity: p <= t.priority ? 1 - (p - 1) * 0.2 : 0.3,
                                }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </SectionWrapper>

      {/* ============================================ */}
      {/* SECTION 4: Owned Media Channel Performance */}
      {/* ============================================ */}
      <SectionWrapper
        title="온드미디어 채널별 성과"
        subtitle="인스타그램 / 유튜브 / 블로그 성과 비교 + AEO 최적화 지표"
      >
        <div className="grid grid-cols-3 gap-4">
          {ownedChannels.map((ch) => (
            <div
              key={ch.channel}
              className="glass-card-elevated p-4 flex flex-col gap-3"
              style={{ borderTop: `3px solid ${ch.color}` }}
            >
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="h-8 w-8 rounded-lg flex items-center justify-center text-[11px] font-bold"
                    style={{ background: `${ch.color}20`, color: ch.color }}
                  >
                    {ch.icon}
                  </div>
                  <div>
                    <div className="text-[13px] font-bold text-text-1">{ch.label}</div>
                    <div className="text-[10px] text-text-4">월 {ch.monthlyPosts}건 발행</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono-data text-[10px] text-text-4">팔로워</div>
                  <div className="font-mono-data text-[14px] font-bold" style={{ color: ch.color }}>
                    {(ch.followers / 10000).toFixed(1)}만
                  </div>
                  <div
                    className="text-[9px] font-mono-data"
                    style={{ color: ch.followerGrowth > 0 ? '#2EE8A5' : '#FF4757' }}
                  >
                    {ch.followerGrowth > 0 ? '+' : ''}{ch.followerGrowth}%
                  </div>
                </div>
              </div>

              {/* Key Metrics Grid */}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg p-2" style={{ background: `${ch.color}08` }}>
                  <div className="text-[9px] text-text-4">평균 도달</div>
                  <div className="font-mono-data text-[12px] font-bold text-text-1">
                    {(ch.avgReach / 10000).toFixed(1)}만
                  </div>
                </div>
                <div className="rounded-lg p-2" style={{ background: `${ch.color}08` }}>
                  <div className="text-[9px] text-text-4">참여율</div>
                  <div className="font-mono-data text-[12px] font-bold text-text-1">
                    {ch.avgEngagement}%
                  </div>
                </div>
                <div className="rounded-lg p-2" style={{ background: `${ch.color}08` }}>
                  <div className="text-[9px] text-text-4">전환율</div>
                  <div className="font-mono-data text-[12px] font-bold" style={{ color: ch.color }}>
                    {ch.conversionRate}%
                  </div>
                </div>
              </div>

              {/* AEO Score (YouTube only) */}
              {ch.aeoScore && (
                <div
                  className="rounded-lg p-2.5 flex items-center justify-between"
                  style={{ background: 'rgba(167,139,250,0.08)', border: '1px solid rgba(167,139,250,0.2)' }}
                >
                  <div>
                    <div className="text-[9px] text-text-4 uppercase tracking-wide">AEO 최적화 스코어</div>
                    <div className="text-[10px] text-text-3 mt-0.5">AI 검색 엔진 노출 최적화 수준</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-16 rounded-full bg-border overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${ch.aeoScore}%`,
                          background: 'linear-gradient(90deg, #A78BFA, #E040FB)',
                        }}
                      />
                    </div>
                    <span className="font-mono-data text-[14px] font-bold" style={{ color: '#A78BFA' }}>
                      {ch.aeoScore}
                    </span>
                  </div>
                </div>
              )}

              {/* Top Content Type */}
              <div className="text-[10px]">
                <span className="text-text-4">최고 성과 유형: </span>
                <span className="text-text-2 font-medium">{ch.topContentType}</span>
              </div>

              {/* Detailed Metrics */}
              <div className="space-y-1.5 pt-2 border-t border-border">
                {ch.metrics.map((m) => (
                  <div key={m.label} className="flex items-center justify-between text-[10px]">
                    <span className="text-text-4">{m.label}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono-data font-semibold text-text-2">{m.value}</span>
                      <span
                        className="font-mono-data text-[9px]"
                        style={{ color: m.trend > 0 ? '#2EE8A5' : '#FF4757' }}
                      >
                        {m.trend > 0 ? '+' : ''}{m.trend}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* ============================================ */}
      {/* SECTION 5: Content Type Summary */}
      {/* ============================================ */}
      <SectionWrapper
        title="콘텐츠 유형별 기여 현황"
        subtitle="유형별 평균 총 기여 지수 및 총 조회수"
      >
        <div className="space-y-4">
          {typeSummaries.map((ts) => {
            const contribPct = (ts.avgTotalContribution / maxContribution) * 100;
            const viewsPct = (ts.totalViews / maxViews) * 100;
            return (
              <div key={ts.type} className="space-y-1.5">
                <div className="flex items-center justify-between text-[12px]">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-sm" style={{ background: ts.color }} />
                    <span className="font-semibold text-text-1">{ts.label}</span>
                    <span className="text-text-4">({ts.count}건)</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="text-[10px] text-text-4 mr-1">평균 기여</span>
                      <span className="font-mono-data font-bold" style={{ color: ts.color }}>
                        {ts.avgTotalContribution.toFixed(1)}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-text-4 mr-1">총 조회</span>
                      <span className="font-mono-data text-text-2">
                        {formatNumber(ts.totalViews)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Contribution bar */}
                <div className="flex items-center gap-2">
                  <span className="text-[9px] text-text-4 w-10 text-right shrink-0">기여도</span>
                  <div className="flex-1 h-3 rounded-full bg-border overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${contribPct}%`,
                        background: `linear-gradient(90deg, ${ts.color}, ${ts.color}66)`,
                      }}
                    />
                  </div>
                </div>

                {/* Views bar */}
                <div className="flex items-center gap-2">
                  <span className="text-[9px] text-text-4 w-10 text-right shrink-0">조회수</span>
                  <div className="flex-1 h-2 rounded-full bg-border overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${viewsPct}%`, background: `${ts.color}55` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Type legend */}
        <div className="mt-4 flex items-center flex-wrap gap-3 border-t border-border pt-3">
          {typeSummaries.map((ts) => (
            <div key={ts.type} className="flex items-center gap-1.5 text-[11px] text-text-3">
              <span className="h-2 w-2 rounded-sm" style={{ background: ts.color }} />
              <span>{ts.label}</span>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* ============================================ */}
      {/* SECTION 6: Content Performance Table */}
      {/* ============================================ */}
      <SectionWrapper
        title="콘텐츠별 성과 상세"
        subtitle="3-레이어 어트리뷰션 전체 지표"
        action={
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-text-4">정렬:</span>
            {(
              [
                ['totalContribution', '총기여'],
                ['views', '조회수'],
                ['directAssist', '직접기여'],
                ['behavioralLift', '행동기여'],
                ['searchLift', '검색기여'],
              ] as [SortKey, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setSortKey(key)}
                className={`text-[11px] px-2.5 py-1 rounded-md transition-colors ${
                  sortKey === key
                    ? 'bg-uplus/20 text-uplus border border-uplus/30'
                    : 'text-text-4 hover:text-text-2 border border-transparent'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-border text-text-4 text-left">
                <th className="pb-3 pr-3 font-medium">콘텐츠</th>
                <th className="pb-3 pr-3 font-medium">유형</th>
                <th className="pb-3 pr-3 font-medium text-right">조회수</th>
                <th className="pb-3 pr-3 font-medium text-right" style={{ color: LAYER_COLORS.directAssist }}>
                  직접 기여
                </th>
                <th className="pb-3 pr-3 font-medium text-right" style={{ color: LAYER_COLORS.behavioralLift }}>
                  행동 리프트
                </th>
                <th className="pb-3 pr-3 font-medium text-right" style={{ color: LAYER_COLORS.searchLift }}>
                  검색 리프트
                </th>
                <th className="pb-3 pr-3 font-medium text-right">총 기여 지수</th>
                <th className="pb-3 font-medium">발행일</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((item) => {
                const typeColor = TYPE_COLORS[item.type] ?? '#6B809C';
                const maxVal = Math.max(item.directAssist, item.behavioralLift, item.searchLift);
                return (
                  <tr
                    key={item.contentId}
                    className="border-b border-border/50 hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-3 pr-3 max-w-[240px]">
                      <div className="font-medium text-text-1 truncate" title={item.title}>
                        {item.title}
                      </div>
                      <div className="text-[10px] text-text-4 mt-0.5 font-mono-data">
                        {item.relatedKeywords.slice(0, 2).join(' · ')}
                      </div>
                    </td>
                    <td className="py-3 pr-3">
                      <span
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                        style={{ background: `${typeColor}18`, color: typeColor }}
                      >
                        {TYPE_LABELS[item.type] ?? item.type}
                      </span>
                    </td>
                    <td className="py-3 pr-3 text-right font-mono-data text-text-2">
                      {formatNumber(item.views)}
                    </td>
                    <td className="py-3 pr-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <div className="w-12 h-1.5 rounded-full bg-border overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${(item.directAssist / maxVal) * 100}%`,
                              background: LAYER_COLORS.directAssist,
                            }}
                          />
                        </div>
                        <span
                          className="font-mono-data font-semibold"
                          style={{
                            color: item.directAssist === maxVal ? LAYER_COLORS.directAssist : '',
                          }}
                        >
                          {item.directAssist.toFixed(1)}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 pr-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <div className="w-12 h-1.5 rounded-full bg-border overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${(item.behavioralLift / maxVal) * 100}%`,
                              background: LAYER_COLORS.behavioralLift,
                            }}
                          />
                        </div>
                        <span
                          className="font-mono-data font-semibold"
                          style={{
                            color: item.behavioralLift === maxVal ? LAYER_COLORS.behavioralLift : '',
                          }}
                        >
                          {item.behavioralLift.toFixed(1)}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 pr-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <div className="w-12 h-1.5 rounded-full bg-border overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${(item.searchLift / maxVal) * 100}%`,
                              background: LAYER_COLORS.searchLift,
                            }}
                          />
                        </div>
                        <span
                          className="font-mono-data font-semibold"
                          style={{
                            color: item.searchLift === maxVal ? LAYER_COLORS.searchLift : '',
                          }}
                        >
                          {item.searchLift.toFixed(1)}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 pr-3 text-right">
                      <span
                        className="font-mono-data text-[14px] font-bold"
                        style={{
                          color:
                            item.totalContribution >= 33
                              ? '#2EE8A5'
                              : item.totalContribution >= 27
                              ? '#FFB020'
                              : '#97A8C0',
                        }}
                      >
                        {item.totalContribution.toFixed(1)}
                      </span>
                    </td>
                    <td className="py-3 font-mono-data text-[11px] text-text-4">
                      {item.publishDate}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </SectionWrapper>

      {/* ============================================ */}
      {/* SECTION 7: Target Type Conversion Strategy (Enhanced) */}
      {/* ============================================ */}
      <SectionWrapper
        title="타겟 유형별 전환 전략"
        subtitle="유저 세그먼트별 맞춤 콘텐츠 + 매체 + 전환 경로 상세"
      >
        <div className="grid grid-cols-3 gap-4">
          {targetTypes.map((tt) => (
            <div
              key={tt.type}
              className="glass-card p-5 flex flex-col gap-4"
              style={{ borderLeft: `3px solid ${tt.color}` }}
            >
              {/* Type label + percentage badge */}
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full inline-block mb-1"
                    style={{ background: `${tt.color}20`, color: tt.color }}
                  >
                    {tt.type}
                  </div>
                  <div className="text-[12px] font-semibold text-text-1 leading-tight">{tt.label}</div>
                </div>
                <div
                  className="font-mono-data text-2xl font-bold shrink-0"
                  style={{ color: tt.color }}
                >
                  {tt.pct}%
                </div>
              </div>

              {/* Motivation / Pain */}
              <div className="space-y-2">
                <div className="flex gap-2 text-[11px]">
                  <span className="text-text-4 shrink-0 w-16">동기</span>
                  <span className="text-text-2">{tt.motivation}</span>
                </div>
                <div className="flex gap-2 text-[11px]">
                  <span className="text-text-4 shrink-0 w-16">페인포인트</span>
                  <span className="text-text-2">{tt.pain}</span>
                </div>
              </div>

              {/* Key Content */}
              <div>
                <div className="text-[10px] text-text-4 uppercase tracking-wide mb-1.5">핵심 콘텐츠</div>
                <ul className="space-y-1">
                  {tt.keyContent.map((kc) => (
                    <li key={kc} className="flex items-start gap-1.5 text-[11px] text-text-2">
                      <span style={{ color: tt.color }} className="mt-0.5 shrink-0">▸</span>
                      {kc}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Conversion Path */}
              <div>
                <div className="text-[10px] text-text-4 uppercase tracking-wide mb-1.5">전환 경로</div>
                <div
                  className="rounded-lg p-2.5 font-mono-data text-[10px] leading-relaxed"
                  style={{ background: `${tt.color}0A`, border: `1px solid ${tt.color}25`, color: `${tt.color}CC` }}
                >
                  {tt.conversionPath}
                </div>
              </div>

              {/* Touchpoints */}
              <div>
                <div className="text-[10px] text-text-4 uppercase tracking-wide mb-1.5">주요 터치포인트</div>
                <div className="flex flex-wrap gap-1">
                  {tt.touchpoints.map((tp) => (
                    <span
                      key={tp}
                      className="text-[9px] px-1.5 py-0.5 rounded bg-border/60 text-text-3"
                    >
                      {tp}
                    </span>
                  ))}
                </div>
              </div>

              {/* CPA + Conversion Days */}
              <div className="mt-auto pt-3 border-t border-border grid grid-cols-2 gap-3">
                <div>
                  <span className="text-[10px] text-text-4 block">평균 CPA</span>
                  <span className="font-mono-data text-[15px] font-bold" style={{ color: tt.color }}>
                    {formatCurrency(tt.avgCpa)}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-text-4 block">전환 소요일</span>
                  <span className="font-mono-data text-[15px] font-bold text-text-2">
                    {tt.conversionDays}일
                  </span>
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
        title="콘텐츠 기여도 분석 & 최적화 전략 권고"
        description="3-Layer Attribution 분석 결과, '연간 60만원 절약' 영상(기여 35.9)과 'ChatGPT 추천 알뜰폰' 블로그(기여 34.5)가 최고 기여 지수를 기록했습니다. Search Lift가 8.5pt 이상인 콘텐츠가 오가닉 전환의 42%를 담당하고 있어, GEO/AI 채널 최적화가 핵심입니다. AI 스코어링 결과, 상위 5개 콘텐츠의 숏폼 재가공 시 추가 도달 118만, 예상 전환 2,400건 확보가 가능합니다. 비교 키워드 중심 블로그 발행을 월 4회로 확대하고, 유튜브 AEO 스코어를 85점까지 끌어올리면 오가닉 전환 22% 추가 상승이 예측됩니다. 원소스 멀티유즈 전략으로 콘텐츠 생산 효율을 3배 높이는 것을 권장합니다."
        severity="medium"
        action="콘텐츠 캘린더 최적화 보기"
      />
    </div>
  );
}
