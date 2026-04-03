import type { AiPlatform } from '@/lib/types';
import type { KpiData } from '@/lib/types';

// === Platform Metrics ===
export interface PlatformMetric {
  platform: AiPlatform;
  label: string;
  mentionRate: number;
  avgRank: number;
  trend: number;
  color: string;
  queriesTracked: number;
  weeklyMentions: number[];
}

export const platformMetrics: PlatformMetric[] = [
  {
    platform: 'chatgpt',
    label: 'ChatGPT',
    mentionRate: 62.5,
    avgRank: 2.3,
    trend: 8.4,
    color: '#10A37F',
    queriesTracked: 48,
    weeklyMentions: [38, 42, 45, 41, 48, 52, 50],
  },
  {
    platform: 'gemini',
    label: 'Gemini',
    mentionRate: 54.2,
    avgRank: 3.1,
    trend: 12.7,
    color: '#8E75B2',
    queriesTracked: 48,
    weeklyMentions: [28, 31, 33, 30, 35, 39, 42],
  },
  {
    platform: 'naver_ai',
    label: 'Naver AI',
    mentionRate: 78.3,
    avgRank: 1.8,
    trend: 5.2,
    color: '#03C75A',
    queriesTracked: 48,
    weeklyMentions: [52, 55, 58, 54, 60, 63, 62],
  },
];

export const geoKpis: KpiData[] = [
  {
    label: 'AI 언급률 (평균)',
    value: 65,
    format: 'percent',
    trend: 8.7,
    trendLabel: '전월 대비',
    sparklineData: [48, 52, 55, 51, 58, 62, 65],
    color: '#A78BFA',
  },
  {
    label: '평균 노출 순위',
    value: 2,
    format: 'number',
    trend: -12.3,
    trendLabel: '순위 상승 (평균 2.4위)',
    sparklineData: [4, 3, 3, 3, 3, 2, 2],
    color: '#10A37F',
  },
  {
    label: '추적 키워드 수',
    value: 48,
    format: 'number',
    trend: 14.3,
    trendLabel: '신규 추가',
    sparklineData: [32, 35, 38, 40, 42, 45, 48],
    color: '#3B82F6',
  },
  {
    label: '경쟁사 동반 언급률',
    value: 41,
    format: 'percent',
    trend: -5.1,
    trendLabel: '경쟁사 언급 감소',
    sparklineData: [52, 50, 48, 46, 45, 43, 41],
    color: '#FFB020',
  },
];

// === Keyword Results ===
export interface KeywordResult {
  keyword: string;
  category: string;
  chatgptMention: boolean;
  chatgptRank: number | null;
  geminiMention: boolean;
  geminiRank: number | null;
  naverMention: boolean;
  naverRank: number | null;
  searchVolume: number;
  trend: number;
  /** 검색량 데이터 소스: 'ai_mention' = AI 플랫폼 내 언급 빈도, 'traditional' = 네이버/구글 검색 볼륨 */
  volumeSource: 'ai_mention' | 'traditional';
}

