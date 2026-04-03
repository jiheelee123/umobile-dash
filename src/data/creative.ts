import type { KpiData, CreativeAsset } from '@/lib/types';

function mulberry32(a: number) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const seededRandom = mulberry32(123);

export const creativeKpis: KpiData[] = [
  {
    label: '운영 소재 수',
    value: 48,
    format: 'number',
    trend: 14.3,
    trendLabel: '전월 대비 신규 6개',
    sparklineData: [32, 35, 36, 38, 40, 44, 48],
    color: '#E040FB',
  },
  {
    label: '평균 CTR',
    value: 3,
    format: 'percent',
    trend: 5.8,
    trendLabel: '업종 평균 대비 +0.8%p',
    sparklineData: [2, 2, 3, 3, 3, 3, 3],
    color: '#3B82F6',
  },
  {
    label: '베스트 CTR',
    value: 6,
    format: 'percent',
    trend: 11.2,
    trendLabel: '메타 이미지 A 기록',
    sparklineData: [4, 5, 5, 5, 6, 6, 6],
    color: '#10B981',
  },
  {
    label: '평균 피로도',
    value: 42,
    format: 'percent',
    trend: -8.4,
    trendLabel: '소재 교체 후 개선',
    sparklineData: [58, 56, 52, 49, 47, 44, 42],
    color: '#FFB020',
  },
];

function generateDailyCtr(
  baseCtr: number,
  days = 14,
  decayFactor = 0
): { date: string; ctr: number }[] {
  const result = [];
  const baseDate = new Date('2026-03-15');
  for (let i = 0; i < days; i++) {
    const d = new Date(baseDate);
    d.setDate(d.getDate() + i);
    const decay = decayFactor * i;
    const noise = (seededRandom() - 0.5) * 0.4;
    const ctr = Math.max(0.5, baseCtr - decay + noise);
    result.push({
      date: d.toISOString().slice(0, 10),
      ctr: Math.round(ctr * 100) / 100,
    });
  }
  return result;
}

