import type { Competitor } from '@/lib/types';

export const competitors: Competitor[] = [
  {
    name: '헬로모바일',
    saShare: 24.8,
    estimatedBudget: 420000000,
    creativeCount: 38,
    topKeywords: [
      { keyword: '알뜰폰 요금제', rank: 1, estimatedCpc: 1850 },
      { keyword: '헬로모바일 개통', rank: 1, estimatedCpc: 2100 },
      { keyword: '저렴한 통신사', rank: 2, estimatedCpc: 1650 },
      { keyword: '알뜰폰 추천', rank: 2, estimatedCpc: 1720 },
      { keyword: 'LTE 무제한', rank: 3, estimatedCpc: 1580 },
    ],
    weeklyTrend: [
      { week: 'W1', share: 22.1 },
      { week: 'W2', share: 22.8 },
      { week: 'W3', share: 23.5 },
      { week: 'W4', share: 23.2 },
      { week: 'W5', share: 24.0 },
      { week: 'W6', share: 24.5 },
      { week: 'W7', share: 24.1 },
      { week: 'W8', share: 24.8 },
    ],
  },
  {
    name: 'SK 7모바일',
    saShare: 19.5,
    estimatedBudget: 385000000,
    creativeCount: 42,
    topKeywords: [
      { keyword: 'SK 알뜰폰', rank: 1, estimatedCpc: 2200 },
      { keyword: '7모바일 개통', rank: 1, estimatedCpc: 1950 },
      { keyword: '알뜰폰 요금제', rank: 3, estimatedCpc: 1850 },
      { keyword: '데이터 무제한', rank: 2, estimatedCpc: 1780 },
      { keyword: '통신비 절약', rank: 4, estimatedCpc: 1420 },
    ],
    weeklyTrend: [
      { week: 'W1', share: 20.5 },
      { week: 'W2', share: 20.2 },
      { week: 'W3', share: 19.8 },
      { week: 'W4', share: 20.1 },
      { week: 'W5', share: 19.9 },
      { week: 'W6', share: 19.6 },
      { week: 'W7', share: 19.8 },
      { week: 'W8', share: 19.5 },
    ],
  },
  {
    name: 'KT 엠모바일',
    saShare: 18.2,
    estimatedBudget: 310000000,
    creativeCount: 31,
    topKeywords: [
      { keyword: 'KT 알뜰폰', rank: 1, estimatedCpc: 2050 },
      { keyword: '엠모바일 요금제', rank: 1, estimatedCpc: 1890 },
      { keyword: '알뜰폰 추천', rank: 4, estimatedCpc: 1720 },
      { keyword: '5G 알뜰폰', rank: 2, estimatedCpc: 2300 },
      { keyword: '저렴한 통신사', rank: 3, estimatedCpc: 1650 },
    ],
    weeklyTrend: [
      { week: 'W1', share: 17.2 },
      { week: 'W2', share: 17.5 },
      { week: 'W3', share: 18.0 },
      { week: 'W4', share: 17.8 },
      { week: 'W5', share: 18.2 },
      { week: 'W6', share: 18.5 },
      { week: 'W7', share: 18.3 },
      { week: 'W8', share: 18.2 },
    ],
  },
  {
    name: '리브엠',
    saShare: 11.4,
    estimatedBudget: 195000000,
    creativeCount: 22,
    topKeywords: [
      { keyword: '리브엠 가입', rank: 1, estimatedCpc: 1680 },
      { keyword: '리브엠 요금제', rank: 1, estimatedCpc: 1750 },
      { keyword: '알뜰폰 가입', rank: 5, estimatedCpc: 1550 },
      { keyword: '통신비 절약', rank: 6, estimatedCpc: 1420 },
      { keyword: '데이터 무제한', rank: 5, estimatedCpc: 1780 },
    ],
    weeklyTrend: [
      { week: 'W1', share: 10.8 },
      { week: 'W2', share: 11.0 },
      { week: 'W3', share: 11.2 },
      { week: 'W4', share: 11.5 },
      { week: 'W5', share: 11.3 },
      { week: 'W6', share: 11.6 },
      { week: 'W7', share: 11.4 },
      { week: 'W8', share: 11.4 },
    ],
  },
  {
    name: '프리티',
    saShare: 8.7,
    estimatedBudget: 148000000,
    creativeCount: 18,
    topKeywords: [
      { keyword: '프리티 요금제', rank: 1, estimatedCpc: 1420 },
      { keyword: '알뜰폰 비교', rank: 6, estimatedCpc: 1380 },
      { keyword: '저렴한 요금제', rank: 7, estimatedCpc: 1280 },
      { keyword: '유심 요금제', rank: 3, estimatedCpc: 1620 },
      { keyword: '알뜰폰 가입', rank: 7, estimatedCpc: 1550 },
    ],
    weeklyTrend: [
      { week: 'W1', share: 8.2 },
      { week: 'W2', share: 8.4 },
      { week: 'W3', share: 8.5 },
      { week: 'W4', share: 8.3 },
      { week: 'W5', share: 8.6 },
      { week: 'W6', share: 8.8 },
      { week: 'W7', share: 8.6 },
      { week: 'W8', share: 8.7 },
    ],
  },
];

