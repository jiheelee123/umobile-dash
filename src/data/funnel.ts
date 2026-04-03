import type { FunnelStage, UserSignal, SankeyLink, SankeyNode } from '@/lib/types';

// ============================================================
// 구매 여정 5단계 (Purchase Journey)
// ============================================================
export interface JourneyStage {
  id: string;
  stage: string;
  label: string;
  description: string;
  users: number;
  conversionRate: number;
  dropOffRate: number;
  avgDaysInStage: number;
  topChannels: string[];
  keySignals: string[];
  color: string;
  icon: string;
}

export const journeyStages: JourneyStage[] = [
  {
    id: 'explore_initial',
    stage: '초기탐색',
    label: '알뜰폰이 뭔지 검색 시작',
    description: '통신비 절감에 관심을 가지기 시작한 단계. 알뜰폰 개념, 장단점 등 기초 정보를 탐색',
    users: 284500,
    conversionRate: 100,
    dropOffRate: 0,
    avgDaysInStage: 7.2,
    topChannels: ['GEO/AI', '네이버 SA', '유튜브'],
    keySignals: ['알뜰폰 검색', '통신비 절약 검색', '카테고리 탐색'],
    color: '#60A5FA',
    icon: '🔍',
  },
  {
    id: 'explore_info',
    stage: '정보탐색',
    label: '요금제 비교, 후기 검색',
    description: '구체적 요금제를 비교하고 사용 후기를 적극적으로 검색하는 단계',
    users: 156800,
    conversionRate: 55.1,
    dropOffRate: 44.9,
    avgDaysInStage: 4.8,
    topChannels: ['네이버 SA', '구글 SA', '콘텐츠'],
    keySignals: ['요금제 비교 검색', '후기 탐색', '요금 시뮬레이터 사용'],
    color: '#A78BFA',
    icon: '📊',
  },
  {
    id: 'explore_experience',
    stage: '경험탐색',
    label: '실사용 후기, 커뮤니티 탐색',
    description: '실제 사용자 경험을 검증하는 단계. 커뮤니티, 블로그, 유튜브 리뷰 심층 탐색',
    users: 72400,
    conversionRate: 46.2,
    dropOffRate: 53.8,
    avgDaysInStage: 3.5,
    topChannels: ['콘텐츠', 'GEO/AI', '앰배서더'],
    keySignals: ['커뮤니티 방문', '리뷰 영상 시청', '블로그 후기 열람'],
    color: '#FBBF24',
    icon: '💬',
  },
  {
    id: 'purchase_confirm',
    stage: '구매확정',
    label: '가입 페이지 방문, 가격 최종 확인',
    description: '가입 의사를 확정하고 최종 가격/혜택을 확인하는 단계',
    users: 24800,
    conversionRate: 34.3,
    dropOffRate: 65.7,
    avgDaysInStage: 1.2,
    topChannels: ['네이버 SA', '리타겟팅', '카카오'],
    keySignals: ['가입 페이지 도달', '요금제 선택', '번호이동 조회'],
    color: '#FB923C',
    icon: '✅',
  },
  {
    id: 'post_purchase',
    stage: '구매이후',
    label: '추천, 리뷰 작성',
    description: '가입 완료 후 추천/리뷰를 작성하며 브랜드 옹호자로 전환되는 단계',
    users: 4820,
    conversionRate: 19.4,
    dropOffRate: 80.6,
    avgDaysInStage: 14.0,
    topChannels: ['카카오', '앰배서더', '메타 DA'],
    keySignals: ['리뷰 작성', '추천 링크 공유', '재가입/회선 추가'],
    color: '#E040FB',
    icon: '⭐',
  },
];

// ============================================================
// 라이프스테이지 기반 페르소나
// ============================================================
export interface PersonaData {
  id: string;
  name: string;
  age: string;
  lifeStage: string;
  motivation: string;
  painPoint: string;
  keyBehavior: string;
  primaryChannel: string;
  conversionPath: string;
  avgJourneyDays: number;
  conversionRate: number;
  color: string;
  icon: string;
}

