'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard, GitBranch, FileText, Globe,
  Palette, Users, Swords, Bot, Activity,
  Search, MousePointerClick, MessageCircleMore,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV_SECTIONS = [
  {
    label: 'OVERVIEW',
    items: [
      { href: '/overview', label: 'Control Tower', icon: LayoutDashboard, badge: null },
      { href: '/funnel', label: '풀퍼널 시그널', icon: GitBranch, badge: null },
    ],
  },
  {
    label: 'PERFORMANCE',
    items: [
      { href: '/sa-optimize', label: 'SA 최적화', icon: Search, badge: null },
      { href: '/landing', label: '랜딩 최적화', icon: MousePointerClick, badge: null },
    ],
  },
  {
    label: 'ANALYTICS',
    items: [
      { href: '/content', label: '콘텐츠 기여도', icon: FileText, badge: null },
      { href: '/geo-ai', label: 'GEO/AI 검색', icon: Globe, badge: null },
      { href: '/creative', label: '크리에이티브', icon: Palette, badge: '3' },
    ],
  },
  {
    label: 'MANAGEMENT',
    items: [
      { href: '/ambassador', label: '앰배서더', icon: Users, badge: null },
      { href: '/competition', label: '경쟁사 분석', icon: Swords, badge: '!' },
      { href: '/voc', label: 'VOC 관리', icon: MessageCircleMore, badge: '2' },
    ],
  },
  {
    label: 'AI ENGINE',
    items: [
      { href: '/ai-agents', label: 'AI 에이전트', icon: Bot, badge: null },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-[240px] flex-col bg-sidebar border-r border-border">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-border/60 bg-gradient-to-b from-white/[0.02] to-transparent">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-uplus/20 ring-1 ring-uplus/30">
          <span className="text-uplus font-bold text-sm">U+</span>
        </div>
        <div>
          <div className="text-sm font-semibold text-text-1 tracking-tight">유모바일</div>
          <div className="text-[10px] text-text-3 tracking-wide">× MADUP AI</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {NAV_SECTIONS.map((section, sectionIdx) => (
          <div key={section.label}>
            {sectionIdx > 0 && (
              <div className="mx-2 my-3 border-t border-border/25" />
            )}
            <div className="px-2 mb-2 mt-1 text-[10px] font-semibold tracking-widest text-text-4 uppercase">
              {section.label}
            </div>
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-all duration-200',
                      isActive
                        ? 'text-uplus border-l-[2px] border-uplus ml-0 [background:linear-gradient(90deg,rgba(224,64,251,0.08)_0%,transparent_100%)]'
                        : 'text-text-3 hover:text-text-1 hover:bg-white/[0.03]'
                    )}
                  >
                    <Icon size={16} className={isActive ? 'text-uplus' : ''} />
                    <span className="flex-1">{item.label}</span>
                    {item.badge !== null && (
                      <span
                        className={cn(
                          'flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-bold',
                          item.badge === '!'
                            ? 'bg-amber-500/20 text-amber-400'
                            : 'bg-uplus/20 text-uplus'
                        )}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* System Status */}
      <div className="border-t border-border/30 px-4 py-3 space-y-1.5">
        <div className="text-[9px] font-semibold tracking-widest text-text-4/60 uppercase mb-2">
          시스템 상태
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-good/80 flex-shrink-0" />
            <span className="text-[10px] text-text-4">데이터 동기화</span>
          </div>
          <span className="text-[10px] font-medium text-good/80">실시간</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-text-4/70">마지막 업데이트</span>
          <span className="text-[10px] text-text-4">2분 전</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-good/80 flex-shrink-0" />
            <span className="text-[10px] text-text-4">API 연결</span>
          </div>
          <span className="text-[10px] font-medium text-good/80">정상</span>
        </div>
      </div>

      {/* Agent Status */}
      <div className="border-t border-border/30 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Activity size={13} className="text-good/70" />
            <span className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-good animate-pulse-slow" />
          </div>
          <span className="text-[10px] text-text-4">50개 AI 에이전트 활성</span>
        </div>
      </div>
    </aside>
  );
}