// U+ 유모바일 자체 SA 점유율 트렌드
export const uPlusTrend = [
  { week: 'W1', share: 14.2 },
  { week: 'W2', share: 14.8 },
  { week: 'W3', share: 15.1 },
  { week: 'W4', share: 15.5 },
  { week: 'W5', share: 15.8 },
  { week: 'W6', share: 16.2 },
  { week: 'W7', share: 16.5 },
  { week: 'W8', share: 17.4 },
];

// 전체 경쟁사 주간 SA 점유율 (차트용)
export const marketShareTrend = uPlusTrend.map((u, i) => ({
  week: u.week,
  유모바일: u.share,
  헬로모바일: competitors[0].weeklyTrend[i].share,
  'SK 7모바일': competitors[1].weeklyTrend[i].share,
  'KT 엠모바일': competitors[2].weeklyTrend[i].share,
  리브엠: competitors[3].weeklyTrend[i].share,
  프리티: competitors[4].weeklyTrend[i].share,
}));

// 키워드 포지션 테이블 데이터
export const keywordPositions = [
  { keyword: '알뜰폰 요금제', 유모바일: 2, 헬로모바일: 1, 'SK 7모바일': 3, 'KT 엠모바일': 4 },
  { keyword: '알뜰폰 추천', 유모바일: 1, 헬로모바일: 2, 'SK 7모바일': 5, 'KT 엠모바일': 4 },
  { keyword: '저렴한 통신사', 유모바일: 2, 헬로모바일: 2, 'SK 7모바일': 4, 'KT 엠모바일': 3 },
  { keyword: '5G 알뜰폰', 유모바일: 1, 헬로모바일: 4, 'SK 7모바일': 3, 'KT 엠모바일': 2 },
  { keyword: '데이터 무제한', 유모바일: 3, 헬로모바일: 5, 'SK 7모바일': 2, 'KT 엠모바일': 4 },
  { keyword: '통신비 절약', 유모바일: 1, 헬로모바일: 3, 'SK 7모바일': 4, 'KT 엠모바일': 5 },
  { keyword: 'LTE 무제한', 유모바일: 2, 헬로모바일: 3, 'SK 7모바일': 4, 'KT 엠모바일': 5 },
  { keyword: '유심 요금제', 유모바일: 1, 헬로모바일: 3, 'SK 7모바일': 4, 'KT 엠모바일': 5 },
];

// === NEW: 경쟁사 크리에이티브 모니터링 ===
export interface CompetitorCreative {
  id: string;
  competitor: string;
  type: 'image' | 'video' | 'carousel' | 'text';
  channel: 'SA' | 'DA' | 'SNS';
  headline: string;
  appealPoint: string; // 소구 포인트
  status: 'new' | 'active' | 'paused' | 'stopped';
  firstSeen: string;
  lastSeen: string;
  estimatedImpressions: number;
  winningPoint: string | null; // 하이재킹 가능 포인트
}

