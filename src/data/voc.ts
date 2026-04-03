import type { KpiData } from '@/lib/types';

// === VOC Types ===
export type VocChannel = 'blog' | 'youtube' | 'instagram';
export type Sentiment = 'positive' | 'neutral' | 'negative';
export type AlertSeverity = 'critical' | 'warning';
export type AlertStatus = 'new' | 'reviewing' | 'resolved' | 'dismissed';

export interface VocComment {
  commentId: string;
  channel: VocChannel;
  contentTitle: string;
  author: string;
  text: string;
  sentiment: Sentiment;
  sentimentScore: number;
  keywords: string[];
  publishedAt: string;
  likes: number;
  replied: boolean;
  repliedAt?: string;
}

export interface VocAlert {
  alertId: string;
  commentId: string;
  severity: AlertSeverity;
  status: AlertStatus;
  channel: VocChannel;
  summary: string;
  detectedAt: string;
  comment: VocComment;
}

export interface DailySentiment {
  date: string;
  positive: number;
  neutral: number;
  negative: number;
  total: number;
}

export interface ChannelVocSummary {
  channel: VocChannel;
  totalComments: number;
  positive: number;
  neutral: number;
  negative: number;
  responseRate: number;
  avgResponseTime: number;
}

export interface ContentVocRanking {
  contentId: string;
  title: string;
  channel: VocChannel;
  totalComments: number;
  positiveRatio: number;
  negativeRatio: number;
  topKeywords: string[];
}

export interface HourlyPattern {
  hour: number;
  count: number;
}

export interface KeywordItem {
  keyword: string;
  count: number;
  sentiment: Sentiment;
}

// === Seeded PRNG ===
function mulberry32(a: number) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(777);

function randInt(min: number, max: number) {
  return Math.floor(rand() * (max - min + 1)) + min;
}


// === KPI Data ===
export const vocKpis: KpiData[] = [
  {
    label: '총 댓글 수',
    value: 3847,
    format: 'number',
    trend: 12.3,
    trendLabel: '전월 대비',
    sparklineData: [2800, 3100, 2950, 3200, 3400, 3150, 3600, 3500, 3700, 3847],
    color: '#3B82F6',
  },
  {
    label: '긍정 비율',
    value: 68.5,
    format: 'percent',
    trend: 3.2,
    trendLabel: '전월 대비',
    sparklineData: [62, 64, 63, 65, 66, 64, 67, 66, 68, 68.5],
    color: '#2EE8A5',
  },
  {
    label: '부정 비율',
    value: 8.2,
    format: 'percent',
    trend: -1.8,
    trendLabel: '전월 대비',
    sparklineData: [12, 11, 10.5, 10, 9.8, 9.5, 9, 8.8, 8.5, 8.2],
    color: '#FF4757',
  },
  {
    label: '응답률',
    value: 74.3,
    format: 'percent',
    trend: 5.6,
    trendLabel: '전월 대비',
    sparklineData: [58, 60, 63, 65, 67, 68, 70, 71, 73, 74.3],
    color: '#E040FB',
  },
  {
    label: '평균 응답시간',
    value: 2.4,
    format: 'decimal',
    trend: -18.5,
    trendLabel: '전월 대비 (h)',
    sparklineData: [4.2, 3.8, 3.5, 3.2, 3.0, 2.9, 2.7, 2.6, 2.5, 2.4],
    color: '#FFB020',
  },
];

// === 30-Day Daily Sentiment ===
function generateDailySentiments(): DailySentiment[] {
  const data: DailySentiment[] = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(2026, 2, 31 - i);
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const positive = randInt(70, 110);
    const neutral = randInt(25, 45);
    const negative = randInt(5, 18);
    data.push({
      date: `${mm}/${dd}`,
      positive,
      neutral,
      negative,
      total: positive + neutral + negative,
    });
  }
  return data;
}
export const dailySentiments = generateDailySentiments();

// === Channel Summaries ===
export const channelSummaries: ChannelVocSummary[] = [
  {
    channel: 'blog',
    totalComments: 1245,
    positive: 872,
    neutral: 298,
    negative: 75,
    responseRate: 82.1,
    avgResponseTime: 1.8,
  },
  {
    channel: 'youtube',
    totalComments: 1832,
    positive: 1190,
    neutral: 458,
    negative: 184,
    responseRate: 68.5,
    avgResponseTime: 3.2,
  },
  {
    channel: 'instagram',
    totalComments: 770,
    positive: 570,
    neutral: 139,
    negative: 61,
    responseRate: 76.4,
    avgResponseTime: 2.1,
  },
];

