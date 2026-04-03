'use client';

import React, { useState, useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, ResponsiveContainer,
} from 'recharts';
import { Search, AlertTriangle, CheckCircle2, Clock, Eye, Download } from 'lucide-react';
import KpiCard from '@/components/cards/KpiCard';
import InsightCard from '@/components/cards/InsightCard';
import SectionWrapper from '@/components/shared/SectionWrapper';
import AreaTrend from '@/components/charts/AreaTrend';
import { cn } from '@/lib/utils';
import { formatNumber, formatPercent } from '@/lib/utils';
import {
  VOC_CHANNEL_COLORS, VOC_CHANNEL_LABELS,
  SENTIMENT_COLORS, SENTIMENT_LABELS,
} from '@/lib/colors';
import {
  vocKpis,
  dailySentiments,
  channelSummaries,
  hourlyPatterns,
  topKeywords,
  contentRankings,
  vocComments,
  vocAlerts,
} from '@/data/voc';
import type { VocChannel, Sentiment, AlertStatus, ContentVocRanking } from '@/data/voc';

function escapeCsvCell(value: string | number): string {
  const s = String(value);
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function buildContentRankingsCsv(rows: ContentVocRanking[]): string {
  const headers = ['콘텐츠ID', '콘텐츠', '채널', '댓글수', '긍정', '부정', '중립', '키워드'];
  const lines: string[] = [headers.map(escapeCsvCell).join(',')];
  for (const item of rows) {
    const neutral = 100 - item.positiveRatio - item.negativeRatio;
    const cols = [
      item.contentId,
      item.title,
      VOC_CHANNEL_LABELS[item.channel],
      item.totalComments,
      formatPercent(item.positiveRatio),
      formatPercent(item.negativeRatio),
      formatPercent(neutral),
      item.topKeywords.map((k) => `#${k}`).join(' '),
    ];
    lines.push(cols.map(escapeCsvCell).join(','));
  }
  return lines.join('\r\n');
}

function downloadContentRankingsCsv(rows: ContentVocRanking[]) {
  const bom = '\uFEFF';
  const blob = new Blob([bom + buildContentRankingsCsv(rows)], {
    type: 'text/csv;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `voc-content-rankings-${new Date().toISOString().slice(0, 10)}.csv`;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

type TabKey = 'overview' | 'feed' | 'alerts';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'overview', label: '현황' },
  { key: 'feed', label: '댓글 피드' },
  { key: 'alerts', label: '얼럿' },
];

export default function VocPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [channelFilter, setChannelFilter] = useState<VocChannel | 'all'>('all');
  const [sentimentFilter, setSentimentFilter] = useState<Sentiment | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [alertStatuses, setAlertStatuses] = useState<Record<string, AlertStatus>>(() => {
    const map: Record<string, AlertStatus> = {};
    vocAlerts.forEach((a) => { map[a.alertId] = a.status; });
    return map;
  });

  // Filtered comments
  const filteredComments = useMemo(() => {
    return vocComments.filter((c) => {
      if (channelFilter !== 'all' && c.channel !== channelFilter) return false;
      if (sentimentFilter !== 'all' && c.sentiment !== sentimentFilter) return false;
      if (searchQuery && !c.text.includes(searchQuery) && !c.author.includes(searchQuery)) return false;
      return true;
    });
  }, [channelFilter, sentimentFilter, searchQuery]);

  // Alert counts
  const alertCounts = useMemo(() => {
    const counts = { new: 0, reviewing: 0, resolved: 0 };
    Object.values(alertStatuses).forEach((s) => {
      if (s === 'new') counts.new++;
      else if (s === 'reviewing') counts.reviewing++;
      else if (s === 'resolved') counts.resolved++;
    });
    return counts;
  }, [alertStatuses]);

  // Channel donut data
  const channelDonut = channelSummaries.map((cs) => ({
    name: VOC_CHANNEL_LABELS[cs.channel],
    value: cs.totalComments,
    color: VOC_CHANNEL_COLORS[cs.channel],
  }));

  const sentimentAreas = [
    { key: 'positive', label: '긍정', color: SENTIMENT_COLORS.positive },
    { key: 'neutral', label: '중립', color: SENTIMENT_COLORS.neutral },
    { key: 'negative', label: '부정', color: SENTIMENT_COLORS.negative },
  ];

  function updateAlertStatus(alertId: string, newStatus: AlertStatus) {
    setAlertStatuses((prev) => ({ ...prev, [alertId]: newStatus }));
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-text-1">VOC 관리</h1>
        <p className="text-[12px] text-text-3 mt-1">
          자체채널 댓글 트렌드 & 고객 반응 모니터링 · 블로그 / 유튜브 / 인스타그램
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex items-center gap-2">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              'px-4 py-2 rounded-lg text-[13px] font-medium transition-all duration-200',
              activeTab === tab.key
                ? 'bg-uplus/15 text-uplus border border-uplus/30'
                : 'text-text-3 hover:text-text-1 hover:bg-white/[0.03] border border-transparent'
            )}
          >
            {tab.label}
            {tab.key === 'alerts' && alertCounts.new > 0 && (
              <span className="ml-2 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500/20 px-1 text-[9px] font-bold text-red-400">
                {alertCounts.new}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ===== TAB 1: Overview ===== */}
      {activeTab === 'overview' && (
        <>
          {/* KPI Cards */}
          <div className="grid grid-cols-5 gap-4">
            {vocKpis.map((kpi) => (
              <KpiCard key={kpi.label} data={kpi} />
            ))}
          </div>

          {/* Sentiment Trend + Channel Donut */}
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-2">
              <SectionWrapper title="감성 트렌드" subtitle="최근 30일 일별 긍정/중립/부정 추이">
                <AreaTrend data={dailySentiments} areas={sentimentAreas} height={280} />
              </SectionWrapper>
            </div>
            <SectionWrapper title="채널별 분포" subtitle="채널별 총 댓글 수">
              <div className="flex flex-col items-center">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={channelDonut}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                      stroke="none"
                    >
                      {channelDonut.map((entry, idx) => (
                        <Cell key={idx} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: 'rgba(15,20,40,0.95)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '8px',
                        fontSize: '11px',
                        color: '#e2e8f0',
                      }}
                      formatter={(value: number) => [formatNumber(value), '댓글']}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex items-center gap-4 mt-2">
                  {channelDonut.map((entry) => (
                    <div key={entry.name} className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full" style={{ background: entry.color }} />
                      <span className="text-[11px] text-text-3">{entry.name}</span>
                      <span className="text-[11px] font-medium text-text-2 font-mono-data">{formatNumber(entry.value)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SectionWrapper>
          </div>

          {/* Hourly Pattern + Keywords */}
          <div className="grid grid-cols-2 gap-4">
            <SectionWrapper title="시간대별 댓글 패턴" subtitle="24시간 댓글 인입 분포">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={hourlyPatterns}>
                  <CartesianGrid strokeDasharray="2 4" stroke="#1c2544" vertical={false} />
                  <XAxis
                    dataKey="hour"
                    tick={{ fontSize: 10, fill: '#64748b' }}
                    tickFormatter={(v) => `${v}시`}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: '#64748b' }}
                    axisLine={false}
                    tickLine={false}
                    width={30}
                  />
                  <Tooltip
                    contentStyle={{
                      background: 'rgba(15,20,40,0.95)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '8px',
                      fontSize: '11px',
                      color: '#e2e8f0',
                    }}
                    formatter={(value: number) => [formatNumber(value), '댓글']}
                    labelFormatter={(v) => `${v}시`}
                  />
                  <Bar dataKey="count" fill="#3B82F6" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </SectionWrapper>

            <SectionWrapper title="주요 키워드" subtitle="감성별 키워드 TOP 20">
              <div className="flex flex-wrap gap-2 max-h-[200px] overflow-y-auto">
                {topKeywords.map((kw) => (
                  <span
                    key={kw.keyword}
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium"
                    style={{
                      background: `${SENTIMENT_COLORS[kw.sentiment]}15`,
                      color: SENTIMENT_COLORS[kw.sentiment],
                      border: `1px solid ${SENTIMENT_COLORS[kw.sentiment]}30`,
                    }}
                  >
                    #{kw.keyword}
                    <span className="text-[9px] opacity-70">{kw.count}</span>
                  </span>
                ))}
              </div>
            </SectionWrapper>
          </div>

          {/* Content Rankings Table */}
          <SectionWrapper
            title="콘텐츠별 댓글 현황"
            subtitle="콘텐츠별 댓글 수 및 감성 비율"
            action={
              <button
                type="button"
                onClick={() => downloadContentRankingsCsv(contentRankings)}
                className="flex items-center gap-2 rounded-lg bg-uplus/10 px-3 py-1.5 text-[12px] font-medium text-uplus hover:bg-uplus/20 transition-colors shrink-0"
              >
                <Download size={13} />
                CSV로 다운로드
              </button>
            }
          >
            <div className="overflow-x-auto">
              <table className="w-full text-[11px]">
                <thead>
                  <tr className="border-b border-border text-text-4">
                    <th className="pb-3 pr-3 text-left font-medium">콘텐츠</th>
                    <th className="pb-3 px-3 text-left font-medium">채널</th>
                    <th className="pb-3 px-3 text-right font-medium">댓글수</th>
                    <th className="pb-3 px-3 text-right font-medium">긍정</th>
                    <th className="pb-3 px-3 text-right font-medium">부정</th>
                    <th className="pb-3 px-3 font-medium text-left" style={{ minWidth: 140 }}>감성 비율</th>
                    <th className="pb-3 pl-3 text-left font-medium">키워드</th>
                  </tr>
                </thead>
                <tbody>
                  {contentRankings.map((item) => {
                    const neutralRatio = 100 - item.positiveRatio - item.negativeRatio;
                    return (
                      <tr key={item.contentId} className="border-b border-border/30 hover:bg-white/[0.02] transition-colors">
                        <td className="py-3 pr-3 text-text-2 font-medium max-w-[200px] truncate">{item.title}</td>
                        <td className="py-3 px-3">
                          <span
                            className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium"
                            style={{
                              background: `${VOC_CHANNEL_COLORS[item.channel]}15`,
                              color: VOC_CHANNEL_COLORS[item.channel],
                            }}
                          >
                            {VOC_CHANNEL_LABELS[item.channel]}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right text-text-2 font-mono-data">{formatNumber(item.totalComments)}</td>
                        <td className="py-3 px-3 text-right font-mono-data" style={{ color: SENTIMENT_COLORS.positive }}>{formatPercent(item.positiveRatio)}</td>
                        <td className="py-3 px-3 text-right font-mono-data" style={{ color: SENTIMENT_COLORS.negative }}>{formatPercent(item.negativeRatio)}</td>
                        <td className="py-3 px-3">
                          <div className="flex h-2 rounded-full overflow-hidden bg-white/5">
                            <div style={{ width: `${item.positiveRatio}%`, background: SENTIMENT_COLORS.positive }} />
                            <div style={{ width: `${neutralRatio}%`, background: SENTIMENT_COLORS.neutral }} />
                            <div style={{ width: `${item.negativeRatio}%`, background: SENTIMENT_COLORS.negative }} />
                          </div>
                        </td>
                        <td className="py-3 pl-3 text-text-4">
                          {item.topKeywords.slice(0, 2).map((kw) => (
                            <span key={kw} className="mr-1.5 text-[10px]">#{kw}</span>
                          ))}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </SectionWrapper>

          {/* AI Insight */}
          <InsightCard
            title="VOC 감성 트렌드 분석"
            description="최근 30일간 긍정 댓글 비율이 3.2%p 상승하며 전반적인 브랜드 인식이 개선되고 있습니다. 특히 '요금합리적', '가성비' 키워드가 전월 대비 28% 증가했습니다. 반면 '속도불만' 관련 부정 VOC가 유튜브 채널에서 집중 발생하고 있어 데이터 속도 관련 커뮤니케이션 강화가 필요합니다. 블로그 채널의 응답률(82.1%)이 가장 높으며, 유튜브 채널(68.5%)의 응답률 개선이 시급합니다."
            severity="medium"
          />
        </>
      )}

      {/* ===== TAB 2: Comment Feed ===== */}
      {activeTab === 'feed' && (
        <>
          {/* Filters */}
          <div className="flex items-center gap-3">
            <select
              value={channelFilter}
              onChange={(e) => setChannelFilter(e.target.value as VocChannel | 'all')}
              className="rounded-lg border border-border bg-card px-3 py-2 text-[12px] text-text-2 focus:outline-none focus:border-uplus/50"
            >
              <option value="all">전체 채널</option>
              <option value="blog">블로그</option>
              <option value="youtube">유튜브</option>
              <option value="instagram">인스타그램</option>
            </select>

            <select
              value={sentimentFilter}
              onChange={(e) => setSentimentFilter(e.target.value as Sentiment | 'all')}
              className="rounded-lg border border-border bg-card px-3 py-2 text-[12px] text-text-2 focus:outline-none focus:border-uplus/50"
            >
              <option value="all">전체 감성</option>
              <option value="positive">긍정</option>
              <option value="neutral">중립</option>
              <option value="negative">부정</option>
            </select>

            <div className="relative flex-1 max-w-xs">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-4" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="댓글 검색..."
                className="w-full rounded-lg border border-border bg-card pl-9 pr-3 py-2 text-[12px] text-text-2 placeholder:text-text-4 focus:outline-none focus:border-uplus/50"
              />
            </div>

            <span className="text-[11px] text-text-4 ml-auto">
              {formatNumber(filteredComments.length)}건
            </span>
          </div>

          {/* Comment List */}
          <div className="space-y-2">
            {filteredComments.map((comment) => (
              <div
                key={comment.commentId}
                className="glass-card p-4 hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    {/* Top row: sentiment badge + channel + time */}
                    <div className="flex items-center gap-2 mb-1.5">
                      <span
                        className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold"
                        style={{
                          background: `${SENTIMENT_COLORS[comment.sentiment]}20`,
                          color: SENTIMENT_COLORS[comment.sentiment],
                        }}
                      >
                        {SENTIMENT_LABELS[comment.sentiment]}
                      </span>
                      <span
                        className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium"
                        style={{
                          background: `${VOC_CHANNEL_COLORS[comment.channel]}15`,
                          color: VOC_CHANNEL_COLORS[comment.channel],
                        }}
                      >
                        {VOC_CHANNEL_LABELS[comment.channel]}
                      </span>
                      <span className="text-[10px] text-text-4">{comment.publishedAt}</span>
                      <span className="text-[10px] text-text-4">· {comment.author}</span>
                      {comment.sentiment === 'negative' && !comment.replied && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-red-500/15 px-2 py-0.5 text-[9px] font-bold text-red-400">
                          <AlertTriangle size={10} />
                          얼럿
                        </span>
                      )}
                    </div>

                    {/* Comment text */}
                    <p className="text-[12px] text-text-2 leading-relaxed mb-1.5">
                      &ldquo;{comment.text}&rdquo;
                    </p>

                    {/* Keywords + meta */}
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5">
                        {comment.keywords.map((kw) => (
                          <span key={kw} className="text-[10px] text-text-4">#{kw}</span>
                        ))}
                      </div>
                      <span className="text-[10px] text-text-4">♡ {comment.likes}</span>
                      {comment.replied ? (
                        <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400">
                          <CheckCircle2 size={10} />
                          답변완료
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] text-text-4">
                          <Clock size={10} />
                          미답변
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Sentiment score */}
                  <div className="flex flex-col items-center gap-1 flex-shrink-0">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg text-[13px] font-bold font-mono-data"
                      style={{
                        background: `${SENTIMENT_COLORS[comment.sentiment]}15`,
                        color: SENTIMENT_COLORS[comment.sentiment],
                      }}
                    >
                      {comment.sentimentScore.toFixed(2)}
                    </div>
                    <span className="text-[9px] text-text-4">감성점수</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ===== TAB 3: Alerts ===== */}
      {activeTab === 'alerts' && (
        <>
          {/* Alert Summary Cards */}
          <div className="grid grid-cols-3 gap-4">
            <div className="glass-card p-4" style={{ borderTop: '3px solid #FF4757' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-text-4 mb-1">신규 얼럿</p>
                  <p className="text-2xl font-bold font-mono-data text-red-400">{alertCounts.new}</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-500/10">
                  <AlertTriangle size={18} className="text-red-400" />
                </div>
              </div>
            </div>
            <div className="glass-card p-4" style={{ borderTop: '3px solid #FFB020' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-text-4 mb-1">검토중</p>
                  <p className="text-2xl font-bold font-mono-data text-amber-400">{alertCounts.reviewing}</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                  <Eye size={18} className="text-amber-400" />
                </div>
              </div>
            </div>
            <div className="glass-card p-4" style={{ borderTop: '3px solid #2EE8A5' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-text-4 mb-1">해결 완료</p>
                  <p className="text-2xl font-bold font-mono-data text-emerald-400">{alertCounts.resolved}</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10">
                  <CheckCircle2 size={18} className="text-emerald-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Alert List */}
          <SectionWrapper title="부정 VOC 얼럿" subtitle="감성점수 0.35 이하 댓글 자동 감지">
            <div className="space-y-2">
              {vocAlerts.map((alert) => {
                const status = alertStatuses[alert.alertId];
                const isCritical = alert.severity === 'critical';
                return (
                  <div
                    key={alert.alertId}
                    className={cn(
                      'rounded-lg border p-4 transition-all',
                      status === 'new'
                        ? isCritical
                          ? 'border-red-500/30 bg-red-500/[0.04]'
                          : 'border-amber-500/30 bg-amber-500/[0.04]'
                        : status === 'reviewing'
                          ? 'border-amber-500/20 bg-amber-500/[0.02]'
                          : 'border-border/30 bg-white/[0.01]'
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        {/* Header */}
                        <div className="flex items-center gap-2 mb-1.5">
                          <span
                            className={cn(
                              'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold',
                              isCritical
                                ? 'bg-red-500/20 text-red-400'
                                : 'bg-amber-500/20 text-amber-400'
                            )}
                          >
                            {isCritical ? 'CRITICAL' : 'WARNING'}
                          </span>
                          <span
                            className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium"
                            style={{
                              background: `${VOC_CHANNEL_COLORS[alert.channel]}15`,
                              color: VOC_CHANNEL_COLORS[alert.channel],
                            }}
                          >
                            {VOC_CHANNEL_LABELS[alert.channel]}
                          </span>
                          <span className="text-[10px] text-text-4">{alert.detectedAt}</span>
                          <span
                            className={cn(
                              'ml-auto inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium',
                              status === 'new' ? 'bg-red-500/15 text-red-400'
                                : status === 'reviewing' ? 'bg-amber-500/15 text-amber-400'
                                  : 'bg-emerald-500/15 text-emerald-400'
                            )}
                          >
                            {status === 'new' ? '신규' : status === 'reviewing' ? '검토중' : '해결'}
                          </span>
                        </div>

                        {/* Comment text */}
                        <p className="text-[12px] text-text-2 leading-relaxed mb-1.5">
                          &ldquo;{alert.comment.text}&rdquo;
                        </p>

                        {/* Meta */}
                        <div className="flex items-center gap-4 text-[10px] text-text-4">
                          <span>감성점수: <span className="font-mono-data text-red-400">{alert.comment.sentimentScore.toFixed(2)}</span></span>
                          <span>♡ {alert.comment.likes}</span>
                          <span>{alert.comment.author}</span>
                          <span>{alert.comment.contentTitle}</span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col gap-1.5 flex-shrink-0">
                        {status === 'new' && (
                          <>
                            <button
                              onClick={() => updateAlertStatus(alert.alertId, 'reviewing')}
                              className="rounded-md bg-amber-500/15 px-3 py-1.5 text-[10px] font-medium text-amber-400 hover:bg-amber-500/25 transition-colors"
                            >
                              검토 시작
                            </button>
                            <button
                              onClick={() => updateAlertStatus(alert.alertId, 'dismissed')}
                              className="rounded-md bg-white/5 px-3 py-1.5 text-[10px] font-medium text-text-4 hover:bg-white/10 transition-colors"
                            >
                              무시
                            </button>
                          </>
                        )}
                        {status === 'reviewing' && (
                          <>
                            <button
                              onClick={() => updateAlertStatus(alert.alertId, 'resolved')}
                              className="rounded-md bg-emerald-500/15 px-3 py-1.5 text-[10px] font-medium text-emerald-400 hover:bg-emerald-500/25 transition-colors"
                            >
                              해결 완료
                            </button>
                            <button
                              onClick={() => updateAlertStatus(alert.alertId, 'dismissed')}
                              className="rounded-md bg-white/5 px-3 py-1.5 text-[10px] font-medium text-text-4 hover:bg-white/10 transition-colors"
                            >
                              무시
                            </button>
                          </>
                        )}
                        {status === 'resolved' && (
                          <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400">
                            <CheckCircle2 size={12} />
                            완료
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionWrapper>

          {/* Alert Insight */}
          <InsightCard
            title="부정 VOC 패턴 분석"
            description="최근 부정 VOC의 62%가 '데이터 속도' 관련 불만으로, 유튜브 채널에서 집중적으로 발생하고 있습니다. 주로 평일 오후 6~9시 피크타임에 인입되며, 해당 시간대 응답 인력 배치가 필요합니다. '개통복잡' 관련 불만은 전월 대비 23% 감소하여 최근 개통 프로세스 개선 효과가 나타나고 있습니다. 부정 VOC 평균 응답시간을 현재 4.2시간에서 2시간 이내로 단축할 것을 권고합니다."
            severity="high"
          />
        </>
      )}
    </div>
  );
}