export const competitorCreatives: CompetitorCreative[] = [
  {
    id: 'CC001',
    competitor: '헬로모바일',
    type: 'image',
    channel: 'DA',
    headline: '첫 달 무료! 5G 데이터 무제한',
    appealPoint: '가격 혜택',
    status: 'new',
    firstSeen: '2026-03-28',
    lastSeen: '2026-03-31',
    estimatedImpressions: 2400000,
    winningPoint: '첫 달 무료 프로모션 — 유모바일 동등/우위 혜택으로 카운터 가능',
  },
  {
    id: 'CC002',
    competitor: 'SK 7모바일',
    type: 'video',
    channel: 'SNS',
    headline: 'T우주 포인트로 통신비 할인',
    appealPoint: '포인트 제휴',
    status: 'active',
    firstSeen: '2026-03-15',
    lastSeen: '2026-03-31',
    estimatedImpressions: 3800000,
    winningPoint: '포인트 제휴 대비 "직접 할인"이 더 명확한 가치 — 가격 직관성 강조',
  },
  {
    id: 'CC003',
    competitor: 'KT 엠모바일',
    type: 'text',
    channel: 'SA',
    headline: 'KT 품질 그대로, 요금은 반값',
    appealPoint: '네트워크 품질',
    status: 'active',
    firstSeen: '2026-03-01',
    lastSeen: '2026-03-31',
    estimatedImpressions: 1600000,
    winningPoint: 'LG U+ 5G 커버리지/속도 우위 데이터로 대응 가능',
  },
  {
    id: 'CC004',
    competitor: '헬로모바일',
    type: 'carousel',
    channel: 'DA',
    headline: '가족 결합 최대 50% 할인',
    appealPoint: '가족 결합',
    status: 'active',
    firstSeen: '2026-03-10',
    lastSeen: '2026-03-31',
    estimatedImpressions: 1900000,
    winningPoint: '유모바일 가족 결합 상품 부재 — 신규 상품 기획 검토 필요',
  },
  {
    id: 'CC005',
    competitor: 'SK 7모바일',
    type: 'image',
    channel: 'DA',
    headline: '데이터 쉐어링 무료 제공',
    appealPoint: '데이터 혜택',
    status: 'stopped',
    firstSeen: '2026-02-15',
    lastSeen: '2026-03-20',
    estimatedImpressions: 850000,
    winningPoint: null,
  },
  {
    id: 'CC006',
    competitor: '리브엠',
    type: 'text',
    channel: 'SA',
    headline: '월 9,900원 LTE 무제한',
    appealPoint: '초저가',
    status: 'new',
    firstSeen: '2026-03-29',
    lastSeen: '2026-03-31',
    estimatedImpressions: 920000,
    winningPoint: '초저가 세그먼트 — 유모바일 LTE 엔트리 요금제로 대응',
  },
];

// === NEW: 경쟁사 소구 포인트 비교 ===
export interface AppealComparison {
  category: string; // 가격, 혜택, 네트워크 품질, 데이터, 부가서비스
  유모바일: number;  // 소구 강도 1-10
  헬로모바일: number;
  'SK 7모바일': number;
  'KT 엠모바일': number;
  리브엠: number;
}

export const appealComparison: AppealComparison[] = [
  { category: '가격 경쟁력', 유모바일: 8, 헬로모바일: 9, 'SK 7모바일': 6, 'KT 엠모바일': 7, 리브엠: 9 },
  { category: '네트워크 품질', 유모바일: 9, 헬로모바일: 7, 'SK 7모바일': 8, 'KT 엠모바일': 8, 리브엠: 5 },
  { category: '데이터 혜택', 유모바일: 8, 헬로모바일: 8, 'SK 7모바일': 7, 'KT 엠모바일': 7, 리브엠: 6 },
  { category: '부가 서비스', 유모바일: 6, 헬로모바일: 7, 'SK 7모바일': 9, 'KT 엠모바일': 7, 리브엠: 4 },
  { category: '프로모션 혜택', 유모바일: 7, 헬로모바일: 9, 'SK 7모바일': 7, 'KT 엠모바일': 6, 리브엠: 5 },
  { category: '브랜드 인지도', 유모바일: 6, 헬로모바일: 8, 'SK 7모바일': 9, 'KT 엠모바일': 7, 리브엠: 5 },
];

// === NEW: DA/SA 전략 비교 ===
export interface ChannelStrategy {
  competitor: string;
  color: string;
  saShare: number;      // SA 추정 점유율 %
  daShare: number;      // DA 추정 점유율 %
  saBudget: number;     // SA 추정 월 예산
  daBudget: number;     // DA 추정 월 예산
  keywordOverlap: number; // 유모바일 대비 키워드 중복률 %
  topChannels: string[];  // 주력 매체
  creativeTrend: string;  // 소재 트렌드 한줄 요약
}

export const channelStrategies: ChannelStrategy[] = [
  {
    competitor: '헬로모바일',
    color: '#FF4757',
    saShare: 24.8,
    daShare: 28.3,
    saBudget: 420000000,
    daBudget: 380000000,
    keywordOverlap: 72,
    topChannels: ['네이버 SA', '카카오 모먼트', 'Meta DA'],
    creativeTrend: '가격 혜택 중심, 프로모션 주기 2주 단위 교체',
  },
  {
    competitor: 'SK 7모바일',
    color: '#FFB020',
    saShare: 19.5,
    daShare: 22.1,
    saBudget: 385000000,
    daBudget: 450000000,
    keywordOverlap: 58,
    topChannels: ['구글 SA', 'YouTube', 'Meta DA'],
    creativeTrend: 'T우주 포인트 연계, 영상 소재 비중 높음',
  },
  {
    competitor: 'KT 엠모바일',
    color: '#60A5FA',
    saShare: 18.2,
    daShare: 15.7,
    saBudget: 310000000,
    daBudget: 220000000,
    keywordOverlap: 65,
    topChannels: ['네이버 SA', 'GDN', '네이버 GFA'],
    creativeTrend: 'KT 네트워크 품질 강조, 보수적 소재 운영',
  },
  {
    competitor: '리브엠',
    color: '#2EE8A5',
    saShare: 11.4,
    daShare: 8.2,
    saBudget: 195000000,
    daBudget: 120000000,
    keywordOverlap: 41,
    topChannels: ['네이버 SA', '카카오 모먼트'],
    creativeTrend: '초저가 포지셔닝, 텍스트 기반 소재 위주',
  },
];

