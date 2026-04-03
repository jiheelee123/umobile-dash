import type { AttributionLayer, ContentContribution } from '@/lib/types';

// === 3-Layer Attribution Model (Enhanced with detailed specs) ===
export const attributionLayers: AttributionLayer[] = [
  {
    name: 'directAssist',
    label: 'Direct Assist',
    value: 38.4,
    description:
      '콘텐츠가 전환 경로에 직접 포함된 기여. UTM 태깅 기반으로 라스트 클릭 직전 단계에서 해당 콘텐츠를 열람한 전환 수를 정밀 측정합니다.',
    formula: 'Direct Assist = (UTM 콘텐츠 열람 후 14일 내 전환 수) / 전체 전환 수',
  },
  {
    name: 'behavioralLift',
    label: 'Behavioral Lift',
    value: 28.7,
    description:
      '콘텐츠 노출 후 7일 내 행동 변화를 GA4 코호트 분석으로 측정합니다. 재방문율, 체류시간, 페이지뎁스 등 시그널 스코어 상승 기여를 준실험 설계로 산출합니다.',
    formula: 'Behavioral Lift = (노출 그룹 CVR - 비노출 그룹 CVR) x 노출 모수',
  },
  {
    name: 'searchLift',
    label: 'Search Lift',
    value: 18.9,
    description:
      '콘텐츠 발행 후 브랜드 쿼리 증가분을 Search Console API로 측정합니다. GEO/AI 검색 플랫폼에서의 언급과 자연 검색 유입 증가를 포착합니다.',
    formula: 'Search Lift = (발행 후 4주 오가닉 클릭 증분) / 발행 전 4주 기준선',
  },
];

// === Attribution Layer Detail Specs (NEW) ===
export interface LayerSpec {
  name: string;
  dataSources: string[];
  measureCycle: string;
  kpis: string[];
  setupWeek: string;
}

export const layerSpecs: LayerSpec[] = [
  {
    name: 'directAssist',
    dataSources: ['GA4 Enhanced E-commerce', 'UTM Builder (자동 태깅)', 'BigQuery Export'],
    measureCycle: '실시간 (일 단위 집계)',
    kpis: ['콘텐츠 기여 전환 수', '콘텐츠 기여 전환율', 'CPA per Content'],
    setupWeek: '온보딩 1주차',
  },
  {
    name: 'behavioralLift',
    dataSources: ['GA4 Cohort Analysis', 'BigQuery ML (준실험 설계)', 'Propensity Score Matching'],
    measureCycle: '주간 (코호트 7일 윈도우)',
    kpis: ['노출/비노출 CVR 차이', '행동 시그널 증분', '리프트 신뢰구간'],
    setupWeek: '온보딩 2주차',
  },
  {
    name: 'searchLift',
    dataSources: ['Search Console API', 'GEO Monitor (ChatGPT/Gemini)', 'BigQuery 오가닉 로그'],
    measureCycle: '격주 (4주 롤링 윈도우)',
    kpis: ['브랜드 쿼리 증분', 'AI 플랫폼 언급 빈도', '오가닉 CTR 변화율'],
    setupWeek: '온보딩 2주차',
  },
];

// === Content Scoring Data (NEW) ===
export interface ContentScore {
  contentId: string;
  title: string;
  type: 'blog' | 'video' | 'infographic' | 'review' | 'social';
  engagementScore: number; // 0-100
  conversionPotential: number; // 0-100
  viralCoefficient: number; // 0-10
  aiPredictedCtr: number; // predicted CTR %
  recommendation: 'shortform' | 'variation_test' | 'community' | 'maintain' | 'boost';
  recommendationLabel: string;
  winningFactors: string[];
}