export const personas: PersonaData[] = [
  {
    id: 'persona_mover',
    name: '이사 준비 절약러',
    age: '30대 초반',
    lifeStage: '이사를 앞두고 고정비 줄이기',
    motivation: '이사 비용 부담으로 통신비부터 절감하고 싶다',
    painPoint: '현재 3사 요금제 대비 품질 저하 우려',
    keyBehavior: '요금제 비교 시뮬레이터 반복 사용, 가격 중심 검색',
    primaryChannel: '네이버 SA → 요금제 비교 콘텐츠',
    conversionPath: '초기탐색 → 정보탐색 → 구매확정 (경험탐색 스킵)',
    avgJourneyDays: 8,
    conversionRate: 3.2,
    color: '#3B82F6',
    icon: '🏠',
  },
  {
    id: 'persona_wedding',
    name: '결혼 준비 최적화러',
    age: '30대 초중반',
    lifeStage: '결혼 준비 중 고정비 정리 & 가족요금제 통합',
    motivation: '신혼 가계부 최적화, 가족결합 할인 극대화',
    painPoint: '가족결합 조건 복잡, 어떤 요금제가 최적인지 불확실',
    keyBehavior: '가족요금제 검색, 결합할인 비교, 카카오톡 공유',
    primaryChannel: 'GEO/AI → 가족요금제 콘텐츠 → 카카오',
    conversionPath: '초기탐색 → 정보탐색 → 경험탐색 → 구매확정',
    avgJourneyDays: 12,
    conversionRate: 2.8,
    color: '#EC4899',
    icon: '💍',
  },
  {
    id: 'persona_unlocked',
    name: '자급제폰 유저',
    age: '20~30대',
    lifeStage: '자급제폰 구매 후 요금제 재검색',
    motivation: '기기 할부 없이 알뜰폰 요금제로 최대 절감',
    painPoint: '유심 개통 과정 복잡, eSIM 지원 여부 불확실',
    keyBehavior: 'eSIM/유심 관련 검색, 자급제 전용 요금제 탐색',
    primaryChannel: '구글 SA → 자급제 요금제 비교 → 가입 페이지',
    conversionPath: '정보탐색 → 구매확정 (빠른 전환)',
    avgJourneyDays: 4,
    conversionRate: 5.1,
    color: '#8B5CF6',
    icon: '📱',
  },
  {
    id: 'persona_firstjob',
    name: '사회초년생',
    age: '20대 초중반',
    lifeStage: '첫 자비 통신비 납부',
    motivation: '부모님 명의에서 독립, 최저 비용 요금제 탐색',
    painPoint: '알뜰폰 브랜드 신뢰도 낮음, 데이터 부족 우려',
    keyBehavior: '유튜브 리뷰 시청, 커뮤니티 후기 탐색, SNS 공유',
    primaryChannel: '유튜브 → 커뮤니티 후기 → 앰배서더 콘텐츠',
    conversionPath: '초기탐색 → 경험탐색 → 정보탐색 → 구매확정',
    avgJourneyDays: 15,
    conversionRate: 1.9,
    color: '#06B6D4',
    icon: '🎓',
  },
  {
    id: 'persona_proxy',
    name: '대리 가입자',
    age: '40~50대',
    lifeStage: '자녀/부모 세대 대리 가입',
    motivation: '가족 통신비 절약, 부모님 저가 요금제 개통',
    painPoint: '본인이 아닌 타인 명의 개통 절차 복잡',
    keyBehavior: '시니어 요금제 검색, 대리 개통 방법 검색',
    primaryChannel: '네이버 SA → 블로그 가이드 → 가입 페이지',
    conversionPath: '초기탐색 → 정보탐색 → 구매확정',
    avgJourneyDays: 6,
    conversionRate: 4.3,
    color: '#F59E0B',
    icon: '👨‍👩‍👧',
  },
];

// ============================================================
// 시그널 분류 기준 (Signal Classification)
// ============================================================
export interface SignalClassification {
  category: string;
  color: string;
  icon: string;
  description: string;
  signals: {
    name: string;
    weight: number;
    example: string;
  }[];
}

