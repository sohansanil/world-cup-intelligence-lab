import { cn } from '@/lib/utils';

interface StatBlockProps {
  value: string | number;
  label: string;
  className?: string;
  lightMode?: boolean; // if true, uses deep blue for number instead of white/gold
}

export default function StatBlock({ value, label, className, lightMode = false }: StatBlockProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center text-center", className)}>
      <div className={cn(
        "font-stats font-bold leading-tight",
        lightMode ? "text-4xl md:text-5xl text-deepblue" : "text-4xl md:text-5xl text-surface"
      )}>
        {value}
      </div>
      <div className={cn(
        "font-body text-[11px] md:text-xs uppercase tracking-widest font-medium mt-1",
        lightMode ? "text-text-secondary" : "text-text-tertiary"
      )}>
        {label}
      </div>
    </div>
  );
}
