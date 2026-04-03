import { cn } from '@/lib/utils';

interface SectionWrapperProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  action?: React.ReactNode;
}

export default function SectionWrapper({ title, subtitle, children, className, action }: SectionWrapperProps) {
  return (
    <section className={cn('glass-card p-5', className)}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-[14px] font-semibold text-text-1">{title}</h3>
          {subtitle && <p className="text-[11px] text-text-3 mt-0.5">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