export const signalClassifications: SignalClassification[] = [
  {
    category: '인지 시그널',
    color: '#60A5FA',
    icon: '👁',
    description: '브랜드/카테고리를 처음 인식하는 단계의 행동 시그널',
    signals: [
      { name: '브랜드 검색', weight: 1, example: '"유모바일" 키워드 검색' },
      { name: '카테고리 검색', weight: 1, example: '"알뜰폰 추천" 검색' },
      { name: '광고 노출 클릭', weight: 2, example: 'DA 배너 클릭 후 랜딩' },
      { name: 'AI 검색 노출', weight: 2, example: 'ChatGPT/Gemini 경유 방문' },
    ],
  },
  {
    category: '고려 시그널',
    color: '#A78BFA',
    icon: '🔄',
    description: '적극적으로 비교/검토하는 단계의 행동 시그널',
    signals: [
      { name: '비교 검색', weight: 3, example: '"유모바일 vs 헬로모바일" 검색' },
      { name: '후기 탐색', weight: 3, example: '리뷰 페이지 2회 이상 방문' },
      { name: '요금제 상세 비교', weight: 4, example: '요금제 비교 페이지에서 2개 이상 플랜 조회' },
      { name: '요금 시뮬레이터 사용', weight: 4, example: '요금 계산기 2회 이상 사용' },
    ],
  },
  {
    category: '전환 시그널',
    color: '#2EE8A5',
    icon: '🎯',
    description: '구매/가입 직전 높은 의도를 보이는 행동 시그널',
    signals: [
      { name: '가입 페이지 도달', weight: 7, example: '/signup 페이지 진입' },
      { name: '요금제 선택', weight: 8, example: '특정 요금제 선택 후 다음 단계' },
      { name: '번호이동 조회', weight: 9, example: '번호이동 적격성 조회 완료' },
      { name: '결제 수단 입력', weight: 10, example: '카드/계좌 정보 입력 단계' },
    ],
  },
  {
    category: '이탈 시그널',
    color: '#FF4757',
    icon: '⚠',
    description: '전환 과정에서 이탈하는 행동 시그널 (리타겟팅 대상)',
    signals: [
      { name: '장바구니 이탈', weight: -3, example: '유심 선택 후 결제 미진행' },
      { name: '가입 중단', weight: -5, example: '가입 양식 50% 이상 작성 후 이탈' },
      { name: '비교 후 이탈', weight: -2, example: '비교 페이지 조회 후 세션 종료' },
      { name: '재방문 없음 (7일+)', weight: -4, example: '고려 단계 진입 후 7일간 미방문' },
    ],
  },
];

// ============================================================
// 3가지 유저 타입과 퍼널 매핑
// ============================================================
export interface UserTypeData {
  type: string;
  label: string;
  share: number;
  description: string;
  sensitivity: string;
  journeyPattern: string[];
  avgDays: number;
  conversionRate: number;
  dropOffStage: string;
  keyIntervention: string;
  color: string;
  stageDistribution: { stage: string; percentage: number }[];
}