export const creativeAssets: CreativeAsset[] = [
  {
    creativeId: 'c001',
    name: '5G 가성비 요금제 - 메타 이미지 A',
    type: 'image',
    channel: 'meta_da',
    thumbnailColor: '#E040FB',
    launchDate: '2026-03-01',
    impressions: 1284000,
    clicks: 80604,
    ctr: 6.28,
    conversions: 2418,
    fatigueIndex: 22,
    dailyCtr: generateDailyCtr(6.8, 14, 0.04),
  },
  {
    creativeId: 'c002',
    name: '번호이동 혜택 강조 - 네이버 배너 B',
    type: 'image',
    channel: 'naver_gfa',
    thumbnailColor: '#03C75A',
    launchDate: '2026-03-03',
    impressions: 965000,
    clicks: 52000,
    ctr: 5.39,
    conversions: 1872,
    fatigueIndex: 31,
    dailyCtr: generateDailyCtr(5.8, 14, 0.03),
  },
  {
    creativeId: 'c003',
    name: '유모바일 브랜드 영상 15s',
    type: 'video',
    channel: 'youtube',
    thumbnailColor: '#FF0000',
    launchDate: '2026-02-20',
    impressions: 2340000,
    clicks: 82000,
    ctr: 3.5,
    conversions: 1640,
    fatigueIndex: 68,
    dailyCtr: generateDailyCtr(4.2, 14, 0.06),
  },
  {
    creativeId: 'c004',
    name: '데이터 무제한 캐러셀 광고',
    type: 'carousel',
    channel: 'meta_da',
    thumbnailColor: '#0668E1',
    launchDate: '2026-03-08',
    impressions: 742000,
    clicks: 34000,
    ctr: 4.58,
    conversions: 1020,
    fatigueIndex: 19,
    dailyCtr: generateDailyCtr(4.7, 14, 0.01),
  },
  {
    creativeId: 'c005',
    name: '알뜰폰 가성비 SA 확장',
    type: 'image',
    channel: 'naver_sa',
    thumbnailColor: '#1EC800',
    launchDate: '2026-02-15',
    impressions: 3810000,
    clicks: 148000,
    ctr: 3.88,
    conversions: 3220,
    fatigueIndex: 74,
    dailyCtr: generateDailyCtr(4.5, 14, 0.05),
  },
  {
    creativeId: 'c006',
    name: '5G 요금제 구글 배너',
    type: 'image',
    channel: 'google_sa',
    thumbnailColor: '#4285F4',
    launchDate: '2026-03-05',
    impressions: 1120000,
    clicks: 42000,
    ctr: 3.75,
    conversions: 980,
    fatigueIndex: 28,
    dailyCtr: generateDailyCtr(3.9, 14, 0.01),
  },
  {
    creativeId: 'c007',
    name: '번호이동 이벤트 카카오 메시지',
    type: 'image',
    channel: 'kakao',
    thumbnailColor: '#FEE500',
    launchDate: '2026-03-10',
    impressions: 560000,
    clicks: 21000,
    ctr: 3.75,
    conversions: 840,
    fatigueIndex: 15,
    dailyCtr: generateDailyCtr(3.8, 14, 0.0),
  },
  {
    creativeId: 'c008',
    name: '유모바일 리뷰 앰배서더 릴스',
    type: 'video',
    channel: 'meta_da',
    thumbnailColor: '#EC4899',
    launchDate: '2026-02-28',
    impressions: 1890000,
    clicks: 65000,
    ctr: 3.44,
    conversions: 1300,
    fatigueIndex: 55,
    dailyCtr: generateDailyCtr(4.0, 14, 0.04),
  },
  {
    creativeId: 'c009',
    name: 'LTE 요금제 비교 인포그래픽',
    type: 'image',
    channel: 'naver_gfa',
    thumbnailColor: '#06B6D4',
    launchDate: '2026-02-10',
    impressions: 2100000,
    clicks: 52000,
    ctr: 2.48,
    conversions: 780,
    fatigueIndex: 82,
    dailyCtr: generateDailyCtr(3.2, 14, 0.07),
  },
  {
    creativeId: 'c010',
    name: '유튜브 스킵형 30s 브랜드',
    type: 'video',
    channel: 'youtube',
    thumbnailColor: '#F59E0B',
    launchDate: '2026-01-25',
    impressions: 4200000,
    clicks: 94000,
    ctr: 2.24,
    conversions: 1120,
    fatigueIndex: 91,
    dailyCtr: generateDailyCtr(3.5, 14, 0.09),
  },
  {
    creativeId: 'c011',
    name: '신규 가입 혜택 GDN 리타겟',
    type: 'image',
    channel: 'gdn_rt',
    thumbnailColor: '#34A853',
    launchDate: '2026-03-12',
    impressions: 430000,
    clicks: 18000,
    ctr: 4.19,
    conversions: 720,
    fatigueIndex: 12,
    dailyCtr: generateDailyCtr(4.3, 14, 0.01),
  },
  {
    creativeId: 'c012',
    name: '5G 데이터 요금제 캐러셀 B',
    type: 'carousel',
    channel: 'meta_da',
    thumbnailColor: '#A78BFA',
    launchDate: '2026-03-14',
    impressions: 320000,
    clicks: 14000,
    ctr: 4.38,
    conversions: 560,
    fatigueIndex: 8,
    dailyCtr: generateDailyCtr(4.4, 14, 0.0),
  },
];

export const FATIGUE_THRESHOLD = 60;
export const FATIGUE_CRITICAL = 80;

export function getFatigueStatus(index: number): {
  label: string;
  color: string;
  bg: string;
} {
  if (index >= FATIGUE_CRITICAL)
    return { label: '교체 필요', color: '#FF4757', bg: 'rgba(255,71,87,0.15)' };
  if (index >= FATIGUE_THRESHOLD)
    return { label: '주의', color: '#FFB020', bg: 'rgba(255,176,32,0.15)' };
  return { label: '양호', color: '#2EE8A5', bg: 'rgba(46,232,165,0.15)' };
}

// === Competitor Creative Monitoring (NEW) ===
export interface CompetitorCreative {
  competitor: string;
  color: string;
  totalCreatives: number;
  newThisWeek: number;
  stoppedThisWeek: number;
  avgLifespan: number; // days
  topFormats: { format: string; pct: number }[];
  winningPoints: string[];
  hijackOpportunity: string;
}

