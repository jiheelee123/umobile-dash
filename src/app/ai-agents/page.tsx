'use client';

import { useEffect, useState } from 'react';
import SectionWrapper from '@/components/shared/SectionWrapper';
import InsightCard from '@/components/cards/InsightCard';
import { cn, formatNumber, formatPercent } from '@/lib/utils';
import { agentTeams, activityFeed, teamRationales, costComparisons } from '@/data/ai-agents';
import type { AgentTeam, AgentActivity } from '@/lib/types';

// ─── Derived totals ──────────────────────────────────────────────────────────
const totalProcessed = agentTeams.reduce((s, t) => s + t.processedToday, 0);
const avgAccuracy = agentTeams.reduce((s, t) => s + t.accuracy, 0) / agentTeams.length;

// ─── Team color lookup ───────────────────────────────────────────────────────
const TEAM_COLOR_MAP: Record<string, string> = Object.fromEntries(
  agentTeams.map((t) => [t.name, t.color])
);

// ─── Team name abbreviations for SVG labels ──────────────────────────────────
const TEAM_ABBREV: Record<string, string> = {
  'signal-detection':      '시그널탐지',
  'content-performance':   '콘텐츠분석',
  'sa-optimization':       'SA최적화',
  'ai-search-monitor':     'AI검색',
  'ambassador-management': '앰배서더',
  'creative-analysis':     '크리에이티브',
  'cross-channel':         '크로스채널',
};

// ─── Severity badge config ───────────────────────────────────────────────────
const SEVERITY = {
  high:   { label: 'HIGH', bg: 'bg-red-500/20',     text: 'text-red-400' },
  medium: { label: 'MED',  bg: 'bg-yellow-500/20',  text: 'text-yellow-400' },
  low:    { label: 'LOW',  bg: 'bg-emerald-500/20', text: 'text-emerald-400' },
} as const;

// ─── Onboarding roadmap steps ────────────────────────────────────────────────
const onboardingSteps = [
  {
    week: '1주차',
    title: '인프라 구축',
    tasks: ['GA4/GTM 태그 정밀 감사', 'Meta Pixel·Naver 전환추적 설치', 'BigQuery Export 연동', '기존 M사 캠페인 계정 이관'],
    color: '#3B82F6',
    milestone: '데이터 수집 기반 완성',
    deps: [],
  },
  {
    week: '2주차',
    title: '데이터 파이프라인',
    tasks: ['매체 API 연동 (네이버·구글·메타)', 'UTM 규칙 통일 및 적용', '앰배서더 UTM 링크 자동화 세팅', '대시보드 v1 라이브'],
    color: '#A78BFA',
    milestone: '데이터 파이프라인 라이브',
    deps: ['1주차 인프라'],
  },
  {
    week: '3주차',
    title: '분석 모델 가동',
    tasks: ['3-Layer Attribution 모델 세팅', 'GEO/AI 모니터링 파이프라인 구축', '시그널 스코어링 엔진 배포', '크리에이티브 피로도 추적 시작'],
    color: '#E040FB',
    milestone: 'AI 분석 엔진 가동',
    deps: ['2주차 파이프라인'],
  },
  {
    week: '4주차',
    title: 'AI 에이전트 가동',
    tasks: ['50개 AI 에이전트 순차 활성화', '자동 입찰 최적화 시작', '실시간 Activity Feed 라이브', '첫 월간 성과 리포트 자동 생성'],
    color: '#2EE8A5',
    milestone: '풀 오토메이션 완료',
    deps: ['3주차 분석 모델'],
  },
];

// ─── Sparkline bar heights per team (trending up, 7 bars) ────────────────────
const SPARKLINE_HEIGHTS: Record<string, number[]> = {
  'signal-detection':      [1, 2, 1, 3, 2, 4, 3],
  'content-performance':   [2, 1, 3, 2, 3, 4, 5],
  'sa-optimization':       [1, 1, 2, 1, 3, 3, 4],
  'ai-search-monitor':     [2, 3, 2, 4, 3, 5, 4],
  'ambassador-management': [1, 2, 2, 3, 2, 3, 4],
  'creative-analysis':     [3, 2, 3, 4, 3, 5, 5],
  'cross-channel':         [1, 1, 2, 3, 3, 4, 5],
};

// ─── Inter-team data flows for architecture diagram ─────────────────────────
const DATA_FLOWS: { from: string; to: string; label: string }[] = [
  { from: 'signal-detection', to: 'sa-optimization', label: '세그먼트 시그널' },
  { from: 'signal-detection', to: 'cross-channel', label: '의도 점수' },
  { from: 'content-performance', to: 'ambassador-management', label: '기여도 점수' },
  { from: 'ai-search-monitor', to: 'content-performance', label: 'E-E-A-T 데이터' },
  { from: 'creative-analysis', to: 'cross-channel', label: '소재 피로도' },
  { from: 'cross-channel', to: 'sa-optimization', label: '예산 배분' },
  { from: 'ambassador-management', to: 'creative-analysis', label: '콘텐츠 스타일' },
];

