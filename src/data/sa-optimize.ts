import type { KpiData } from '@/lib/types';

// ============================================================
// SA 최적화 페이지 데이터
// ============================================================

// === KPI Strip ===
export const saKpis: KpiData[] = [
  {
    label: 'CAC',
    value: 18200,
    format: 'currency',
    trend: -8.5,
    trendLabel: '전월 대비 (개선)',
    sparklineData: [24500, 23800, 22900, 22100, 21500, 20800, 20200, 19800, 19500, 19200, 18900, 18600, 18400, 18200],
    color: '#3B82F6',
  },
  {
    label: '평균 CPC',
    value: 1240,
    format: 'currency',
    trend: -8.3,
    trendLabel: '전월 대비 (개선)',
    sparklineData: [1520, 1480, 1450, 1420, 1380, 1350, 1320, 1300, 1280, 1270, 1260, 1250, 1245, 1240],
    color: '#06B6D4',
  },
  {
    label: '가입 CPA',
    value: 16800,
    format: 'currency',
    trend: -12.5,
    trendLabel: '전월 대비 (개선)',
    sparklineData: [21000, 20500, 20000, 19500, 19200, 18800, 18200, 17800, 17500, 17200, 17000, 16900, 16850, 16800],
    color: '#F59E0B',
  },
  {
    label: '가입 CVR',
    value: 3.4,
    format: 'percent',
    trend: 0.6,
    trendLabel: '전월 대비',
    sparklineData: [2.5, 2.6, 2.7, 2.8, 2.9, 3.0, 3.0, 3.1, 3.2, 3.2, 3.3, 3.3, 3.4, 3.4],
    color: '#2EE8A5',
  },
  {
    label: 'SA ROAS',
    value: 412,
    format: 'percent',
    trend: 18.4,
    trendLabel: '전월 대비',
    sparklineData: [320, 330, 340, 350, 355, 365, 370, 380, 385, 390, 395, 400, 408, 412],
    color: '#E040FB',
  },
];

// === 1. 구매 여정 기반 키워드 관리 ===
export type JourneyStage = '초기탐색' | '정보탐색' | '경험탐색' | '구매확정' | '구매이후';

export interface JourneyKeywordGroup {
  stage: JourneyStage;
  label: string;
  description: string;
  strategy: string;
  keywords: string[];
  keywordCount: number;
  avgCpc: number;
  cvr: number;
  budgetPct: number;
  color: string;
  icon: string;
}

export const journeyKeywords: JourneyKeywordGroup[] = [
  {
    stage: '초기탐색',
    label: '초기탐색',
    description: '브랜드 미인지 유저의 일반 탐색',
    strategy: '통합검색 5순위 내 노출, 효율 중점 운영',
    keywords: ['알뜰폰 뭐가 좋아', '알뜰요금제 추천', '저렴한 요금제', '통신사 비교', '알뜰폰 장단점'],
    keywordCount: 842,
    avgCpc: 680,
    cvr: 0.8,
    budgetPct: 12,
    color: '#60A5FA',
    icon: '🔍',
  },
  {
    stage: '정보탐색',
    label: '정보탐색',
    description: '브랜드 인지 후 상세 비교 단계',
    strategy: '상순위 집중 투자 (실제 입찰 강화)',
    keywords: ['유모바일 요금제', '알뜰폰 비교', 'U+ 유모바일', '유모바일 데이터', '알뜰폰 무제한'],
    keywordCount: 634,
    avgCpc: 1450,
    cvr: 2.4,
    budgetPct: 35,
    color: '#3B82F6',
    icon: '📊',
  },
  {
    stage: '경험탐색',
    label: '경험탐색',
    description: '실사용 후기/경험 검색 단계',
    strategy: '콘텐츠 연계, 확장소재 활용',
    keywords: ['유모바일 후기', '알뜰폰 실사용', '유모바일 속도', '유모바일 단점', '알뜰폰 통화품질'],
    keywordCount: 518,
    avgCpc: 1120,
    cvr: 3.1,
    budgetPct: 20,
    color: '#A78BFA',
    icon: '💬',
  },
  {
    stage: '구매확정',
    label: '구매확정',
    description: '가입 의사 확정, 전환 직전 단계',
    strategy: '최상위 입찰, 프로모션 T&D',
    keywords: ['유모바일 가입', '번호이동', '유모바일 개통', '알뜰폰 가입방법', '유모바일 신청'],
    keywordCount: 389,
    avgCpc: 2180,
    cvr: 8.7,
    budgetPct: 28,
    color: '#2EE8A5',
    icon: '✅',
  },
  {
    stage: '구매이후',
    label: '구매이후',
    description: '기존 가입자 리텐션/이탈 방어',
    strategy: '리텐션 키워드, 해지 방어 랜딩',
    keywords: ['유모바일 해지', '알뜰폰 AS', '유모바일 고객센터', '유모바일 요금조회', '번호이동 방법'],
    keywordCount: 464,
    avgCpc: 520,
    cvr: 1.2,
    budgetPct: 5,
    color: '#FFB020',
    icon: '🔄',
  },
];