export const competitorCreatives: CompetitorCreative[] = [
  {
    competitor: '리브모바일',
    color: '#FF6B6B',
    totalCreatives: 42,
    newThisWeek: 8,
    stoppedThisWeek: 5,
    avgLifespan: 18,
    topFormats: [
      { format: '이미지', pct: 55 },
      { format: '영상 15s', pct: 30 },
      { format: '캐러셀', pct: 15 },
    ],
    winningPoints: ['최저가 가격 소구', '데이터 무제한 강조', '번호이동 캐시백'],
    hijackOpportunity: '"최저가" 키워드 대응 → 네트워크 품질+가격 복합 소구',
  },
  {
    competitor: '헬로모바일',
    color: '#4ECDC4',
    totalCreatives: 38,
    newThisWeek: 6,
    stoppedThisWeek: 3,
    avgLifespan: 22,
    topFormats: [
      { format: '이미지', pct: 45 },
      { format: '영상 30s', pct: 35 },
      { format: '캐러셀', pct: 20 },
    ],
    winningPoints: ['CJ 제휴 혜택', '가족 결합 할인', '시니어 특화 요금제'],
    hijackOpportunity: '"제휴 혜택" → 다이소/올영 제휴로 차별화 대응',
  },
  {
    competitor: '핀다이렉트',
    color: '#45B7D1',
    totalCreatives: 28,
    newThisWeek: 4,
    stoppedThisWeek: 7,
    avgLifespan: 14,
    topFormats: [
      { format: '이미지', pct: 60 },
      { format: '영상 15s', pct: 25 },
      { format: 'GIF', pct: 15 },
    ],
    winningPoints: ['가입 즉시 혜택', '무약정 강조', 'MZ 타겟 디자인'],
    hijackOpportunity: '"무약정" → U+ 네트워크 안정성 + 무약정 양면 소구',
  },
];

// === Fatigue Lifecycle Model (NEW) ===
export interface FatigueLifecycle {
  phase: string;
  dayRange: string;
  ctrRange: string;
  color: string;
  action: string;
  description: string;
}

export const fatigueLifecycle: FatigueLifecycle[] = [
  {
    phase: '도입기',
    dayRange: 'D+0 ~ D+3',
    ctrRange: '최고 CTR 달성',
    color: '#2EE8A5',
    action: '성과 모니터링',
    description: '신규 소재 최초 노출. 신선도 효과로 최고 CTR 기록. 위닝 여부 판단 기준 설정.',
  },
  {
    phase: '성장기',
    dayRange: 'D+4 ~ D+10',
    ctrRange: 'CTR 90~100%',
    color: '#3B82F6',
    action: '스케일업',
    description: '안정적 성과 유지 구간. 예산 확대 및 타겟 확장 적기. 변형 소재 테스트 시작.',
  },
  {
    phase: '안정기',
    dayRange: 'D+11 ~ D+21',
    ctrRange: 'CTR 70~90%',
    color: '#FFB020',
    action: '변형 준비',
    description: '피로도 점진 상승. CTR 하락 시그널 감지 시 교체 소재 제작 착수.',
  },
  {
    phase: '쇠퇴기',
    dayRange: 'D+22 ~ D+30',
    ctrRange: 'CTR 50~70%',
    color: '#F97316',
    action: '소재 교체',
    description: '명확한 CTR 하락. 이 구간에서 신규 소재 교체 실행. 기존 소재 OFF.',
  },
  {
    phase: '사망기',
    dayRange: 'D+30 이상',
    ctrRange: 'CTR 50% 미만',
    color: '#FF4757',
    action: '즉시 중단',
    description: '소재 효율 소멸. 예산 낭비 구간. 즉시 OFF 및 아카이브 처리.',
  },
];

// === Winning Creative Framework (NEW) ===
export interface WinningFramework {
  phase: string;
  label: string;
  color: string;
  icon: string;
  duration: string;
  conventionalDuration: string;
  steps: string[];
}

export const winningFramework: WinningFramework[] = [
  {
    phase: 'Plan',
    label: '소재 기획',
    color: '#A78BFA',
    icon: 'P',
    duration: '2일',
    conventionalDuration: '7일',
    steps: [
      '경쟁사 모니터링 인사이트 기반 방향 설정',
      '위닝 레이블 기반 소재 유형 선정',
      '매도비 AI 자동 브리프 생성',
    ],
  },
  {
    phase: 'Do',
    label: '소재 제작',
    color: '#3B82F6',
    icon: 'D',
    duration: '3일',
    conventionalDuration: '10일',
    steps: [
      '매도비 AI 영상/이미지 자동 생성',
      'Xpert 솔루션 베리에이션 자동 생산',
      'A/B/C 소재 세트 동시 제작',
    ],
  },
  {
    phase: 'See',
    label: '성과 검증',
    color: '#2EE8A5',
    icon: 'S',
    duration: '2일',
    conventionalDuration: '5일',
    steps: [
      'D+3 위닝 소재 자동 판별',
      '피로도 예측 모델 기반 수명 산출',
      '다음 사이클 자동 피드백 반영',
    ],
  },
];