export const userTypes: UserTypeData[] = [
  {
    type: 'Type A',
    label: '알뜰폰→알뜰폰 갈아타기',
    share: 45,
    description: '이미 알뜰폰 사용 중이나 더 좋은 혜택/요금제를 찾아 이동하는 유저',
    sensitivity: '혜택에 민감 — 캐시백, 쿠폰, 데이터 보너스에 즉각 반응',
    journeyPattern: ['정보탐색', '구매확정'],
    avgDays: 3.5,
    conversionRate: 5.8,
    dropOffStage: '구매확정',
    keyIntervention: '전환 시점 한정 혜택 오퍼 (유심비 무료, 첫 달 할인)',
    color: '#2EE8A5',
    stageDistribution: [
      { stage: '초기탐색', percentage: 10 },
      { stage: '정보탐색', percentage: 35 },
      { stage: '경험탐색', percentage: 5 },
      { stage: '구매확정', percentage: 40 },
      { stage: '구매이후', percentage: 10 },
    ],
  },
  {
    type: 'Type B',
    label: '3사→알뜰폰 첫 전환',
    share: 35,
    description: 'SKT/KT/LG U+ 등 대형 통신사에서 처음으로 알뜰폰으로 전환하는 유저',
    sensitivity: '품질 불안, 정보 부족 — 망 품질, 고객센터, 해지 위약금 걱정',
    journeyPattern: ['초기탐색', '정보탐색', '경험탐색', '구매확정'],
    avgDays: 14.2,
    conversionRate: 2.1,
    dropOffStage: '경험탐색',
    keyIntervention: '실사용 후기 콘텐츠 + 체험 프로모션 (7일 무료 체험)',
    color: '#FBBF24',
    stageDistribution: [
      { stage: '초기탐색', percentage: 25 },
      { stage: '정보탐색', percentage: 30 },
      { stage: '경험탐색', percentage: 25 },
      { stage: '구매확정', percentage: 15 },
      { stage: '구매이후', percentage: 5 },
    ],
  },
  {
    type: 'Type C',
    label: 'U+ 자회사→유모바일',
    share: 20,
    description: 'LG U+ 네트워크를 이미 사용 중이며 유모바일로 이전하는 유저',
    sensitivity: '같은 네트워크 — 전환 장벽 낮음, 가격만 확인하면 빠르게 전환',
    journeyPattern: ['정보탐색', '구매확정'],
    avgDays: 2.1,
    conversionRate: 8.4,
    dropOffStage: '구매확정',
    keyIntervention: 'U+ 기존 고객 전용 혜택 + 원클릭 전환 프로세스',
    color: '#E040FB',
    stageDistribution: [
      { stage: '초기탐색', percentage: 5 },
      { stage: '정보탐색', percentage: 25 },
      { stage: '경험탐색', percentage: 5 },
      { stage: '구매확정', percentage: 50 },
      { stage: '구매이후', percentage: 15 },
    ],
  },
];

// ============================================================
// 매체 역할 재정립 (Channel-Funnel Mapping)
// ============================================================
export interface ChannelRoleData {
  channel: string;
  role: string;
  funnelPosition: string;
  funnelCoverage: string[];
  description: string;
  kpi: string;
  budgetShare: number;
  efficiency: number;
  color: string;
  icon: string;
}

export const channelRoles: ChannelRoleData[] = [
  {
    channel: 'SA',
    role: '전환 직전 시그널 포착',
    funnelPosition: '하위 퍼널',
    funnelCoverage: ['구매확정', '구매이후'],
    description: '검색 의도가 명확한 유저를 전환으로 직결. 키워드별 입찰 최적화로 CPA 효율 극대화',
    kpi: 'CPA, CVR',
    budgetShare: 35,
    efficiency: 92,
    color: '#3B82F6',
    icon: '🎯',
  },
  {
    channel: 'DA',
    role: '잠재유저 선제 터치',
    funnelPosition: '상위 퍼널',
    funnelCoverage: ['초기탐색', '정보탐색'],
    description: '아직 검색 의도가 형성되지 않은 잠재 유저를 타겟팅하여 알뜰폰 인지도 확보',
    kpi: 'CPM, 도달률',
    budgetShare: 25,
    efficiency: 68,
    color: '#FFB020',
    icon: '📢',
  },
  {
    channel: '콘텐츠',
    role: '확신 부여',
    funnelPosition: '중간 퍼널',
    funnelCoverage: ['정보탐색', '경험탐색'],
    description: '비교/검토 단계 유저에게 실사용 후기, 전문 리뷰로 전환 확신을 부여',
    kpi: '체류시간, 전환기여율',
    budgetShare: 20,
    efficiency: 78,
    color: '#2EE8A5',
    icon: '📝',
  },
  {
    channel: 'GEO/AI',
    role: 'AI 검색 노출',
    funnelPosition: '전체 퍼널',
    funnelCoverage: ['초기탐색', '정보탐색', '경험탐색', '구매확정', '구매이후'],
    description: 'ChatGPT, Gemini, 네이버 AI 등 AI 검색에서 유모바일 언급률 확보. 전 단계 영향력',
    kpi: '언급률, AI 검색 CTR',
    budgetShare: 20,
    efficiency: 85,
    color: '#A78BFA',
    icon: '🤖',
  },
];

// ============================================================
// 이탈 단계별 분석 (Drop-off Analysis)
// ============================================================
export interface DropOffData {
  fromStage: string;
  toStage: string;
  dropOffUsers: number;
  dropOffRate: number;
  topReason: string;
  recoveryRate: number;
  intervention: string;
  interventionChannel: string;
  expectedLift: number;
  color: string;
}