// === 2. 입찰 효율 고도화 ===

// 연령/성별/디바이스별 입찰 가중치 매트릭스
export interface BidWeight {
  segment: string;
  mobile: number;
  desktop: number;
  tablet: number;
}

export const bidWeightMatrix: BidWeight[] = [
  { segment: '남성 20대', mobile: 1.3, desktop: 0.8, tablet: 0.5 },
  { segment: '남성 30대', mobile: 1.5, desktop: 1.0, tablet: 0.6 },
  { segment: '남성 40대', mobile: 1.2, desktop: 1.1, tablet: 0.7 },
  { segment: '남성 50대+', mobile: 0.9, desktop: 1.2, tablet: 0.8 },
  { segment: '여성 20대', mobile: 1.4, desktop: 0.7, tablet: 0.5 },
  { segment: '여성 30대', mobile: 1.6, desktop: 0.9, tablet: 0.6 },
  { segment: '여성 40대', mobile: 1.1, desktop: 1.0, tablet: 0.7 },
  { segment: '여성 50대+', mobile: 0.8, desktop: 1.1, tablet: 0.9 },
];

// 요금제별 세그먼트 성과
export interface PlanSegment {
  plan: string;
  impressions: number;
  clicks: number;
  conversions: number;
  cpa: number;
  cvr: number;
  budgetPct: number;
  color: string;
}

export const planSegments: PlanSegment[] = [
  { plan: '1만원대', impressions: 482000, clicks: 24100, conversions: 620, cpa: 14200, cvr: 2.6, budgetPct: 18, color: '#60A5FA' },
  { plan: '2만원대', impressions: 856000, clicks: 51360, conversions: 1540, cpa: 15800, cvr: 3.0, budgetPct: 35, color: '#3B82F6' },
  { plan: '3만원대', impressions: 624000, clicks: 31200, conversions: 980, cpa: 17500, cvr: 3.1, budgetPct: 25, color: '#A78BFA' },
  { plan: '데이터무제한', impressions: 378000, clicks: 22680, conversions: 890, cpa: 19200, cvr: 3.9, budgetPct: 22, color: '#E040FB' },
];

// 시간대별 성과 히트맵 (요일 x 시간)
// 값 범위: 0~100 (CPA 효율 지수, 높을수록 좋음)
export const dayLabels = ['월', '화', '수', '목', '금', '토', '일'];
export const hourLabels = ['06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23'];

export const heatmapData: number[][] = [
  // 월 — 월요일 높은 성과
  [25, 35, 55, 78, 92, 95, 88, 82, 90, 95, 92, 85, 75, 80, 85, 78, 65, 40],
  // 화 — 화요일 높은 성과
  [28, 38, 58, 82, 95, 98, 90, 85, 92, 98, 95, 88, 78, 82, 88, 80, 68, 42],
  // 수
  [22, 32, 50, 72, 85, 88, 82, 78, 85, 88, 85, 80, 70, 75, 80, 72, 60, 38],
  // 목
  [20, 30, 48, 70, 82, 85, 80, 75, 82, 85, 82, 78, 68, 72, 78, 70, 58, 35],
  // 금
  [18, 28, 45, 65, 78, 80, 75, 70, 78, 82, 78, 72, 62, 68, 72, 65, 52, 32],
  // 토 — 주말 감소
  [12, 18, 30, 42, 52, 55, 50, 48, 52, 55, 52, 48, 40, 45, 48, 42, 35, 22],
  // 일 — 주말 감소
  [10, 15, 25, 38, 48, 50, 45, 42, 48, 50, 48, 42, 35, 40, 42, 38, 30, 18],
];