export const keywordResults: KeywordResult[] = [
  {
    keyword: '알뜰폰 추천',
    category: '추천',
    chatgptMention: true,
    chatgptRank: 2,
    geminiMention: true,
    geminiRank: 3,
    naverMention: true,
    naverRank: 1,
    searchVolume: 45200,
    trend: 12.4,
    volumeSource: 'traditional',
  },
  {
    keyword: '유모바일',
    category: '브랜드',
    chatgptMention: true,
    chatgptRank: 1,
    geminiMention: true,
    geminiRank: 1,
    naverMention: true,
    naverRank: 1,
    searchVolume: 28400,
    trend: 18.2,
    volumeSource: 'traditional',
  },
  {
    keyword: '알뜰폰 비교',
    category: '비교',
    chatgptMention: true,
    chatgptRank: 3,
    geminiMention: false,
    geminiRank: null,
    naverMention: true,
    naverRank: 2,
    searchVolume: 32100,
    trend: 7.8,
    volumeSource: 'traditional',
  },
  {
    keyword: '5G 알뜰폰',
    category: '요금제',
    chatgptMention: true,
    chatgptRank: 2,
    geminiMention: true,
    geminiRank: 4,
    naverMention: true,
    naverRank: 2,
    searchVolume: 19800,
    trend: 24.6,
    volumeSource: 'traditional',
  },
  {
    keyword: '알뜰폰 요금제 순위',
    category: '추천',
    chatgptMention: false,
    chatgptRank: null,
    geminiMention: true,
    geminiRank: 2,
    naverMention: true,
    naverRank: 1,
    searchVolume: 22600,
    trend: 9.1,
    volumeSource: 'traditional',
  },
  {
    keyword: '번호이동 혜택',
    category: '혜택',
    chatgptMention: true,
    chatgptRank: 4,
    geminiMention: false,
    geminiRank: null,
    naverMention: true,
    naverRank: 3,
    searchVolume: 15300,
    trend: 5.4,
    volumeSource: 'traditional',
  },
  {
    keyword: '데이터 무제한 요금제',
    category: '요금제',
    chatgptMention: true,
    chatgptRank: 3,
    geminiMention: true,
    geminiRank: 2,
    naverMention: true,
    naverRank: 2,
    searchVolume: 38900,
    trend: 16.3,
    volumeSource: 'traditional',
  },
  {
    keyword: '저렴한 핸드폰 요금제',
    category: '요금제',
    chatgptMention: false,
    chatgptRank: null,
    geminiMention: true,
    geminiRank: 3,
    naverMention: true,
    naverRank: 1,
    searchVolume: 29700,
    trend: 11.5,
    volumeSource: 'traditional',
  },
  {
    keyword: '알뜰폰 통화품질',
    category: '품질',
    chatgptMention: true,
    chatgptRank: 2,
    geminiMention: false,
    geminiRank: null,
    naverMention: false,
    naverRank: null,
    searchVolume: 12400,
    trend: -2.3,
    volumeSource: 'traditional',
  },
  {
    keyword: '유심 알뜰폰',
    category: '유심',
    chatgptMention: true,
    chatgptRank: 1,
    geminiMention: true,
    geminiRank: 2,
    naverMention: true,
    naverRank: 1,
    searchVolume: 17600,
    trend: 8.9,
    volumeSource: 'traditional',
  },
  {
    keyword: '알뜰폰 LTE',
    category: '요금제',
    chatgptMention: false,
    chatgptRank: null,
    geminiMention: false,
    geminiRank: null,
    naverMention: true,
    naverRank: 2,
    searchVolume: 14200,
    trend: -4.7,
    volumeSource: 'traditional',
  },
  {
    keyword: '알뜰폰 가입 방법',
    category: '가입',
    chatgptMention: true,
    chatgptRank: 3,
    geminiMention: true,
    geminiRank: 3,
    naverMention: true,
    naverRank: 2,
    searchVolume: 21800,
    trend: 13.2,
    volumeSource: 'traditional',
  },
];

// === AI Response Samples ===
export interface AiResponseSample {
  sampleId: string;
  platform: AiPlatform;
  query: string;
  responseSnippet: string;
  mentioned: boolean;
  mentionPosition: number | null;
  competitorsMentioned: string[];
  sentiment: 'positive' | 'neutral' | 'negative';
  date: string;
}