export const dropOffAnalysis: DropOffData[] = [
  {
    fromStage: '초기탐색',
    toStage: '정보탐색',
    dropOffUsers: 127700,
    dropOffRate: 44.9,
    topReason: '알뜰폰 개념만 확인하고 구체적 행동 미전환',
    recoveryRate: 12,
    intervention: 'DA 리마케팅 + AI 검색 최적화로 재방문 유도',
    interventionChannel: 'DA + GEO',
    expectedLift: 8.5,
    color: '#60A5FA',
  },
  {
    fromStage: '정보탐색',
    toStage: '경험탐색',
    dropOffUsers: 84400,
    dropOffRate: 53.8,
    topReason: '요금제 비교 후 의사결정 보류 또는 추가 정보 탐색',
    recoveryRate: 18,
    intervention: '차별화 USP 콘텐츠 + 비교 리타겟팅 광고',
    interventionChannel: '콘텐츠 + RT',
    expectedLift: 12.3,
    color: '#A78BFA',
  },
  {
    fromStage: '경험탐색',
    toStage: '구매확정',
    dropOffUsers: 47600,
    dropOffRate: 65.7,
    topReason: '실사용 후기에서 부정적 경험 발견 또는 정보 불충분',
    recoveryRate: 22,
    intervention: '앰배서더 실사용 영상 + 체험 프로모션 제안',
    interventionChannel: '앰배서더 + SA',
    expectedLift: 15.7,
    color: '#FBBF24',
  },
  {
    fromStage: '구매확정',
    toStage: '구매이후',
    dropOffUsers: 19980,
    dropOffRate: 80.6,
    topReason: '가입 양식 복잡, 필요 서류 준비 포기, 가격 재비교',
    recoveryRate: 35,
    intervention: '간편가입 리마인드 + 한정 쿠폰 + 카카오 알림톡',
    interventionChannel: 'RT + 카카오',
    expectedLift: 22.4,
    color: '#FB923C',
  },
];

// ============================================================
// AI 추천 개입 전략 (per stage)
// ============================================================
export interface StageIntervention {
  stage: string;
  color: string;
  interventions: {
    action: string;
    channel: string;
    expectedImpact: string;
    priority: 'high' | 'medium' | 'low';
  }[];
}

export const stageInterventions: StageIntervention[] = [
  {
    stage: '초기탐색',
    color: '#60A5FA',
    interventions: [
      { action: 'GEO/AI 검색 최적화 콘텐츠 확대', channel: 'GEO/AI', expectedImpact: '인지 유저 +18%', priority: 'high' },
      { action: '알뜰폰 교육형 DA 소재 집행', channel: 'DA', expectedImpact: '초기 유입 +12%', priority: 'medium' },
      { action: '유튜브 숏폼 알뜰폰 설명 영상', channel: '유튜브', expectedImpact: '20대 인지도 +22%', priority: 'medium' },
    ],
  },
  {
    stage: '정보탐색',
    color: '#A78BFA',
    interventions: [
      { action: 'SA 비교 키워드 입찰가 15% 상향', channel: 'SA', expectedImpact: 'CVR +2.1%p', priority: 'high' },
      { action: '요금제 비교 인터랙티브 콘텐츠', channel: '콘텐츠', expectedImpact: '체류시간 +45%', priority: 'high' },
      { action: '경쟁사 이탈 유저 리타겟팅', channel: 'RT', expectedImpact: '재방문율 +28%', priority: 'medium' },
    ],
  },
  {
    stage: '경험탐색',
    color: '#FBBF24',
    interventions: [
      { action: '앰배서더 실사용 후기 시리즈', channel: '앰배서더', expectedImpact: '신뢰도 +35%', priority: 'high' },
      { action: '커뮤니티 Q&A 적극 대응', channel: '콘텐츠', expectedImpact: '부정 인식 -20%', priority: 'medium' },
      { action: '7일 무료 체험 프로모션', channel: 'DA + SA', expectedImpact: '경험→구매 CVR +4.2%p', priority: 'high' },
    ],
  },
  {
    stage: '구매확정',
    color: '#FB923C',
    interventions: [
      { action: '가입 UX 간소화 (5단계→3단계)', channel: '자사', expectedImpact: '완료율 +32%', priority: 'high' },
      { action: '이탈 유저 카카오 알림톡 발송', channel: '카카오', expectedImpact: '재전환율 15.4%', priority: 'high' },
      { action: '유심비 무료 + 첫 달 50% 할인', channel: 'SA + RT', expectedImpact: 'CPA -18%', priority: 'medium' },
    ],
  },
  {
    stage: '구매이후',
    color: '#E040FB',
    interventions: [
      { action: '추천인 리워드 프로그램 강화', channel: '카카오', expectedImpact: '추천 전환 +40%', priority: 'high' },
      { action: '가입 30일 후 만족도 설문 + 리뷰 유도', channel: '카카오', expectedImpact: '리뷰 작성률 +25%', priority: 'medium' },
      { action: '가족결합 업셀 캠페인', channel: 'SA + DA', expectedImpact: 'LTV +35%', priority: 'medium' },
    ],
  },
];