export const contentScores: ContentScore[] = [
  {
    contentId: 'CNT-008',
    title: '알뜰폰으로 연간 60만원 아끼는 법 [영상]',
    type: 'video',
    engagementScore: 94,
    conversionPotential: 88,
    viralCoefficient: 7.2,
    aiPredictedCtr: 8.4,
    recommendation: 'shortform',
    recommendationLabel: '숏폼 15s 컷 추출',
    winningFactors: ['절약 금액 명시', '실사용 시나리오', '비교 시각화'],
  },
  {
    contentId: 'CNT-005',
    title: 'ChatGPT가 추천하는 알뜰폰 TOP 3',
    type: 'blog',
    engagementScore: 91,
    conversionPotential: 82,
    viralCoefficient: 8.5,
    aiPredictedCtr: 7.8,
    recommendation: 'variation_test',
    recommendationLabel: 'A/B 헤드라인 테스트',
    winningFactors: ['AI 레퍼런스 권위', 'GEO 최적화', '순위형 포맷'],
  },
  {
    contentId: 'CNT-009',
    title: '유모바일 봄 프로모션 혜택 완전정복',
    type: 'social',
    engagementScore: 87,
    conversionPotential: 91,
    viralCoefficient: 5.4,
    aiPredictedCtr: 6.9,
    recommendation: 'boost',
    recommendationLabel: '부스트 광고 집행',
    winningFactors: ['시즌 이벤트 소구', 'CTA 명확', '혜택 금액 강조'],
  },
  {
    contentId: 'CNT-004',
    title: '유모바일 개통 절차 A to Z 인포그래픽',
    type: 'infographic',
    engagementScore: 83,
    conversionPotential: 85,
    viralCoefficient: 4.1,
    aiPredictedCtr: 5.5,
    recommendation: 'community',
    recommendationLabel: '커뮤니티 배포 최적화',
    winningFactors: ['시각적 프로세스', '불안 해소', '스텝별 가이드'],
  },
  {
    contentId: 'CNT-002',
    title: '5G 알뜰폰 실사용 후기: 6개월 사용 솔직 리뷰',
    type: 'video',
    engagementScore: 80,
    conversionPotential: 76,
    viralCoefficient: 6.3,
    aiPredictedCtr: 6.1,
    recommendation: 'shortform',
    recommendationLabel: '숏폼 30s 하이라이트',
    winningFactors: ['실사용 리뷰 신뢰', '6개월 장기 검증', '속도 테스트 포함'],
  },
];

// === Asset Repurposing Matrix (NEW) ===
export interface RepurposeItem {
  sourceId: string;
  sourceTitle: string;
  sourceType: string;
  score: number;
  targets: {
    format: string;
    platform: string;
    estimatedReach: number;
    effort: 'low' | 'medium' | 'high';
    priority: number;
  }[];
}

export const repurposeMatrix: RepurposeItem[] = [
  {
    sourceId: 'CNT-008',
    sourceTitle: '연간 60만원 절약 영상',
    sourceType: 'video',
    score: 94,
    targets: [
      { format: '숏폼 15s', platform: '인스타 릴스', estimatedReach: 280000, effort: 'low', priority: 1 },
      { format: '숏폼 30s', platform: '유튜브 숏츠', estimatedReach: 350000, effort: 'low', priority: 2 },
      { format: 'GIF 카드', platform: '카카오톡 채널', estimatedReach: 120000, effort: 'low', priority: 3 },
      { format: '블로그 요약', platform: '네이버 블로그', estimatedReach: 45000, effort: 'medium', priority: 4 },
    ],
  },
  {
    sourceId: 'CNT-005',
    sourceTitle: 'ChatGPT 추천 알뜰폰 TOP3',
    sourceType: 'blog',
    score: 91,
    targets: [
      { format: '카드뉴스 5장', platform: '인스타그램', estimatedReach: 180000, effort: 'medium', priority: 1 },
      { format: '숏폼 영상', platform: '유튜브 숏츠', estimatedReach: 220000, effort: 'high', priority: 2 },
      { format: '커뮤니티 포스트', platform: '뽐뿌/클리앙', estimatedReach: 65000, effort: 'low', priority: 3 },
    ],
  },
  {
    sourceId: 'CNT-004',
    sourceTitle: '개통 절차 인포그래픽',
    sourceType: 'infographic',
    score: 83,
    targets: [
      { format: '모션 인포그래픽', platform: '인스타 릴스', estimatedReach: 150000, effort: 'medium', priority: 1 },
      { format: '스텝 카러셀', platform: '메타 DA', estimatedReach: 95000, effort: 'low', priority: 2 },
      { format: 'PDF 가이드', platform: '카카오 비즈보드', estimatedReach: 48000, effort: 'low', priority: 3 },
    ],
  },
  {
    sourceId: 'CNT-002',
    sourceTitle: '5G 알뜰폰 6개월 리뷰',
    sourceType: 'video',
    score: 80,
    targets: [
      { format: '하이라이트 30s', platform: '유튜브 숏츠', estimatedReach: 310000, effort: 'low', priority: 1 },
      { format: '후기 카드뉴스', platform: '인스타그램', estimatedReach: 140000, effort: 'medium', priority: 2 },
      { format: '블로그 텍스트', platform: '네이버 블로그', estimatedReach: 38000, effort: 'medium', priority: 3 },
    ],
  },
];

