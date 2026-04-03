import type { KpiData } from '@/lib/types';

/* ───────────────────────── Types ───────────────────────── */

export type AmbassadorPlatform = 'youtube' | 'instagram' | 'blog';
export type AmbassadorStatus = '수집' | 'AI 분석' | '선정' | '모니터링' | 'Next 인사이트';
export type AmbassadorCategory = '테크' | '라이프스타일' | '뷰티' | '헬스' | '여행' | '금융' | '엔터테인먼트' | '교육';
export type ScoringPurpose = '브랜드 인지도' | '전환 목적';

export interface ChannelMetrics {
  youtube?: { subscribers: number; recentComments: number; recentLikes: number; uploadCount: number };
  instagram?: { followers: number; likes: number; comments: number; saves: number; shares: number; er: number };
  blog?: { visitors: number; comments: number; avgVisitDuration: number };
}

export interface AmbassadorProfile {
  id: string;
  name: string;
  handle: string;
  platform: AmbassadorPlatform;
  category: AmbassadorCategory[];
  aiLabels: string[];
  profileImage: string; // color placeholder
  status: AmbassadorStatus;
  cohort: number; // 기수
  score: number; // 0–100 composite score
  scoreBreakdown: {
    followers: number;
    engagement: number;
    contentQuality: number;
    brandFit: number;
    conversion: number;
  };
  channelMetrics: ChannelMetrics;
  monthlyTrend: { month: string; engagement: number; reach: number; conversions: number }[];
  recentContent: { title: string; date: string; reach: number; engagement: number }[];
  conversionRate: number;
  totalReach: number;
  totalConversions: number;
  cost: number;
  roi: number;
}

export interface ProcessStep {
  step: number;
  key: string;
  title: string;
  titleEn: string;
  description: string;
  detail: string;
  icon: string;
  color: string;
  count: number;
  status: 'complete' | 'active' | 'pending';
}

export interface ScoringWeight {
  purpose: ScoringPurpose;
  weights: { label: string; weight: number; color: string }[];
}

export interface AiInsightItem {
  id: string;
  type: 'recommendation' | 'alert' | 'guideline' | 'prediction';
  title: string;
  description: string;
  confidence: number;
  impact: 'high' | 'medium' | 'low';
  tags: string[];
}

/* ───────────────────────── KPIs ───────────────────────── */

export const ambassadorKpis: KpiData[] = [
  {
    label: '전체 엠버서더',
    value: 48,
    format: 'number',
    trend: 33.3,
    trendLabel: '전분기 대비',
    sparklineData: [22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48],
    color: '#E040FB',
  },
  {
    label: '활동 중',
    value: 32,
    format: 'number',
    trend: 28.0,
    trendLabel: '전월 대비',
    sparklineData: [16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 29, 30, 31, 32],
    color: '#2EE8A5',
  },
  {
    label: '평균 AI 스코어',
    value: 78.4,
    format: 'decimal',
    trend: 12.5,
    trendLabel: '전분기 대비',
    sparklineData: [62, 64, 66, 68, 70, 71, 72, 73, 74, 75, 76, 77, 78, 78.4],
    color: '#60A5FA',
  },
  {
    label: '평균 전환율',
    value: 4.8,
    format: 'decimal',
    trend: 18.7,
    trendLabel: '전월 대비',
    sparklineData: [2.1, 2.4, 2.7, 3.0, 3.2, 3.5, 3.7, 3.9, 4.1, 4.3, 4.4, 4.5, 4.7, 4.8],
    color: '#FFB020',
  },
];