// === NEW: MVNO 시장 점유율 ===
export interface MarketShareData {
  quarter: string;
  유모바일: number;
  헬로모바일: number;
  'SK 7모바일': number;
  'KT 엠모바일': number;
  리브엠: number;
  기타: number;
}

export const mvnoMarketShare: MarketShareData[] = [
  { quarter: '24Q1', 유모바일: 8.2, 헬로모바일: 14.5, 'SK 7모바일': 12.8, 'KT 엠모바일': 11.2, 리브엠: 6.8, 기타: 46.5 },
  { quarter: '24Q2', 유모바일: 8.8, 헬로모바일: 14.8, 'SK 7모바일': 12.5, 'KT 엠모바일': 11.5, 리브엠: 7.0, 기타: 45.4 },
  { quarter: '24Q3', 유모바일: 9.5, 헬로모바일: 15.1, 'SK 7모바일': 12.3, 'KT 엠모바일': 11.8, 리브엠: 7.2, 기타: 44.1 },
  { quarter: '24Q4', 유모바일: 10.2, 헬로모바일: 15.4, 'SK 7모바일': 12.1, 'KT 엠모바일': 12.0, 리브엠: 7.1, 기타: 43.2 },
  { quarter: '25Q1', 유모바일: 11.0, 헬로모바일: 15.6, 'SK 7모바일': 11.8, 'KT 엠모바일': 12.2, 리브엠: 7.3, 기타: 42.1 },
  { quarter: '25Q2', 유모바일: 11.8, 헬로모바일: 15.9, 'SK 7모바일': 11.5, 'KT 엠모바일': 12.1, 리브엠: 7.4, 기타: 41.3 },
  { quarter: '25Q3', 유모바일: 12.5, 헬로모바일: 16.0, 'SK 7모바일': 11.3, 'KT 엠모바일': 12.3, 리브엠: 7.2, 기타: 40.7 },
  { quarter: '25Q4', 유모바일: 13.1, 헬로모바일: 16.2, 'SK 7모바일': 11.1, 'KT 엠모바일': 12.4, 리브엠: 7.0, 기타: 40.2 },
];

// === NEW: MVNO 시장 전체 가입자 추이 ===
export interface MvnoGrowthData {
  quarter: string;
  totalSubscribers: number; // 만 명 단위
  growthRate: number; // 전기 대비 %
}

export const mvnoGrowth: MvnoGrowthData[] = [
  { quarter: '24Q1', totalSubscribers: 1820, growthRate: 3.2 },
  { quarter: '24Q2', totalSubscribers: 1885, growthRate: 3.6 },
  { quarter: '24Q3', totalSubscribers: 1952, growthRate: 3.6 },
  { quarter: '24Q4', totalSubscribers: 2018, growthRate: 3.4 },
  { quarter: '25Q1', totalSubscribers: 2095, growthRate: 3.8 },
  { quarter: '25Q2', totalSubscribers: 2178, growthRate: 4.0 },
  { quarter: '25Q3', totalSubscribers: 2265, growthRate: 4.0 },
  { quarter: '25Q4', totalSubscribers: 2348, growthRate: 3.7 },
];

// === NEW: 포지셔닝 맵 좌표 ===
export interface PositioningPoint {
  name: string;
  color: string;
  x: number; // 가격 경쟁력 (0-100, 높을수록 저렴)
  y: number; // 서비스 품질 (0-100, 높을수록 우수)
  size: number; // 시장 점유율 기반 크기
}

export const positioningMap: PositioningPoint[] = [
  { name: '유모바일', color: '#E040FB', x: 72, y: 78, size: 13.1 },
  { name: '헬로모바일', color: '#FF4757', x: 80, y: 62, size: 16.2 },
  { name: 'SK 7모바일', color: '#FFB020', x: 55, y: 75, size: 11.1 },
  { name: 'KT 엠모바일', color: '#60A5FA', x: 60, y: 72, size: 12.4 },
  { name: '리브엠', color: '#2EE8A5', x: 88, y: 48, size: 7.0 },
  { name: '프리티', color: '#A78BFA', x: 85, y: 42, size: 5.5 },
];