// ============================================================
// 기존 호환 데이터 (Legacy - 이전 페이지 구조 지원)
// ============================================================

// 5-Stage Funnel (기존 구조)
export const funnelStages: FunnelStage[] = [
  {
    stage: '인지',
    users: 284500,
    conversionRate: 100,
    dropOffRate: 0,
    topChannels: ['naver_sa', 'google_sa', 'geo'],
  },
  {
    stage: '관심',
    users: 156800,
    conversionRate: 55.1,
    dropOffRate: 44.9,
    topChannels: ['naver_sa', 'youtube', 'naver_gfa'],
  },
  {
    stage: '검토',
    users: 72400,
    conversionRate: 46.2,
    dropOffRate: 53.8,
    topChannels: ['google_sa', 'gdn_rt', 'meta_da'],
  },
  {
    stage: '의도',
    users: 24800,
    conversionRate: 34.3,
    dropOffRate: 65.7,
    topChannels: ['gdn_rt', 'naver_sa', 'kakao'],
  },
  {
    stage: '전환',
    users: 4820,
    conversionRate: 19.4,
    dropOffRate: 80.6,
    topChannels: ['naver_sa', 'google_sa', 'meta_da'],
  },
];

// Signal Segments
export interface SignalSegmentData {
  label: string;
  sublabel: string;
  scoreRange: string;
  count: number;
  percentage: number;
  trend: number;
  color: string;
  description: string;
}

export const signalSegments: SignalSegmentData[] = [
  {
    label: '탐색군',
    sublabel: '시그널 1-3점',
    scoreRange: '1–3',
    count: 142200,
    percentage: 72.4,
    trend: 8.3,
    color: '#60A5FA',
    description: '브랜드 첫 접촉 단계. 인지 및 관심 채널 노출 중심으로 시그널 강화 필요',
  },
  {
    label: '비교검토군',
    sublabel: '시그널 4-6점',
    scoreRange: '4–6',
    count: 38640,
    percentage: 19.7,
    trend: 4.1,
    color: '#FBBF24',
    description: '요금제 비교 및 리뷰 탐색 단계. 리타겟팅 및 콘텐츠 강화로 전환 유도',
  },
  {
    label: '전환임박군',
    sublabel: '시그널 7점+',
    scoreRange: '7+',
    count: 15580,
    percentage: 7.9,
    trend: 12.7,
    color: '#EF4444',
    description: '가입 직전 고의도 유저. SA 노출 강화 및 혜택 오퍼 즉시 제공 권장',
  },
];

// Sankey Flow Data
export const sankeyNodes: SankeyNode[] = [
  { name: 'GEO/AI', color: '#A78BFA' },
  { name: '네이버 SA', color: '#03C75A' },
  { name: '리타겟팅', color: '#2EE8A5' },
  { name: '메타 DA', color: '#0668E1' },
  { name: '전환', color: '#E040FB' },
];