// === Owned Media Channel Performance (NEW) ===
export interface OwnedChannelPerf {
  channel: string;
  label: string;
  color: string;
  icon: string;
  followers: number;
  followerGrowth: number;
  avgReach: number;
  avgEngagement: number;
  conversionRate: number;
  topContentType: string;
  monthlyPosts: number;
  aeoScore?: number; // AEO (Answer Engine Optimization) for YouTube
  metrics: {
    label: string;
    value: string;
    trend: number;
  }[];
}

export const ownedChannels: OwnedChannelPerf[] = [
  {
    channel: 'instagram',
    label: '인스타그램',
    color: '#E040FB',
    icon: 'IG',
    followers: 28400,
    followerGrowth: 12.3,
    avgReach: 45200,
    avgEngagement: 4.8,
    conversionRate: 1.2,
    topContentType: '릴스 (숏폼 영상)',
    monthlyPosts: 24,
    metrics: [
      { label: '릴스 평균 도달', value: '68,200', trend: 18.5 },
      { label: '스토리 완료율', value: '72.3%', trend: 5.2 },
      { label: '프로필 방문 → 링크 클릭', value: '8.4%', trend: 3.1 },
    ],
  },
  {
    channel: 'youtube',
    label: '유튜브',
    color: '#FF0000',
    icon: 'YT',
    followers: 15800,
    followerGrowth: 22.1,
    avgReach: 82400,
    avgEngagement: 5.2,
    conversionRate: 2.1,
    topContentType: '비교 리뷰 (롱폼)',
    monthlyPosts: 8,
    aeoScore: 72,
    metrics: [
      { label: '평균 시청 지속률', value: '54.2%', trend: 8.3 },
      { label: 'AI 검색 노출 비율', value: '34.5%', trend: 42.1 },
      { label: 'CTA 카드 CTR', value: '6.8%', trend: 11.7 },
    ],
  },
  {
    channel: 'blog',
    label: '네이버 블로그',
    color: '#03C75A',
    icon: 'NB',
    followers: 8200,
    followerGrowth: 8.7,
    avgReach: 31600,
    avgEngagement: 2.1,
    conversionRate: 3.4,
    topContentType: '비교 분석 포스트',
    monthlyPosts: 12,
    metrics: [
      { label: '검색 유입 비율', value: '78.3%', trend: 6.4 },
      { label: '평균 체류시간', value: '3m 42s', trend: 12.8 },
      { label: 'CTA 링크 CTR', value: '4.2%', trend: 9.3 },
    ],
  },
];