// 노출순위별 CPA 효율 곡선
export interface RankEfficiency {
  rank: string;
  cpa: number;
  cvr: number;
  ctr: number;
  efficiency: number; // 100 기준 효율 지수
}

export const rankEfficiency: RankEfficiency[] = [
  { rank: '1위', cpa: 22500, cvr: 5.2, ctr: 12.8, efficiency: 72 },
  { rank: '2위', cpa: 16800, cvr: 4.1, ctr: 8.4, efficiency: 95 },
  { rank: '3위', cpa: 15200, cvr: 3.4, ctr: 5.6, efficiency: 100 },
  { rank: '4위', cpa: 17800, cvr: 2.8, ctr: 3.2, efficiency: 82 },
  { rank: '5위', cpa: 21200, cvr: 1.9, ctr: 1.8, efficiency: 58 },
  { rank: '6위+', cpa: 28500, cvr: 0.8, ctr: 0.6, efficiency: 28 },
];

// === 3. 자동화 솔루션 연동 ===
export interface AutomationItem {
  name: string;
  description: string;
  status: 'active' | 'pilot' | 'planned';
  metric: string;
  metricValue: string;
  improvement: number;
  color: string;
}

export const automationSolutions: AutomationItem[] = [
  {
    name: '마일럿 자동입찰',
    description: '검색광고 자동화, 향상된 자동입찰 연동',
    status: 'active',
    metric: 'CPA 개선',
    metricValue: '-18.2%',
    improvement: 18.2,
    color: '#3B82F6',
  },
  {
    name: '시간대 자동 조정',
    description: '요일/시간대별 입찰가 자동 가중치 적용',
    status: 'active',
    metric: '효율 향상',
    metricValue: '+24.5%',
    improvement: 24.5,
    color: '#2EE8A5',
  },
  {
    name: '실시간 순위 모니터링',
    description: '경쟁사 순위 변동 시 자동 대응 입찰',
    status: 'active',
    metric: '반응 시간',
    metricValue: '< 3분',
    improvement: 85.0,
    color: '#A78BFA',
  },
  {
    name: '예산 소진율 관리',
    description: '일예산 소진 속도 자동 조절, 균등 노출',
    status: 'pilot',
    metric: '예산 효율',
    metricValue: '+12.8%',
    improvement: 12.8,
    color: '#FFB020',
  },
  {
    name: 'T&D 자동 A/B 테스트',
    description: '소재별 CTR 비교 후 자동 승자 선택',
    status: 'pilot',
    metric: 'CTR 개선',
    metricValue: '+8.4%',
    improvement: 8.4,
    color: '#E040FB',
  },
  {
    name: 'AI 키워드 확장',
    description: '리스닝마인드 기반 자동 키워드 발굴',
    status: 'planned',
    metric: '키워드 확장',
    metricValue: '+320개/월',
    improvement: 15.0,
    color: '#06B6D4',
  },
];

export const automationSummary = {
  totalAutomated: 78,     // % of operations automated
  manualHoursSaved: 142,  // hours/month
  costSavingPct: 22.4,    // % cost reduction
  responseTime: 2.8,      // minutes avg
};

// === 4. 롱테일 키워드 발굴 ===
export interface LongtailKeyword {
  keyword: string;
  volume: number;
  competition: 'low' | 'medium' | 'high';
  competitionScore: number; // 0-100
  estimatedCvr: number;
  estimatedCpc: number;
  status: 'new' | 'testing' | 'active';
  cluster: string;
}

