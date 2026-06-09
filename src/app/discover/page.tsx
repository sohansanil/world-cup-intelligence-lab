import { prisma } from '@/lib/prisma';
import { Team } from '@prisma/client';
import Link from 'next/link';

function RankList({ title, items, formatValue }: { title: string, items: Team[], formatValue: (t: Team) => string }) {
  return (
    <div className="bg-surface border border-border rounded-2xl overflow-hidden shadow-sm flex flex-col h-full">
      <div className="bg-surface-alt px-6 py-4 border-b border-border">
        <h2 className="font-display font-bold text-lg text-deepblue tracking-wide uppercase">{title}</h2>
      </div>
      <div className="flex-1">
        {items.map((team, index) => (
          <Link 
            key={team.slug} 
            href={`/teams/${team.slug}`}
            className={`flex items-center justify-between px-6 py-4 transition-colors border-b border-border last:border-b-0 group ${index === 0 ? 'bg-gold/5 hover:bg-gold/10' : 'hover:bg-surface-alt'}`}
          >
            <div className="flex items-center gap-4">
              <span className={`font-display font-bold text-xl w-6 text-center ${index === 0 ? 'text-gold' : 'text-text-tertiary'}`}>
                {index + 1}
              </span>
              <span className="font-body font-medium text-deepblue group-hover:text-gold transition-colors">
                {team.name}
              </span>
            </div>
            <span className="font-jetbrains text-sm text-text-secondary font-medium">
              {formatValue(team)}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default async function DiscoverPage() {
  const [
    topDominance,
    mostConsistent,
    highestElo,
    mostAppearances,
    bestGoalDiff
  ] = await Promise.all([
    prisma.team.findMany({ orderBy: { dominanceIndex: 'desc' }, take: 5 }),
    prisma.team.findMany({ where: { appearances: { gte: 3 } }, orderBy: { winRate: 'desc' }, take: 5 }),
    prisma.team.findMany({ orderBy: { peakElo: 'desc' }, take: 5 }),
    prisma.team.findMany({ orderBy: { appearances: 'desc' }, take: 5 }),
    prisma.team.findMany({ where: { appearances: { gte: 3 } }, orderBy: { goalDifferencePerMatch: 'desc' }, take: 5 })
  ]);

  return (
    <div className="w-full bg-background min-h-screen pb-24">
      {/* Header */}
      <div className="w-full bg-background bg-paper-texture pt-16 pb-20 border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display font-extrabold text-4xl md:text-[56px] text-deepblue mb-4 uppercase tracking-tight">
            Discover
          </h1>
          <p className="font-body text-text-secondary text-lg md:text-xl max-w-2xl">
            Uncovering the historical extremes and statistical anomalies of the FIFA World Cup.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <RankList 
            title="Most Dominant" 
            items={topDominance} 
            formatValue={(t) => t.dominanceIndex.toFixed(1)} 
          />
          <RankList 
            title="Highest Peak ELO" 
            items={highestElo} 
            formatValue={(t) => t.peakElo.toFixed(0)} 
          />
          <RankList 
            title="Most Consistent (Win %)" 
            items={mostConsistent} 
            formatValue={(t) => `${(t.winRate * 100).toFixed(1)}%`} 
          />
          <RankList 
            title="Most Appearances" 
            items={mostAppearances} 
            formatValue={(t) => t.appearances.toString()} 
          />
          <RankList 
            title="Best Goal Difference" 
            items={bestGoalDiff} 
            formatValue={(t) => `${t.goalDifferencePerMatch > 0 ? '+' : ''}${t.goalDifferencePerMatch.toFixed(2)} / match`} 
          />
        </div>
      </div>
    </div>
  );
}