/* ───────────────────────── 5-Step Process ───────────────────────── */

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    key: 'collect',
    title: '수집',
    titleEn: 'Collection',
    description: '홈페이지 신청 → 대시보드 자동 수집',
    detail: '홈페이지 신청 폼 데이터가 대시보드로 자동 수집되어 엠버서더 후보 풀을 구성합니다.',
    icon: 'inbox',
    color: '#60A5FA',
    count: 156,
    status: 'complete',
  },
  {
    step: 2,
    key: 'analyze',
    title: 'AI 분석/스코어링',
    titleEn: 'AI Analysis',
    description: 'AI 라벨링 + 인게이지먼트 스코어링',
    detail: 'AI가 계정을 크롤링하여 카테고리를 자동 분류하고, 채널별 인게이지먼트 기준으로 스코어링합니다.',
    icon: 'brain',
    color: '#A78BFA',
    count: 156,
    status: 'complete',
  },
  {
    step: 3,
    key: 'select',
    title: '선정',
    titleEn: 'Selection',
    description: '스코어링 기반 우선순위 도출',
    detail: '목적별 가중치를 적용한 스코어 기반으로 선정 우선순위를 자동 도출합니다.',
    icon: 'trophy',
    color: '#FFB020',
    count: 48,
    status: 'active',
  },
  {
    step: 4,
    key: 'monitor',
    title: '모니터링',
    titleEn: 'Monitoring',
    description: '활동 모니터링 + 성과 데이터 리프레시',
    detail: '선정된 엠버서더의 콘텐츠 활동과 성과 데이터를 실시간으로 모니터링합니다.',
    icon: 'activity',
    color: '#2EE8A5',
    count: 32,
    status: 'active',
  },
  {
    step: 5,
    key: 'insight',
    title: 'Next 인사이트',
    titleEn: 'Insights',
    description: '다음 기수 선정 인사이트 + 콘텐츠 가이드라인 AI 생성',
    detail: '현재 기수의 성과 데이터를 바탕으로 다음 기수 선정 인사이트와 콘텐츠 가이드라인을 AI가 생성합니다.',
    icon: 'lightbulb',
    color: '#EC4899',
    count: 12,
    status: 'pending',
  },
];

/* ───────────────────────── Scoring Weights ───────────────────────── */

export const scoringWeights: ScoringWeight[] = [
  {
    purpose: '브랜드 인지도',
    weights: [
      { label: '팔로워', weight: 50, color: '#60A5FA' },
      { label: '좋아요', weight: 30, color: '#A78BFA' },
      { label: '댓글', weight: 20, color: '#2EE8A5' },
    ],
  },
  {
    purpose: '전환 목적',
    weights: [
      { label: '참여율', weight: 50, color: '#FFB020' },
      { label: '댓글 퀄리티', weight: 30, color: '#EC4899' },
      { label: '팔로워', weight: 20, color: '#60A5FA' },
    ],
  },
];

/* ───────────────────────── Channel Scoring Formulas ───────────────────────── */

export const channelScoringFormulas = [
  {
    platform: 'YouTube' as const,
    color: '#FF4757',
    formula: '최근 업로드 댓글수 + 좋아요수 + 구독수',
    metrics: ['댓글수', '좋아요수', '구독수'],
  },
  {
    platform: 'Instagram' as const,
    color: '#EC4899',
    formula: '팔로워 + 참여율(ER)',
    subFormula: 'ER = (좋아요+댓글+저장+공유) / 팔로워 x 100',
    metrics: ['팔로워', '좋아요', '댓글', '저장', '공유'],
  },
  {
    platform: 'Blog' as const,
    color: '#60A5FA',
    formula: '방문수 + 댓글수',
    metrics: ['방문수', '댓글수'],
  },
];

/* ───────────────────────── Ambassador Profiles ───────────────────────── */