export const aiResponseSamples: AiResponseSample[] = [
  {
    sampleId: 'r001',
    platform: 'chatgpt',
    query: '알뜰폰 추천해줘',
    responseSnippet: '알뜰폰 추천으로는 **유모바일**이 가성비 측면에서 가장 높은 평가를 받고 있습니다. 특히 5G 데이터 무제한 요금제가 월 3만원대로 제공되며, LG U+ 망을 사용해 통화 품질이 우수합니다. 헬로모바일과 비교했을 때 데이터 제공량 대비 가격 경쟁력이 뛰어납니다.',
    mentioned: true,
    mentionPosition: 1,
    competitorsMentioned: ['헬로모바일', '7모바일'],
    sentiment: 'positive',
    date: '2026-03-25',
  },
  {
    sampleId: 'r002',
    platform: 'gemini',
    query: '5G 알뜰폰 가성비 순위',
    responseSnippet: '5G 알뜰폰 가성비 순위를 분석해보면, 1위는 **유모바일**로 LG U+ 5G망 기반의 안정적인 서비스와 합리적인 요금으로 높은 평가를 받습니다. 2위는 헬로모바일, 3위는 리브엠이 뒤를 잇고 있으며, 엠모바일도 특정 요금제에서 경쟁력을 보입니다.',
    mentioned: true,
    mentionPosition: 1,
    competitorsMentioned: ['헬로모바일', '리브엠', '엠모바일'],
    sentiment: 'positive',
    date: '2026-03-24',
  },
  {
    sampleId: 'r003',
    platform: 'naver_ai',
    query: '유모바일 요금제 어때요?',
    responseSnippet: '유모바일은 LG U+ 계열 알뜰폰 사업자로, 5G와 LTE 다양한 요금제를 제공합니다. **유모바일**의 대표 요금제인 "유모바일 5G 슬림" 은 월 27,500원에 데이터 11GB를 제공하여 가격 대비 높은 만족도를 보입니다. 번호이동 시 추가 혜택도 제공됩니다.',
    mentioned: true,
    mentionPosition: 1,
    competitorsMentioned: [],
    sentiment: 'positive',
    date: '2026-03-23',
  },
  {
    sampleId: 'r004',
    platform: 'chatgpt',
    query: '번호이동 혜택 알뜰폰',
    responseSnippet: '번호이동 혜택이 좋은 알뜰폰으로는 헬로모바일이 최대 10만원 지원금을 제공하며, **유모바일**도 번호이동 고객에게 첫 달 요금 무료 혜택을 제공합니다. 7모바일은 소정의 현금 캐시백을 제공하고 있습니다. 혜택 조건은 수시로 변경되므로 공식 사이트 확인을 권장합니다.',
    mentioned: true,
    mentionPosition: 2,
    competitorsMentioned: ['헬로모바일', '7모바일'],
    sentiment: 'neutral',
    date: '2026-03-22',
  },
  {
    sampleId: 'r005',
    platform: 'gemini',
    query: '알뜰폰 통화품질 좋은 곳',
    responseSnippet: '통화 품질이 우수한 알뜰폰으로는 이동통신 3사(SKT, KT, LG U+) 망을 그대로 사용하는 알뜰폰을 선택하는 것이 좋습니다. LG U+ 망을 사용하는 **유모바일**은 도심 지역 통화 품질이 매우 안정적이라는 사용자 후기가 많습니다. 엠모바일도 SKT 망을 활용해 높은 통화 품질을 자랑합니다.',
    mentioned: true,
    mentionPosition: 1,
    competitorsMentioned: ['엠모바일'],
    sentiment: 'positive',
    date: '2026-03-21',
  },
  {
    sampleId: 'r006',
    platform: 'naver_ai',
    query: '저렴한 데이터 무제한 요금제',
    responseSnippet: '저렴한 데이터 무제한 요금제는 알뜰폰 사업자에서 찾아볼 수 있습니다. 헬로모바일의 "헬로 LTE 데이터 안심" 요금제가 월 2만원대로 인기가 있으며, 리브엠도 경쟁력 있는 요금제를 제공합니다. **유모바일**은 5G 완전무제한 요금제를 월 39,000원에 제공하여 고용량 사용자에게 추천됩니다.',
    mentioned: true,
    mentionPosition: 3,
    competitorsMentioned: ['헬로모바일', '리브엠'],
    sentiment: 'neutral',
    date: '2026-03-20',
  },
];

// === Competitor Mention Frequency ===
export interface CompetitorMention {
  name: string;
  mentions: number;
  mentionRate: number;
  color: string;
  avgPosition: number;
}

export const competitorMentions: CompetitorMention[] = [
  { name: '유모바일', mentions: 156, mentionRate: 65.0, color: '#E040FB', avgPosition: 1.9 },
  { name: '헬로모바일', mentions: 132, mentionRate: 55.0, color: '#FF6B6B', avgPosition: 2.4 },
  { name: '7모바일', mentions: 89, mentionRate: 37.1, color: '#FFB020', avgPosition: 3.2 },
  { name: '엠모바일', mentions: 74, mentionRate: 30.8, color: '#60A5FA', avgPosition: 3.8 },
  { name: '리브엠', mentions: 61, mentionRate: 25.4, color: '#34D399', avgPosition: 4.1 },
];

// === Content-Level Lift Analysis (NEW) ===
export interface ContentLiftItem {
  contentId: string;
  title: string;
  type: 'blog' | 'video' | 'review' | 'infographic' | 'landing';
  publishDate: string;
  searchLift: number;      // 검색량 리프트 %
  behaviorLift: number;    // 행동 리프트 (사이트 방문 등) %
  aiMentionLift: number;   // AI 언급 증가율 %
  liftedKeywords: string[];
  totalImpressions: number;
}