// === Content Items (10 pieces) ===
export const contentItems: ContentContribution[] = [
  {
    contentId: 'CNT-001',
    title: '알뜰폰 요금제 완벽 비교: 유모바일 vs 통신 3사',
    type: 'blog',
    url: '/blog/mvno-comparison-2026',
    publishDate: '2026-03-01',
    views: 84200,
    directAssist: 12.4,
    behavioralLift: 8.7,
    searchLift: 6.2,
    totalContribution: 27.3,
    relatedKeywords: ['알뜰폰 추천', '유모바일 요금제', '통신비 절약'],
  },
  {
    contentId: 'CNT-002',
    title: '5G 알뜰폰 실사용 후기: 6개월 사용 솔직 리뷰',
    type: 'video',
    url: '/video/5g-mvno-review',
    publishDate: '2026-03-05',
    views: 127500,
    directAssist: 9.8,
    behavioralLift: 11.3,
    searchLift: 7.8,
    totalContribution: 28.9,
    relatedKeywords: ['5G 알뜰폰', '유모바일 후기', '알뜰폰 속도'],
  },
  {
    contentId: 'CNT-003',
    title: '월 2만원대 데이터 무제한 요금제 총정리',
    type: 'blog',
    url: '/blog/unlimited-2wan',
    publishDate: '2026-03-07',
    views: 61800,
    directAssist: 15.2,
    behavioralLift: 6.4,
    searchLift: 4.1,
    totalContribution: 25.7,
    relatedKeywords: ['데이터 무제한', '저렴한 요금제', '2만원대 통신비'],
  },
  {
    contentId: 'CNT-004',
    title: '유모바일 개통 절차 A to Z 인포그래픽',
    type: 'infographic',
    url: '/content/signup-guide-infographic',
    publishDate: '2026-03-10',
    views: 42300,
    directAssist: 18.6,
    behavioralLift: 9.2,
    searchLift: 2.8,
    totalContribution: 30.6,
    relatedKeywords: ['알뜰폰 개통', '유모바일 가입', 'MVNO 가입 방법'],
  },
  {
    contentId: 'CNT-005',
    title: 'ChatGPT가 추천하는 알뜰폰 TOP 3 (유모바일 포함)',
    type: 'blog',
    url: '/blog/ai-recommends-mvno',
    publishDate: '2026-03-12',
    views: 93700,
    directAssist: 7.3,
    behavioralLift: 14.8,
    searchLift: 12.4,
    totalContribution: 34.5,
    relatedKeywords: ['AI 추천 알뜰폰', 'ChatGPT 통신', 'GEO 마케팅'],
  },
  {
    contentId: 'CNT-006',
    title: '유모바일 앰배서더 솔직 사용기 #알뜰폰라이프',
    type: 'social',
    url: '/social/ambassador-review-march',
    publishDate: '2026-03-14',
    views: 218400,
    directAssist: 5.1,
    behavioralLift: 16.2,
    searchLift: 3.9,
    totalContribution: 25.2,
    relatedKeywords: ['알뜰폰라이프', '유모바일앰배서더', '통신비절약챌린지'],
  },
  {
    contentId: 'CNT-007',
    title: '시니어를 위한 알뜰폰 요금제 선택 가이드',
    type: 'blog',
    url: '/blog/senior-mvno-guide',
    publishDate: '2026-03-16',
    views: 38100,
    directAssist: 11.7,
    behavioralLift: 7.3,
    searchLift: 5.6,
    totalContribution: 24.6,
    relatedKeywords: ['시니어 요금제', '어르신 알뜰폰', '효도폰'],
  },
  {
    contentId: 'CNT-008',
    title: '알뜰폰으로 연간 60만원 아끼는 법 [영상]',
    type: 'video',
    url: '/video/save-60wan-annually',
    publishDate: '2026-03-18',
    views: 154200,
    directAssist: 13.9,
    behavioralLift: 12.7,
    searchLift: 9.3,
    totalContribution: 35.9,
    relatedKeywords: ['통신비 절약', '알뜰폰 절약', '연간 절약 방법'],
  },
  {
    contentId: 'CNT-009',
    title: '유모바일 봄 프로모션 혜택 완전정복',
    type: 'social',
    url: '/social/spring-promo-2026',
    publishDate: '2026-03-22',
    views: 76400,
    directAssist: 21.3,
    behavioralLift: 8.4,
    searchLift: 3.2,
    totalContribution: 32.9,
    relatedKeywords: ['유모바일 프로모션', '봄 요금제 이벤트', '알뜰폰 할인'],
  },
  {
    contentId: 'CNT-010',
    title: '2026 알뜰폰 시장 전망: MVNO 경쟁 심화와 기회',
    type: 'blog',
    url: '/blog/mvno-market-2026',
    publishDate: '2026-03-25',
    views: 29800,
    directAssist: 4.2,
    behavioralLift: 5.9,
    searchLift: 11.7,
    totalContribution: 21.8,
    relatedKeywords: ['알뜰폰 시장', 'MVNO 2026', '통신 트렌드'],
  },
];

// === Aggregated by content type ===
export interface TypeSummary {
  type: string;
  label: string;
  color: string;
  count: number;
  totalViews: number;
  avgTotalContribution: number;
}

export function getTypeSummaries(): TypeSummary[] {
  const typeMap: Record<string, { label: string; color: string; items: ContentContribution[] }> = {
    blog: { label: '블로그', color: '#3B82F6', items: [] },
    video: { label: '영상', color: '#E040FB', items: [] },
    infographic: { label: '인포그래픽', color: '#2EE8A5', items: [] },
    review: { label: '리뷰', color: '#FFB020', items: [] },
    social: { label: '소셜', color: '#F43F5E', items: [] },
  };

  contentItems.forEach((item) => {
    if (typeMap[item.type]) {
      typeMap[item.type].items.push(item);
    }
  });

  return Object.entries(typeMap)
    .filter(([, v]) => v.items.length > 0)
    .map(([type, v]) => ({
      type,
      label: v.label,
      color: v.color,
      count: v.items.length,
      totalViews: v.items.reduce((sum, i) => sum + i.views, 0),
      avgTotalContribution:
        v.items.reduce((sum, i) => sum + i.totalContribution, 0) / v.items.length,
    }));
}