export const longtailKeywords: LongtailKeyword[] = [
  { keyword: '직장인 알뜰요금제 추천 2026', volume: 3200, competition: 'low', competitionScore: 22, estimatedCvr: 4.2, estimatedCpc: 580, status: 'active', cluster: '직장인' },
  { keyword: '데이터 많은 알뜰폰 요금제', volume: 5800, competition: 'medium', competitionScore: 48, estimatedCvr: 3.8, estimatedCpc: 920, status: 'active', cluster: '데이터' },
  { keyword: '학생 알뜰폰 추천', volume: 4100, competition: 'low', competitionScore: 18, estimatedCvr: 3.5, estimatedCpc: 450, status: 'active', cluster: '학생' },
  { keyword: '부모님 알뜰폰 효도폰', volume: 2800, competition: 'low', competitionScore: 15, estimatedCvr: 5.1, estimatedCpc: 380, status: 'testing', cluster: '시니어' },
  { keyword: '번호이동 할인 알뜰폰', volume: 6200, competition: 'high', competitionScore: 72, estimatedCvr: 6.8, estimatedCpc: 1850, status: 'active', cluster: '프로모션' },
  { keyword: '유심만 구매 요금제', volume: 3400, competition: 'low', competitionScore: 25, estimatedCvr: 4.5, estimatedCpc: 620, status: 'testing', cluster: '유심' },
  { keyword: '알뜰폰 5G 요금제 비교', volume: 4500, competition: 'medium', competitionScore: 55, estimatedCvr: 3.2, estimatedCpc: 1100, status: 'new', cluster: '5G' },
  { keyword: '통신비 절약 방법 2026', volume: 7200, competition: 'medium', competitionScore: 42, estimatedCvr: 2.1, estimatedCpc: 780, status: 'active', cluster: '절약' },
  { keyword: '무약정 알뜰폰 요금제', volume: 3900, competition: 'low', competitionScore: 28, estimatedCvr: 4.8, estimatedCpc: 650, status: 'active', cluster: '무약정' },
  { keyword: '가족 알뜰폰 결합할인', volume: 2100, competition: 'low', competitionScore: 12, estimatedCvr: 5.5, estimatedCpc: 420, status: 'new', cluster: '가족' },
  { keyword: '알뜰폰 eSIM 지원', volume: 1800, competition: 'low', competitionScore: 10, estimatedCvr: 6.2, estimatedCpc: 350, status: 'new', cluster: '기술' },
  { keyword: '유모바일 프로모션 코드', volume: 2400, competition: 'low', competitionScore: 8, estimatedCvr: 9.1, estimatedCpc: 280, status: 'testing', cluster: '프로모션' },
];

// 클러스터 요약
export interface KeywordCluster {
  cluster: string;
  keywordCount: number;
  avgVolume: number;
  avgCompetition: number;
  avgCvr: number;
  color: string;
}

export const keywordClusters: KeywordCluster[] = [
  { cluster: '프로모션', keywordCount: 186, avgVolume: 4300, avgCompetition: 40, avgCvr: 7.9, color: '#EF4444' },
  { cluster: '데이터', keywordCount: 234, avgVolume: 5100, avgCompetition: 52, avgCvr: 3.8, color: '#3B82F6' },
  { cluster: '절약', keywordCount: 312, avgVolume: 6800, avgCompetition: 38, avgCvr: 2.1, color: '#2EE8A5' },
  { cluster: '직장인', keywordCount: 148, avgVolume: 3400, avgCompetition: 24, avgCvr: 4.2, color: '#A78BFA' },
  { cluster: '시니어', keywordCount: 92, avgVolume: 2200, avgCompetition: 15, avgCvr: 5.1, color: '#FFB020' },
  { cluster: '학생', keywordCount: 128, avgVolume: 3800, avgCompetition: 20, avgCvr: 3.5, color: '#06B6D4' },
  { cluster: '5G', keywordCount: 76, avgVolume: 4200, avgCompetition: 58, avgCvr: 3.2, color: '#E040FB' },
  { cluster: '무약정', keywordCount: 104, avgVolume: 3600, avgCompetition: 30, avgCvr: 4.8, color: '#F97316' },
];

// === 5. SA <-> DA 시너지 ===
export interface CrossChannelData {
  metric: string;
  saOnly: number;
  daOnly: number;
  saPlusDa: number;
  synergy: number;
  unit: string;
}

export const crossChannelSynergy: CrossChannelData[] = [
  { metric: 'CPA', saOnly: 19500, daOnly: 24800, saPlusDa: 16800, synergy: -13.8, unit: '원' },
  { metric: 'CVR', saOnly: 2.8, daOnly: 1.4, saPlusDa: 3.4, synergy: 21.4, unit: '%' },
  { metric: '가입수', saOnly: 3200, daOnly: 680, saPlusDa: 4210, synergy: 8.5, unit: '건' },
];

export const channelOverlap = {
  saReach: 68,         // SA 도달 커버리지 %
  daReach: 42,         // DA 도달 커버리지 %
  overlap: 18,         // SA+DA 중복 %
  daIncrementalReach: 24, // DA로 추가 도달 %
  saUnreachedByDa: 50,   // SA만 도달 %
};

