import { cn } from '@/lib/utils'; // we'll need a simple utils file for cn

export type BadgeColor = 'gold' | 'azure' | 'green' | 'crimson' | 'navy';

interface BadgeChipProps {
  name: string;
  icon?: string;
  color?: BadgeColor;
  className?: string;
}

export default function BadgeChip({ name, icon, color = 'gold', className }: BadgeChipProps) {
  
  const colorStyles = {
    gold: "bg-gold/15 text-gold border-gold/20",
    azure: "bg-azure/15 text-azure border-azure/20",
    green: "bg-green-pitch/15 text-green-pitch border-green-pitch/20",
    crimson: "bg-crimson/15 text-crimson border-crimson/20",
    navy: "bg-deepblue/15 text-deepblue border-deepblue/20"
  };

  return (
    <div className={cn(
      "inline-flex items-center px-3 py-1 rounded-full border text-xs font-body font-medium uppercase tracking-wide",
      colorStyles[color],
      className
    )}>
      {icon && <span className="mr-1.5 text-sm">{icon}</span>}
      {name}
    </div>
  );
}
