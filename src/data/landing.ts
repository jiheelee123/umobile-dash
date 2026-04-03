import type { KpiData } from '@/lib/types';

// ─── Landing Page KPIs (Before / After) ───
export interface LandingKpi {
  label: string;
  before: number;
  after: number;
  format: 'percent' | 'number' | 'decimal' | 'seconds';
  unit: string;
  improved: boolean; // true = higher is better, false = lower is better
  color: string;
}

export const landingKpis: LandingKpi[] = [
  { label: '이탈률', before: 68.4, after: 41.2, format: 'percent', unit: '%', improved: false, color: '#FF4757' },
  { label: '평균 체류시간', before: 42, after: 78, format: 'seconds', unit: '초', improved: true, color: '#3B82F6' },
  { label: '스크롤 깊이', before: 34, after: 72, format: 'percent', unit: '%', improved: true, color: '#A78BFA' },
  { label: '가입 전환률', before: 1.8, after: 4.6, format: 'percent', unit: '%', improved: true, color: '#2EE8A5' },
  { label: '페이지 로드', before: 4.2, after: 1.8, format: 'decimal', unit: '초', improved: false, color: '#FFB020' },
];

export const landingPageKpiCards: KpiData[] = [
  {
    label: '월간 랜딩 방문',
    value: 284500,
    format: 'number',
    trend: 12.4,
    trendLabel: '전월 대비 유입 증가',
    sparklineData: [210000, 224000, 238000, 251000, 260000, 272000, 284500],
    color: '#E040FB',
  },
  {
    label: '가입 전환률',
    value: 1.8,
    format: 'percent',
    trend: -0.4,
    trendLabel: '업종 평균 3.2% 대비 저조',
    sparklineData: [2.2, 2.1, 2.0, 1.9, 1.8, 1.8, 1.8],
    color: '#FF4757',
  },
  {
    label: '평균 CPA',
    value: 42800,
    format: 'currency',
    trend: -8.2,
    trendLabel: '랜딩 최적화 후 감소 예상',
    sparklineData: [48000, 46500, 45200, 44100, 43500, 43000, 42800],
    color: '#FFB020',
  },
  {
    label: 'A/B 테스트 승률',
    value: 72,
    format: 'percent',
    trend: 15.3,
    trendLabel: '최근 18개 테스트 기준',
    sparklineData: [55, 58, 62, 65, 68, 70, 72],
    color: '#2EE8A5',
  },
];

// ─── Funnel Conversion Path ───
export interface ConversionStep {
  step: string;
  users: number;
  dropRate: number;
  dropReason: string;
  improvement: string;
  color: string;
}

export const conversionFunnel: ConversionStep[] = [
  {
    step: '광고 클릭',
    users: 284500,
    dropRate: 0,
    dropReason: '',
    improvement: '',
    color: '#60A5FA',
  },
  {
    step: '랜딩 도달',
    users: 241825,
    dropRate: 15.0,
    dropReason: 'LCP 4.2s 초과로 3초 이상 대기 유저 72% 이탈, 리다이렉트 2회 경유 시 이탈률 2.4배 상승',
    improvement: 'CDN 엣지 캐싱 적용 시 LCP 1.8s 이하 달성 가능 (이탈률 -40% 예상), 이미지 WebP 전환으로 페이지 용량 60% 감소',
    color: '#A78BFA',
  },
  {
    step: '요금제 탐색',
    users: 120912,
    dropRate: 50.0,
    dropReason: '스크롤 깊이 50% 이하 유저 전환율 0.3%로 급락, 요금제 비교 페이지 평균 체류 8초 (업계 평균 23초 대비 65% 짧음)',
    improvement: '요금제 비교 테이블 상단 배치 시 체류 시간 +45% 예상, 앵커링크 구조로 핵심 혜택 즉시 노출 → 스크롤 깊이 80%+ 유저 확보',
    color: '#FBBF24',
  },
  {
    step: '가입 시작',
    users: 24184,
    dropRate: 80.0,
    dropReason: '가입 폼 7단계 중 3단계(본인인증)에서 58% 이탈, 평균 가입 소요 시간 4분 12초 (완료 유저 평균 2분 18초 대비 1.8배)',
    improvement: '3단계 간소화 시 완료율 +32% 예상, 프로그레스 바 추가로 이탈률 -15%, 중간저장 기능으로 48시간 내 재진입률 22% 확보 가능',
    color: '#FB923C',
  },
  {
    step: '가입 완료',
    users: 5121,
    dropRate: 78.8,
    dropReason: '결제 수단 입력 단계에서 간편결제 미지원으로 34% 이탈, 최종 확인 화면에서 혜택 미노출 시 이탈률 28% 상승',
    improvement: '카카오페이/토스 간편결제 도입 시 결제 완료율 +26% 예상, 최종 확인 화면에 월 절약 금액 리마인더 적용 시 이탈률 -18%',
    color: '#E040FB',
  },
];