// === Hourly Patterns ===
export const hourlyPatterns: HourlyPattern[] = [
  { hour: 0, count: 23 }, { hour: 1, count: 12 }, { hour: 2, count: 8 },
  { hour: 3, count: 5 }, { hour: 4, count: 4 }, { hour: 5, count: 7 },
  { hour: 6, count: 18 }, { hour: 7, count: 42 }, { hour: 8, count: 78 },
  { hour: 9, count: 125 }, { hour: 10, count: 156 }, { hour: 11, count: 168 },
  { hour: 12, count: 195 }, { hour: 13, count: 178 }, { hour: 14, count: 162 },
  { hour: 15, count: 145 }, { hour: 16, count: 138 }, { hour: 17, count: 152 },
  { hour: 18, count: 185 }, { hour: 19, count: 210 }, { hour: 20, count: 232 },
  { hour: 21, count: 198 }, { hour: 22, count: 112 }, { hour: 23, count: 54 },
];

// === Top Keywords ===
export const topKeywords: KeywordItem[] = [
  { keyword: '요금합리적', count: 312, sentiment: 'positive' },
  { keyword: '데이터충분', count: 245, sentiment: 'positive' },
  { keyword: '가성비', count: 228, sentiment: 'positive' },
  { keyword: '개통간편', count: 195, sentiment: 'positive' },
  { keyword: '통화품질좋음', count: 178, sentiment: 'positive' },
  { keyword: '고객센터친절', count: 156, sentiment: 'positive' },
  { keyword: '앱편리', count: 142, sentiment: 'positive' },
  { keyword: '속도만족', count: 134, sentiment: 'positive' },
  { keyword: '추천', count: 289, sentiment: 'positive' },
  { keyword: '속도불만', count: 89, sentiment: 'negative' },
  { keyword: '개통복잡', count: 67, sentiment: 'negative' },
  { keyword: '연결끊김', count: 52, sentiment: 'negative' },
  { keyword: '고객센터불만', count: 45, sentiment: 'negative' },
  { keyword: '약정불만', count: 38, sentiment: 'negative' },
  { keyword: '커버리지부족', count: 34, sentiment: 'negative' },
  { keyword: '보통', count: 198, sentiment: 'neutral' },
  { keyword: '무난함', count: 145, sentiment: 'neutral' },
  { keyword: '그냥저냥', count: 112, sentiment: 'neutral' },
  { keyword: '가격비교', count: 98, sentiment: 'neutral' },
  { keyword: '문의', count: 87, sentiment: 'neutral' },
];

// === Content VOC Rankings ===
export const contentRankings: ContentVocRanking[] = [
  { contentId: 'C001', title: '유모바일 5G 요금제 완벽 가이드', channel: 'blog', totalComments: 487, positiveRatio: 78.2, negativeRatio: 4.3, topKeywords: ['요금합리적', '가성비', '추천'] },
  { contentId: 'C002', title: '유모바일 vs 알뜰폰 비교 리뷰', channel: 'youtube', totalComments: 623, positiveRatio: 65.8, negativeRatio: 12.1, topKeywords: ['가격비교', '속도만족', '데이터충분'] },
  { contentId: 'C003', title: '유모바일 개통 후기 브이로그', channel: 'youtube', totalComments: 412, positiveRatio: 72.3, negativeRatio: 8.5, topKeywords: ['개통간편', '추천', '가성비'] },
  { contentId: 'C004', title: '유모바일 3개월 사용 솔직 후기', channel: 'blog', totalComments: 356, positiveRatio: 69.1, negativeRatio: 9.8, topKeywords: ['속도만족', '통화품질좋음', '보통'] },
  { contentId: 'C005', title: '유모바일 신규 프로모션 안내', channel: 'instagram', totalComments: 289, positiveRatio: 81.3, negativeRatio: 3.1, topKeywords: ['추천', '가성비', '요금합리적'] },
  { contentId: 'C006', title: '유모바일 앱 사용법 튜토리얼', channel: 'youtube', totalComments: 198, positiveRatio: 74.7, negativeRatio: 6.6, topKeywords: ['앱편리', '개통간편', '추천'] },
  { contentId: 'C007', title: '유모바일 고객 인터뷰 시리즈', channel: 'instagram', totalComments: 234, positiveRatio: 76.5, negativeRatio: 5.1, topKeywords: ['고객센터친절', '추천', '만족'] },
  { contentId: 'C008', title: '데이터 무제한 요금제 출시', channel: 'blog', totalComments: 402, positiveRatio: 62.4, negativeRatio: 14.7, topKeywords: ['데이터충분', '속도불만', '가격비교'] },
  { contentId: 'C009', title: '유모바일 커버리지 지도 업데이트', channel: 'instagram', totalComments: 167, positiveRatio: 55.1, negativeRatio: 18.6, topKeywords: ['커버리지부족', '속도불만', '문의'] },
  { contentId: 'C010', title: '유모바일 X 인기 유튜버 콜라보', channel: 'youtube', totalComments: 579, positiveRatio: 82.9, negativeRatio: 3.8, topKeywords: ['추천', '가성비', '요금합리적'] },
];

