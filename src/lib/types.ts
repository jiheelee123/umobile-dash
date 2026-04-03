// === Channel Types ===
export type Channel =
  | 'naver_sa'
  | 'google_sa'
  | 'meta_da'
  | 'gdn_rt'
  | 'naver_gfa'
  | 'youtube'
  | 'kakao'
  | 'geo'
  | 'ambassador'
  | 'brand_search'
  | 'pmax'
  | 'toss'
  | 'kakaopay'
  | 'meta'
  | 'gfa';

export type SignalSegment = '탐색군' | '비교검토군' | '전환임박군';

export type AiPlatform = 'chatgpt' | 'gemini' | 'naver_ai';

// === Performance Metrics ===
export interface DailyMetric {
  date: string;
  channel: Channel;
  impressions: number;
  clicks: number;
  cost: number;
  conversions: number;
  cpc: number;
  ctr: number;
  cvr: number;
  cpa: number;
  roas: number;
}

export interface ChannelSummary {
  channel: Channel;
  label: string;
  impressions: number;
  clicks: number;
  cost: number;
  conversions: number;
  cpc: number;
  ctr: number;
  cvr: number;
  cpa: number;
  roas: number;
  trend: number;
}

// === Funnel & Signal ===
export interface FunnelStage {
  stage: '인지' | '관심' | '검토' | '의도' | '전환';
  users: number;
  conversionRate: number;
  dropOffRate: number;
  topChannels: Channel[];
}

export interface UserSignal {
  signalId: string;
  userId: string;
  timestamp: string;
  event: string;
  score: number;
  segment: SignalSegment;
  channel: Channel;
  page: string;
}

export interface SankeyLink {
  source: string;
  target: string;
  value: number;
}

export interface SankeyNode {
  name: string;
  color: string;
}

// === Content Attribution (3-Layer Model) ===
export interface ContentContribution {
  contentId: string;
  title: string;
  type: 'blog' | 'video' | 'infographic' | 'review' | 'social';
  url: string;
  publishDate: string;
  views: number;
  directAssist: number;
  behavioralLift: number;
  searchLift: number;
  totalContribution: number;
  relatedKeywords: string[];
}

export interface AttributionLayer {
  name: string;
  label: string;
  value: number;
  description: string;
  formula: string;
}

// === GEO/AI Search ===
export interface AiSearchResult {
  platform: AiPlatform;
  query: string;
  date: string;
  mentioned: boolean;
  mentionRank: number | null;
  competitorsMentioned: string[];
  responseSnippet: string;
  sentiment: 'positive' | 'neutral' | 'negative';
}

export interface GeoKeywordMetric {
  keyword: string;
  chatgptMention: number;
  geminiMention: number;
  naverMention: number;
  avgRank: number;
  trend: number;
}

// === Creative ===
export interface CreativeAsset {
  creativeId: string;
  name: string;
  type: 'image' | 'video' | 'carousel';
  channel: Channel;
  thumbnailColor: string;
  launchDate: string;
  impressions: number;
  clicks: number;
  ctr: number;
  conversions: number;
  fatigueIndex: number;
  dailyCtr: { date: string; ctr: number }[];
}

// === Ambassador ===
export interface Ambassador {
  ambassadorId: string;
  name: string;
  platform: 'youtube' | 'instagram' | 'blog' | 'tiktok';
  followers: number;
  postsPublished: number;
  totalReach: number;
  conversions: number;
  roi: number;
  status: '선발' | '온보딩' | '활동중' | '종료';
  recentContent: { title: string; date: string; reach: number }[];
}

// === Competitor ===
export interface Competitor {
  name: string;
  saShare: number;
  estimatedBudget: number;
  topKeywords: { keyword: string; rank: number; estimatedCpc: number }[];
  creativeCount: number;
  weeklyTrend: { week: string; share: number }[];
}

// === AI Insight ===
export interface AiInsight {
  insightId: string;
  timestamp: string;
  type: 'alert' | 'recommendation' | 'opportunity' | 'report';
  severity: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  metric?: string;
  currentValue?: number;
  targetValue?: number;
  suggestedAction?: string;
  channel?: Channel;
}

// === AI Agent ===
export interface AgentTeam {
  id: string;
  name: string;
  description: string;
  agentCount: number;
  status: 'active' | 'idle' | 'processing';
  color: string;
  icon: string;
  processedToday: number;
  accuracy: number;
  lastAction: string;
  lastActionTime: string;
}

export interface AgentActivity {
  id: string;
  timestamp: string;
  agentTeam: string;
  action: string;
  channel?: Channel;
  impact?: string;
  severity: 'high' | 'medium' | 'low';
}

// === KPI Card ===
export interface KpiData {
  label: string;
  value: number;
  format: 'number' | 'currency' | 'percent' | 'decimal';
  trend: number;
  trendLabel: string;
  sparklineData: number[];
  color: string;
}
