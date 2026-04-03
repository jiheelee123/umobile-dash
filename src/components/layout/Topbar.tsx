'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Calendar, Filter, Download, Bell, ChevronDown } from 'lucide-react';

const PAGE_TITLES: Record<string, string> = {
  '/overview': 'Control Tower',
  '/funnel': '풀퍼널 시그널',
  '/sa-optimize': 'SA 최적화',
  '/landing': '랜딩 최적화',
  '/content': '콘텐츠 기여도',
  '/geo-ai': 'GEO/AI 검색',
  '/creative': '크리에이티브',
  '/ambassador': '앰배서더',
  '/competition': '경쟁사 분석',
  '/ai-agents': 'AI 에이전트',
  '/voc': 'VOC 관리',
};

export default function Topbar() {
  const pathname = usePathname();
  const [clock, setClock] = useState('');

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const ss = String(now.getSeconds()).padStart(2, '0');
      setClock(`${hh}:${mm}:${ss}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const pageTitle = PAGE_TITLES[pathname] ?? 'U+ 유모바일';

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-topbar/80 backdrop-blur-xl px-6">
      {/* Left: breadcrumb + title */}
      <div className="flex items-center gap-4">
        <div className="flex flex-col gap-0.5">
          <div className="text-[10px] text-text-4 tracking-wide">
            대시보드 &rsaquo; {pageTitle}
          </div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-[15px] font-semibold text-text-1 leading-none">
              {pageTitle}
            </h2>
            <div className="flex items-center gap-1 rounded-full bg-uplus/10 px-2.5 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-uplus animate-pulse-slow" />
              <span className="text-[10px] font-medium text-uplus">LIVE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right: controls */}
      <div className="flex items-center gap-3">
        {/* Real-time clock */}
        <div className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-good flex-shrink-0" />
          <span className="font-mono-data text-[12px] text-text-2 tabular-nums tracking-widest">
            {clock}
          </span>
        </div>

        {/* System / version badge */}
        <div className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 cursor-pointer hover:border-border-lit transition-colors">
          <span className="text-[11px] text-text-3">시스템</span>
          <span className="rounded bg-uplus/15 px-1.5 py-0.5 text-[9px] font-bold text-uplus tracking-wide">
            v2.4.1
          </span>
          <ChevronDown size={11} className="text-text-4" />
        </div>

        {/* Date Range */}
        <button className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-[12px] text-text-2 hover:border-border-lit transition-colors">
          <Calendar size={13} />
          <span>2026.03.01 - 2026.03.31</span>
        </button>

        {/* Channel Filter */}
        <button className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-[12px] text-text-2 hover:border-border-lit transition-colors">
          <Filter size={13} />
          <span>전체 채널</span>
        </button>

        {/* Notifications */}
        <button className="relative flex items-center justify-center h-8 w-8 rounded-lg border border-border bg-card hover:border-border-lit transition-colors">
          <Bell size={14} className="text-text-3" />
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-uplus text-[9px] font-bold text-white">3</span>
        </button>

        {/* Export */}
        <button className="flex items-center gap-2 rounded-lg bg-uplus/10 px-3 py-1.5 text-[12px] font-medium text-uplus hover:bg-uplus/20 transition-colors">
          <Download size={13} />
          <span>Export</span>
        </button>
      </div>
    </header>
  );
}
