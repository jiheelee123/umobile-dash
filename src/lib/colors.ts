import type { Channel, AiPlatform } from './types';

export const CHANNEL_COLORS: Record<Channel, string> = {
  naver_sa: '#03C75A',
  google_sa: '#4285F4',
  meta_da: '#0668E1',
  gdn_rt: '#34A853',
  naver_gfa: '#1EC800',
  youtube: '#FF0000',
  kakao: '#FEE500',
  geo: '#A78BFA',
  ambassador: '#EC4899',
  brand_search: '#00C73C',
  pmax: '#EA4335',
  toss: '#0064FF',
  kakaopay: '#FEE500',
  meta: '#0668E1',
  gfa: '#1EC800',
};

export const CHANNEL_LABELS: Record<Channel, string> = {
  naver_sa: '네이버 SA',
  google_sa: '구글 SA',
  meta_da: '메타 DA',
  gdn_rt: 'GDN RT',
  naver_gfa: '네이버 GFA',
  youtube: '유튜브',
  kakao: '카카오',
  geo: 'GEO/AI',
  ambassador: '앰배서더',
  brand_search: '브랜드검색',
  pmax: 'PMAX',
  toss: '토스',
  kakaopay: '카카오페이',
  meta: '메타',
  gfa: 'GFA',
};

export const SEGMENT_COLORS: Record<string, string> = {
  '탐색군': '#60A5FA',
  '비교검토군': '#FBBF24',
  '전환임박군': '#EF4444',
};

export const AI_PLATFORM_COLORS: Record<AiPlatform, string> = {
  chatgpt: '#10A37F',
  gemini: '#8E75B2',
  naver_ai: '#03C75A',
};

export const AI_PLATFORM_LABELS: Record<AiPlatform, string> = {
  chatgpt: 'ChatGPT',
  gemini: 'Gemini',
  naver_ai: 'Naver AI',
};

export const CHART_COLORS = [
  '#3B82F6', '#E040FB', '#2EE8A5', '#FFB020',
  '#A78BFA', '#F43F5E', '#06B6D4', '#84CC16',
];

export const KPI_COLORS = {
  sessions: '#0077B6',
  conversions: '#7C3AED',
  roas: '#10B981',
  cpa: '#F59E0B',
  cvr: '#EF4444',
};

// === VOC Channel Colors ===
export const VOC_CHANNEL_COLORS: Record<string, string> = {
  blog: '#03C75A',
  youtube: '#FF0000',
  instagram: '#E1306C',
};

export const VOC_CHANNEL_LABELS: Record<string, string> = {
  blog: '블로그',
  youtube: '유튜브',
  instagram: '인스타그램',
};

export const SENTIMENT_COLORS: Record<string, string> = {
  positive: '#2EE8A5',
  neutral: '#64748B',
  negative: '#FF4757',
};

export const SENTIMENT_LABELS: Record<string, string> = {
  positive: '긍정',
  neutral: '중립',
  negative: '부정',
};