// === 6. T&D 소재 운영 ===
export interface TdAsset {
  id: string;
  title: string;
  description: string;
  type: 'standard' | 'discount' | 'promo' | 'extension';
  ctr: number;
  cvr: number;
  impressions: number;
  status: 'active' | 'paused' | 'testing';
  lastUpdated: string;
}

export const tdAssets: TdAsset[] = [
  {
    id: 'td-001',
    title: '[월 9,900원] U+ 유모바일 | 데이터 11GB',
    description: 'LG U+ 품질 그대로, 요금은 절반! 번호이동 시 3개월 무료',
    type: 'discount',
    ctr: 8.4,
    cvr: 4.2,
    impressions: 182000,
    status: 'active',
    lastUpdated: '2026-03-28',
  },
  {
    id: 'td-002',
    title: 'U+ 유모바일 데이터무제한 | 월 25,900원',
    description: '5G 속도 제한 없는 무제한 요금제. 지금 가입하면 첫달 무료!',
    type: 'promo',
    ctr: 7.8,
    cvr: 3.8,
    impressions: 156000,
    status: 'active',
    lastUpdated: '2026-03-29',
  },
  {
    id: 'td-003',
    title: '알뜰폰 1위 유모바일 | 가입자 200만 돌파',
    description: 'LG U+ 직영 알뜰폰. 요금제 비교하고 최적 요금제 찾기',
    type: 'standard',
    ctr: 6.2,
    cvr: 2.9,
    impressions: 248000,
    status: 'active',
    lastUpdated: '2026-03-25',
  },
  {
    id: 'td-004',
    title: '[번호이동 특가] 유모바일 3개월 무료',
    description: '타 통신사에서 번호이동 시 3개월 요금 100% 환급. 위약금 지원',
    type: 'promo',
    ctr: 9.1,
    cvr: 5.6,
    impressions: 94000,
    status: 'testing',
    lastUpdated: '2026-03-30',
  },
  {
    id: 'td-005',
    title: 'U+ 유모바일 | 부모님 효도폰 요금제',
    description: '월 6,900원부터. 큰글씨 지원, 데이터 걱정 없는 시니어 요금제',
    type: 'standard',
    ctr: 5.8,
    cvr: 3.4,
    impressions: 72000,
    status: 'active',
    lastUpdated: '2026-03-27',
  },
  {
    id: 'td-006',
    title: '[eSIM 전용] 유모바일 듀얼넘버 요금제',
    description: '기존 번호 유지하면서 2번째 번호 추가. 월 4,900원부터',
    type: 'extension',
    ctr: 4.5,
    cvr: 2.1,
    impressions: 38000,
    status: 'testing',
    lastUpdated: '2026-03-31',
  },
];

// 확장소재 운영 현황
export interface ExtensionAsset {
  type: string;
  count: number;
  avgCtrLift: number;
  status: 'active' | 'planned';
}

export const extensionAssets: ExtensionAsset[] = [
  { type: '사이트링크', count: 12, avgCtrLift: 15.2, status: 'active' },
  { type: '콜아웃', count: 8, avgCtrLift: 8.4, status: 'active' },
  { type: '전화번호', count: 4, avgCtrLift: 6.1, status: 'active' },
  { type: '가격', count: 6, avgCtrLift: 22.8, status: 'active' },
  { type: '프로모션', count: 3, avgCtrLift: 18.5, status: 'active' },
  { type: '이미지', count: 5, avgCtrLift: 32.4, status: 'planned' },
];

// 경쟁사 T&D 모니터링
export interface CompetitorTd {
  competitor: string;
  mainTitle: string;
  emphasis: string;
  avgPosition: number;
  color: string;
}

export const competitorTds: CompetitorTd[] = [
  { competitor: '헬로모바일', mainTitle: '[월 5,900원~] 헬로모바일 알뜰요금제', emphasis: '최저가 강조', avgPosition: 2.1, color: '#EF4444' },
  { competitor: '리브엠', mainTitle: '리브엠 데이터 무제한 | 월 19,800원', emphasis: '무제한 강조', avgPosition: 2.8, color: '#F97316' },
  { competitor: '핀다이렉트', mainTitle: '핀다이렉트 알뜰폰 | 가입 즉시 할인', emphasis: '즉시 혜택', avgPosition: 3.2, color: '#A78BFA' },
  { competitor: '여유텔레콤', mainTitle: '여유텔레콤 시니어 전용 요금제', emphasis: '시니어 타겟', avgPosition: 4.5, color: '#06B6D4' },
];
