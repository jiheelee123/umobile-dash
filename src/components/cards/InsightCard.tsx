'use client';

import { useEffect, useState } from 'react';
import { Bot, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface InsightCardProps {
  title: string;
  description: string;
  severity?: 'high' | 'medium' | 'low';
  action?: string;
}

export default function InsightCard({ title, description, severity = 'medium', action }: InsightCardProps) {
  const [displayText, setDisplayText] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= description.length) {
        setDisplayText(description.slice(0, i));
        i++;
      } else {
        setDone(true);
        clearInterval(interval);
      }
    }, 8);
    return () => clearInterval(interval);
  }, [description]);

  return (
    <div className={cn(
      'glass-card p-4 border-l-[3px] animate-slide-up',
      severity === 'high' ? 'border-l-crit' :
      severity === 'medium' ? 'border-l-warn' : 'border-l-good'
    )}>
      <div className="flex items-start gap-3">
        <div
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
          style={{
            background: 'linear-gradient(135deg, rgba(102,126,234,0.3), rgba(118,75,162,0.3))',
            border: '1px solid rgba(102,126,234,0.2)',
          }}
        >
          <Bot size={14} className="text-white/80" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[12px] font-semibold text-text-1">{title}</span>
            <span
              className="relative flex items-center gap-1 text-[9px] font-medium rounded-full px-1.5 py-0.5 overflow-hidden"
              style={{
                color: 'rgba(244,143,177,0.85)',
                background: 'rgba(224,64,251,0.06)',
                border: '1px solid rgba(224,64,251,0.15)',
              }}
            >
              {/* Shimmer sweep */}
              <span
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.12) 50%, transparent 100%)',
                  backgroundSize: '200% 100%',
                  animation: 'shimmer 2.5s ease-in-out infinite',
                }}
              />
              <Sparkles size={8} className="relative" />
              <span className="relative">AI 분석</span>
            </span>
          </div>
          <p className="text-[12px] text-text-2 leading-relaxed">
            {displayText}
            {!done && <span className="inline-block w-[1px] h-3.5 bg-uplus/70 ml-0.5 animate-pulse" />}
          </p>
          {action && done && (
            <button className="mt-2 text-[11px] font-medium text-madup hover:text-madup-lite transition-colors">
              {action} →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