// === Sample Comments ===
const commentTemplates: { text: string; sentiment: Sentiment; score: number; keywords: string[] }[] = [
  { text: '유모바일 요금이 정말 합리적이에요! 다른 알뜰폰 쓰다가 넘어왔는데 만족합니다.', sentiment: 'positive', score: 0.92, keywords: ['요금합리적', '만족'] },
  { text: '개통 과정이 생각보다 간편해서 놀랐어요. 10분도 안 걸렸네요.', sentiment: 'positive', score: 0.88, keywords: ['개통간편'] },
  { text: '데이터 속도가 생각보다 괜찮아요. 유튜브 4K도 잘 나옵니다.', sentiment: 'positive', score: 0.85, keywords: ['속도만족', '데이터충분'] },
  { text: '가성비 최고! 친구한테도 추천했어요 ㅎㅎ', sentiment: 'positive', score: 0.95, keywords: ['가성비', '추천'] },
  { text: '고객센터 상담원이 정말 친절하게 안내해주셨어요.', sentiment: 'positive', score: 0.89, keywords: ['고객센터친절'] },
  { text: '앱이 깔끔하고 사용하기 편해요. 데이터 잔량 확인도 쉽고요.', sentiment: 'positive', score: 0.82, keywords: ['앱편리'] },
  { text: '통화 품질이 좋아요. LG U+ 망이라 그런지 끊김이 없어요.', sentiment: 'positive', score: 0.87, keywords: ['통화품질좋음'] },
  { text: '3개월 사용 중인데 아직까지 문제없이 잘 쓰고 있습니다.', sentiment: 'positive', score: 0.78, keywords: ['만족'] },
  { text: '5G 속도는 체감이 확실히 다르네요. 바꾸길 잘했어요.', sentiment: 'positive', score: 0.91, keywords: ['속도만족', '추천'] },
  { text: '유모바일 프로모션으로 가입했는데 혜택이 알차요!', sentiment: 'positive', score: 0.86, keywords: ['요금합리적', '가성비'] },
  { text: '지하철에서 데이터 속도가 너무 느려서 불편합니다.', sentiment: 'negative', score: 0.15, keywords: ['속도불만'] },
  { text: '개통 과정이 복잡하고 시간이 오래 걸려요. 개선이 필요합니다.', sentiment: 'negative', score: 0.22, keywords: ['개통복잡'] },
  { text: '통화 중에 자꾸 끊기네요. 이게 5G 품질인가요?', sentiment: 'negative', score: 0.12, keywords: ['연결끊김', '속도불만'] },
  { text: '고객센터 연결이 너무 오래 걸립니다. 30분 넘게 기다렸어요.', sentiment: 'negative', score: 0.18, keywords: ['고객센터불만'] },
  { text: '약정 조건이 불합리해요. 해지 위약금이 너무 높습니다.', sentiment: 'negative', score: 0.2, keywords: ['약정불만'] },
  { text: '시골 지역에서는 커버리지가 부족한 것 같아요.', sentiment: 'negative', score: 0.28, keywords: ['커버리지부족'] },
  { text: '앱에서 요금 조회가 가끔 안 돼요. 오류가 자주 나요.', sentiment: 'negative', score: 0.25, keywords: ['앱편리'] },
  { text: '데이터 속도 제한이 걸리면 너무 느려져요.', sentiment: 'negative', score: 0.19, keywords: ['속도불만', '데이터충분'] },
  { text: '보통이에요. 크게 좋지도 나쁘지도 않은 서비스입니다.', sentiment: 'neutral', score: 0.52, keywords: ['보통'] },
  { text: '가격 대비 무난한 것 같아요. 특별히 불만은 없습니다.', sentiment: 'neutral', score: 0.55, keywords: ['무난함', '가격비교'] },
  { text: '그냥 저냥 쓸만해요. 대단한 건 없지만요.', sentiment: 'neutral', score: 0.48, keywords: ['그냥저냥'] },
  { text: '다른 알뜰폰이랑 비교 중인데 어떤게 나을까요?', sentiment: 'neutral', score: 0.5, keywords: ['가격비교', '문의'] },
  { text: '아직 개통 전인데 후기가 궁금해서 봅니다.', sentiment: 'neutral', score: 0.5, keywords: ['문의'] },
  { text: '요금제 종류가 다양했으면 좋겠어요.', sentiment: 'neutral', score: 0.45, keywords: ['문의', '요금합리적'] },
  { text: '지인이 추천해서 관심갖고 보고 있어요.', sentiment: 'neutral', score: 0.53, keywords: ['추천', '문의'] },
];