export const sankeyLinks: SankeyLink[] = [
  { source: 'GEO/AI', target: '네이버 SA', value: 18400 },
  { source: 'GEO/AI', target: '메타 DA', value: 6200 },
  { source: '네이버 SA', target: '리타겟팅', value: 22100 },
  { source: '네이버 SA', target: '전환', value: 2840 },
  { source: '리타겟팅', target: '전환', value: 1460 },
  { source: '메타 DA', target: '리타겟팅', value: 5100 },
  { source: '메타 DA', target: '전환', value: 520 },
];

export interface FlowRow {
  from: string;
  to: string;
  value: number;
  fromColor: string;
  toColor: string;
}

export const flowRows: FlowRow[] = [
  { from: 'GEO/AI', to: '네이버 SA', value: 18400, fromColor: '#A78BFA', toColor: '#03C75A' },
  { from: 'GEO/AI', to: '메타 DA', value: 6200, fromColor: '#A78BFA', toColor: '#0668E1' },
  { from: '네이버 SA', to: '리타겟팅', value: 22100, fromColor: '#03C75A', toColor: '#2EE8A5' },
  { from: '네이버 SA', to: '전환', value: 2840, fromColor: '#03C75A', toColor: '#E040FB' },
  { from: '리타겟팅', to: '전환', value: 1460, fromColor: '#2EE8A5', toColor: '#E040FB' },
  { from: '메타 DA', to: '리타겟팅', value: 5100, fromColor: '#0668E1', toColor: '#2EE8A5' },
  { from: '메타 DA', to: '전환', value: 520, fromColor: '#0668E1', toColor: '#E040FB' },
];

export interface ChannelFlow {
  name: string;
  color: string;
  inflow: number;
  outflow: number;
  conversions: number;
}

export const channelFlows: ChannelFlow[] = [
  { name: 'GEO/AI', color: '#A78BFA', inflow: 0, outflow: 24600, conversions: 0 },
  { name: '네이버 SA', color: '#03C75A', inflow: 18400, outflow: 24940, conversions: 2840 },
  { name: '리타겟팅', color: '#2EE8A5', inflow: 27200, outflow: 1460, conversions: 1460 },
  { name: '메타 DA', color: '#0668E1', inflow: 6200, outflow: 5620, conversions: 520 },
  { name: '전환', color: '#E040FB', inflow: 4820, outflow: 0, conversions: 4820 },
];