export const contentLiftData: ContentLiftItem[] = [
  {
    contentId: 'CL001',
    title: '유모바일 5G 속도 테스트 리뷰',
    type: 'video',
    publishDate: '2026-03-10',
    searchLift: 34.2,
    behaviorLift: 28.5,
    aiMentionLift: 18.7,
    liftedKeywords: ['유모바일 속도', '5G 알뜰폰 속도', '유모바일 5G'],
    totalImpressions: 182000,
  },
  {
    contentId: 'CL002',
    title: '2026 알뜰폰 요금제 완벽 비교 가이드',
    type: 'blog',
    publishDate: '2026-03-05',
    searchLift: 22.8,
    behaviorLift: 41.3,
    aiMentionLift: 31.4,
    liftedKeywords: ['알뜰폰 비교', '요금제 비교', '유모바일 요금제'],
    totalImpressions: 245000,
  },
  {
    contentId: 'CL003',
    title: '번호이동 혜택 총정리 인포그래픽',
    type: 'infographic',
    publishDate: '2026-03-15',
    searchLift: 15.6,
    behaviorLift: 52.1,
    aiMentionLift: 8.2,
    liftedKeywords: ['번호이동 혜택', '알뜰폰 번호이동', '유모바일 번호이동'],
    totalImpressions: 98000,
  },
  {
    contentId: 'CL004',
    title: '유모바일 vs 헬로모바일 실사용 비교',
    type: 'review',
    publishDate: '2026-02-28',
    searchLift: 48.3,
    behaviorLift: 35.7,
    aiMentionLift: 42.1,
    liftedKeywords: ['유모바일 헬로모바일', '알뜰폰 추천', '유모바일 후기'],
    totalImpressions: 312000,
  },
  {
    contentId: 'CL005',
    title: '유모바일 공식 랜딩페이지 (SEO 최적화)',
    type: 'landing',
    publishDate: '2026-02-20',
    searchLift: 12.1,
    behaviorLift: 18.4,
    aiMentionLift: 6.3,
    liftedKeywords: ['유모바일', '유모바일 가입', '유모바일 요금제'],
    totalImpressions: 520000,
  },
];

// === E-E-A-T Score Data (NEW) ===
export interface EeatScore {
  page: string;
  url: string;
  experience: number;     // 0-100
  expertise: number;      // 0-100
  authoritativeness: number; // 0-100
  trustworthiness: number;   // 0-100
  overall: number;        // 0-100
  issues: string[];
  recommendations: string[];
}

export const eeatScores: EeatScore[] = [
  {
    page: '메인 랜딩페이지',
    url: 'uplusumobile.com',
    experience: 45,
    expertise: 62,
    authoritativeness: 58,
    trustworthiness: 71,
    overall: 59,
    issues: ['사용자 후기 부족', '전문 리뷰 인용 미비'],
    recommendations: ['실사용 후기 섹션 추가', '통신사 인증 마크 노출'],
  },
  {
    page: '요금제 비교 페이지',
    url: 'uplusumobile.com/plans',
    experience: 72,
    expertise: 78,
    authoritativeness: 65,
    trustworthiness: 80,
    overall: 74,
    issues: ['업데이트 일자 미노출'],
    recommendations: ['최종 업데이트 타임스탬프 추가', '요금제 변경 이력 제공'],
  },
  {
    page: '블로그 - 5G 속도 리뷰',
    url: 'uplusumobile.com/blog/5g-speed',
    experience: 85,
    expertise: 82,
    authoritativeness: 70,
    trustworthiness: 88,
    overall: 81,
    issues: ['작성자 프로필 미비'],
    recommendations: ['전문 리뷰어 프로필 연동', 'Schema markup 보강'],
  },
  {
    page: '고객센터 FAQ',
    url: 'uplusumobile.com/faq',
    experience: 60,
    expertise: 55,
    authoritativeness: 52,
    trustworthiness: 65,
    overall: 58,
    issues: ['구조화 데이터 미적용', '답변 깊이 부족'],
    recommendations: ['FAQ Schema 적용', '상세 답변 확장', '관련 콘텐츠 링크'],
  },
  {
    page: '가입 안내 페이지',
    url: 'uplusumobile.com/signup',
    experience: 50,
    expertise: 48,
    authoritativeness: 45,
    trustworthiness: 72,
    overall: 54,
    issues: ['단계별 가이드 없음', '보안 인증 미표시'],
    recommendations: ['스텝바이스텝 가이드 추가', 'SSL 인증 뱃지 노출'],
  },
];