// ─── A/B Test Dashboard ───
export type TestStatus = '진행중' | '완료' | '대기';
export type TestResult = 'winner' | 'loser' | 'pending';

export interface ABTest {
  id: string;
  name: string;
  variable: string;
  status: TestStatus;
  startDate: string;
  endDate: string | null;
  variantA: { label: string; conversionRate: number; sampleSize: number };
  variantB: { label: string; conversionRate: number; sampleSize: number };
  confidence: number;
  uplift: number;
  winner: 'A' | 'B' | null;
}

export const abTests: ABTest[] = [
  {
    id: 'AB-001',
    name: 'CTA 버튼 위치',
    variable: 'CTA 위치',
    status: '완료',
    startDate: '2026-03-01',
    endDate: '2026-03-15',
    variantA: { label: '하단 고정', conversionRate: 1.8, sampleSize: 48200 },
    variantB: { label: '상단 + 하단 듀얼', conversionRate: 3.2, sampleSize: 47800 },
    confidence: 98.4,
    uplift: 77.8,
    winner: 'B',
  },
  {
    id: 'AB-002',
    name: '헤드라인 메시지',
    variable: '헤드라인',
    status: '완료',
    startDate: '2026-03-05',
    endDate: '2026-03-19',
    variantA: { label: '가격 소구 (월 9,900원~)', conversionRate: 2.4, sampleSize: 35100 },
    variantB: { label: '혜택 소구 (데이터 걱정 끝)', conversionRate: 3.8, sampleSize: 35400 },
    confidence: 99.1,
    uplift: 58.3,
    winner: 'B',
  },
  {
    id: 'AB-003',
    name: '요금제 표시 방식',
    variable: '요금제 UI',
    status: '진행중',
    startDate: '2026-03-20',
    endDate: null,
    variantA: { label: '카드형 나열', conversionRate: 2.1, sampleSize: 22400 },
    variantB: { label: '비교 테이블', conversionRate: 2.9, sampleSize: 22100 },
    confidence: 87.2,
    uplift: 38.1,
    winner: null,
  },
  {
    id: 'AB-004',
    name: '소셜 프루프 섹션',
    variable: '리뷰 위치',
    status: '진행중',
    startDate: '2026-03-22',
    endDate: null,
    variantA: { label: '없음', conversionRate: 1.9, sampleSize: 18600 },
    variantB: { label: '가입 버튼 상단', conversionRate: 2.6, sampleSize: 18300 },
    confidence: 82.5,
    uplift: 36.8,
    winner: null,
  },
  {
    id: 'AB-005',
    name: '페이지 로드 최적화',
    variable: '로드 속도',
    status: '완료',
    startDate: '2026-02-25',
    endDate: '2026-03-11',
    variantA: { label: '기존 (4.2s)', conversionRate: 1.6, sampleSize: 52000 },
    variantB: { label: '최적화 (1.8s)', conversionRate: 2.8, sampleSize: 51800 },
    confidence: 99.7,
    uplift: 75.0,
    winner: 'B',
  },
  {
    id: 'AB-006',
    name: '번호이동 CTA 문구',
    variable: 'CTA 문구',
    status: '대기',
    startDate: '2026-04-01',
    endDate: null,
    variantA: { label: '지금 가입하기', conversionRate: 0, sampleSize: 0 },
    variantB: { label: '30초 간편 전환', conversionRate: 0, sampleSize: 0 },
    confidence: 0,
    uplift: 0,
    winner: null,
  },
];