// Signal Events (20 samples)
export const signalEvents: UserSignal[] = [
  {
    signalId: 'SIG-001',
    userId: 'U-84720',
    timestamp: '2026-03-28 14:32:11',
    event: '요금제 비교 페이지 3회 방문',
    score: 8,
    segment: '전환임박군',
    channel: 'naver_sa',
    page: '/plans/compare',
  },
  {
    signalId: 'SIG-002',
    userId: 'U-29183',
    timestamp: '2026-03-28 14:28:44',
    event: '가입 신청 양식 진입 후 이탈',
    score: 9,
    segment: '전환임박군',
    channel: 'google_sa',
    page: '/signup/step1',
  },
  {
    signalId: 'SIG-003',
    userId: 'U-57391',
    timestamp: '2026-03-28 14:21:07',
    event: '데이터 무제한 요금제 상세 조회',
    score: 6,
    segment: '비교검토군',
    channel: 'geo',
    page: '/plans/unlimited',
  },
  {
    signalId: 'SIG-004',
    userId: 'U-10284',
    timestamp: '2026-03-28 14:15:33',
    event: 'ChatGPT 알뜰폰 추천 경유 랜딩',
    score: 5,
    segment: '비교검토군',
    channel: 'geo',
    page: '/landing/ai-recommend',
  },
  {
    signalId: 'SIG-005',
    userId: 'U-93847',
    timestamp: '2026-03-28 14:09:52',
    event: '블로그 리뷰 콘텐츠 열람',
    score: 3,
    segment: '탐색군',
    channel: 'naver_gfa',
    page: '/blog/review-lte',
  },
  {
    signalId: 'SIG-006',
    userId: 'U-46201',
    timestamp: '2026-03-28 14:05:18',
    event: '유튜브 광고 시청 후 사이트 방문',
    score: 2,
    segment: '탐색군',
    channel: 'youtube',
    page: '/landing/youtube',
  },
  {
    signalId: 'SIG-007',
    userId: 'U-73029',
    timestamp: '2026-03-28 13:58:41',
    event: '가입 혜택 쿠폰 페이지 클릭',
    score: 7,
    segment: '전환임박군',
    channel: 'kakao',
    page: '/offers/coupon',
  },
  {
    signalId: 'SIG-008',
    userId: 'U-38172',
    timestamp: '2026-03-28 13:52:09',
    event: '네이버 SA 클릭 → 요금제 목록 조회',
    score: 4,
    segment: '비교검토군',
    channel: 'naver_sa',
    page: '/plans',
  },
  {
    signalId: 'SIG-009',
    userId: 'U-61847',
    timestamp: '2026-03-28 13:47:33',
    event: '경쟁사 비교 키워드 검색 후 방문',
    score: 6,
    segment: '비교검토군',
    channel: 'google_sa',
    page: '/compare/competitors',
  },
  {
    signalId: 'SIG-010',
    userId: 'U-24983',
    timestamp: '2026-03-28 13:41:17',
    event: 'GDN 리타겟팅 배너 클릭 재방문',
    score: 7,
    segment: '전환임박군',
    channel: 'gdn_rt',
    page: '/plans/detail',
  },
  {
    signalId: 'SIG-011',
    userId: 'U-85031',
    timestamp: '2026-03-28 13:35:58',
    event: '메타 DA 클릭 → 메인 랜딩 방문',
    score: 2,
    segment: '탐색군',
    channel: 'meta_da',
    page: '/landing/meta',
  },
  {
    signalId: 'SIG-012',
    userId: 'U-47621',
    timestamp: '2026-03-28 13:29:44',
    event: 'Gemini AI 유모바일 언급 경유 접속',
    score: 4,
    segment: '비교검토군',
    channel: 'geo',
    page: '/landing/ai-refer',
  },
  {
    signalId: 'SIG-013',
    userId: 'U-19284',
    timestamp: '2026-03-28 13:22:11',
    event: '요금제 시뮬레이터 2회 사용',
    score: 8,
    segment: '전환임박군',
    channel: 'naver_sa',
    page: '/tools/simulator',
  },
  {
    signalId: 'SIG-014',
    userId: 'U-60382',
    timestamp: '2026-03-28 13:16:37',
    event: '앰배서더 유튜브 영상 시청 후 랜딩',
    score: 3,
    segment: '탐색군',
    channel: 'ambassador',
    page: '/landing/ambassador',
  },
  {
    signalId: 'SIG-015',
    userId: 'U-73841',
    timestamp: '2026-03-28 13:10:02',
    event: '카카오 알림톡 수신 → 가입 페이지 진입',
    score: 9,
    segment: '전환임박군',
    channel: 'kakao',
    page: '/signup',
  },
  {
    signalId: 'SIG-016',
    userId: 'U-28473',
    timestamp: '2026-03-28 13:04:49',
    event: '네이버 GFA 배너 클릭 → 이벤트 페이지',
    score: 3,
    segment: '탐색군',
    channel: 'naver_gfa',
    page: '/events/spring',
  },
  {
    signalId: 'SIG-017',
    userId: 'U-94028',
    timestamp: '2026-03-28 12:58:23',
    event: '구글 SA 브랜드 키워드 클릭',
    score: 5,
    segment: '비교검토군',
    channel: 'google_sa',
    page: '/landing/brand',
  },
  {
    signalId: 'SIG-018',
    userId: 'U-53712',
    timestamp: '2026-03-28 12:51:44',
    event: '데이터 선택 → 결제 수단 선택 페이지',
    score: 10,
    segment: '전환임박군',
    channel: 'naver_sa',
    page: '/signup/payment',
  },
  {
    signalId: 'SIG-019',
    userId: 'U-37284',
    timestamp: '2026-03-28 12:45:09',
    event: '인포그래픽 콘텐츠 소셜 공유',
    score: 2,
    segment: '탐색군',
    channel: 'meta_da',
    page: '/content/infographic-5g',
  },
  {
    signalId: 'SIG-020',
    userId: 'U-82941',
    timestamp: '2026-03-28 12:38:57',
    event: '고객센터 FAQ 방문 후 가입 완료',
    score: 10,
    segment: '전환임박군',
    channel: 'gdn_rt',
    page: '/signup/complete',
  },
];