// ─── System Monitor Strip ────────────────────────────────────────────────────
function SystemMonitorStrip() {
  return (
    <div className="glass-card px-4 py-2 flex flex-wrap items-center gap-5">
      {/* CPU */}
      <div className="flex items-center gap-2">
        <span className="font-mono-data text-[11px] text-text-4 uppercase tracking-widest">CPU 사용률</span>
        <div className="flex items-center gap-1.5">
          <div className="w-20 h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full rounded-full bg-emerald-400" style={{ width: '34%' }} />
          </div>
          <span className="font-mono-data text-[11px] font-bold text-emerald-400">34%</span>
        </div>
      </div>

      {/* Divider */}
      <span className="h-4 w-px bg-white/10 hidden sm:block" />

      {/* Memory */}
      <div className="flex items-center gap-2">
        <span className="font-mono-data text-[11px] text-text-4 uppercase tracking-widest">메모리</span>
        <span className="font-mono-data text-[11px] font-bold text-amber-400">12.4GB</span>
        <span className="font-mono-data text-[11px] text-text-4">/</span>
        <span className="font-mono-data text-[11px] text-text-3">32GB</span>
      </div>

      {/* Divider */}
      <span className="h-4 w-px bg-white/10 hidden sm:block" />

      {/* GPU */}
      <div className="flex items-center gap-2">
        <span className="font-mono-data text-[11px] text-text-4 uppercase tracking-widest">GPU 추론</span>
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono-data text-[11px] font-bold text-emerald-400">활성</span>
        </div>
      </div>

      {/* Divider */}
      <span className="h-4 w-px bg-white/10 hidden sm:block" />

      {/* Queue */}
      <div className="flex items-center gap-2">
        <span className="font-mono-data text-[11px] text-text-4 uppercase tracking-widest">처리 큐</span>
        <span className="font-mono-data text-[11px] font-bold text-amber-400">847건</span>
      </div>

      {/* Spacer + timestamp */}
      <div className="ml-auto hidden lg:flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-slow" />
        <span className="font-mono-data text-[10px] text-text-4">SYS·OK</span>
      </div>
    </div>
  );
}

// ─── SVG Architecture Diagram (Hub-and-Spoke with Data Flows) ────────────────
function ArchitectureDiagram({ teams }: { teams: AgentTeam[] }) {
  const cx = 280;
  const cy = 240;
  const radius = 170;
  const nodeR = 30;

  const nodes = teams.map((team, i) => {
    const angle = (i / teams.length) * 2 * Math.PI - Math.PI / 2;
    return {
      team,
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
      idx: i,
    };
  });

  const nodeMap = Object.fromEntries(nodes.map(n => [n.team.id, n]));

  return (
    <svg viewBox="0 0 560 480" className="w-full h-full" style={{ overflow: 'visible' }}>
      <defs>
        {/* Blueprint dot grid pattern */}
        <pattern id="blueprint-dots" x="0" y="0" width="25" height="25" patternUnits="userSpaceOnUse">
          <circle cx="0.5" cy="0.5" r="0.7" fill="#1a2240" />
        </pattern>

        <radialGradient id="net-center-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E040FB" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#667EEA" stopOpacity="0" />
        </radialGradient>
        <filter id="net-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="net-text-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Arrowhead marker for data flows */}
        <marker id="flow-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6" fill="none" stroke="rgba(224,64,251,0.6)" strokeWidth="1" />
        </marker>
      </defs>

      {/* Blueprint dot grid background */}
      <rect x="0" y="0" width="560" height="480" fill="url(#blueprint-dots)" opacity="1" />

      {/* Decorative orbit rings */}
      <circle cx={cx} cy={cy} r={radius + nodeR + 14} fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="4,10" />
      <circle cx={cx} cy={cy} r={radius / 2}          fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

      {/* Center ambient glow */}
      <circle cx={cx} cy={cy} r={80} fill="url(#net-center-glow)" />

      {/* Inter-team data flow arrows (curved) */}
      {DATA_FLOWS.map((flow, fi) => {
        const from = nodeMap[flow.from];
        const to = nodeMap[flow.to];
        if (!from || !to) return null;
        // Curve via center offset
        const midX = (from.x + to.x) / 2 + (cx - (from.x + to.x) / 2) * 0.35;
        const midY = (from.y + to.y) / 2 + (cy - (from.y + to.y) / 2) * 0.35;
        return (
          <path
            key={`flow-${fi}`}
            d={`M${from.x},${from.y} Q${midX},${midY} ${to.x},${to.y}`}
            fill="none"
            stroke="rgba(224,64,251,0.2)"
            strokeWidth="1"
            strokeDasharray="3,5"
            markerEnd="url(#flow-arrow)"
            style={{ animation: 'dot-flow 3s linear infinite' }}
          />
        );
      })}

      {/* Spoke lines: center to each node (animated dash) */}
      {nodes.map(({ team, x, y }) => (
        <line
          key={`spoke-${team.id}`}
          x1={cx} y1={cy} x2={x} y2={y}
          stroke={team.color}
          strokeWidth="1.5"
          strokeOpacity="0.45"
          strokeDasharray="4,4"
          style={{ animation: 'dot-flow 2s linear infinite' }}
        />
      ))}

      {/* Adjacent ring lines */}
      {nodes.map(({ team, x, y }, i) => {
        const next = nodes[(i + 1) % nodes.length];
        return (
          <line
            key={`ring-${team.id}`}
            x1={x} y1={y} x2={next.x} y2={next.y}
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="0.8"
            strokeDasharray="2,7"
          />
        );
      })}

      {/* Outer team nodes */}
      {nodes.map(({ team, x, y }) => {
        const dx = x - cx;
        const dy = y - cy;
        const len = Math.sqrt(dx * dx + dy * dy) || 1;
        const lx = x + (dx / len) * (nodeR + 18);
        const ly = y + (dy / len) * (nodeR + 18);
        const abbrev = TEAM_ABBREV[team.id] ?? team.name;

        return (
          <g key={`node-${team.id}`} filter="url(#net-glow)">
            {/* Pulse halo */}
            <circle
              cx={x} cy={y} r={nodeR + 8}
              fill="none"
              stroke={team.color}
              strokeWidth="1"
              strokeOpacity="0.2"
              className="animate-pulse-slow"
            />
            {/* Node body */}
            <circle
              cx={x} cy={y} r={nodeR}
              fill={`${team.color}22`}
              stroke={team.color}
              strokeWidth="1.5"
            />
            {/* Agent count */}
            <text
              x={x} y={y - 5}
              textAnchor="middle" dominantBaseline="middle"
              fill={team.color} fontSize="15" fontWeight="800"
              fontFamily="var(--font-mono)"
            >
              {team.agentCount}
            </text>
            <text
              x={x} y={y + 9}
              textAnchor="middle" dominantBaseline="middle"
              fill={team.color} fontSize="7" fontWeight="500" fillOpacity="0.75"
            >
              agents
            </text>
            {/* Label outside node */}
            <text
              x={lx} y={ly}
              textAnchor="middle" dominantBaseline="middle"
              fill="rgba(255,255,255,0.65)" fontSize="9" fontWeight="500"
            >
              {abbrev}
            </text>
          </g>
        );
      })}

      {/* Center orchestrator node */}
      <g filter="url(#net-text-glow)">
        <circle cx={cx} cy={cy} r={48} fill="rgba(224,64,251,0.08)" stroke="#E040FB" strokeWidth="0.6" strokeOpacity="0.3" />
        <circle cx={cx} cy={cy} r={40} fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
        <circle cx={cx} cy={cy} r={33} fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.09)" strokeWidth="1" />
        <text
          x={cx} y={cy - 12}
          textAnchor="middle" dominantBaseline="middle"
          fill="rgba(255,255,255,0.92)" fontSize="9.5" fontWeight="700" letterSpacing="0.5"
        >
          Control
        </text>
        <text
          x={cx} y={cy + 2}
          textAnchor="middle" dominantBaseline="middle"
          fill="rgba(255,255,255,0.92)" fontSize="9.5" fontWeight="700" letterSpacing="0.5"
        >
          Tower
        </text>
        <text
          x={cx} y={cy + 16}
          textAnchor="middle" dominantBaseline="middle"
          fill="rgba(224,64,251,0.6)" fontSize="7" fontWeight="600"
        >
          오케스트레이터
        </text>
      </g>

      {/* Legend: Data flow indicator */}
      <g transform="translate(10, 450)">
        <line x1="0" y1="6" x2="24" y2="6" stroke="rgba(224,64,251,0.5)" strokeWidth="1" strokeDasharray="3,3" markerEnd="url(#flow-arrow)" />
        <text x="30" y="9" fill="rgba(255,255,255,0.4)" fontSize="8">팀 간 데이터 흐름</text>
        <line x1="140" y1="6" x2="164" y2="6" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeDasharray="4,4" />
        <text x="170" y="9" fill="rgba(255,255,255,0.4)" fontSize="8">오케스트레이터 연결</text>
      </g>
    </svg>
  );
}

