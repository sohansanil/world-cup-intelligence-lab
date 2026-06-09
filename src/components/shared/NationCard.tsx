import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { BadgeColor } from './BadgeChip';

export interface Badge {
  id: string;
  name: string;
  icon: string;
  color: BadgeColor;
}

export interface NationCardProps {
  slug: string;
  name: string;
  flag: string;
  dominanceIndex: number;
  titles: number;
  record: { wins: number; draws: number; losses: number };
  badges: Badge[];
  cardImage?: string;
  className?: string;
}

export default function NationCard({ slug, name, flag, dominanceIndex, titles, record, badges, cardImage, className }: NationCardProps) {
  const isChampion = titles > 0;
  const imageSrc = cardImage || "/nation-cards/generic-card.png";

  return (
    <Link href={`/teams/${slug}`} className={cn(
      "group relative flex flex-col w-full aspect-[5/7] rounded-2xl overflow-hidden transition-all duration-300",
      "hover:shadow-[0_20px_40px_rgba(15,23,42,0.4)] hover:-translate-y-2 bg-deepblue",
      isChampion && "ring-2 ring-gold/50",
      className
    )}>
      
      {/* Background Artwork - Takes up the entire card */}
      <Image 
        src={imageSrc} 
        alt={`${name} card artwork`} 
        fill 
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        className="object-cover z-0 transition-transform duration-700 group-hover:scale-105" 
      />
      
      {/* Dark Gradient Overlay for text readability in the center/bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-deepblue/10 via-deepblue/50 to-deepblue/95 z-10 pointer-events-none transition-opacity duration-300 group-hover:opacity-80" />

      {/* Content Overlay (Centered within the blank frame area) */}
      <div className="absolute inset-0 z-20 flex flex-col p-6">
        
        {/* Main Content Area - Centered to fit inside the artwork frame */}
        <div className="flex-1 flex flex-col justify-center items-center text-center mt-8">
          
          {/* Nation Name & Flag */}
          <div className="flex flex-col items-center mb-6">
            <span className="text-5xl mb-3 drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:scale-110" aria-hidden="true">{flag}</span>
            <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-white uppercase tracking-tight drop-shadow-md leading-none">
              {name}
            </h3>
          </div>

          {/* Key Stats inside the frame */}
          <div className="flex items-center justify-center gap-6 w-full">
            {/* Dominance Index */}
            <div className="flex flex-col items-center">
              <span className="font-stats font-bold text-5xl leading-none text-gold drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                {dominanceIndex}
              </span>
              <span className="font-body text-[10px] uppercase tracking-widest text-text-inverse/80 mt-1.5 font-semibold">
                Dom Index
              </span>
            </div>
            
            <div className="w-px h-12 bg-text-inverse/20" />
            
            {/* Record */}
            <div className="flex flex-col items-center opacity-80">
              <span className="font-stats font-medium text-xl leading-none text-white drop-shadow-sm mb-1">
                {record.wins}W
              </span>
              <span className="font-body text-[10px] uppercase tracking-widest text-white/70 font-medium">
                {record.draws}D &middot; {record.losses}L
              </span>
            </div>
          </div>

          {/* Championship Tag */}
          {isChampion && (
            <div className="mt-6 px-4 py-1.5 bg-gold/20 backdrop-blur-md border border-gold/40 rounded-full shadow-lg">
              <span className="font-medium text-gold text-xs uppercase tracking-wider">{titles}&times; World Champion</span>
            </div>
          )}

        </div>

        {/* Hover Reveal Badges Footer */}
        <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-300 overflow-hidden transform translate-y-4 group-hover:translate-y-0 flex flex-wrap justify-center gap-2 pt-4">
          {badges.map((badge) => (
            <div key={badge.id} className="bg-deepblue/90 backdrop-blur-sm border border-border/20 px-2.5 py-1.5 rounded text-[10px] font-semibold tracking-wide text-white flex items-center gap-1.5 shadow-lg">
              <span>{badge.icon}</span>
              <span className="uppercase">{badge.name}</span>
            </div>
          ))}
        </div>
        
      </div>
    </Link>
  );
}