const channels: VocChannel[] = ['blog', 'youtube', 'instagram'];
const channelContentTitles: Record<VocChannel, string[]> = {
  blog: ['유모바일 5G 요금제 완벽 가이드', '3개월 사용 솔직 후기', '데이터 무제한 요금제 출시'],
  youtube: ['유모바일 vs 알뜰폰 비교 리뷰', '개통 후기 브이로그', '앱 사용법 튜토리얼', '인기 유튜버 콜라보'],
  instagram: ['신규 프로모션 안내', '고객 인터뷰 시리즈', '커버리지 지도 업데이트'],
};
const authorPool = [
  '행복한토끼', '별빛여행자', '맛있는하루', '파란하늘', '즐거운일상',
  '커피러버', '산책좋아', '음악천국', '독서왕', '운동매니아',
  '여행가고싶다', '코딩왕', '디자인러버', '사진작가꿈', '맛집탐방',
  '자전거타자', '강아지사랑', '고양이집사', '영화광', '게임마스터',
  '요리사꿈나무', '피아노치는곰', '바다가좋아', '산이좋아', '꽃을키우자',
  '새벽산책러', '밤하늘별', '초록식물', '달콤한케이크', '시원한바람',
];

function generateComments(): VocComment[] {
  const comments: VocComment[] = [];
  for (let i = 0; i < 50; i++) {
    const template = commentTemplates[i % commentTemplates.length];
    const channel = channels[i % 3];
    const titles = channelContentTitles[channel];
    const hoursAgo = randInt(0, 72);
    const replied = template.sentiment !== 'negative' ? rand() > 0.3 : rand() > 0.65;

    comments.push({
      commentId: `VOC-${String(i + 1).padStart(3, '0')}`,
      channel,
      contentTitle: titles[i % titles.length],
      author: authorPool[i % authorPool.length],
      text: template.text,
      sentiment: template.sentiment,
      sentimentScore: template.score,
      keywords: template.keywords,
      publishedAt: `${hoursAgo}시간 전`,
      likes: randInt(0, 120),
      replied,
      repliedAt: replied ? `${Math.max(0, hoursAgo - randInt(1, 4))}시간 전` : undefined,
    });
  }
  return comments;
}
export const vocComments = generateComments();

// === Alerts (Negative VOC) ===
function generateAlerts(): VocAlert[] {
  const negativeComments = vocComments.filter((c) => c.sentiment === 'negative');
  const statuses: AlertStatus[] = ['new', 'new', 'new', 'reviewing', 'reviewing', 'resolved', 'resolved', 'resolved'];
  return negativeComments.slice(0, 8).map((comment, i) => ({
    alertId: `ALERT-${String(i + 1).padStart(3, '0')}`,
    commentId: comment.commentId,
    severity: (comment.sentimentScore < 0.2 ? 'critical' : 'warning') as AlertSeverity,
    status: statuses[i],
    channel: comment.channel,
    summary: comment.text.slice(0, 40) + '...',
    detectedAt: comment.publishedAt,
    comment,
  }));
}
export const vocAlerts = generateAlerts();