// ─── Team Card ────────────────────────────────────────────────────────────────
function TeamCard({ team }: { team: AgentTeam }) {
  const sparkHeights = SPARKLINE_HEIGHTS[team.id] ?? [1, 2, 1, 3, 2, 4, 3];
  const maxH = 5;
  const rationale = teamRationales.find(r => r.teamId === team.id);

  return (
    <div
      className="glass-card glass-card-hover relative overflow-hidden p-5 flex flex-col gap-3 animate-fade-in transition-all duration-200"
      style={{ borderLeft: `3px solid ${team.color}` }}
    >
      {/* Subtle color wash */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{ background: `radial-gradient(ellipse at top left, ${team.color}, transparent 65%)` }}
      />

      {/* Header */}
      <div className="relative flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[13px] font-semibold text-text-1">{team.name}</span>
            <span
              className="text-[10px] font-bold rounded-full px-2 py-0.5 shrink-0"
              style={{ color: team.color, backgroundColor: `${team.color}22` }}
            >
              {team.agentCount}명
            </span>
          </div>
          <p className="text-[11px] text-text-3 mt-1 leading-relaxed">{team.description}</p>
        </div>
        {/* Status */}
        <div className="flex items-center gap-1.5 shrink-0 mt-0.5">
          <span
            className="h-2 w-2 rounded-full animate-pulse-slow"
            style={{ backgroundColor: team.status === 'active' ? '#2EE8A5' : '#FFB020' }}
          />
          <span
            className="text-[10px] font-medium"
            style={{ color: team.status === 'active' ? '#2EE8A5' : '#FFB020' }}
          >
            활성
          </span>
        </div>
      </div>

      {/* Rationale */}
      {rationale && (
        <div className="relative rounded-lg px-3 py-2 bg-white/[0.02] border border-border/40">
          <span className="text-[9px] font-bold uppercase tracking-widest text-text-4 block mb-1">구성 근거</span>
          <span className="text-[10px] text-text-3 leading-relaxed">{rationale.breakdown}</span>
        </div>
      )}

      {/* Metrics */}
      <div className="relative grid grid-cols-2 gap-3 pt-2 border-t border-border">
        <div>
          <span className="text-[10px] text-text-4 uppercase tracking-wide">오늘 처리</span>
          <div
            className="font-mono-data text-[19px] font-black mt-0.5"
            style={{ color: team.color }}
          >
            {formatNumber(team.processedToday)}
          </div>
        </div>
        <div>
          <span className="text-[10px] text-text-4 uppercase tracking-wide">정확도</span>
          <div className="font-mono-data text-[19px] font-black text-text-1 mt-0.5">
            {formatPercent(team.accuracy)}
          </div>
        </div>
      </div>

      {/* Sparkline */}
      <div className="relative flex items-end gap-[3px] h-[20px]">
        {sparkHeights.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm"
            style={{
              height: `${(h / maxH) * 100}%`,
              backgroundColor: team.color,
              opacity: 0.25 + (i / sparkHeights.length) * 0.55,
            }}
          />
        ))}
      </div>
      <div className="relative flex items-center justify-between -mt-1">
        <span className="text-[9px] text-text-4 uppercase tracking-wider">처리량 (7일)</span>
        <span className="text-[9px] font-mono-data" style={{ color: team.color, opacity: 0.7 }}>↑ 추세</span>
      </div>

      {/* Last action */}
      <div
        className="relative rounded-lg px-3 py-2"
        style={{ backgroundColor: `${team.color}0d` }}
      >
        <p className="text-[11px] text-text-2 leading-relaxed">{team.lastAction}</p>
        <span className="text-[10px] text-text-4 mt-0.5 block">{team.lastActionTime}</span>
      </div>
    </div>
  );
}