export const ambassadors: AmbassadorProfile[] = [
  {
    id: 'amb-001',
    name: '김지원',
    handle: '@jiwon_tech',
    platform: 'youtube',
    category: ['테크', '라이프스타일'],
    aiLabels: ['IT 리뷰어', '가성비 전문', '디바이스 언박싱'],
    profileImage: '#FF4757',
    status: '모니터링',
    cohort: 3,
    score: 94.2,
    scoreBreakdown: { followers: 92, engagement: 96, contentQuality: 95, brandFit: 90, conversion: 98 },
    channelMetrics: {
      youtube: { subscribers: 485000, recentComments: 3240, recentLikes: 28500, uploadCount: 24 },
    },
    monthlyTrend: [
      { month: '2025-10', engagement: 4.2, reach: 380000, conversions: 182 },
      { month: '2025-11', engagement: 4.8, reach: 420000, conversions: 215 },
      { month: '2025-12', engagement: 5.1, reach: 465000, conversions: 248 },
      { month: '2026-01', engagement: 5.5, reach: 510000, conversions: 280 },
      { month: '2026-02', engagement: 5.8, reach: 560000, conversions: 312 },
      { month: '2026-03', engagement: 6.2, reach: 620000, conversions: 342 },
    ],
    recentContent: [
      { title: 'U+ 유모바일 실사용 후기 6개월', date: '2026-03-25', reach: 125000, engagement: 7.2 },
      { title: '알뜰폰 요금제 완전 비교', date: '2026-03-18', reach: 98000, engagement: 6.8 },
      { title: '유모바일 개통 후기 & 혜택 총정리', date: '2026-03-10', reach: 87000, engagement: 6.5 },
    ],
    conversionRate: 6.2,
    totalReach: 620000,
    totalConversions: 342,
    cost: 5000000,
    roi: 520,
  },
  {
    id: 'amb-002',
    name: '이수현',
    handle: '@suhyun_daily',
    platform: 'instagram',
    category: ['라이프스타일', '뷰티'],
    aiLabels: ['일상 브이로거', '감성 콘텐츠', '2030 여성 타겟'],
    profileImage: '#EC4899',
    status: '모니터링',
    cohort: 3,
    score: 91.5,
    scoreBreakdown: { followers: 88, engagement: 94, contentQuality: 92, brandFit: 93, conversion: 90 },
    channelMetrics: {
      instagram: { followers: 312000, likes: 18400, comments: 2840, saves: 4200, shares: 1580, er: 8.7 },
    },
    monthlyTrend: [
      { month: '2025-10', engagement: 6.8, reach: 250000, conversions: 120 },
      { month: '2025-11', engagement: 7.2, reach: 280000, conversions: 145 },
      { month: '2025-12', engagement: 7.8, reach: 320000, conversions: 168 },
      { month: '2026-01', engagement: 8.1, reach: 350000, conversions: 185 },
      { month: '2026-02', engagement: 8.4, reach: 380000, conversions: 200 },
      { month: '2026-03', engagement: 8.7, reach: 410000, conversions: 218 },
    ],
    recentContent: [
      { title: '유모바일로 바꾼 이유', date: '2026-03-24', reach: 85000, engagement: 9.2 },
      { title: '알뜰폰 추천 & 솔직 리뷰', date: '2026-03-15', reach: 72000, engagement: 8.8 },
      { title: '요금제 꿀팁 공유해요', date: '2026-03-08', reach: 61000, engagement: 8.5 },
    ],
    conversionRate: 5.8,
    totalReach: 410000,
    totalConversions: 218,
    cost: 4200000,
    roi: 410,
  },
  {
    id: 'amb-003',
    name: '박민준',
    handle: '@minjun_review',
    platform: 'blog',
    category: ['테크', '금융'],
    aiLabels: ['상세 비교 리뷰', 'SEO 강점', '전문 블로거'],
    profileImage: '#60A5FA',
    status: '모니터링',
    cohort: 3,
    score: 88.7,
    scoreBreakdown: { followers: 72, engagement: 90, contentQuality: 96, brandFit: 88, conversion: 92 },
    channelMetrics: {
      blog: { visitors: 98000, comments: 1420, avgVisitDuration: 4.5 },
    },
    monthlyTrend: [
      { month: '2025-10', engagement: 3.5, reach: 160000, conversions: 105 },
      { month: '2025-11', engagement: 3.8, reach: 185000, conversions: 125 },
      { month: '2025-12', engagement: 4.1, reach: 210000, conversions: 148 },
      { month: '2026-01', engagement: 4.3, reach: 235000, conversions: 165 },
      { month: '2026-02', engagement: 4.6, reach: 260000, conversions: 182 },
      { month: '2026-03', engagement: 4.8, reach: 285000, conversions: 198 },
    ],
    recentContent: [
      { title: '유모바일 LTE 속도 측정 결과 공개', date: '2026-03-23', reach: 52000, engagement: 5.2 },
      { title: '알뜰폰 비교 2026년 최신판', date: '2026-03-16', reach: 48000, engagement: 4.9 },
      { title: '유모바일 고객센터 이용 후기', date: '2026-03-09', reach: 38000, engagement: 4.6 },
    ],
    conversionRate: 5.1,
    totalReach: 285000,
    totalConversions: 198,
    cost: 3500000,
    roi: 380,
  },
  {
    id: 'amb-004',
    name: '최유나',
    handle: '@yuna_lifestyle',
    platform: 'instagram',
    category: ['라이프스타일', '여행'],
    aiLabels: ['여행 크리에이터', '감성 사진', '밀레니얼 타겟'],
    profileImage: '#A78BFA',
    status: '모니터링',
    cohort: 3,
    score: 86.3,
    scoreBreakdown: { followers: 85, engagement: 88, contentQuality: 87, brandFit: 84, conversion: 88 },
    channelMetrics: {
      instagram: { followers: 228000, likes: 12500, comments: 1980, saves: 3100, shares: 1200, er: 8.2 },
    },
    monthlyTrend: [
      { month: '2025-10', engagement: 6.2, reach: 200000, conversions: 95 },
      { month: '2025-11', engagement: 6.8, reach: 230000, conversions: 112 },
      { month: '2025-12', engagement: 7.2, reach: 258000, conversions: 130 },
      { month: '2026-01', engagement: 7.5, reach: 280000, conversions: 148 },
      { month: '2026-02', engagement: 7.8, reach: 300000, conversions: 162 },
      { month: '2026-03', engagement: 8.2, reach: 320000, conversions: 175 },
    ],
    recentContent: [
      { title: '유모바일로 해외여행 로밍 꿀팁', date: '2026-03-22', reach: 78000, engagement: 8.5 },
      { title: '통신비 절약하는 방법', date: '2026-03-14', reach: 65000, engagement: 7.9 },
      { title: '알뜰폰 진짜 써봤어요', date: '2026-03-06', reach: 55000, engagement: 7.6 },
    ],
    conversionRate: 4.9,
    totalReach: 320000,
    totalConversions: 175,
    cost: 3800000,
    roi: 350,
  },
  {
    id: 'amb-005',
    name: '정도현',
    handle: '@dohyun_tech',
    platform: 'youtube',
    category: ['테크', '교육'],
    aiLabels: ['테크 교육', '초보자 가이드', '유튜브 쇼츠'],
    profileImage: '#FFB020',
    status: '선정',
    cohort: 4,
    score: 84.1,
    scoreBreakdown: { followers: 78, engagement: 86, contentQuality: 88, brandFit: 82, conversion: 86 },
    channelMetrics: {
      youtube: { subscribers: 156000, recentComments: 1850, recentLikes: 15200, uploadCount: 12 },
    },
    monthlyTrend: [
      { month: '2025-10', engagement: 3.8, reach: 120000, conversions: 72 },
      { month: '2025-11', engagement: 4.1, reach: 138000, conversions: 85 },
      { month: '2025-12', engagement: 4.4, reach: 155000, conversions: 98 },
      { month: '2026-01', engagement: 4.7, reach: 168000, conversions: 112 },
      { month: '2026-02', engagement: 4.9, reach: 182000, conversions: 128 },
      { month: '2026-03', engagement: 5.2, reach: 198000, conversions: 142 },
    ],
    recentContent: [
      { title: '유모바일 첫인상 & 개봉기', date: '2026-03-20', reach: 45000, engagement: 5.8 },
      { title: '알뜰폰 요금 정산 공개', date: '2026-03-12', reach: 38000, engagement: 5.4 },
    ],
    conversionRate: 4.5,
    totalReach: 198000,
    totalConversions: 142,
    cost: 3000000,
    roi: 295,
  },
  {
    id: 'amb-006',
    name: '한서연',
    handle: '@seoyeon_beauty',
    platform: 'instagram',
    category: ['뷰티', '라이프스타일'],
    aiLabels: ['뷰티 인플루언서', '제품 리뷰', 'Z세대 타겟'],
    profileImage: '#F48FB1',
    status: '선정',
    cohort: 4,
    score: 82.8,
    scoreBreakdown: { followers: 82, engagement: 84, contentQuality: 83, brandFit: 80, conversion: 85 },
    channelMetrics: {
      instagram: { followers: 185000, likes: 9800, comments: 1540, saves: 2200, shares: 880, er: 7.8 },
    },
    monthlyTrend: [
      { month: '2025-10', engagement: 5.8, reach: 100000, conversions: 55 },
      { month: '2025-11', engagement: 6.2, reach: 118000, conversions: 68 },
      { month: '2025-12', engagement: 6.5, reach: 135000, conversions: 82 },
      { month: '2026-01', engagement: 6.9, reach: 148000, conversions: 95 },
      { month: '2026-02', engagement: 7.2, reach: 162000, conversions: 110 },
      { month: '2026-03', engagement: 7.8, reach: 175000, conversions: 128 },
    ],
    recentContent: [
      { title: '유모바일 한 달 사용 후기', date: '2026-03-19', reach: 42000, engagement: 8.2 },
      { title: '통신비 절약 꿀팁', date: '2026-03-11', reach: 35000, engagement: 7.8 },
    ],
    conversionRate: 4.2,
    totalReach: 175000,
    totalConversions: 128,
    cost: 2800000,
    roi: 270,
  },
  {
    id: 'amb-007',
    name: '오재원',
    handle: '@jaewon_daily',
    platform: 'blog',
    category: ['테크', '금융'],
    aiLabels: ['절약 전문', '비교 분석', '실속 리뷰'],
    profileImage: '#2EE8A5',
    status: 'AI 분석',
    cohort: 4,
    score: 79.5,
    scoreBreakdown: { followers: 60, engagement: 82, contentQuality: 88, brandFit: 78, conversion: 80 },
    channelMetrics: {
      blog: { visitors: 45000, comments: 680, avgVisitDuration: 5.2 },
    },
    monthlyTrend: [
      { month: '2025-10', engagement: 2.8, reach: 52000, conversions: 28 },
      { month: '2025-11', engagement: 3.1, reach: 60000, conversions: 35 },
      { month: '2025-12', engagement: 3.4, reach: 68000, conversions: 42 },
      { month: '2026-01', engagement: 3.6, reach: 75000, conversions: 48 },
      { month: '2026-02', engagement: 3.9, reach: 84000, conversions: 56 },
      { month: '2026-03', engagement: 4.2, reach: 92000, conversions: 65 },
    ],
    recentContent: [
      { title: '유모바일 가입 완료했습니다', date: '2026-03-17', reach: 18000, engagement: 4.5 },
    ],
    conversionRate: 3.8,
    totalReach: 92000,
    totalConversions: 65,
    cost: 1500000,
    roi: 185,
  },
  {
    id: 'amb-008',
    name: '윤채은',
    handle: '@chaeeun_fit',
    platform: 'instagram',
    category: ['헬스', '라이프스타일'],
    aiLabels: ['피트니스', '건강 라이프', '운동 루틴'],
    profileImage: '#FF6B6B',
    status: '모니터링',
    cohort: 2,
    score: 76.2,
    scoreBreakdown: { followers: 68, engagement: 78, contentQuality: 80, brandFit: 72, conversion: 74 },
    channelMetrics: {
      instagram: { followers: 78000, likes: 4200, comments: 680, saves: 920, shares: 340, er: 7.9 },
    },
    monthlyTrend: [
      { month: '2025-10', engagement: 5.5, reach: 65000, conversions: 22 },
      { month: '2025-11', engagement: 5.8, reach: 72000, conversions: 28 },
      { month: '2025-12', engagement: 6.2, reach: 80000, conversions: 32 },
      { month: '2026-01', engagement: 6.5, reach: 88000, conversions: 36 },
      { month: '2026-02', engagement: 6.8, reach: 98000, conversions: 42 },
      { month: '2026-03', engagement: 7.9, reach: 110000, conversions: 48 },
    ],
    recentContent: [
      { title: '유모바일 최종 리뷰', date: '2026-02-28', reach: 32000, engagement: 7.8 },
      { title: '3개월 사용 결산', date: '2026-02-15', reach: 28000, engagement: 7.2 },
    ],
    conversionRate: 3.4,
    totalReach: 110000,
    totalConversions: 48,
    cost: 2000000,
    roi: 142,
  },
  {
    id: 'amb-009',
    name: '강현우',
    handle: '@hyunwoo_money',
    platform: 'youtube',
    category: ['금융', '라이프스타일'],
    aiLabels: ['절약 유튜버', '가계부 콘텐츠', '20대 타겟'],
    profileImage: '#34D399',
    status: '모니터링',
    cohort: 3,
    score: 85.6,
    scoreBreakdown: { followers: 80, engagement: 88, contentQuality: 86, brandFit: 86, conversion: 88 },
    channelMetrics: {
      youtube: { subscribers: 210000, recentComments: 2100, recentLikes: 19800, uploadCount: 18 },
    },
    monthlyTrend: [
      { month: '2025-10', engagement: 4.0, reach: 180000, conversions: 88 },
      { month: '2025-11', engagement: 4.4, reach: 210000, conversions: 102 },
      { month: '2025-12', engagement: 4.8, reach: 240000, conversions: 118 },
      { month: '2026-01', engagement: 5.1, reach: 265000, conversions: 135 },
      { month: '2026-02', engagement: 5.4, reach: 290000, conversions: 152 },
      { month: '2026-03', engagement: 5.8, reach: 315000, conversions: 168 },
    ],
    recentContent: [
      { title: '유모바일로 월 3만원 절약하는 법', date: '2026-03-26', reach: 92000, engagement: 6.5 },
      { title: '통신비 비교: 대형3사 vs 알뜰폰', date: '2026-03-18', reach: 78000, engagement: 6.1 },
      { title: '2026 가성비 요금제 TOP 5', date: '2026-03-09', reach: 65000, engagement: 5.8 },
    ],
    conversionRate: 5.3,
    totalReach: 315000,
    totalConversions: 168,
    cost: 4000000,
    roi: 365,
  },
  {
    id: 'amb-010',
    name: '서지민',
    handle: '@jimin_travel',
    platform: 'blog',
    category: ['여행', '라이프스타일'],
    aiLabels: ['여행 블로거', '로밍 정보', '해외여행 전문'],
    profileImage: '#FBBF24',
    status: '모니터링',
    cohort: 3,
    score: 81.9,
    scoreBreakdown: { followers: 65, engagement: 84, contentQuality: 90, brandFit: 82, conversion: 78 },
    channelMetrics: {
      blog: { visitors: 72000, comments: 920, avgVisitDuration: 6.1 },
    },
    monthlyTrend: [
      { month: '2025-10', engagement: 3.2, reach: 105000, conversions: 42 },
      { month: '2025-11', engagement: 3.5, reach: 120000, conversions: 52 },
      { month: '2025-12', engagement: 3.8, reach: 138000, conversions: 62 },
      { month: '2026-01', engagement: 4.0, reach: 155000, conversions: 72 },
      { month: '2026-02', engagement: 4.3, reach: 170000, conversions: 82 },
      { month: '2026-03', engagement: 4.6, reach: 185000, conversions: 92 },
    ],
    recentContent: [
      { title: '유모바일 해외 로밍 비교 완전 정리', date: '2026-03-21', reach: 42000, engagement: 5.1 },
      { title: '여행자를 위한 알뜰폰 가이드', date: '2026-03-13', reach: 38000, engagement: 4.8 },
    ],
    conversionRate: 4.0,
    totalReach: 185000,
    totalConversions: 92,
    cost: 2500000,
    roi: 245,
  },
  {
    id: 'amb-011',
    name: '임하늘',
    handle: '@haneul_ent',
    platform: 'youtube',
    category: ['엔터테인먼트', '테크'],
    aiLabels: ['스마트폰 게임', '언박싱', '챌린지 콘텐츠'],
    profileImage: '#F472B6',
    status: '수집',
    cohort: 5,
    score: 72.4,
    scoreBreakdown: { followers: 70, engagement: 75, contentQuality: 72, brandFit: 68, conversion: 77 },
    channelMetrics: {
      youtube: { subscribers: 125000, recentComments: 1200, recentLikes: 11500, uploadCount: 8 },
    },
    monthlyTrend: [
      { month: '2025-10', engagement: 3.5, reach: 85000, conversions: 30 },
      { month: '2025-11', engagement: 3.8, reach: 92000, conversions: 36 },
      { month: '2025-12', engagement: 4.0, reach: 100000, conversions: 42 },
      { month: '2026-01', engagement: 4.2, reach: 108000, conversions: 48 },
      { month: '2026-02', engagement: 4.4, reach: 115000, conversions: 52 },
      { month: '2026-03', engagement: 4.6, reach: 122000, conversions: 58 },
    ],
    recentContent: [
      { title: '알뜰폰으로 게임 돌려봤습니다', date: '2026-03-15', reach: 35000, engagement: 5.0 },
    ],
    conversionRate: 3.2,
    totalReach: 122000,
    totalConversions: 58,
    cost: 1200000,
    roi: 168,
  },
  {
    id: 'amb-012',
    name: '조은서',
    handle: '@eunseo_edu',
    platform: 'instagram',
    category: ['교육', '라이프스타일'],
    aiLabels: ['학생 타겟', '교육 콘텐츠', '스터디 브이로그'],
    profileImage: '#818CF8',
    status: '수집',
    cohort: 5,
    score: 70.8,
    scoreBreakdown: { followers: 62, engagement: 74, contentQuality: 75, brandFit: 70, conversion: 73 },
    channelMetrics: {
      instagram: { followers: 95000, likes: 5200, comments: 780, saves: 1100, shares: 420, er: 7.9 },
    },
    monthlyTrend: [
      { month: '2025-10', engagement: 5.0, reach: 55000, conversions: 18 },
      { month: '2025-11', engagement: 5.4, reach: 62000, conversions: 22 },
      { month: '2025-12', engagement: 5.8, reach: 70000, conversions: 26 },
      { month: '2026-01', engagement: 6.1, reach: 76000, conversions: 30 },
      { month: '2026-02', engagement: 6.4, reach: 82000, conversions: 34 },
      { month: '2026-03', engagement: 7.9, reach: 88000, conversions: 38 },
    ],
    recentContent: [
      { title: '대학생 통신비 절약법 공유', date: '2026-03-14', reach: 22000, engagement: 7.5 },
    ],
    conversionRate: 2.9,
    totalReach: 88000,
    totalConversions: 38,
    cost: 800000,
    roi: 135,
  },
  {
    id: 'amb-013',
    name: '배준혁',
    handle: '@junhyuk_life',
    platform: 'blog',
    category: ['테크', '라이프스타일'],
    aiLabels: ['IT 칼럼니스트', '깊이 있는 분석', '30대 남성 타겟'],
    profileImage: '#06B6D4',
    status: 'AI 분석',
    cohort: 4,
    score: 77.3,
    scoreBreakdown: { followers: 58, engagement: 80, contentQuality: 92, brandFit: 76, conversion: 74 },
    channelMetrics: {
      blog: { visitors: 38000, comments: 520, avgVisitDuration: 7.2 },
    },
    monthlyTrend: [
      { month: '2025-10', engagement: 2.5, reach: 42000, conversions: 15 },
      { month: '2025-11', engagement: 2.8, reach: 48000, conversions: 20 },
      { month: '2025-12', engagement: 3.1, reach: 55000, conversions: 25 },
      { month: '2026-01', engagement: 3.3, reach: 60000, conversions: 30 },
      { month: '2026-02', engagement: 3.6, reach: 68000, conversions: 35 },
      { month: '2026-03', engagement: 3.8, reach: 75000, conversions: 42 },
    ],
    recentContent: [
      { title: 'MVNO 시장 분석: 유모바일의 차별점', date: '2026-03-12', reach: 15000, engagement: 4.2 },
    ],
    conversionRate: 3.5,
    totalReach: 75000,
    totalConversions: 42,
    cost: 1000000,
    roi: 158,
  },
  {
    id: 'amb-014',
    name: '노유진',
    handle: '@yujin_health',
    platform: 'youtube',
    category: ['헬스', '라이프스타일'],
    aiLabels: ['헬스 유튜버', '웰빙 콘텐츠', '건강 관리'],
    profileImage: '#10B981',
    status: 'Next 인사이트',
    cohort: 2,
    score: 74.8,
    scoreBreakdown: { followers: 72, engagement: 76, contentQuality: 78, brandFit: 70, conversion: 72 },
    channelMetrics: {
      youtube: { subscribers: 168000, recentComments: 1580, recentLikes: 13200, uploadCount: 20 },
    },
    monthlyTrend: [
      { month: '2025-10', engagement: 3.8, reach: 140000, conversions: 65 },
      { month: '2025-11', engagement: 4.0, reach: 150000, conversions: 72 },
      { month: '2025-12', engagement: 4.2, reach: 158000, conversions: 78 },
      { month: '2026-01', engagement: 4.4, reach: 165000, conversions: 82 },
      { month: '2026-02', engagement: 4.5, reach: 170000, conversions: 86 },
      { month: '2026-03', engagement: 4.6, reach: 175000, conversions: 88 },
    ],
    recentContent: [
      { title: '운동하면서 데이터 쓰기: 유모바일 리뷰', date: '2026-03-08', reach: 38000, engagement: 5.0 },
      { title: '헬스장에서 유모바일 속도 테스트', date: '2026-02-22', reach: 32000, engagement: 4.8 },
    ],
    conversionRate: 3.6,
    totalReach: 175000,
    totalConversions: 88,
    cost: 2200000,
    roi: 210,
  },
];

