'use client';

import { useState } from 'react';
import InsightCard from '@/components/cards/InsightCard';
import SectionWrapper from '@/components/shared/SectionWrapper';
import {
  journeyStages,
  personas,
  signalClassifications,
  userTypes,
  channelRoles,
  dropOffAnalysis,
  stageInterventions,
  signalSegments,
  channelFlows,
  signalEvents,
} from '@/data/funnel';
import { formatNumber, formatPercent, formatCompact, getTrendColor } from '@/lib/utils';
import { CHANNEL_LABELS, CHANNEL_COLORS, SEGMENT_COLORS } from '@/lib/colors';

type ActiveTab = 'journey' | 'persona' | 'signal' | 'channel';
type SortKey = 'timestamp' | 'score' | 'segment';

export default function FunnelPage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('journey');
  const [sortKey, setSortKey] = useState<SortKey>('timestamp');
  const [selectedStage, setSelectedStage] = useState<string | null>(null);
  const [selectedUserType, setSelectedUserType] = useState<string | null>(null);

  const sorted = [...signalEvents].sort((a, b) => {
    if (sortKey === 'score') return b.score - a.score;
    if (sortKey === 'segment') return a.segment.localeCompare(b.segment);
    return b.timestamp.localeCompare(a.timestamp);
  });

  const maxUsers = journeyStages[0].users;
  const maxFlow = Math.max(...channelFlows.map((f) => f.inflow + f.conversions + f.outflow || 1));

  const tabs: { key: ActiveTab; label: string; desc: string }[] = [
    { key: 'journey', label: '구매 여정', desc: '5단계 퍼널' },
    { key: 'persona', label: '페르소나', desc: '라이프스테이지' },
    { key: 'signal', label: '시그널 분류', desc: '기준 매트릭스' },
    { key: 'channel', label: '매체 역할', desc: '퍼널 매핑' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-text-1">풀퍼널 시그널 트래킹</h1>
        <p className="text-[12px] text-text-3 mt-1">
          구매 여정 5단계 기반 시그널 분류 &middot; 라이프스테이지 페르소나 &middot; 매체 역할 재정립
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex items-center gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex flex-col items-start px-4 py-2.5 rounded-lg text-left transition-all duration-200 border ${
              activeTab === tab.key
                ? 'bg-uplus/10 border-uplus/30 text-uplus'
                : 'bg-transparent border-border text-text-4 hover:border-border-lit hover:text-text-2'
            }`}
          >
            <span className="text-[12px] font-semibold">{tab.label}</span>
            <span className="text-[10px] opacity-70">{tab.desc}</span>
          </button>
        ))}
      </div>

      {/* Signal Segment Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        {signalSegments.map((seg) => (
          <div
            key={seg.label}
            className="glass-card glass-card-hover p-5 flex flex-col gap-3 animate-fade-in"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: seg.color, boxShadow: `0 0 8px ${seg.color}80` }}
                />
                <span className="text-[13px] font-semibold text-text-1">{seg.label}</span>
              </div>
              <span
                className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                style={{ background: `${seg.color}18`, color: seg.color }}
              >
                시그널 {seg.scoreRange}점
              </span>
            </div>
            <div className="flex items-end gap-2">
              <span className="font-mono-data text-3xl font-bold" style={{ color: seg.color }}>
                {formatNumber(seg.count)}
              </span>
              <span className="text-[11px] text-text-3 mb-1">명</span>
            </div>
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-text-3">전체 대비</span>
              <span className="font-mono-data font-semibold" style={{ color: seg.color }}>
                {formatPercent(seg.percentage)}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-border overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{ width: `${seg.percentage}%`, background: seg.color }}
              />
            </div>
            <div className="flex items-center gap-1 text-[10px]">
              <span className={getTrendColor(seg.trend)}>
                {seg.trend > 0 ? '▲' : '▼'} {Math.abs(seg.trend).toFixed(1)}%
              </span>
              <span className="text-text-4">전주 대비</span>
            </div>
            <p className="text-[11px] text-text-3 leading-relaxed border-t border-border pt-2">
              {seg.description}
            </p>
          </div>
        ))}
      </div>

      {/* ============================================================ */}
      {/* TAB: 구매 여정 5단계 */}
      {/* ============================================================ */}
      {activeTab === 'journey' && (
        <>
          {/* 5-Stage Purchase Journey Pipeline */}
          <SectionWrapper
            title="구매 여정 5단계 파이프라인"
            subtitle="초기탐색 → 정보탐색 → 경험탐색 → 구매확정 → 구매이후"
          >
            {/* Pipeline Visualization */}
            <div className="relative">
              {/* Connector Line */}
              <div className="absolute top-[52px] left-[5%] right-[5%] h-[2px]" style={{ background: 'linear-gradient(90deg, #60A5FA, #A78BFA, #FBBF24, #FB923C, #E040FB)' }} />

              <div className="grid grid-cols-5 gap-3 relative z-10">
                {journeyStages.map((stage, idx) => {
                  const isSelected = selectedStage === stage.id;
                  const widthPct = (stage.users / maxUsers) * 100;
                  return (
                    <button
                      key={stage.id}
                      onClick={() => setSelectedStage(isSelected ? null : stage.id)}
                      className={`flex flex-col items-center text-center transition-all duration-300 ${isSelected ? 'scale-105' : ''}`}
                    >
                      {/* Stage Circle */}
                      <div
                        className="w-[68px] h-[68px] rounded-full flex items-center justify-center text-2xl mb-3 transition-all duration-300"
                        style={{
                          background: isSelected
                            ? `linear-gradient(135deg, ${stage.color}40, ${stage.color}20)`
                            : `linear-gradient(135deg, ${stage.color}25, ${stage.color}10)`,
                          border: `2px solid ${stage.color}${isSelected ? 'AA' : '50'}`,
                          boxShadow: isSelected ? `0 0 20px ${stage.color}40` : 'none',
                        }}
                      >
                        {stage.icon}
                      </div>

                      {/* Stage Name + Label */}
                      <span className="text-[13px] font-bold mb-0.5" style={{ color: stage.color }}>
                        {stage.stage}
                      </span>
                      <span className="text-[10px] text-text-3 leading-tight mb-2">
                        {stage.label}
                      </span>

                      {/* User Count */}
                      <span className="font-mono-data text-[14px] font-bold text-text-1">
                        {formatCompact(stage.users)}
                      </span>

                      {/* Conversion Rate */}
                      {idx > 0 && (
                        <div className="mt-1 flex items-center gap-1">
                          <span className="text-[10px] text-text-4">CVR</span>
                          <span className="font-mono-data text-[11px] font-semibold text-good">
                            {formatPercent(stage.conversionRate)}
                          </span>
                        </div>
                      )}

                      {/* Mini bar */}
                      <div className="w-full h-1.5 rounded-full bg-border mt-2 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{ width: `${widthPct}%`, background: stage.color }}
                        />
                      </div>

                      {/* Avg days */}
                      <span className="text-[9px] text-text-4 mt-1 font-mono-data">
                        평균 {stage.avgDaysInStage}일 체류
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Drop-off arrows between stages */}
              <div className="grid grid-cols-4 gap-3 mt-3 px-[10%]">
                {journeyStages.slice(1).map((stage) => (
                  <div key={`drop-${stage.id}`} className="flex flex-col items-center">
                    <div
                      className="text-[10px] font-mono-data font-semibold px-2 py-0.5 rounded-full"
                      style={{ background: `${stage.color}15`, color: '#FF4757' }}
                    >
                      ↓ {formatPercent(stage.dropOffRate)} 이탈
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Selected Stage Detail */}
            {selectedStage && (() => {
              const stage = journeyStages.find((s) => s.id === selectedStage);
              if (!stage) return null;
              return (
                <div
                  className="mt-4 rounded-xl p-4 space-y-3 animate-fade-in"
                  style={{ background: `${stage.color}08`, border: `1px solid ${stage.color}25` }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{stage.icon}</span>
                      <div>
                        <span className="text-[14px] font-bold" style={{ color: stage.color }}>{stage.stage}</span>
                        <span className="text-[11px] text-text-3 ml-2">{stage.label}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-[10px] text-text-4">유저 수</div>
                        <div className="font-mono-data text-[14px] font-bold text-text-1">{formatNumber(stage.users)}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] text-text-4">평균 체류</div>
                        <div className="font-mono-data text-[14px] font-bold text-text-1">{stage.avgDaysInStage}일</div>
                      </div>
                    </div>
                  </div>
                  <p className="text-[12px] text-text-2 leading-relaxed">{stage.description}</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-lg p-3" style={{ background: `${stage.color}10` }}>
                      <div className="text-[10px] text-text-4 mb-1.5">주요 채널</div>
                      <div className="flex flex-wrap gap-1.5">
                        {stage.topChannels.map((ch) => (
                          <span
                            key={ch}
                            className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                            style={{ background: `${stage.color}20`, color: stage.color }}
                          >
                            {ch}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-lg p-3" style={{ background: `${stage.color}10` }}>
                      <div className="text-[10px] text-text-4 mb-1.5">핵심 시그널</div>
                      <div className="flex flex-wrap gap-1.5">
                        {stage.keySignals.map((sig) => (
                          <span
                            key={sig}
                            className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                            style={{ background: `${stage.color}20`, color: stage.color }}
                          >
                            {sig}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </SectionWrapper>

          {/* Drop-off Analysis */}
          <SectionWrapper
            title="단계별 이탈 분석 & 개입 전략"
            subtitle="각 단계 이탈 원인과 AI 추천 리커버리 전략"
          >
            <div className="space-y-3">
              {dropOffAnalysis.map((drop) => (
                <div
                  key={`${drop.fromStage}-${drop.toStage}`}
                  className="glass-card-elevated p-4 space-y-3"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[12px] font-semibold" style={{ color: drop.color }}>{drop.fromStage}</span>
                        <span className="text-[11px] text-text-4">→</span>
                        <span className="text-[12px] font-semibold text-text-2">{drop.toStage}</span>
                      </div>
                      <span
                        className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                        style={{ background: '#FF475715', color: '#FF4757' }}
                      >
                        이탈률 {formatPercent(drop.dropOffRate)}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-[9px] text-text-4">이탈 유저</div>
                        <div className="font-mono-data text-[12px] font-bold text-crit">{formatNumber(drop.dropOffUsers)}명</div>
                      </div>
                      <div className="text-right">
                        <div className="text-[9px] text-text-4">리커버리율</div>
                        <div className="font-mono-data text-[12px] font-bold text-good">{drop.recoveryRate}%</div>
                      </div>
                    </div>
                  </div>

                  {/* Drop-off bar */}
                  <div className="h-2 rounded-full bg-border overflow-hidden">
                    <div className="h-full rounded-full relative overflow-hidden" style={{ width: `${drop.dropOffRate}%`, background: `linear-gradient(90deg, ${drop.color}CC, #FF475788)` }}>
                      {/* Recovery portion */}
                      <div
                        className="absolute right-0 top-0 h-full rounded-r-full"
                        style={{ width: `${drop.recoveryRate}%`, background: '#2EE8A5CC' }}
                      />
                    </div>
                  </div>

                  {/* Details */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-lg p-2.5" style={{ background: '#FF475708', border: '1px solid #FF475715' }}>
                      <div className="text-[9px] text-text-4 mb-1">주요 이탈 원인</div>
                      <div className="text-[11px] text-text-2 leading-relaxed">{drop.topReason}</div>
                    </div>
                    <div className="rounded-lg p-2.5" style={{ background: `${drop.color}08`, border: `1px solid ${drop.color}15` }}>
                      <div className="text-[9px] text-text-4 mb-1">개입 전략</div>
                      <div className="text-[11px] text-text-2 leading-relaxed">{drop.intervention}</div>
                    </div>
                    <div className="rounded-lg p-2.5" style={{ background: '#2EE8A508', border: '1px solid #2EE8A515' }}>
                      <div className="text-[9px] text-text-4 mb-1">예상 개선</div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-text-3">{drop.interventionChannel}</span>
                        <span className="font-mono-data text-[13px] font-bold text-good">+{drop.expectedLift}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SectionWrapper>

          {/* User Type Conversion Paths */}
          <SectionWrapper
            title="유저 타입별 전환 경로"
            subtitle="3가지 유저 세그먼트의 퍼널 진행 패턴 비교"
          >
            <div className="space-y-4">
              {userTypes.map((ut) => {
                const isSelected = selectedUserType === ut.type;
                return (
                  <button
                    key={ut.type}
                    onClick={() => setSelectedUserType(isSelected ? null : ut.type)}
                    className="w-full text-left glass-card-elevated p-4 space-y-3 transition-all duration-200"
                    style={{
                      borderColor: isSelected ? `${ut.color}50` : undefined,
                      boxShadow: isSelected ? `0 0 16px ${ut.color}15` : undefined,
                    }}
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center font-mono-data text-[12px] font-bold"
                          style={{ background: `${ut.color}20`, color: ut.color, border: `1px solid ${ut.color}40` }}
                        >
                          {ut.share}%
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[13px] font-bold" style={{ color: ut.color }}>{ut.type}</span>
                            <span className="text-[12px] font-semibold text-text-1">{ut.label}</span>
                          </div>
                          <span className="text-[11px] text-text-3">{ut.sensitivity}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="text-[9px] text-text-4">평균 여정</div>
                          <div className="font-mono-data text-[13px] font-bold text-text-1">{ut.avgDays}일</div>
                        </div>
                        <div className="text-right">
                          <div className="text-[9px] text-text-4">전환율</div>
                          <div className="font-mono-data text-[13px] font-bold text-good">{formatPercent(ut.conversionRate)}</div>
                        </div>
                      </div>
                    </div>

                    {/* Journey flow arrows */}
                    <div className="flex items-center gap-1 flex-wrap">
                      {ut.journeyPattern.map((step, idx) => {
                        const stageData = journeyStages.find((s) => s.stage === step);
                        return (
                          <div key={`${ut.type}-${step}`} className="flex items-center gap-1">
                            <span
                              className="text-[10px] font-semibold px-2.5 py-1 rounded-full"
                              style={{ background: `${stageData?.color || ut.color}20`, color: stageData?.color || ut.color, border: `1px solid ${stageData?.color || ut.color}30` }}
                            >
                              {step}
                            </span>
                            {idx < ut.journeyPattern.length - 1 && (
                              <span className="text-[10px] text-text-4">→</span>
                            )}
                          </div>
                        );
                      })}
                      <span className="text-[10px] text-text-4 ml-2">| 주요 이탈:</span>
                      <span className="text-[10px] font-semibold text-crit">{ut.dropOffStage}</span>
                    </div>

                    {/* Stage Distribution Bar */}
                    <div>
                      <div className="flex h-3 rounded-full overflow-hidden">
                        {ut.stageDistribution.map((sd) => {
                          const stageData = journeyStages.find((s) => s.stage === sd.stage);
                          return (
                            <div
                              key={`${ut.type}-dist-${sd.stage}`}
                              className="h-full relative group"
                              style={{ width: `${sd.percentage}%`, background: stageData?.color || ut.color }}
                              title={`${sd.stage}: ${sd.percentage}%`}
                            />
                          );
                        })}
                      </div>
                      <div className="flex justify-between mt-1.5">
                        {ut.stageDistribution.map((sd) => {
                          const stageData = journeyStages.find((s) => s.stage === sd.stage);
                          return (
                            <div key={`${ut.type}-label-${sd.stage}`} className="text-center" style={{ width: `${sd.percentage}%` }}>
                              {sd.percentage >= 10 && (
                                <span className="text-[9px] font-mono-data" style={{ color: stageData?.color || '#6E8199' }}>
                                  {sd.stage} {sd.percentage}%
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Expanded intervention */}
                    {isSelected && (
                      <div
                        className="mt-2 rounded-lg px-3 py-2.5 animate-fade-in"
                        style={{ background: `${ut.color}08`, border: `1px solid ${ut.color}20` }}
                      >
                        <div className="text-[10px] text-text-4 mb-1">AI 추천 개입 전략</div>
                        <div className="text-[12px] text-text-2 leading-relaxed">{ut.keyIntervention}</div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </SectionWrapper>
        </>
      )}

      {/* ============================================================ */}
      {/* TAB: 라이프스테이지 기반 페르소나 */}
      {/* ============================================================ */}
      {activeTab === 'persona' && (
        <SectionWrapper
          title="라이프스테이지 기반 페르소나"
          subtitle={'"같은 30대여도 라이프스테이지가 다양" — 연령이 아닌 생활 맥락 기반 타겟팅'}
        >
          <div className="grid grid-cols-1 gap-4">
            {personas.map((p) => (
              <div
                key={p.id}
                className="glass-card-elevated p-5 space-y-4 transition-all duration-200 hover:border-border-lit"
                style={{ borderLeft: `3px solid ${p.color}` }}
              >
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                      style={{ background: `${p.color}15`, border: `1px solid ${p.color}30` }}
                    >
                      {p.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[14px] font-bold text-text-1">{p.name}</span>
                        <span
                          className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                          style={{ background: `${p.color}15`, color: p.color }}
                        >
                          {p.age}
                        </span>
                      </div>
                      <span className="text-[12px] text-text-3">{p.lifeStage}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-5">
                    <div className="text-right">
                      <div className="text-[9px] text-text-4">평균 여정</div>
                      <div className="font-mono-data text-[14px] font-bold text-text-1">{p.avgJourneyDays}일</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[9px] text-text-4">전환율</div>
                      <div className="font-mono-data text-[14px] font-bold text-good">{formatPercent(p.conversionRate)}</div>
                    </div>
                  </div>
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-4 gap-3">
                  <div className="rounded-lg p-3" style={{ background: `${p.color}08` }}>
                    <div className="text-[9px] text-text-4 mb-1.5 font-semibold uppercase tracking-wider">동기</div>
                    <div className="text-[11px] text-text-2 leading-relaxed">{p.motivation}</div>
                  </div>
                  <div className="rounded-lg p-3" style={{ background: '#FF475708' }}>
                    <div className="text-[9px] text-text-4 mb-1.5 font-semibold uppercase tracking-wider">페인포인트</div>
                    <div className="text-[11px] text-text-2 leading-relaxed">{p.painPoint}</div>
                  </div>
                  <div className="rounded-lg p-3" style={{ background: '#2EE8A508' }}>
                    <div className="text-[9px] text-text-4 mb-1.5 font-semibold uppercase tracking-wider">핵심 행동</div>
                    <div className="text-[11px] text-text-2 leading-relaxed">{p.keyBehavior}</div>
                  </div>
                  <div className="rounded-lg p-3" style={{ background: '#A78BFA08' }}>
                    <div className="text-[9px] text-text-4 mb-1.5 font-semibold uppercase tracking-wider">주요 채널 경로</div>
                    <div className="text-[11px] text-text-2 leading-relaxed">{p.primaryChannel}</div>
                  </div>
                </div>

                {/* Conversion Path */}
                <div className="flex items-center gap-2 pt-1 border-t border-border">
                  <span className="text-[10px] text-text-4 shrink-0">전환 경로:</span>
                  <span className="text-[11px] font-semibold" style={{ color: p.color }}>{p.conversionPath}</span>
                </div>
              </div>
            ))}
          </div>
        </SectionWrapper>
      )}

      {/* ============================================================ */}
      {/* TAB: 시그널 분류 기준 매트릭스 */}
      {/* ============================================================ */}
      {activeTab === 'signal' && (
        <>
          {/* Signal Classification Matrix */}
          <SectionWrapper
            title="시그널 분류 기준 매트릭스"
            subtitle="인지 → 고려 → 전환 → 이탈 시그널별 가중치 및 판단 기준"
          >
            <div className="grid grid-cols-2 gap-4">
              {signalClassifications.map((cls) => (
                <div
                  key={cls.category}
                  className="glass-card-elevated p-4 space-y-3"
                  style={{ borderTop: `2px solid ${cls.color}` }}
                >
                  {/* Category Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{cls.icon}</span>
                      <span className="text-[13px] font-bold" style={{ color: cls.color }}>{cls.category}</span>
                    </div>
                    <span className="text-[10px] text-text-4">{cls.signals.length}개 시그널</span>
                  </div>
                  <p className="text-[11px] text-text-3 leading-relaxed">{cls.description}</p>

                  {/* Signal List */}
                  <div className="space-y-2">
                    {cls.signals.map((sig) => (
                      <div
                        key={sig.name}
                        className="flex items-center justify-between rounded-lg p-2.5"
                        style={{ background: `${cls.color}06`, border: `1px solid ${cls.color}12` }}
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-semibold text-text-1">{sig.name}</span>
                            <span
                              className="font-mono-data text-[10px] font-bold px-1.5 py-0.5 rounded"
                              style={{
                                background: sig.weight > 0 ? `${cls.color}20` : '#FF475720',
                                color: sig.weight > 0 ? cls.color : '#FF4757',
                              }}
                            >
                              {sig.weight > 0 ? '+' : ''}{sig.weight}점
                            </span>
                          </div>
                          <span className="text-[10px] text-text-4">{sig.example}</span>
                        </div>
                        {/* Weight indicator */}
                        <div className="flex gap-0.5 ml-3">
                          {Array.from({ length: Math.abs(sig.weight) }).map((_, i) => (
                            <div
                              key={i}
                              className="w-1.5 h-4 rounded-sm"
                              style={{ background: sig.weight > 0 ? `${cls.color}60` : '#FF475760' }}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Score Legend */}
            <div className="mt-4 rounded-lg p-3 flex items-center justify-between" style={{ background: 'rgba(167,139,250,0.06)', border: '1px solid rgba(167,139,250,0.15)' }}>
              <div className="flex items-center gap-4">
                <span className="text-[11px] text-text-3 font-semibold">시그널 점수 기준:</span>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#60A5FA]" />
                    <span className="text-[10px] text-text-3">1-3점 탐색군</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#FBBF24]" />
                    <span className="text-[10px] text-text-3">4-6점 비교검토군</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#EF4444]" />
                    <span className="text-[10px] text-text-3">7+점 전환임박군</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#FF4757]" />
                    <span className="text-[10px] text-text-3">음수 이탈 시그널</span>
                  </div>
                </div>
              </div>
            </div>
          </SectionWrapper>

          {/* Signal Event Log */}
          <SectionWrapper
            title="시그널 이벤트 로그"
            subtitle="실시간 유저 행동 시그널 (최근 20건)"
            action={
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-text-4">정렬:</span>
                {(['timestamp', 'score', 'segment'] as SortKey[]).map((key) => (
                  <button
                    key={key}
                    onClick={() => setSortKey(key)}
                    className={`text-[11px] px-2.5 py-1 rounded-md transition-colors ${
                      sortKey === key
                        ? 'bg-uplus/20 text-uplus border border-uplus/30'
                        : 'text-text-4 hover:text-text-2 border border-transparent'
                    }`}
                  >
                    {key === 'timestamp' ? '시간' : key === 'score' ? '점수' : '세그먼트'}
                  </button>
                ))}
              </div>
            }
          >
            <div className="overflow-x-auto">
              <table className="w-full text-[12px]">
                <thead>
                  <tr className="border-b border-border text-text-4 text-left">
                    <th className="pb-3 pr-4 font-medium">시그널 ID</th>
                    <th className="pb-3 pr-4 font-medium">시간</th>
                    <th className="pb-3 pr-4 font-medium">이벤트</th>
                    <th className="pb-3 pr-4 font-medium text-center">점수</th>
                    <th className="pb-3 pr-4 font-medium">세그먼트</th>
                    <th className="pb-3 pr-4 font-medium">채널</th>
                    <th className="pb-3 font-medium">페이지</th>
                  </tr>
                </thead>
                <tbody>
                  {sorted.map((ev) => {
                    const segColor = SEGMENT_COLORS[ev.segment] ?? '#6B809C';
                    const scoreColor =
                      ev.score >= 7 ? '#EF4444' : ev.score >= 4 ? '#FBBF24' : '#60A5FA';
                    return (
                      <tr
                        key={ev.signalId}
                        className="border-b border-border/50 hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="py-2.5 pr-4 font-mono-data text-text-4 text-[11px]">
                          {ev.signalId}
                        </td>
                        <td className="py-2.5 pr-4 font-mono-data text-text-3 text-[11px] whitespace-nowrap">
                          {ev.timestamp.slice(11)}
                        </td>
                        <td className="py-2.5 pr-4 text-text-2 max-w-[240px]">{ev.event}</td>
                        <td className="py-2.5 pr-4 text-center">
                          <span
                            className="inline-flex font-mono-data text-[12px] font-bold w-7 h-7 rounded-full items-center justify-center"
                            style={{
                              background: `${scoreColor}18`,
                              color: scoreColor,
                              border: `1px solid ${scoreColor}40`,
                            }}
                          >
                            {ev.score}
                          </span>
                        </td>
                        <td className="py-2.5 pr-4">
                          <span
                            className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                            style={{ background: `${segColor}18`, color: segColor }}
                          >
                            {ev.segment}
                          </span>
                        </td>
                        <td className="py-2.5 pr-4">
                          <div className="flex items-center gap-1.5">
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ background: CHANNEL_COLORS[ev.channel] }}
                            />
                            <span className="text-text-3 text-[11px]">{CHANNEL_LABELS[ev.channel]}</span>
                          </div>
                        </td>
                        <td className="py-2.5 font-mono-data text-[10px] text-text-4">{ev.page}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </SectionWrapper>
        </>
      )}

      {/* ============================================================ */}
      {/* TAB: 매체 역할 재정립 */}
      {/* ============================================================ */}
      {activeTab === 'channel' && (
        <>
          {/* Channel-Funnel Role Mapping */}
          <SectionWrapper
            title="매체 역할 재정립 — 퍼널 매핑"
            subtitle="SA: 하위퍼널 전환 포착 · DA: 상위퍼널 선제터치 · 콘텐츠: 중간퍼널 확신 · GEO: 전체퍼널 AI노출"
          >
            {/* Visual Funnel-Channel Grid */}
            <div className="space-y-4">
              {/* Funnel Stage Headers */}
              <div className="grid gap-2" style={{ gridTemplateColumns: '120px repeat(5, 1fr)' }}>
                <div />
                {journeyStages.map((stage) => (
                  <div key={stage.id} className="text-center">
                    <div className="text-[11px] font-semibold" style={{ color: stage.color }}>{stage.stage}</div>
                    <div className="text-[9px] text-text-4">{formatCompact(stage.users)}</div>
                  </div>
                ))}
              </div>

              {/* Channel Rows */}
              {channelRoles.map((ch) => (
                <div
                  key={ch.channel}
                  className="glass-card-elevated p-4 space-y-3"
                >
                  <div className="grid gap-2 items-center" style={{ gridTemplateColumns: '120px repeat(5, 1fr)' }}>
                    {/* Channel label */}
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{ch.icon}</span>
                      <div>
                        <div className="text-[12px] font-bold" style={{ color: ch.color }}>{ch.channel}</div>
                        <div className="text-[9px] text-text-4">{ch.funnelPosition}</div>
                      </div>
                    </div>

                    {/* Coverage cells */}
                    {journeyStages.map((stage) => {
                      const isCovered = ch.funnelCoverage.includes(stage.stage);
                      return (
                        <div
                          key={`${ch.channel}-${stage.id}`}
                          className="h-10 rounded-lg flex items-center justify-center transition-all duration-300"
                          style={{
                            background: isCovered
                              ? `linear-gradient(135deg, ${ch.color}25, ${stage.color}15)`
                              : 'rgba(255,255,255,0.02)',
                            border: isCovered
                              ? `1px solid ${ch.color}40`
                              : '1px solid transparent',
                          }}
                        >
                          {isCovered && (
                            <div
                              className="w-3 h-3 rounded-full"
                              style={{ background: ch.color, boxShadow: `0 0 8px ${ch.color}60` }}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Channel Detail Row */}
                  <div className="grid grid-cols-4 gap-3">
                    <div className="col-span-2">
                      <div className="text-[10px] text-text-4 mb-0.5">역할</div>
                      <div className="text-[11px] text-text-2 leading-relaxed">{ch.description}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-text-4 mb-0.5">핵심 KPI</div>
                      <span
                        className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                        style={{ background: `${ch.color}15`, color: ch.color }}
                      >
                        {ch.kpi}
                      </span>
                    </div>
                    <div>
                      <div className="text-[10px] text-text-4 mb-1">예산 배분 / 효율</div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 rounded-full bg-border overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${ch.budgetShare}%`, background: ch.color }}
                          />
                        </div>
                        <span className="font-mono-data text-[11px] font-bold" style={{ color: ch.color }}>{ch.budgetShare}%</span>
                        <span className="font-mono-data text-[10px] text-good">{ch.efficiency}점</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SectionWrapper>

          {/* Channel Flow Map */}
          <SectionWrapper
            title="채널 간 유저 흐름 (Flow Map)"
            subtitle="GEO → SA → RT → DA → 전환 경로별 유입 볼륨"
          >
            <div className="space-y-3">
              {channelFlows.map((flow) => {
                const total = flow.inflow + flow.outflow + flow.conversions;
                const barWidth = total > 0 ? (total / (maxFlow * 1.5)) * 100 : 10;
                const convPct = total > 0 ? (flow.conversions / (flow.inflow || total)) * 100 : 0;
                return (
                  <div key={flow.name} className="flex items-center gap-4">
                    <div className="w-24 shrink-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-3 w-3 rounded-sm"
                          style={{ background: flow.color, boxShadow: `0 0 6px ${flow.color}60` }}
                        />
                        <span className="text-[12px] font-semibold text-text-1">{flow.name}</span>
                      </div>
                    </div>
                    <div className="flex-1 h-8 rounded-lg bg-border overflow-hidden relative">
                      <div
                        className="absolute inset-y-0 left-0 rounded-lg flex items-center px-3 transition-all duration-700"
                        style={{
                          width: `${Math.max(barWidth, 4)}%`,
                          background: `linear-gradient(90deg, ${flow.color}99, ${flow.color}33)`,
                          border: `1px solid ${flow.color}40`,
                        }}
                      >
                        {total > 0 && (
                          <span className="font-mono-data text-[11px] font-bold text-white whitespace-nowrap">
                            {formatNumber(total)}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="w-48 shrink-0 grid grid-cols-3 gap-1 text-center">
                      <div>
                        <div className="text-[9px] text-text-4">유입</div>
                        <div className="font-mono-data text-[11px] text-text-2">
                          {flow.inflow > 0 ? formatNumber(flow.inflow) : '\u2014'}
                        </div>
                      </div>
                      <div>
                        <div className="text-[9px] text-text-4">유출</div>
                        <div className="font-mono-data text-[11px] text-text-2">
                          {flow.outflow > 0 ? formatNumber(flow.outflow) : '\u2014'}
                        </div>
                      </div>
                      <div>
                        <div className="text-[9px] text-text-4">전환</div>
                        <div className="font-mono-data text-[11px] text-good font-semibold">
                          {flow.conversions > 0 ? formatNumber(flow.conversions) : '\u2014'}
                        </div>
                      </div>
                    </div>
                    <div className="w-16 shrink-0 text-right">
                      {convPct > 0 && (
                        <span
                          className="font-mono-data text-[11px] font-semibold"
                          style={{ color: flow.color }}
                        >
                          {formatPercent(convPct)}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex items-center gap-6 text-[11px] text-text-4 border-t border-border pt-3">
              <span>※ 막대 너비 = 채널 총 처리 볼륨 (유입 + 유출 + 전환)</span>
              <span className="text-good">전환율 = 전환수 / 유입수</span>
            </div>
          </SectionWrapper>

          {/* AI Stage Interventions */}
          <SectionWrapper
            title="AI 추천: 단계별 개입 전략"
            subtitle="각 퍼널 단계에서 AI가 추천하는 최적 매체 조합 및 기대 효과"
          >
            <div className="space-y-3">
              {stageInterventions.map((si) => (
                <div
                  key={si.stage}
                  className="glass-card-elevated p-4"
                  style={{ borderLeft: `3px solid ${si.color}` }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[13px] font-bold" style={{ color: si.color }}>{si.stage}</span>
                    <span className="text-[10px] text-text-4">단계</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {si.interventions.map((intv, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg p-3 space-y-2"
                        style={{
                          background: intv.priority === 'high' ? `${si.color}08` : 'rgba(255,255,255,0.02)',
                          border: intv.priority === 'high' ? `1px solid ${si.color}25` : '1px solid rgba(255,255,255,0.05)',
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className="text-[9px] font-semibold px-1.5 py-0.5 rounded"
                            style={{
                              background: intv.priority === 'high' ? '#FF475720' : intv.priority === 'medium' ? '#FFB02020' : '#60A5FA20',
                              color: intv.priority === 'high' ? '#FF4757' : intv.priority === 'medium' ? '#FFB020' : '#60A5FA',
                            }}
                          >
                            {intv.priority === 'high' ? '높음' : intv.priority === 'medium' ? '보통' : '낮음'}
                          </span>
                          <span className="text-[9px] text-text-4">{intv.channel}</span>
                        </div>
                        <div className="text-[11px] text-text-2 leading-relaxed">{intv.action}</div>
                        <div className="text-[11px] font-mono-data font-semibold text-good">{intv.expectedImpact}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </SectionWrapper>
        </>
      )}

      {/* ============================================================ */}
      {/* Heatmap (always visible) */}
      {/* ============================================================ */}
      {(() => {
        const days = ['월', '화', '수', '목', '금', '토', '일'];
        const hours = ['06-09', '09-12', '12-15', '15-18', '18-21', '21-24'];
        const heatmapData = [
          [1.8, 2.1, 2.4, 2.2, 2.0, 1.2, 1.0],
          [2.5, 3.2, 3.0, 3.1, 2.8, 1.5, 1.3],
          [2.8, 3.5, 3.8, 3.6, 3.2, 1.8, 1.4],
          [2.6, 3.3, 3.5, 3.4, 3.0, 1.6, 1.2],
          [2.2, 2.8, 2.6, 2.5, 2.3, 1.4, 1.1],
          [1.5, 1.8, 1.7, 1.6, 1.4, 0.9, 0.8],
        ];
        const minVal = 0.8;
        const maxVal = 3.8;
        const getCellBg = (val: number) => {
          const t = Math.max(0, Math.min(1, (val - minVal) / (maxVal - minVal)));
          const r = Math.round(59 + (46 - 59) * t);
          const g = Math.round(130 + (232 - 130) * t);
          const b = Math.round(246 + (165 - 246) * t);
          const a = 0.15 + 0.45 * t;
          return `rgba(${r},${g},${b},${a})`;
        };
        return (
          <SectionWrapper
            title="요일/시간대 전환 히트맵"
            subtitle="요일 x 시간대별 CVR 분포 — 최적 예산 배분 포트폴리오"
          >
            <div className="overflow-x-auto">
              <div className="grid gap-1" style={{ gridTemplateColumns: '64px repeat(7, 1fr)' }}>
                <div />
                {days.map((d) => (
                  <div key={d} className="text-center text-[11px] font-semibold text-text-3 pb-1">{d}</div>
                ))}
              </div>
              <div className="space-y-1">
                {heatmapData.map((row, rIdx) => (
                  <div key={hours[rIdx]} className="grid gap-1 items-center" style={{ gridTemplateColumns: '64px repeat(7, 1fr)' }}>
                    <div className="text-[10px] font-mono-data text-text-4 text-right pr-2 leading-none">{hours[rIdx]}</div>
                    {row.map((val, cIdx) => {
                      const isPeak = val > 3.0;
                      return (
                        <div
                          key={cIdx}
                          className="rounded flex items-center justify-center h-9 transition-all"
                          style={{
                            background: getCellBg(val),
                            border: isPeak ? '1px solid rgba(46,232,165,0.55)' : '1px solid transparent',
                          }}
                        >
                          <span className="font-mono-data text-[11px] font-semibold text-text-1">{val.toFixed(1)}</span>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-3">
                <span className="text-[10px] text-text-4">낮음</span>
                <div
                  className="h-2 flex-1 rounded-full max-w-[160px]"
                  style={{ background: 'linear-gradient(90deg, rgba(59,130,246,0.15), rgba(46,232,165,0.6))' }}
                />
                <span className="text-[10px] text-text-4">높음</span>
                <span className="text-[10px] text-text-4 ml-4">단위: CVR(%)</span>
              </div>
            </div>
            <div className="mt-4 rounded-lg px-4 py-3 text-[12px] text-text-2 leading-relaxed" style={{ background: 'rgba(46,232,165,0.07)', border: '1px solid rgba(46,232,165,0.2)' }}>
              <span className="font-semibold text-good">인사이트: </span>
              화~목 12시-18시 전환율 최고 구간 (3.2~3.8%). 주말 전환율 50% 이상 하락 → 주중 집중 예산 배분 권장
            </div>
          </SectionWrapper>
        );
      })()}

      {/* AI Insight */}
      <InsightCard
        title="풀퍼널 시그널 기반 전환 최적화 권고"
        description="구매 여정 분석 결과, Type B(3사→알뜰폰 첫 전환) 유저의 '경험탐색' 단계 이탈률이 53.8%로 가장 높습니다. 이들은 품질 불안과 정보 부족이 주요 이탈 원인이며, 앰배서더 실사용 후기 콘텐츠 강화 시 이탈률 15.7% 개선이 예상됩니다. 동시에 Type A(알뜰폰 갈아타기) 유저는 '구매확정' 단계에서 혜택 비교 후 이탈하므로, SA 입찰가 15% 상향 + 한정 쿠폰 즉시 노출로 CVR 3.2%p 추가 확보가 가능합니다. GEO/AI 채널은 전체 퍼널에 걸쳐 영향력이 있으며, AI 검색 경유 유저의 전환율이 일반 대비 2.1배 높으므로 ChatGPT·Gemini 플랫폼 최적화를 최우선으로 권장합니다."
        severity="high"
        action="전환 최적화 시뮬레이션 보기"
      />
    </div>
  );
}