// ─── Activity Item ────────────────────────────────────────────────────────────
function ActivityItem({ activity }: { activity: AgentActivity }) {
  const isCrossTeam = activity.action.startsWith('[크로스팀]');
  // For cross-team events, try to match first team name
  const teamName = activity.agentTeam.split(' → ')[0];
  const color = TEAM_COLOR_MAP[teamName] ?? TEAM_COLOR_MAP[activity.agentTeam] ?? '#888';
  const sev = SEVERITY[activity.severity];

  return (
    <div className={cn(
      'flex items-start gap-3 py-2.5 border-b border-border/40 last:border-0',
      isCrossTeam && 'bg-uplus-dim/30 rounded-lg px-2 -mx-2'
    )}>
      <span className="font-mono-data text-[10px] text-text-4 shrink-0 pt-0.5 w-[58px]">
        {activity.timestamp}
      </span>
      <div className="flex flex-col items-center gap-0.5 shrink-0 mt-0.5">
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: color }}
        />
        {isCrossTeam && (
          <span className="text-[7px] font-bold text-uplus/60">SYNC</span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        {isCrossTeam && (
          <span className="text-[9px] font-bold text-uplus/70 block mb-0.5">{activity.agentTeam}</span>
        )}
        <p className="text-[11px] text-text-2 leading-snug">
          {isCrossTeam ? activity.action.replace('[크로스팀] ', '') : activity.action}
        </p>
        {activity.impact && (
          <span className="text-[10px] font-semibold mt-0.5 block" style={{ color }}>
            {activity.impact}
          </span>
        )}
      </div>
      <span
        className={cn(
          'shrink-0 text-[9px] font-bold rounded px-1.5 py-0.5 uppercase tracking-wide',
          sev.bg, sev.text
        )}
      >
        {sev.label}
      </span>
    </div>
  );
}