// === Tag Audit Data (enhanced) ===
export interface TagAuditItem {
  tag: string;
  id: string;
  status: 'installed' | 'missing' | 'warning';
  note: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  roadmapWeek: number; // 온보딩 로드맵 주차
  estimatedHours: number;
}

export const tagAuditData: TagAuditItem[] = [
  {
    tag: 'Google Analytics 4',
    id: 'G-ZMPGSHJSGP',
    status: 'installed',
    note: 'GA4 설치 확인 — 이벤트 세팅 정밀 감사 필요',
    priority: 'medium',
    roadmapWeek: 1,
    estimatedHours: 4,
  },
  {
    tag: 'Google Tag Manager',
    id: 'GTM-PBNTSJ',
    status: 'installed',
    note: 'GTM 컨테이너 확인 — 태그 정리 및 트리거 최적화 필요',
    priority: 'medium',
    roadmapWeek: 1,
    estimatedHours: 8,
  },
  {
    tag: 'Meta Pixel',
    id: '-',
    status: 'missing',
    note: 'GTM 내 미확인 — DA 리타겟팅 모수 수집 불가',
    priority: 'critical',
    roadmapWeek: 1,
    estimatedHours: 3,
  },
  {
    tag: 'Naver 전환 추적',
    id: '-',
    status: 'missing',
    note: 'GTM 내 미확인 — SA 전환 최적화 데이터 손실',
    priority: 'critical',
    roadmapWeek: 1,
    estimatedHours: 3,
  },
  {
    tag: 'Kakao Pixel',
    id: '-',
    status: 'missing',
    note: 'GTM 내 미확인 — 카카오 모먼트 전환 추적 불가',
    priority: 'high',
    roadmapWeek: 1,
    estimatedHours: 2,
  },
  {
    tag: 'UTM 파라미터 규칙',
    id: '-',
    status: 'warning',
    note: '일관된 UTM 구조 미비 — 채널 어트리뷰션 정확도 저하',
    priority: 'high',
    roadmapWeek: 2,
    estimatedHours: 6,
  },
  {
    tag: '앱 MMP (AppsFlyer 등)',
    id: '-',
    status: 'missing',
    note: '미사용 — 앱 전환 추적 불가, GA만 활용 중',
    priority: 'medium',
    roadmapWeek: 3,
    estimatedHours: 12,
  },
];

// === Onboarding Roadmap (NEW) ===
export interface RoadmapPhase {
  week: number;
  title: string;
  tasks: string[];
  impact: string;
  status: 'ready' | 'pending' | 'future';
}

export const onboardingRoadmap: RoadmapPhase[] = [
  {
    week: 1,
    title: '핵심 태그 세팅 & 데이터 기반 구축',
    tasks: [
      'GTM 컨테이너 정밀 감사 및 정리',
      'Meta Pixel 설치 및 표준 이벤트 세팅',
      'Naver 전환 추적 스크립트 설치',
      'Kakao Pixel 설치',
      'GA4 이벤트 커스텀 세팅 (가입완료, 요금제 조회 등)',
    ],
    impact: '전환 추적 커버리지 28% → 95%',
    status: 'ready',
  },
  {
    week: 2,
    title: 'UTM & 어트리뷰션 인프라',
    tasks: [
      'UTM 파라미터 네이밍 규칙 수립',
      '전 매체 UTM 일괄 적용',
      '크로스채널 어트리뷰션 모델 세팅',
      'GA4 → BigQuery 연동 (데이터 파이프라인)',
    ],
    impact: '채널별 기여도 정확도 60% → 92%',
    status: 'pending',
  },
  {
    week: 3,
    title: 'MMP & 고급 분석 세팅',
    tasks: [
      'AppsFlyer/Adjust MMP 연동 검토',
      '앱-웹 크로스 디바이스 추적',
      '잠재고객 세그먼트 자동화',
      '리포트 대시보드 자동화',
    ],
    impact: '풀퍼널 데이터 통합 완성',
    status: 'future',
  },
  {
    week: 4,
    title: 'GEO 최적화 & AI 검색 대응',
    tasks: [
      'E-E-A-T 기반 콘텐츠 구조 개선',
      'Schema.org 구조화 데이터 적용',
      'AI 크롤러 최적화 (llms.txt, AI-friendly markup)',
      'GEO 모니터링 대시보드 실시간 연동',
    ],
    impact: 'AI 검색 언급률 목표 +15% 상승',
    status: 'future',
  },
];
