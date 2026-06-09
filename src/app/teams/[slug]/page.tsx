import Link from 'next/link';
import StatBlock from '@/components/shared/StatBlock';
import RadarChart from '@/components/charts/RadarChart';
import EloChart from '@/components/charts/EloChart';
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';

export default async function NationDossierPage({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const nation = await prisma.team.findUnique({
    where: { slug: slug },
    include: {
      historicalElo: { orderBy: { date: 'asc' } },
      homeMatches: { include: { tournament: true } },
      awayMatches: { include: { tournament: true } }
    }
  });

  if (!nation) {
    notFound();
  }

  // Calculate Tournament History
  const allMatches = [...nation.homeMatches, ...nation.awayMatches];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tournamentMap = new Map<string, { year: number, host: string, stage: string, result: string, matches: any[] }>();
  
  for (const match of allMatches) {
    const tid = match.tournamentId;
    if (!tournamentMap.has(tid)) {
      tournamentMap.set(tid, {
        year: match.tournament.year,
        host: match.tournament.hostCountry,
        stage: match.stageName,
        result: '',
        matches: []
      });
    }
    tournamentMap.get(tid)!.matches.push(match);
  }

  const tournaments = Array.from(tournamentMap.values()).map(t => {
    t.matches.sort((a, b) => new Date(b.matchDate).getTime() - new Date(a.matchDate).getTime());
    const lastMatch = t.matches[0];
    t.stage = lastMatch.stageName;
    
    if (lastMatch.stageName === 'final') {
      const isHome = lastMatch.homeTeamId === nation.id;
      const homeWon = lastMatch.result === 'home team win';
      const awayWon = lastMatch.result === 'away team win';
      if ((isHome && homeWon) || (!isHome && awayWon)) {
        t.result = '🏆 Champion';
      } else {
        t.result = 'Runner-up';
      }
    } else if (lastMatch.stageName === 'third-place match') {
      const isHome = lastMatch.homeTeamId === nation.id;
      const homeWon = lastMatch.result === 'home team win';
      const awayWon = lastMatch.result === 'away team win';
      t.result = (isHome && homeWon) || (!isHome && awayWon) ? '3rd Place' : '4th Place';
    } else {
      t.result = t.stage.charAt(0).toUpperCase() + t.stage.slice(1);
    }
    return t;
  }).sort((a, b) => b.year - a.year);

  // Radar Chart calculation
  const totalMatches = nation.wins + nation.draws + nation.losses;
  const attack = totalMatches > 0 ? Math.min(Math.round(((nation.goalsFor / totalMatches) / 2.5) * 100), 100) : 0;
  const defense = totalMatches > 0 ? Math.min(Math.round((1.0 / Math.max(nation.goalsAgainst / totalMatches, 0.1)) * 40), 100) : 0;
  const consistency = Math.round(nation.winRate * 100);
  const history = Math.min(Math.round((totalMatches / 109) * 100), 100);
  const success = Math.min(Math.round((nation.titles / 5) * 100), 100);
  const radarData = [attack, defense, consistency, history, success];

  // Elo Chart formatting
  // Sample every few matches or just take the peak of each year
  const eloYears: string[] = [];
  const eloValues: number[] = [];
  let currentYear = '';
  for (const elo of nation.historicalElo) {
    const year = elo.date.getFullYear().toString();
    if (year !== currentYear) {
      eloYears.push(year);
      eloValues.push(Math.round(elo.eloAfter));
      currentYear = year;
    } else {
      eloValues[eloValues.length - 1] = Math.round(elo.eloAfter);
    }
  }

  return (
    <div className="w-full bg-background min-h-screen">
      
      {/* DOSSIER HERO (Warm Paper Layer) */}
      <div className="w-full bg-background bg-paper-texture pt-16 pb-20 border-b border-border shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          
          <p className="font-mono text-gold font-bold text-sm tracking-[0.2em] uppercase mb-4">
            FIFA World Cup Dossier
          </p>
          
          <h1 className="font-display font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-[84px] text-deepblue leading-none mb-2 uppercase tracking-tight drop-shadow-sm">
            {nation.name}
          </h1>
          <p className="font-body text-text-secondary text-lg mb-12 uppercase tracking-widest font-medium">
            {nation.confederation}
          </p>

          {/* Key Stats Row */}
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 mb-12">
            <div className="bg-gold text-surface px-8 py-4 rounded-xl shadow-md border border-gold-light transform hover:scale-105 transition-transform cursor-default">
              <div className="font-display font-bold text-4xl mb-1">{nation.titles}</div>
              <div className="font-body text-xs font-semibold uppercase tracking-wider text-surface/90">Titles</div>
            </div>
            
            <StatBlock value={nation.appearances} label="Appearances" lightMode />
            <StatBlock value={nation.wins} label="Wins" lightMode />
            <StatBlock value={nation.draws} label="Draws" lightMode />
            <StatBlock value={nation.losses} label="Losses" lightMode />
          </div>

          {/* Badges */}
          <div className="flex flex-wrap justify-center gap-3">
            {/* Dynamic badges to be generated later */}
          </div>

        </div>
      </div>

      {/* CONTENT AREA (Light layer) */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24">
        
        {/* Breadcrumb */}
        <Link href="/teams" className="inline-block text-azure hover:text-gold font-body text-sm font-medium transition-colors">
          &larr; All Nations
        </Link>

        {/* SECTION: DOMINANCE PROFILE */}
        <section>
          <h2 className="font-display font-bold text-2xl text-deepblue mb-8 uppercase tracking-wide">Dominance Profile</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* Radar Chart */}
            <div className="bg-surface rounded-2xl border border-border p-6 shadow-sm">
              <RadarChart data={radarData} teamName={nation.name} />
            </div>

            {/* Additional Profile Stats */}
            <div className="grid grid-cols-2 gap-y-12 gap-x-8">
              <StatBlock value={nation.dominanceIndex.toFixed(1)} label="Dominance Index" lightMode />
              <StatBlock value={nation.peakElo.toFixed(0)} label="Peak ELO" lightMode />
              <StatBlock value={`${(nation.winRate * 100).toFixed(1)}%`} label="Win Rate" lightMode />
              <StatBlock value={nation.goalDifferencePerMatch > 0 ? `+${nation.goalDifferencePerMatch}` : nation.goalDifferencePerMatch} label="Goal Diff / Match" lightMode />
            </div>
          </div>
        </section>

        {/* SECTION: ELO TRAJECTORY */}
        <section>
          <h2 className="font-display font-bold text-2xl text-deepblue mb-8 uppercase tracking-wide">ELO Rating Timeline</h2>
          <div className="bg-surface rounded-2xl border border-border p-6 shadow-sm">
            <EloChart years={eloYears} elos={eloValues} />
          </div>
        </section>

        {/* SECTION: TOURNAMENT HISTORY */}
        <section>
          <h2 className="font-display font-bold text-2xl text-deepblue mb-8 uppercase tracking-wide">Tournament History</h2>
          <div className="bg-surface rounded-2xl border border-border overflow-hidden shadow-sm">
            {tournaments.length > 0 ? (
              <table className="w-full text-left font-body text-sm">
                <thead className="bg-surface-alt text-text-secondary uppercase tracking-wider text-[11px] font-semibold border-b border-border">
                  <tr>
                    <th className="px-6 py-4">Year</th>
                    <th className="px-6 py-4">Host</th>
                    <th className="px-6 py-4">Result</th>
                    <th className="px-6 py-4">Stage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-deepblue">
                  {tournaments.map(t => (
                    <tr key={t.year} className={`transition-colors ${t.result === '🏆 Champion' ? 'bg-gold/5 hover:bg-gold/10 border-l-4 border-l-gold' : 'hover:bg-surface-alt'}`}>
                      <td className={`px-6 py-4 ${t.result === '🏆 Champion' ? 'font-bold text-gold' : 'font-medium'}`}>{t.year}</td>
                      <td className="px-6 py-4">{t.host}</td>
                      <td className={`px-6 py-4 ${t.result === '🏆 Champion' ? 'font-bold text-gold' : t.result === 'Runner-up' ? 'text-crimson' : ''}`}>{t.result}</td>
                      <td className="px-6 py-4 text-text-secondary">{t.stage.charAt(0).toUpperCase() + t.stage.slice(1)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="p-8 text-center text-text-secondary">No tournament history found.</div>
            )}
          </div>
        </section>

      </div>
    </div>
  );
}