// ─── Scroll / User Behavior Heatmap ───
export interface ScrollDepthData {
  zone: string;
  depth: number; // 0-100%
  engagement: number; // 0-100 engagement score
  avgTime: number; // seconds
  clickRate: number; // %
  color: string;
}

export const scrollDepthData: ScrollDepthData[] = [
  { zone: '히어로 영역', depth: 0, engagement: 92, avgTime: 8.4, clickRate: 12.3, color: '#2EE8A5' },
  { zone: '요금제 요약', depth: 15, engagement: 85, avgTime: 14.2, clickRate: 8.7, color: '#2EE8A5' },
  { zone: '혜택 상세 #1', depth: 30, engagement: 64, avgTime: 6.1, clickRate: 4.2, color: '#FBBF24' },
  { zone: '혜택 상세 #2', depth: 45, engagement: 42, avgTime: 3.8, clickRate: 2.1, color: '#FF4757' },
  { zone: '혜택 상세 #3', depth: 55, engagement: 28, avgTime: 2.4, clickRate: 1.3, color: '#FF4757' },
  { zone: '이용 후기', depth: 65, engagement: 35, avgTime: 4.2, clickRate: 1.8, color: '#FF4757' },
  { zone: '가입 CTA', depth: 78, engagement: 48, avgTime: 5.6, clickRate: 6.4, color: '#FBBF24' },
  { zone: '푸터/FAQ', depth: 90, engagement: 18, avgTime: 1.8, clickRate: 0.9, color: '#FF4757' },
];

export interface ClickHotspot {
  element: string;
  clicks: number;
  ctr: number;
  position: string;
  trend: number;
}

export const clickHotspots: ClickHotspot[] = [
  { element: 'CTA: 가입하기 (상단)', clicks: 18420, ctr: 6.4, position: '상단 히어로', trend: 24.2 },
  { element: '요금제 비교 탭', clicks: 12840, ctr: 4.5, position: '요금제 섹션', trend: 15.8 },
  { element: '데이터 무제한 배지', clicks: 8920, ctr: 3.1, position: '요금제 카드', trend: 8.4 },
  { element: '번호이동 혜택 보기', clicks: 7640, ctr: 2.7, position: '혜택 영역', trend: -3.2 },
  { element: 'CTA: 가입하기 (하단)', clicks: 6210, ctr: 2.2, position: '하단 고정', trend: 5.1 },
  { element: 'FAQ 아코디언', clicks: 3480, ctr: 1.2, position: '푸터 상단', trend: -8.6 },
];

// ─── Anchor Link Structure (Before vs After) ───
export interface LayoutSection {
  order: number;
  name: string;
  height: number; // relative height weight
  hasAnchor: boolean;
  engagement: 'high' | 'medium' | 'low';
}

export const layoutBefore: LayoutSection[] = [
  { order: 1, name: '히어로 배너', height: 12, hasAnchor: false, engagement: 'high' },
  { order: 2, name: '혜택 #1 (데이터)', height: 18, hasAnchor: false, engagement: 'medium' },
  { order: 3, name: '혜택 #2 (통화)', height: 18, hasAnchor: false, engagement: 'low' },
  { order: 4, name: '혜택 #3 (부가서비스)', height: 18, hasAnchor: false, engagement: 'low' },
  { order: 5, name: '요금제 목록', height: 14, hasAnchor: false, engagement: 'medium' },
  { order: 6, name: '이용 후기', height: 10, hasAnchor: false, engagement: 'low' },
  { order: 7, name: '가입 CTA', height: 6, hasAnchor: false, engagement: 'medium' },
  { order: 8, name: 'FAQ', height: 4, hasAnchor: false, engagement: 'low' },
];

export const layoutAfter: LayoutSection[] = [
  { order: 1, name: '히어로 + 핵심 혜택 요약', height: 14, hasAnchor: false, engagement: 'high' },
  { order: 2, name: '앵커 네비게이션 바', height: 4, hasAnchor: true, engagement: 'high' },
  { order: 3, name: '요금제 비교 테이블', height: 16, hasAnchor: true, engagement: 'high' },
  { order: 4, name: '번호이동 혜택 (통합)', height: 14, hasAnchor: true, engagement: 'high' },
  { order: 5, name: '이용 후기 + 소셜 프루프', height: 12, hasAnchor: true, engagement: 'medium' },
  { order: 6, name: 'FAQ 아코디언', height: 8, hasAnchor: true, engagement: 'medium' },
  { order: 7, name: '플로팅 CTA', height: 0, hasAnchor: false, engagement: 'high' },
];