/* ───────────────────────── AI Insights ───────────────────────── */

export const aiInsights: AiInsightItem[] = [
  {
    id: 'ins-001',
    type: 'recommendation',
    title: '4기 엠버서더 선정 제안',
    description: '현재 AI 분석 완료된 후보 중 정도현(@dohyun_tech)과 한서연(@seoyeon_beauty)의 스코어가 80점 이상으로, 테크 + 뷰티 카테고리 다각화에 적합합니다. 기존 3기 대비 Z세대 도달률이 35% 향상될 것으로 예측됩니다.',
    confidence: 92,
    impact: 'high',
    tags: ['선정', '4기', '카테고리 다각화'],
  },
  {
    id: 'ins-002',
    type: 'guideline',
    title: '콘텐츠 가이드라인: 숏폼 강화',
    description: '3기 데이터 분석 결과, 60초 이하 숏폼 콘텐츠의 전환율이 롱폼 대비 2.4배 높았습니다. 4기 엠버서더에게 월 2회 이상 숏폼 콘텐츠 제작을 가이드라인으로 제시할 것을 권장합니다.',
    confidence: 88,
    impact: 'high',
    tags: ['콘텐츠', '숏폼', '가이드라인'],
  },
  {
    id: 'ins-003',
    type: 'prediction',
    title: '4기 예상 ROI 전망',
    description: '현재 후보풀의 AI 스코어와 채널 메트릭스를 기반으로 4기 평균 ROI는 320%~380%로 예측됩니다. 특히 유튜브 채널의 절약/가성비 콘텐츠가 전환에 가장 큰 기여를 할 것으로 분석됩니다.',
    confidence: 85,
    impact: 'medium',
    tags: ['예측', 'ROI', '4기'],
  },
  {
    id: 'ins-004',
    type: 'alert',
    title: '인스타그램 ER 하락 주의',
    description: '최유나(@yuna_lifestyle) 엠버서더의 최근 2주간 참여율이 8.2%→6.8%로 하락 추세입니다. 콘텐츠 피로도가 감지되며, 콘텐츠 포맷 변경(릴스→캐러셀) 또는 주제 전환을 권장합니다.',
    confidence: 78,
    impact: 'medium',
    tags: ['모니터링', '참여율', '콘텐츠 피로도'],
  },
  {
    id: 'ins-005',
    type: 'recommendation',
    title: '블로그 채널 확대 제안',
    description: '블로그 엠버서더의 CPA가 YouTube 대비 28% 낮고, 콘텐츠 수명(평균 체류시간 5.6분)이 가장 길어 장기 전환에 유리합니다. 5기에서는 블로그 비중을 현재 20%에서 30%로 확대할 것을 제안합니다.',
    confidence: 82,
    impact: 'medium',
    tags: ['채널 전략', '블로그', '5기'],
  },
];