// ─── Severity Filter Buttons ─────────────────────────────────────────────────
function SeverityFilter({
  active,
  onChange,
}: {
  active: 'all' | 'high' | 'medium' | 'low';
  onChange: (v: 'all' | 'high' | 'medium' | 'low') => void;
}) {
  const options = [
    { key: 'all' as const, label: '전체', color: 'text-text-3' },
    { key: 'high' as const, label: 'HIGH', color: 'text-red-400' },
    { key: 'medium' as const, label: 'MED', color: 'text-yellow-400' },
    { key: 'low' as const, label: 'LOW', color: 'text-emerald-400' },
  ];
  return (
    <div className="flex items-center gap-1">
      {options.map(o => (
        <button
          key={o.key}
          onClick={() => onChange(o.key)}
          className={cn(
            'px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wide transition-all',
            active === o.key
              ? `${o.color} bg-white/10`
              : 'text-text-4 hover:text-text-3 hover:bg-white/5'
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AiAgentsPage() {
  const [feed, setFeed] = useState<AgentActivity[]>(() => activityFeed.slice(0, 14));
  const [severityFilter, setSeverityFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');
  const [expandedTeam, setExpandedTeam] = useState<string | null>(null);

  // Cycle: shift first item to end every 3 s
  useEffect(() => {
    const timer = setInterval(() => {
      setFeed((prev) => {
        const next = [...prev];
        const item = next.shift();
        if (item) next.push(item);
        return next;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const filteredFeed = severityFilter === 'all'
    ? feed
    : feed.filter(a => a.severity === severityFilter);

  return (
    <div className="page-container space-y-8 animate-fade-in">

      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden rounded-2xl glass-card glow-uplus p-8 flex flex-col items-center text-center gap-4">
        {/* Decorative glows */}
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #667EEA 0%, transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute -left-12 -bottom-12 h-56 w-56 rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #E040FB 0%, transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-px w-64 opacity-60"
          style={{ background: 'linear-gradient(90deg, transparent, #E040FB, transparent)' }}
        />

        {/* Live badge */}
        <div className="relative flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-slow" />
          <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-widest">
            Live · 24시간 운영 중
          </span>
        </div>

        <div className="relative space-y-3">
          <h1 className="text-gradient-ai text-[38px] font-black tracking-tight leading-none">
            50명의 AI 마케터
          </h1>
          <p className="text-[15px] text-text-2 font-medium max-w-lg mx-auto leading-relaxed">
            7개 전문 팀이 24시간 마케팅을 최적화합니다
          </p>
        </div>

        {/* Team color strip */}
        <div className="relative flex items-center gap-1.5">
          {agentTeams.map((t) => (
            <div
              key={t.id}
              className="h-1 rounded-full opacity-70"
              style={{ width: `${t.agentCount * 6}px`, backgroundColor: t.color }}
            />
          ))}
        </div>
      </div>

      {/* ── System Monitor Strip ─────────────────────────────────────────────── */}
      <SystemMonitorStrip />

      {/* ── Total Stats Bar ─────────────────────────────────────────────────── */}
      <div className="grid grid-cols-3 gap-4">
        {([
          {
            label: '총 AI 에이전트',
            value: '50',
            unit: '명',
            color: '#667EEA',
            sub: '7개 전문 팀 운영',
          },
          {
            label: '오늘 처리 건수',
            value: formatNumber(totalProcessed),
            unit: '건',
            color: '#2EE8A5',
            sub: '실시간 누적',
          },
          {
            label: '평균 정확도',
            value: formatPercent(avgAccuracy),
            unit: '',
            color: '#E040FB',
            sub: '전 팀 평균',
          },
        ] as const).map((stat) => (
          <div
            key={stat.label}
            className="glass-card glass-card-hover p-4 flex flex-col items-center gap-1"
          >
            <span className="text-[10px] text-text-4 uppercase tracking-widest">
              {stat.label}
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span
                className="font-mono-data text-[32px] font-black leading-none"
                style={{ color: stat.color }}
              >
                {stat.value}
              </span>
              {stat.unit && (
                <span className="text-[14px] font-bold" style={{ color: stat.color }}>
                  {stat.unit}
                </span>
              )}
            </div>
            <span className="text-[10px] text-text-4">{stat.sub}</span>
          </div>
        ))}
      </div>

      {/* ── Why 50 Agents x 7 Teams ──────────────────────────────────────────── */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <h2 className="text-[15px] font-bold text-text-1">왜 50명 x 7개팀인가?</h2>
          <span className="rounded-full bg-uplus/15 px-2.5 py-0.5 text-[10px] font-semibold text-uplus-lite">
            구성 근거
          </span>
        </div>
        <div className="glass-card p-5">
          <p className="text-[12px] text-text-2 leading-relaxed mb-4">
            유모바일 마케팅의 <span className="text-text-1 font-semibold">6개 매체</span>(네이버 SA/GFA, 구글 SA/GDN, 메타 DA, 유튜브)를
            <span className="text-text-1 font-semibold"> 7개 전문 영역</span>으로 분업하면, 각 팀이 매체 특성에 맞는 전문 에이전트를 배치해
            <span className="text-uplus font-semibold"> 총 50개의 최적 구성</span>이 도출됩니다.
            각 에이전트는 하나의 명확한 역할(Role)을 가지며, 오케스트레이터가 팀 간 협업을 조율합니다.
          </p>

          {/* Team composition detail */}
          <div className="space-y-2">
            {teamRationales.map((tr) => {
              const team = agentTeams.find(t => t.id === tr.teamId);
              if (!team) return null;
              const isExpanded = expandedTeam === tr.teamId;
              return (
                <div
                  key={tr.teamId}
                  className="rounded-lg border border-border/50 overflow-hidden transition-all"
                  style={{ borderLeftColor: team.color, borderLeftWidth: '3px' }}
                >
                  <button
                    onClick={() => setExpandedTeam(isExpanded ? null : tr.teamId)}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/[0.02] transition-colors text-left"
                  >
                    <span
                      className="font-mono-data text-[14px] font-black shrink-0 w-6 text-center"
                      style={{ color: team.color }}
                    >
                      {tr.agentCount}
                    </span>
                    <div className="flex-1 min-w-0">
                      <span className="text-[12px] font-semibold text-text-1">{team.name}</span>
                      <span className="text-[10px] text-text-4 ml-2">{tr.breakdown}</span>
                    </div>
                    <span className="text-text-4 text-[11px] shrink-0 transition-transform" style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                      ▼
                    </span>
                  </button>
                  {isExpanded && (
                    <div className="px-4 pb-3 pt-1 border-t border-border/30">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {tr.roles.map((role, ri) => (
                          <div key={ri} className="flex items-start gap-2 py-1">
                            <span
                              className="font-mono-data text-[10px] font-bold shrink-0 mt-0.5 h-4 w-4 rounded flex items-center justify-center"
                              style={{ color: team.color, backgroundColor: `${team.color}15` }}
                            >
                              {role.count}
                            </span>
                            <div>
                              <span className="text-[11px] font-semibold text-text-2">{role.role}</span>
                              <span className="text-[10px] text-text-4 block leading-snug">{role.detail}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Sum footer */}
          <div className="mt-4 pt-3 border-t border-border/40 flex items-center justify-center gap-6">
            <div className="text-center">
              <span className="font-mono-data text-[24px] font-black text-uplus">50</span>
              <span className="text-[11px] text-text-4 block">총 에이전트</span>
            </div>
            <span className="text-text-4 text-[18px]">=</span>
            {agentTeams.map((t, i) => (
              <div key={t.id} className="flex items-center gap-1">
                <span className="font-mono-data text-[14px] font-bold" style={{ color: t.color }}>{t.agentCount}</span>
                {i < agentTeams.length - 1 && <span className="text-text-4 text-[12px] ml-1">+</span>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Cost Efficiency ────────────────────────────────────────────────── */}
      <SectionWrapper
        title="비용 효율성"
        subtitle="전문 인력 7명 대비 AI 에이전트 50개의 운영 비교"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-[11px]">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-text-4 font-semibold uppercase tracking-wider py-2.5 pr-4">비교 항목</th>
                <th className="text-center text-text-4 font-semibold uppercase tracking-wider py-2.5 px-4">전문 인력 운영</th>
                <th className="text-center text-text-4 font-semibold uppercase tracking-wider py-2.5 px-4">AI 에이전트</th>
                <th className="text-right text-text-4 font-semibold uppercase tracking-wider py-2.5 pl-4">효율</th>
              </tr>
            </thead>
            <tbody>
              {costComparisons.map((row, i) => (
                <tr key={i} className="border-b border-border/30 table-row-hover">
                  <td className="text-text-2 font-medium py-2.5 pr-4">{row.category}</td>
                  <td className="text-center text-text-3 py-2.5 px-4">{row.humanTeam}</td>
                  <td className="text-center text-text-1 font-semibold py-2.5 px-4">{row.aiAgents}</td>
                  <td className="text-right py-2.5 pl-4">
                    <span className="font-mono-data font-bold text-good">{row.savings}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Visual comparison bars */}
        <div className="mt-4 pt-3 border-t border-border/40 grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="flex items-end justify-center gap-2 h-16 mb-2">
              <div className="w-8 bg-text-4/20 rounded-t" style={{ height: '30%' }}>
                <div className="text-[9px] font-mono-data text-text-4 -mt-3.5">9h</div>
              </div>
              <div className="w-8 rounded-t" style={{ height: '100%', background: 'linear-gradient(to top, #2EE8A5, #2EE8A5aa)' }}>
                <div className="text-[9px] font-mono-data text-good -mt-3.5">24h</div>
              </div>
            </div>
            <span className="text-[10px] text-text-4">운영 시간</span>
          </div>
          <div className="text-center">
            <div className="flex items-end justify-center gap-2 h-16 mb-2">
              <div className="w-8 bg-text-4/20 rounded-t" style={{ height: '100%' }}>
                <div className="text-[9px] font-mono-data text-text-4 -mt-3.5">4.2천</div>
              </div>
              <div className="w-8 rounded-t" style={{ height: '19%', background: 'linear-gradient(to top, #E040FB, #E040FBaa)' }}>
                <div className="text-[9px] font-mono-data text-uplus -mt-3.5">0.8천</div>
              </div>
            </div>
            <span className="text-[10px] text-text-4">월 비용 (만원)</span>
          </div>
          <div className="text-center">
            <div className="flex items-end justify-center gap-2 h-16 mb-2">
              <div className="w-8 bg-text-4/20 rounded-t" style={{ height: '1%' }}>
                <div className="text-[9px] font-mono-data text-text-4 -mt-3.5">500</div>
              </div>
              <div className="w-8 rounded-t" style={{ height: '100%', background: 'linear-gradient(to top, #3B82F6, #3B82F6aa)' }}>
                <div className="text-[9px] font-mono-data text-madup -mt-3.5">88K</div>
              </div>
            </div>
            <span className="text-[10px] text-text-4">일 처리량 (건)</span>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Agent Team Grid ─────────────────────────────────────────────────── */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <h2 className="text-[15px] font-bold text-text-1">에이전트 팀 현황</h2>
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-400">
            7개 팀 활성
          </span>
        </div>
        <div className="grid lg:grid-cols-3 gap-4">
          {agentTeams.map((team) => (
            <TeamCard key={team.id} team={team} />
          ))}
        </div>
      </div>

      {/* ── 에이전트 거버넌스 ──────────────────────────────────────────────────── */}
      {(() => {
        const governanceTiers = [
          { tier: '자동 실행', color: '#2EE8A5', icon: '⚡',
            scope: '입찰가 ±20% 이내 조정, 시간대별 예산 배분, 소재 노출 순위 변경',
            approval: '사후 보고 (Activity Feed에 자동 기록)' },
          { tier: '승인 필요', color: '#FFB020', icon: '🔔',
            scope: '예산 재배분 (채널 간), 신규 캠페인 생성, 타겟 세그먼트 변경',
            approval: '담당자 승인 후 실행 (Slack 알림 → 1클릭 승인)' },
          { tier: '검토 요청', color: '#EF4444', icon: '📋',
            scope: '월간 예산 총액 변경, 신규 매체 온보딩, 크리에이티브 컨셉 변경',
            approval: 'AI 추천서 → 팀 리뷰 → 실행' },
        ];
        return (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-[15px] font-bold text-text-1">에이전트 거버넌스</h2>
              <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-[10px] font-semibold text-text-3">
                AI 액션 승인 체계
              </span>
            </div>
            <div className="grid lg:grid-cols-3 gap-4">
              {governanceTiers.map((t) => (
                <div
                  key={t.tier}
                  className="glass-card p-4 flex flex-col gap-2"
                  style={{ borderLeft: `3px solid ${t.color}` }}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-[15px]">{t.icon}</span>
                    <span className="text-[13px] font-bold" style={{ color: t.color }}>{t.tier}</span>
                  </div>
                  <div>
                    <span className="text-[11px] text-text-4 font-semibold">범위: </span>
                    <span className="text-[11px] text-text-2">{t.scope}</span>
                  </div>
                  <div>
                    <span className="text-[11px] text-text-4 font-semibold">승인: </span>
                    <span className="text-[11px] text-text-3">{t.approval}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })()}

      {/* ── Architecture Diagram + Activity Feed ───────────────────────────── */}
      <div className="grid lg:grid-cols-12 gap-4">

        {/* Architecture Diagram — 7 cols */}
        <div className="lg:col-span-7">
          <SectionWrapper
            title="AI 에이전트 아키텍처"
            subtitle="Control Tower 중심 Hub-and-Spoke 구조 · 팀 간 데이터 흐름"
          >
            <div className="relative w-full" style={{ aspectRatio: '7/6' }}>
              <ArchitectureDiagram teams={agentTeams} />
            </div>
            {/* Legend */}
            <div className="flex flex-wrap gap-x-3 gap-y-1.5 mt-3 pt-3 border-t border-border">
              {agentTeams.map((team) => (
                <div key={team.id} className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: team.color }} />
                  <span className="text-[10px] text-text-3">{team.name}</span>
                </div>
              ))}
            </div>
            {/* Agent communication counter */}
            <div className="mt-2 pt-2 border-t border-border/40 text-center">
              <span className="font-mono-data text-[10px] text-text-4">
                금일 에이전트 간 메시지: <span className="text-text-3">14,293건</span>
                {' '}|{' '}
                평균 응답시간: <span className="text-emerald-400">0.3ms</span>
                {' '}|{' '}
                팀 간 연동: <span className="text-uplus">7개 데이터 흐름</span>
              </span>
            </div>
          </SectionWrapper>
        </div>

        {/* Activity Feed — 5 cols */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <SectionWrapper
            title="실시간 에이전트 로그"
            subtitle="AI 에이전트 최근 처리 내역"
            action={
              <div className="flex items-center gap-3">
                {/* REC indicator */}
                <div className="flex items-center gap-1">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
                  </span>
                  <span className="font-mono-data text-[9px] font-bold text-red-400 tracking-widest">REC</span>
                </div>
                {/* Daily count */}
                <span className="font-mono-data text-[10px] text-text-4">
                  오늘 <span className="text-text-2 font-semibold">2,847건</span> 처리
                </span>
              </div>
            }
          >
            {/* Severity filter */}
            <div className="mb-3 pb-2 border-b border-border/30 flex items-center justify-between">
              <SeverityFilter active={severityFilter} onChange={setSeverityFilter} />
              <span className="text-[9px] text-text-4 font-mono-data">
                {filteredFeed.length}건 표시
              </span>
            </div>
            <div className="max-h-[440px] overflow-y-auto pr-0.5">
              {filteredFeed.map((activity) => (
                <ActivityItem key={activity.id} activity={activity} />
              ))}
            </div>
          </SectionWrapper>
        </div>
      </div>

      {/* ── 온보딩 로드맵 ────────────────────────────────────────────────────── */}
      <SectionWrapper
        title="온보딩 로드맵"
        subtitle="계약 후 4주 내 풀스택 대시보드 라이브"
      >
        <div className="relative">
          {/* Horizontal connector line (desktop only) */}
          <div className="absolute hidden lg:block h-px bg-white/10" style={{ top: '28px', left: '12.5%', right: '12.5%' }} />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {onboardingSteps.map((step, idx) => (
              <div
                key={step.week}
                className="glass-card relative overflow-hidden p-4 flex flex-col gap-3"
                style={{ borderLeft: `3px solid ${step.color}` }}
              >
                {/* Color wash */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.04]"
                  style={{ background: `radial-gradient(ellipse at top left, ${step.color}, transparent 65%)` }}
                />

                {/* Circle + label row */}
                <div className="relative flex items-center gap-3">
                  <div
                    className="h-[42px] w-[42px] rounded-full flex items-center justify-center shrink-0 font-mono-data text-[18px] font-black"
                    style={{ backgroundColor: `${step.color}22`, border: `1.5px solid ${step.color}`, color: step.color }}
                  >
                    {idx + 1}
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-widest" style={{ color: step.color }}>
                      {step.week}
                    </div>
                    <div className="text-[13px] font-semibold text-text-1 leading-tight mt-0.5">
                      {step.title}
                    </div>
                  </div>
                </div>

                {/* Dependency indicator */}
                {step.deps.length > 0 && (
                  <div className="relative flex items-center gap-1.5 -mt-1">
                    <span className="text-[9px] text-text-4">필요: </span>
                    {step.deps.map((dep) => (
                      <span key={dep} className="text-[9px] font-mono-data px-1.5 py-0.5 rounded bg-white/5 text-text-3">{dep}</span>
                    ))}
                  </div>
                )}

                {/* Task checklist */}
                <ul className="relative flex flex-col gap-1.5">
                  {step.tasks.map((task) => (
                    <li key={task} className="flex items-start gap-1.5">
                      <span className="text-[11px] font-bold mt-0.5 shrink-0" style={{ color: step.color }}>✓</span>
                      <span className="text-[11px] text-text-2 leading-snug">{task}</span>
                    </li>
                  ))}
                </ul>

                {/* Milestone marker */}
                <div
                  className="relative rounded-md px-2.5 py-1.5 mt-auto"
                  style={{ backgroundColor: `${step.color}12`, border: `1px solid ${step.color}30` }}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: step.color }} />
                    <span className="text-[10px] font-semibold" style={{ color: step.color }}>{step.milestone}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Progress bar */}
          <div className="mt-4 pt-3 border-t border-border/40">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] text-text-4 font-semibold uppercase tracking-wider">전체 진행률</span>
              <span className="text-[10px] text-text-4 ml-auto font-mono-data">4주 완료 시</span>
            </div>
            <div className="h-2 rounded-full bg-white/5 overflow-hidden flex">
              {onboardingSteps.map((step) => (
                <div
                  key={step.week}
                  className="h-full"
                  style={{ width: '25%', backgroundColor: step.color, opacity: 0.7 }}
                />
              ))}
            </div>
            <div className="flex justify-between mt-1.5">
              {onboardingSteps.map((step) => (
                <span key={step.week} className="text-[9px] font-mono-data" style={{ color: step.color }}>{step.week}</span>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ── 데이터 파이프라인 아키텍처 ──────────────────────────────────────── */}
      <SectionWrapper
        title="데이터 파이프라인"
        subtitle="실시간 데이터 흐름 아키텍처"
      >
        {/* Flow columns */}
        <div className="flex flex-col lg:flex-row items-stretch gap-2">

          {/* Col 1: 데이터 소스 */}
          <div className="glass-card flex-1 p-4 flex flex-col gap-2.5">
            <div className="text-[10px] font-bold uppercase tracking-widest text-text-4 mb-1">데이터 소스</div>
            {([
              { label: 'GA4',                color: '#F59E0B' },
              { label: '네이버 SA API',       color: '#2DB400' },
              { label: '구글 Ads API',        color: '#4285F4' },
              { label: '메타 Marketing API',  color: '#1877F2' },
              { label: 'Search Console',     color: '#34A853' },
            ] as const).map((src) => (
              <div key={src.label} className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: src.color }} />
                <span className="font-mono-data text-[11px] text-text-2">{src.label}</span>
              </div>
            ))}
          </div>

          {/* Arrow */}
          <div className="flex items-center justify-center shrink-0 px-1">
            <span className="font-mono-data text-[18px] font-bold text-text-4 lg:rotate-0 rotate-90">→</span>
          </div>

          {/* Col 2: 수집 레이어 */}
          <div className="glass-card flex-1 p-4 flex flex-col gap-2.5">
            <div className="text-[10px] font-bold uppercase tracking-widest text-text-4 mb-1">수집 레이어</div>
            {([
              { label: 'BigQuery',        color: '#667EEA' },
              { label: '데이터 웨어하우스', color: '#A78BFA' },
              { label: 'ETL 파이프라인',   color: '#60A5FA' },
              { label: '스트림 처리',      color: '#34D399' },
            ] as const).map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="font-mono-data text-[11px] text-text-2">{item.label}</span>
              </div>
            ))}
          </div>

          {/* Arrow */}
          <div className="flex items-center justify-center shrink-0 px-1">
            <span className="font-mono-data text-[18px] font-bold text-text-4 lg:rotate-0 rotate-90">→</span>
          </div>

          {/* Col 3: 분석 엔진 */}
          <div className="glass-card flex-1 p-4 flex flex-col gap-2.5">
            <div className="text-[10px] font-bold uppercase tracking-widest text-text-4 mb-1">분석 엔진</div>
            {([
              { label: 'Attribution 모델', color: '#E040FB' },
              { label: 'Signal Scoring',   color: '#F43F5E' },
              { label: 'AI Agent Engine',  color: '#2EE8A5' },
              { label: 'GEO Monitor',      color: '#FBBF24' },
            ] as const).map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="font-mono-data text-[11px] text-text-2">{item.label}</span>
              </div>
            ))}
          </div>

          {/* Arrow */}
          <div className="flex items-center justify-center shrink-0 px-1">
            <span className="font-mono-data text-[18px] font-bold text-text-4 lg:rotate-0 rotate-90">→</span>
          </div>

          {/* Col 4: 시각화 */}
          <div className="glass-card flex-1 p-4 flex flex-col gap-2.5">
            <div className="text-[10px] font-bold uppercase tracking-widest text-text-4 mb-1">시각화</div>
            {([
              { label: 'Control Tower',   color: '#667EEA' },
              { label: '각 페이지 시각화', color: '#2EE8A5' },
              { label: '실시간 대시보드',  color: '#E040FB' },
              { label: '자동 리포트',      color: '#F59E0B' },
            ] as const).map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="font-mono-data text-[11px] text-text-2">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sync cadence footer */}
        <div className="mt-4 pt-3 border-t border-border/40 text-center">
          <span className="font-mono-data text-[11px] text-text-3">
            데이터 동기화 주기:&nbsp;
            <span className="text-amber-400 font-semibold">매체 API 1시간</span>
            &nbsp;/&nbsp;
            <span className="text-emerald-400 font-semibold">GA4 실시간</span>
            &nbsp;/&nbsp;
            <span className="text-[#E040FB] font-semibold">AI 분석 15분</span>
          </span>
        </div>
      </SectionWrapper>

      {/* ── Insight Card ─────────────────────────────────────────────────────── */}
      <InsightCard
        title="AI 오케스트레이터 분석"
        description="50명의 AI 에이전트가 오늘 88,611건을 처리하며 평균 92.3% 정확도를 달성했습니다. 시그널 탐지팀의 전환임박군 182명 세그먼트 업데이트가 최대 성과이며, SA 최적화팀의 입찰가 조정으로 CTR +8.2% 개선이 예측됩니다. 크로스팀 연동을 통해 시그널→SA 입찰, 콘텐츠→앰배서더 성과, 크리에이티브→예산 리밸런싱이 실시간 자동화되고 있습니다."
        severity="high"
        action="통합 성과 리포트 보기"
      />
    </div>
  );
}