// ─── User Segment Landing ───
export interface SegmentLanding {
  type: string;
  label: string;
  description: string;
  source: string;
  landingTheme: string;
  keyMessage: string;
  conversionRate: number;
  bounceRate: number;
  avgSessionTime: number; // seconds
  color: string;
  topFeatures: string[];
}

export const segmentLandings: SegmentLanding[] = [
  {
    type: 'Type A',
    label: '알뜰폰 → 알뜰폰',
    description: '타 알뜰폰 사용자 대상',
    source: '가격 비교 키워드 SA',
    landingTheme: '혜택 비교 강조',
    keyMessage: '동일 데이터, 더 많은 혜택',
    conversionRate: 3.8,
    bounceRate: 38.2,
    avgSessionTime: 92,
    color: '#3B82F6',
    topFeatures: ['요금제 비교 테이블', '전환 혜택 계산기', '실시간 가격 비교'],
  },
  {
    type: 'Type B',
    label: '3사 → 알뜰폰',
    description: 'SKT/KT/LGU+ 사용자 대상',
    source: '알뜰폰 전환 키워드 SA',
    landingTheme: '품질 안심 랜딩',
    keyMessage: 'U+ 동일 품질, 반값 요금',
    conversionRate: 2.4,
    bounceRate: 52.8,
    avgSessionTime: 68,
    color: '#E040FB',
    topFeatures: ['통신 품질 보증 배지', '속도 테스트 결과', '고객 리뷰 섹션'],
  },
  {
    type: 'Type C',
    label: 'U+ → 유모바일',
    description: 'LG U+ 기존 고객 대상',
    source: 'CRM 이메일/알림톡',
    landingTheme: '간편 전환 랜딩',
    keyMessage: '번호 그대로, 3분 전환',
    conversionRate: 6.2,
    bounceRate: 24.5,
    avgSessionTime: 45,
    color: '#2EE8A5',
    topFeatures: ['원클릭 전환 버튼', '기존 혜택 유지 안내', '전환 프로세스 3단계'],
  },
];

// ─── Core Web Vitals ───
export interface WebVital {
  metric: string;
  fullName: string;
  mobileBefore: number;
  mobileAfter: number;
  desktopBefore: number;
  desktopAfter: number;
  unit: string;
  goodThreshold: number;
  poorThreshold: number;
}

export const webVitals: WebVital[] = [
  {
    metric: 'LCP',
    fullName: 'Largest Contentful Paint',
    mobileBefore: 5.8,
    mobileAfter: 2.1,
    desktopBefore: 3.4,
    desktopAfter: 1.2,
    unit: 's',
    goodThreshold: 2.5,
    poorThreshold: 4.0,
  },
  {
    metric: 'FID',
    fullName: 'First Input Delay',
    mobileBefore: 280,
    mobileAfter: 45,
    desktopBefore: 120,
    desktopAfter: 18,
    unit: 'ms',
    goodThreshold: 100,
    poorThreshold: 300,
  },
  {
    metric: 'CLS',
    fullName: 'Cumulative Layout Shift',
    mobileBefore: 0.32,
    mobileAfter: 0.05,
    desktopBefore: 0.18,
    desktopAfter: 0.02,
    unit: '',
    goodThreshold: 0.1,
    poorThreshold: 0.25,
  },
];

export interface SpeedMetric {
  label: string;
  mobile: number;
  desktop: number;
  unit: string;
  color: string;
}

export const speedMetrics: SpeedMetric[] = [
  { label: 'TTFB', mobile: 0.42, desktop: 0.18, unit: 's', color: '#3B82F6' },
  { label: 'FCP', mobile: 1.4, desktop: 0.8, unit: 's', color: '#A78BFA' },
  { label: 'TTI', mobile: 3.2, desktop: 1.6, unit: 's', color: '#2EE8A5' },
  { label: 'TBT', mobile: 180, desktop: 52, unit: 'ms', color: '#FFB020' },
  { label: 'Speed Index', mobile: 3.8, desktop: 1.9, unit: 's', color: '#E040FB' },
];
