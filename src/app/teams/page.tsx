import NationCard from "@/components/shared/NationCard";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";

export default async function TeamsExplorerPage({ searchParams }: { searchParams: { filter?: string } }) {
  const activeFilter = searchParams?.filter || 'All';

  let whereClause = {};
  if (activeFilter === 'Champions') {
    whereClause = { titles: { gt: 0 } };
  } else if (['UEFA', 'CONMEBOL', 'CONCACAF', 'CAF', 'AFC'].includes(activeFilter)) {
    whereClause = { confederation: { contains: activeFilter } };
  }

  const nations = await prisma.team.findMany({
    where: whereClause,
    orderBy: { dominanceIndex: 'desc' },
  });

  const filters = ['All', 'Champions', 'UEFA', 'CONMEBOL', 'CONCACAF', 'CAF', 'AFC'];

  return (
    <div className="relative w-full bg-background min-h-screen pb-24">
      {/* Background Image */}
      <div className="fixed inset-0 z-0 opacity-40 pointer-events-none">
        <Image 
          src="/hero/pastel_bg.png" 
          alt="World Cup Background" 
          fill 
          className="object-cover"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        
        {/* Header */}
        <div className="mb-12">
          <h1 className="font-display font-bold text-4xl md:text-[48px] text-deepblue leading-tight mb-2 drop-shadow-sm">
            ALL NATIONS
          </h1>
          <p className="font-body text-text-secondary text-base md:text-lg">
            Every nation that has competed in the FIFA World Cup
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-3 mb-10">
          {filters.map(f => {
            const isActive = activeFilter === f;
            return (
              <Link
                key={f}
                href={f === 'All' ? '/teams' : `/teams?filter=${f}`}
                className={`px-4 py-1.5 rounded-full font-body font-medium text-sm transition-colors ${
                  isActive 
                    ? 'bg-gold text-deepblue hover:bg-gold/90' 
                    : 'bg-surface border border-border text-text-secondary hover:border-gold hover:text-deepblue'
                }`}
              >
                {f}
              </Link>
            );
          })}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {nations.map((nation) => (
            <NationCard
              key={nation.id}
              slug={nation.slug}
              name={nation.name}
              flag={"⚽"} // Fallback since real data doesn't include flag emojis
              dominanceIndex={nation.dominanceIndex}
              titles={nation.titles}
              record={{ wins: nation.wins, draws: nation.draws, losses: nation.losses }}
              badges={[]} // Dynamic badges logic to be added later
              cardImage={nation.cardImage || undefined}
            />
          ))}
        </div>

        {nations.length === 0 && (
          <div className="text-center py-24 text-text-tertiary font-body">
            No nations found for this filter.
          </div>
        )}

      </div>
    </div>
  );
}