/* ───────────────────────── Platform Distribution ───────────────────────── */

export const platformDistribution = [
  { platform: 'YouTube', count: 5, color: '#FF4757', percentage: 36 },
  { platform: 'Instagram', count: 5, color: '#EC4899', percentage: 36 },
  { platform: 'Blog', count: 4, color: '#60A5FA', percentage: 28 },
];

/* ───────────────────────── Engagement Trend (Overall) ───────────────────────── */

export const overallEngagementTrend = [
  { month: '2025-10', youtube: 4.0, instagram: 6.0, blog: 3.2, total: 4.4 },
  { month: '2025-11', youtube: 4.4, instagram: 6.5, blog: 3.5, total: 4.8 },
  { month: '2025-12', youtube: 4.8, instagram: 6.9, blog: 3.8, total: 5.2 },
  { month: '2026-01', youtube: 5.1, instagram: 7.2, blog: 4.0, total: 5.4 },
  { month: '2026-02', youtube: 5.4, instagram: 7.5, blog: 4.3, total: 5.7 },
  { month: '2026-03', youtube: 5.8, instagram: 7.9, blog: 4.6, total: 6.1 },
];

/* ───────────────────────── Conversion Funnel ───────────────────────── */

export const ambassadorFunnel = [
  { stage: '콘텐츠 노출', value: 3480000, color: '#60A5FA' },
  { stage: '링크 클릭', value: 285000, color: '#A78BFA' },
  { stage: '사이트 방문', value: 168000, color: '#E040FB' },
  { stage: '요금제 조회', value: 52000, color: '#FFB020' },
  { stage: '가입 전환', value: 1674, color: '#2EE8A5' },
];

/* ───────────────────────── Category Distribution ───────────────────────── */

export const categoryDistribution = [
  { category: '테크', count: 6, color: '#60A5FA' },
  { category: '라이프스타일', count: 8, color: '#A78BFA' },
  { category: '뷰티', count: 2, color: '#EC4899' },
  { category: '헬스', count: 2, color: '#2EE8A5' },
  { category: '여행', count: 2, color: '#FFB020' },
  { category: '금융', count: 3, color: '#F59E0B' },
  { category: '엔터테인먼트', count: 1, color: '#FF4757' },
  { category: '교육', count: 2, color: '#818CF8' },
];