// === Creative Label Performance Matrix (NEW) ===
export interface CreativeLabel {
  label: string;
  color: string;
  count: number;
  avgCtr: number;
  avgConversions: number;
  avgLifespan: number;
  winRate: number;
  examples: string[];
}

export const creativeLabels: CreativeLabel[] = [
  {
    label: '가격 소구',
    color: '#FFB020',
    count: 14,
    avgCtr: 4.82,
    avgConversions: 1840,
    avgLifespan: 18,
    winRate: 72,
    examples: ['월 2만원대', '연간 60만원 절약', '최저가 도전'],
  },
  {
    label: '혜택 강조',
    color: '#E040FB',
    count: 11,
    avgCtr: 4.21,
    avgConversions: 1520,
    avgLifespan: 21,
    winRate: 64,
    examples: ['다이소 혜택', '올영 포인트', '번호이동 캐시백'],
  },
  {
    label: '품질 보증',
    color: '#3B82F6',
    count: 9,
    avgCtr: 3.65,
    avgConversions: 1280,
    avgLifespan: 25,
    winRate: 56,
    examples: ['U+ 동일 네트워크', '5G 속도 보장', '끊김 없는 통화'],
  },
  {
    label: '사회적 증거',
    color: '#2EE8A5',
    count: 8,
    avgCtr: 3.94,
    avgConversions: 1160,
    avgLifespan: 16,
    winRate: 50,
    examples: ['가입자 10만 돌파', '만족도 95%', '실사용 후기'],
  },
  {
    label: '긴급성/한정',
    color: '#FF4757',
    count: 6,
    avgCtr: 5.12,
    avgConversions: 2100,
    avgLifespan: 12,
    winRate: 83,
    examples: ['이번달만 특가', '선착순 1000명', '48시간 한정'],
  },
];

// === Infinite Creative Production Pipeline (NEW) ===
export interface ProductionPipeline {
  stage: string;
  tool: string;
  color: string;
  description: string;
  outputPerDay: number;
  automationRate: number;
}

export const productionPipeline: ProductionPipeline[] = [
  {
    stage: '인사이트 수집',
    tool: 'Xpert Monitor',
    color: '#A78BFA',
    description: '경쟁사 소재 + 위닝 레이블 자동 분석',
    outputPerDay: 50,
    automationRate: 95,
  },
  {
    stage: '브리프 생성',
    tool: '매도비 AI',
    color: '#3B82F6',
    description: '위닝 포인트 기반 소재 기획안 자동 작성',
    outputPerDay: 30,
    automationRate: 90,
  },
  {
    stage: '소재 생산',
    tool: '매도비 + Xpert',
    color: '#E040FB',
    description: 'AI 영상/이미지 생성 + 베리에이션 자동 확장',
    outputPerDay: 20,
    automationRate: 85,
  },
  {
    stage: '품질 검수',
    tool: 'QA Agent',
    color: '#FFB020',
    description: '브랜드 가이드라인 준수 + 성과 예측 스코어링',
    outputPerDay: 20,
    automationRate: 70,
  },
  {
    stage: '배포/최적화',
    tool: 'Xpert Optimizer',
    color: '#2EE8A5',
    description: '채널별 자동 배포 + 실시간 성과 기반 예산 최적화',
    outputPerDay: 20,
    automationRate: 92,
  },
];

// === Creative Type Performance Summary (NEW) ===
export interface CreativeTypePerf {
  type: string;
  label: string;
  color: string;
  count: number;
  avgCtr: number;
  avgConversions: number;
  avgCpa: number;
  bestChannel: string;
}

export const creativeTypePerf: CreativeTypePerf[] = [
  {
    type: 'image',
    label: '이미지',
    color: '#3B82F6',
    count: 24,
    avgCtr: 4.12,
    avgConversions: 1480,
    avgCpa: 14200,
    bestChannel: '메타 DA',
  },
  {
    type: 'video',
    label: '영상',
    color: '#FF4757',
    count: 14,
    avgCtr: 3.28,
    avgConversions: 1340,
    avgCpa: 18500,
    bestChannel: '유튜브',
  },
  {
    type: 'carousel',
    label: '캐러셀',
    color: '#E040FB',
    count: 10,
    avgCtr: 4.48,
    avgConversions: 790,
    avgCpa: 12800,
    bestChannel: '메타 DA',
  },
];
