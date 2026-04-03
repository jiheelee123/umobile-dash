import type { KpiData, DailyMetric, ChannelSummary } from '@/lib/types';

// Seeded PRNG for stable demo data
function mulberry32(a: number) {
  return function() {
    let t = a += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
const seededRandom = mulberry32(42);

// === KPI 데이터 ===
export const overviewKpis: KpiData[] = [
  {
    label: '총 세션',
    value: 1847293,
    format: 'number',
    trend: 12.3,
    trendLabel: '전월 대비',
    sparklineData: [120, 135, 128, 142, 155, 148, 162, 170, 165, 178, 185, 180, 192, 198],
    color: '#0077B6',
  },
  {
    label: '총 전환 (개통)',
    value: 4212,
    format: 'number',
    trend: 8.7,
    trendLabel: '전월 대비',
    sparklineData: [95, 102, 98, 110, 115, 108, 120, 125, 118, 130, 135, 128, 140, 142],
    color: '#7C3AED',
  },
  {
    label: 'ROAS',
    value: 342,
    format: 'percent',
    trend: 5.2,
    trendLabel: '전월 대비',
    sparklineData: [310, 325, 318, 335, 342, 330, 348, 355, 340, 360, 358, 350, 365, 342],
    color: '#10B981',
  },
  {
    label: 'CPA',
    value: 19551,
    format: 'currency',
    trend: -3.8,
    trendLabel: '전월 대비 (개선)',
    sparklineData: [23000, 22000, 21500, 20800, 20200, 20500, 19800, 19551, 20000, 19200, 19000, 19551, 18800, 19551],
    color: '#F59E0B',
  },
  {
    label: '전환율',
    value: 2.8,
    format: 'percent',
    trend: 0.4,
    trendLabel: '전월 대비',
    sparklineData: [2.1, 2.2, 2.3, 2.4, 2.5, 2.4, 2.6, 2.7, 2.5, 2.8, 2.7, 2.6, 2.9, 2.8],
    color: '#EF4444',
  },
];

// === 일간 추이 데이터 (30일) ===
function generateDailyData(): DailyMetric[] {
  const channels = ['naver_sa', 'google_sa', 'brand_search', 'pmax', 'toss', 'kakaopay', 'meta', 'gfa'] as const;
  const baseMetrics: Record<string, { imp: number; cpc: number; cvr: number; budget: number }> = {
    naver_sa: { imp: 45000, cpc: 560, cvr: 3.2, budget: 8100000 },
    google_sa: { imp: 32000, cpc: 711, cvr: 2.8, budget: 5800000 },
    brand_search: { imp: 18000, cpc: 117, cvr: 8.5, budget: 2100000 },
    pmax: { imp: 85000, cpc: 1500, cvr: 1.8, budget: 2100000 },
    toss: { imp: 130000, cpc: 229, cvr: 2.63, budget: 840000 },
    kakaopay: { imp: 95000, cpc: 575, cvr: 1.2, budget: 630000 },
    meta: { imp: 180000, cpc: 600, cvr: 0.8, budget: 840000 },
    gfa: { imp: 120000, cpc: 200, cvr: 0.6, budget: 840000 },
  };

  const data: DailyMetric[] = [];

  for (let d = 1; d <= 30; d++) {
    const date = `2026-03-${String(d).padStart(2, '0')}`;
    const dayOfWeek = new Date(2026, 2, d).getDay();
    const weekendFactor = (dayOfWeek === 0 || dayOfWeek === 6) ? 0.72 : 1;
    const trendFactor = 1 + (d / 30) * 0.08;

    for (const ch of channels) {
      const base = baseMetrics[ch];
      const noise = 0.85 + seededRandom() * 0.3;
      const impressions = Math.round(base.imp * weekendFactor * trendFactor * noise);
      const clicks = Math.round(impressions * (0.03 + seededRandom() * 0.04));
      const cost = Math.round(clicks * base.cpc * (0.9 + seededRandom() * 0.2));
      const conversions = Math.round(clicks * (base.cvr / 100) * (0.8 + seededRandom() * 0.4));
      const ctr = clicks / impressions * 100;
      const cpa = conversions > 0 ? cost / conversions : 0;
      const roas = conversions > 0 ? (conversions * 48000) / cost * 100 : 0;

      data.push({
        date, channel: ch as any,
        impressions, clicks, cost, conversions,
        cpc: Math.round(cost / clicks),
        ctr: Math.round(ctr * 100) / 100,
        cvr: conversions > 0 ? Math.round((conversions / clicks) * 10000) / 100 : 0,
        cpa: Math.round(cpa),
        roas: Math.round(roas),
      });
    }
  }
  return data;
}

export const dailyMetrics = generateDailyData();

// === 채널 요약 ===
export const channelSummaries: ChannelSummary[] = [
  { channel: 'naver_sa', label: '네이버 SA', impressions: 1350000, clicks: 67500, cost: 33750000, conversions: 2146, cpc: 560, ctr: 5.0, cvr: 3.2, cpa: 15725, roas: 305, trend: -2.1 },
  { channel: 'google_sa', label: '구글 SA', impressions: 960000, clicks: 43200, cost: 21600000, conversions: 1213, cpc: 711, ctr: 4.5, cvr: 2.8, cpa: 17808, roas: 269, trend: 5.3 },
  { channel: 'brand_search', label: '브랜드검색', impressions: 540000, clicks: 69120, cost: 8100000, conversions: 750, cpc: 117, ctr: 12.8, cvr: 8.5, cpa: 10800, roas: 444, trend: 3.8 },
  { channel: 'pmax', label: 'PMAX', impressions: 2550000, clicks: 30600, cost: 8400000, conversions: 360, cpc: 1500, ctr: 1.2, cvr: 1.8, cpa: 23370, roas: 206, trend: 12.4 },
  { channel: 'toss', label: '토스', impressions: 3900000, clicks: 7020, cost: 3360000, conversions: 384, cpc: 229, ctr: 0.18, cvr: 2.63, cpa: 8742, roas: 549, trend: 18.6 },
  { channel: 'kakaopay', label: '카카오페이', impressions: 2850000, clicks: 370, cost: 2520000, conversions: 53, cpc: 575, ctr: 0.013, cvr: 1.2, cpa: 47840, roas: 101, trend: -5.2 },
  { channel: 'meta', label: '메타', impressions: 5400000, clicks: 37800, cost: 3360000, conversions: 89, cpc: 600, ctr: 0.7, cvr: 0.8, cpa: 37570, roas: 127, trend: 15.7 },
  { channel: 'gfa', label: 'GFA', impressions: 3600000, clicks: 21600, cost: 3360000, conversions: 101, cpc: 200, ctr: 0.6, cvr: 0.6, cpa: 33235, roas: 144, trend: 22.4 },
];

// === 예산 비중 ===
export const budgetShare = [
  { name: '네이버 SA', value: 40.0, color: '#03C75A' },
  { name: '구글 SA', value: 25.0, color: '#4285F4' },
  { name: '브랜드검색', value: 10.0, color: '#00C73C' },
  { name: 'PMAX', value: 10.0, color: '#EA4335' },
  { name: '토스', value: 4.0, color: '#0064FF' },
  { name: '카카오페이', value: 3.0, color: '#FEE500' },
  { name: '메타', value: 4.0, color: '#0668E1' },
  { name: 'GFA', value: 4.0, color: '#1EC800' },
];

// === 일간 추이 집계 (차트용) ===
export function getDailyTotals() {
  const dateMap = new Map<string, { date: string; naver_sa: number; google_sa: number; brand_search: number; pmax: number; toss: number; kakaopay: number; meta: number; gfa: number; total: number }>();

  dailyMetrics.forEach(m => {
    if (!dateMap.has(m.date)) {
      dateMap.set(m.date, { date: m.date, naver_sa: 0, google_sa: 0, brand_search: 0, pmax: 0, toss: 0, kakaopay: 0, meta: 0, gfa: 0, total: 0 });
    }
    const entry = dateMap.get(m.date)!;
    const key = m.channel as keyof typeof entry;
    if (typeof entry[key] === 'number' && key !== 'total') {
      (entry as any)[key] += m.conversions;
    }
    entry.total += m.conversions;
  });

  return Array.from(dateMap.values()).sort((a, b) => a.date.localeCompare(b.date));
}

// ============================================================
// 확장 데이터: 예산별 시뮬레이션, 3-Layer 최적화, 유저 유형 등
// ============================================================

// === 매체별 벤치마크 데이터 (CPA 산출 근거) ===
export interface ChannelBenchmark {
  channel: string;
  color: string;
  type: 'SA' | 'DA' | 'Content';
  industryAvgCPA: number;        // 업종 평균 CPA
  madupCoefficient: number;      // 매드업 최적화 계수
  optimizedCPA: number;          // 최적화 적용 CPA
  cpm: number;                   // CPM (1,000 노출당 비용)
  ctr: number;                   // CTR %
  cpc: number;                   // CPC
  cvr: number;                   // CVR %
  dataSource: string;            // 데이터 출처
  note: string;                  // 산출 근거 설명
}

export const channelBenchmarks: ChannelBenchmark[] = [
  {
    channel: '네이버 SA',
    color: '#03C75A',
    type: 'SA',
    industryAvgCPA: 18500,
    madupCoefficient: 0.85,
    optimizedCPA: 15725,
    cpm: 2.8,
    ctr: 5.0,
    cpc: 560,
    cvr: 3.2,
    dataSource: '네이버 광고센터 2025 Q4 통신업종 리포트',
    note: '업종 평균 CPA 18,500원 x 매드업 입찰 최적화 계수 0.85 = 15,725원',
  },
  {
    channel: '구글 SA',
    color: '#4285F4',
    type: 'SA',
    industryAvgCPA: 21200,
    madupCoefficient: 0.84,
    optimizedCPA: 17808,
    cpm: 3.2,
    ctr: 4.5,
    cpc: 711,
    cvr: 2.8,
    dataSource: 'Google Ads Benchmark Report 2025 H2 (Telecom KR)',
    note: '업종 평균 CPA 21,200원 x 매드업 자동입찰 최적화 계수 0.84 = 17,808원',
  },
  {
    channel: '브랜드검색',
    color: '#00C73C',
    type: 'SA',
    industryAvgCPA: 12000,
    madupCoefficient: 0.90,
    optimizedCPA: 10800,
    cpm: 1.5,
    ctr: 12.8,
    cpc: 117,
    cvr: 8.5,
    dataSource: '네이버 브랜드검색 2025 통신업종 성과 보고서',
    note: '브랜드 키워드 특성상 높은 CTR·CVR, 업종 평균 CPA 12,000원 x 0.90 = 10,800원',
  },
  {
    channel: 'PMAX',
    color: '#EA4335',
    type: 'DA',
    industryAvgCPA: 28500,
    madupCoefficient: 0.82,
    optimizedCPA: 23370,
    cpm: 1.8,
    ctr: 1.2,
    cpc: 1500,
    cvr: 1.8,
    dataSource: 'Google Performance Max 2025 H2 KR Telecom Benchmark',
    note: '업종 평균 CPA 28,500원 x 매드업 피드·오디언스 최적화 계수 0.82 = 23,370원',
  },
  {
    channel: '토스',
    color: '#0064FF',
    type: 'DA',
    industryAvgCPA: 9400,
    madupCoefficient: 0.93,
    optimizedCPA: 8742,
    cpm: 0.403,
    ctr: 0.18,
    cpc: 229,
    cvr: 2.63,
    dataSource: '토스 애즈 2025 Q4 금융·통신 업종 벤치마크',
    note: 'CPM 403원, CPC 229원, CVR 2.63% 기준 CPA 8,707원. 매드업 타겟팅 최적화 0.93 적용',
  },
  {
    channel: '카카오페이',
    color: '#FEE500',
    type: 'DA',
    industryAvgCPA: 52000,
    madupCoefficient: 0.92,
    optimizedCPA: 47840,
    cpm: 0.075,
    ctr: 0.013,
    cpc: 575,
    cvr: 1.2,
    dataSource: '카카오비즈니스 2025 Q4 통신업종 성과 데이터',
    note: 'CPM 75원, CPC 575원, CVR 1.2% 기준 CPA 47,917원. 매드업 세그먼트 최적화 0.92 적용',
  },
  {
    channel: '메타',
    color: '#0668E1',
    type: 'DA',
    industryAvgCPA: 44200,
    madupCoefficient: 0.85,
    optimizedCPA: 37570,
    cpm: 4.2,
    ctr: 0.7,
    cpc: 600,
    cvr: 0.8,
    dataSource: 'Meta Business Suite 2025 Q4 한국 통신업종',
    note: '업종 평균 CPA 44,200원 x 매드업 크리에이티브·오디언스 최적화 계수 0.85 = 37,570원',
  },
  {
    channel: 'GFA',
    color: '#1EC800',
    type: 'DA',
    industryAvgCPA: 39100,
    madupCoefficient: 0.85,
    optimizedCPA: 33235,
    cpm: 1.2,
    ctr: 0.6,
    cpc: 200,
    cvr: 0.6,
    dataSource: '네이버 성과형 디스플레이 2025 Q4 통신업종',
    note: '업종 평균 CPA 39,100원 x 매드업 타겟팅 최적화 계수 0.85 = 33,235원',
  },
];

// === 예산별 시뮬레이션 시나리오 (SA 85% / DA 15% 기본 비율 from RFP) ===
export interface SimulationChannel {
  channel: string;
  color: string;
  type: 'SA' | 'DA';
  pct: number;
  amount: number;
  expectedCPA: number;
  expectedConversions: number;
  expectedCVR: number;
  cpaMethodology: string;
}

export interface BudgetScenario {
  budget: string;
  total: number;
  saRatio: number;
  daRatio: number;
  channels: SimulationChannel[];
  totalExpectedCPA: number;
  totalExpectedConversions: number;
  headerColor: string;
}

function buildScenario(
  budget: string,
  total: number,
  saRatio: number,
  daRatio: number,
  channelPcts: { channel: string; color: string; type: 'SA' | 'DA'; pct: number; cpa: number; cvr: number; methodology: string }[],
  headerColor: string,
): BudgetScenario {
  const channels: SimulationChannel[] = channelPcts.map(c => {
    const amount = Math.round(total * c.pct / 100);
    const expectedConversions = Math.round(amount / c.cpa);
    return {
      channel: c.channel,
      color: c.color,
      type: c.type,
      pct: c.pct,
      amount,
      expectedCPA: c.cpa,
      expectedConversions,
      expectedCVR: c.cvr,
      cpaMethodology: c.methodology,
    };
  });
  const totalCost = channels.reduce((s, c) => s + c.amount, 0);
  const totalConversions = channels.reduce((s, c) => s + c.expectedConversions, 0);
  return {
    budget,
    total,
    saRatio,
    daRatio,
    channels,
    totalExpectedCPA: totalConversions > 0 ? Math.round(totalCost / totalConversions) : 0,
    totalExpectedConversions: totalConversions,
    headerColor,
  };
}

export const budgetScenarios: BudgetScenario[] = [
  buildScenario('2.5억', 250000000, 85, 15, [
    { channel: '네이버 SA', color: '#03C75A', type: 'SA', pct: 40, cpa: 15725, cvr: 3.2, methodology: '업종 평균 CPA 18,500원 x 매드업 최적화 계수 0.85' },
    { channel: '구글 SA', color: '#4285F4', type: 'SA', pct: 25, cpa: 17808, cvr: 2.8, methodology: '업종 평균 CPA 21,200원 x 매드업 최적화 계수 0.84' },
    { channel: '브랜드검색', color: '#00C73C', type: 'SA', pct: 10, cpa: 10800, cvr: 8.5, methodology: '브랜드 키워드 업종 평균 CPA 12,000원 x 0.90' },
    { channel: 'PMAX', color: '#EA4335', type: 'SA', pct: 10, cpa: 23370, cvr: 1.8, methodology: '업종 평균 CPA 28,500원 x 매드업 최적화 계수 0.82' },
    { channel: '토스', color: '#0064FF', type: 'DA', pct: 4, cpa: 8742, cvr: 2.63, methodology: 'CPM 403원, CPC 229원, CVR 2.63% 기준' },
    { channel: '카카오페이', color: '#FEE500', type: 'DA', pct: 3, cpa: 47840, cvr: 1.2, methodology: 'CPM 75원, CPC 575원, CVR 1.2% 기준' },
    { channel: '메타', color: '#0668E1', type: 'DA', pct: 4, cpa: 37570, cvr: 0.8, methodology: '업종 평균 CPA 44,200원 x 매드업 최적화 계수 0.85' },
    { channel: 'GFA', color: '#1EC800', type: 'DA', pct: 4, cpa: 33235, cvr: 0.6, methodology: '업종 평균 CPA 39,100원 x 매드업 최적화 계수 0.85' },
  ], '#10B981'),
  buildScenario('2억', 200000000, 85, 15, [
    { channel: '네이버 SA', color: '#03C75A', type: 'SA', pct: 42, cpa: 15725, cvr: 3.2, methodology: '업종 평균 CPA 18,500원 x 매드업 최적화 계수 0.85' },
    { channel: '구글 SA', color: '#4285F4', type: 'SA', pct: 25, cpa: 17808, cvr: 2.8, methodology: '업종 평균 CPA 21,200원 x 매드업 최적화 계수 0.84' },
    { channel: '브랜드검색', color: '#00C73C', type: 'SA', pct: 8, cpa: 10800, cvr: 8.5, methodology: '브랜드 키워드 업종 평균 CPA 12,000원 x 0.90' },
    { channel: 'PMAX', color: '#EA4335', type: 'SA', pct: 10, cpa: 23370, cvr: 1.8, methodology: '업종 평균 CPA 28,500원 x 매드업 최적화 계수 0.82' },
    { channel: '토스', color: '#0064FF', type: 'DA', pct: 4, cpa: 8742, cvr: 2.63, methodology: 'CPM 403원, CPC 229원, CVR 2.63% 기준' },
    { channel: '카카오페이', color: '#FEE500', type: 'DA', pct: 3, cpa: 47840, cvr: 1.2, methodology: 'CPM 75원, CPC 575원, CVR 1.2% 기준' },
    { channel: '메타', color: '#0668E1', type: 'DA', pct: 4, cpa: 37570, cvr: 0.8, methodology: '업종 평균 CPA 44,200원 x 매드업 최적화 계수 0.85' },
    { channel: 'GFA', color: '#1EC800', type: 'DA', pct: 4, cpa: 33235, cvr: 0.6, methodology: '업종 평균 CPA 39,100원 x 매드업 최적화 계수 0.85' },
  ], '#3B82F6'),
  buildScenario('1.5억', 150000000, 85, 15, [
    { channel: '네이버 SA', color: '#03C75A', type: 'SA', pct: 43, cpa: 15725, cvr: 3.2, methodology: '업종 평균 CPA 18,500원 x 매드업 최적화 계수 0.85' },
    { channel: '구글 SA', color: '#4285F4', type: 'SA', pct: 24, cpa: 17808, cvr: 2.8, methodology: '업종 평균 CPA 21,200원 x 매드업 최적화 계수 0.84' },
    { channel: '브랜드검색', color: '#00C73C', type: 'SA', pct: 8, cpa: 10800, cvr: 8.5, methodology: '브랜드 키워드 업종 평균 CPA 12,000원 x 0.90' },
    { channel: 'PMAX', color: '#EA4335', type: 'SA', pct: 10, cpa: 23370, cvr: 1.8, methodology: '업종 평균 CPA 28,500원 x 매드업 최적화 계수 0.82' },
    { channel: '토스', color: '#0064FF', type: 'DA', pct: 4, cpa: 8742, cvr: 2.63, methodology: 'CPM 403원, CPC 229원, CVR 2.63% 기준' },
    { channel: '카카오페이', color: '#FEE500', type: 'DA', pct: 3, cpa: 47840, cvr: 1.2, methodology: 'CPM 75원, CPC 575원, CVR 1.2% 기준' },
    { channel: '메타', color: '#0668E1', type: 'DA', pct: 4, cpa: 37570, cvr: 0.8, methodology: '업종 평균 CPA 44,200원 x 매드업 최적화 계수 0.85' },
    { channel: 'GFA', color: '#1EC800', type: 'DA', pct: 4, cpa: 33235, cvr: 0.6, methodology: '업종 평균 CPA 39,100원 x 매드업 최적화 계수 0.85' },
  ], '#F59E0B'),
];

// === 3-Layer 최적화 모델 ===
export interface OptimizationLayer {
  layer: number;
  name: string;
  description: string;
  impact: string;
  impactValue: number;
  details: string[];
  color: string;
  icon: string;
}

export const optimizationLayers: OptimizationLayer[] = [
  {
    layer: 1,
    name: '매체 포트폴리오 최적화',
    description: '매체별 성과 데이터 기반 최적 매체 조합 도출',
    impact: 'CPA -12%',
    impactValue: -12,
    details: [
      '8개 매체 실시간 성과 모니터링',
      'AI 기반 매체 효율성 스코어링',
      '저효율 매체 자동 예산 축소',
      '신규 매체(토스/카카오페이) 테스트 자동화',
    ],
    color: '#3B82F6',
    icon: '📊',
  },
  {
    layer: 2,
    name: '예산 배분 효율화',
    description: 'SA/DA 비중 동적 조정으로 전체 효율 극대화',
    impact: 'CPA -8%',
    impactValue: -8,
    details: [
      'SA 85% / DA 15% 기본 비율 준수',
      '요일·시간대별 SA 입찰가 자동 조정',
      'DA 리타겟팅 세그먼트 자동 확장/축소',
      '성과 기반 실시간 예산 재배분 (15분 주기)',
    ],
    color: '#E040FB',
    icon: '⚡',
  },
  {
    layer: 3,
    name: '크로스채널 시너지',
    description: 'SA ↔ DA ↔ 콘텐츠 연계로 간접 전환 극대화',
    impact: 'CPA -5%',
    impactValue: -5,
    details: [
      'SA 검색어 → DA 리타겟팅 자동 연계',
      'DA 노출 → SA 브랜드 검색 상승 효과 측정',
      '콘텐츠 조회 → 검색 전환 경로 트래킹',
      '크로스채널 어트리뷰션 통합 리포팅',
    ],
    color: '#2EE8A5',
    icon: '🔄',
  },
];

// === Growth Impact Factors (외부 요인) ===
export interface GrowthImpactFactor {
  id: string;
  label: string;
  category: '프로모션' | '시즌' | '외부환경';
  description: string;
  cpaImpact: number;       // CPA 변동률 (음수 = 개선)
  convImpact: number;      // 전환수 변동률 (양수 = 증가)
  color: string;
  icon: string;
}

export const growthImpactFactors: GrowthImpactFactor[] = [
  {
    id: 'promo_first_month',
    label: '첫 달 무료 프로모션',
    category: '프로모션',
    description: '신규 가입 시 첫 달 요금 무료 혜택 적용',
    cpaImpact: -18,
    convImpact: 22,
    color: '#3B82F6',
    icon: '🎁',
  },
  {
    id: 'promo_usim_free',
    label: '유심비 무료 이벤트',
    category: '프로모션',
    description: '유심 배송비 포함 전액 무료 프로모션',
    cpaImpact: -8,
    convImpact: 12,
    color: '#8B5CF6',
    icon: '📦',
  },
  {
    id: 'season_family',
    label: '가정의달 시즌',
    category: '시즌',
    description: '5월 가정의달 가족결합 프로모션 연계',
    cpaImpact: -15,
    convImpact: 18,
    color: '#EC4899',
    icon: '👨‍👩‍👧‍👦',
  },
  {
    id: 'season_back_to_school',
    label: '신학기 시즌',
    category: '시즌',
    description: '3월 신학기 학생 요금제 프로모션',
    cpaImpact: -10,
    convImpact: 14,
    color: '#F59E0B',
    icon: '🎒',
  },
  {
    id: 'external_competitor_promo',
    label: '경쟁사 대규모 프로모션',
    category: '외부환경',
    description: '헬로모바일 등 경쟁사 공격적 프로모션 시 방어 효과 감소',
    cpaImpact: 12,
    convImpact: -8,
    color: '#EF4444',
    icon: '⚔️',
  },
  {
    id: 'external_5g_expansion',
    label: '5G 커버리지 확대',
    category: '외부환경',
    description: 'U+ 5G 네트워크 확대에 따른 알뜰폰 관심 증가',
    cpaImpact: -6,
    convImpact: 10,
    color: '#10B981',
    icon: '📡',
  },
];

// === 유저 유형별 성과 데이터 ===
export interface UserTypeMetric {
  type: string;
  label: string;
  description: string;
  sharePercent: number;
  monthlyConversions: number;
  avgCPA: number;
  avgCVR: number;
  avgARPU: number;
  retentionRate: number;
  color: string;
  channels: string[];
}

export const userTypeMetrics: UserTypeMetric[] = [
  {
    type: 'A',
    label: '알뜰폰 → 알뜰폰',
    description: '타 알뜰폰(MVNO)에서 U+ 유모바일로 전환',
    sharePercent: 45,
    monthlyConversions: 1895,
    avgCPA: 14200,
    avgCVR: 3.8,
    avgARPU: 22500,
    retentionRate: 78,
    color: '#3B82F6',
    channels: ['네이버 SA', '구글 SA', '토스'],
  },
  {
    type: 'B',
    label: '3사 → 알뜰폰',
    description: 'SKT/KT/LGU+ 에서 U+ 유모바일로 전환',
    sharePercent: 35,
    monthlyConversions: 1474,
    avgCPA: 21800,
    avgCVR: 2.1,
    avgARPU: 31200,
    retentionRate: 85,
    color: '#E040FB',
    channels: ['브랜드검색', 'PMAX', '메타'],
  },
  {
    type: 'C',
    label: 'U+ → 유모바일',
    description: 'LG U+ 본브랜드에서 유모바일로 전환',
    sharePercent: 20,
    monthlyConversions: 843,
    avgCPA: 8900,
    avgCVR: 5.2,
    avgARPU: 18900,
    retentionRate: 92,
    color: '#2EE8A5',
    channels: ['카카오페이', 'GFA', '브랜드검색'],
  },
];

// === SA 비중 경고 임계치 설정 ===
export interface SAThresholdConfig {
  defaultThreshold: number;     // 기본 임계치 (%)
  min: number;
  max: number;
  step: number;
  currentSARatio: number;       // 현재 SA 비중
  levels: { threshold: number; severity: 'good' | 'warn' | 'crit'; label: string }[];
}

export const saThresholdConfig: SAThresholdConfig = {
  defaultThreshold: 85,
  min: 50,
  max: 100,
  step: 5,
  currentSARatio: 67.2,
  levels: [
    { threshold: 60, severity: 'good', label: '균형 잡힌 매체 포트폴리오' },
    { threshold: 75, severity: 'warn', label: 'SA 비중 주의' },
    { threshold: 90, severity: 'crit', label: 'SA 과집중 경고' },
  ],
};
