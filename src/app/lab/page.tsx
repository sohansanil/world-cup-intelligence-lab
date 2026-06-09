import Link from 'next/link';

export default function MethodologyPage() {
  return (
    <div className="w-full bg-background min-h-screen pb-24">
      {/* Header */}
      <div className="w-full bg-background bg-paper-texture pt-16 pb-20 border-b border-border shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display font-extrabold text-4xl md:text-[56px] text-deepblue mb-4 uppercase tracking-tight">
            Lab Notes
          </h1>
          <p className="font-body text-text-secondary text-lg md:text-xl max-w-2xl">
            The mathematical framework behind the World Cup Intelligence Lab.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 space-y-16">
        
        <section>
          <h2 className="font-display font-bold text-3xl text-deepblue mb-6">The Dominance Index</h2>
          <p className="font-body text-text-secondary text-lg leading-relaxed mb-8">
            The Dominance Index is our proprietary metric designed to objectively measure the greatest footballing nations in FIFA World Cup history. Unlike simple all-time tables that favor teams who merely show up, or trophy counts that ignore consistent but ringless nations (like the Netherlands), the Dominance Index balances raw prestige with statistical reality.
          </p>
          <p className="font-body text-text-secondary text-lg leading-relaxed mb-12">
            The algorithm assigns a score out of 100 based on four weighted categories.
          </p>

          <div className="space-y-8">
            
            {/* Component 1 */}
            <div className="bg-surface rounded-2xl border border-border p-8 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-xl text-deepblue">Win Rate</h3>
                <span className="font-display font-bold text-gold text-2xl">40%</span>
              </div>
              <p className="font-body text-text-secondary leading-relaxed">
                The core indicator of a team&apos;s consistency and fundamental strength. Anyone can have a lucky tournament run, but maintaining a high win rate across multiple generations proves systemic dominance. This heavy weighting ensures that teams who consistently perform well match-to-match are rewarded.
              </p>
            </div>

            {/* Component 2 */}
            <div className="bg-surface rounded-2xl border border-border p-8 shadow-sm border-l-4 border-l-gold">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-xl text-deepblue">World Cup Titles</h3>
                <span className="font-display font-bold text-gold text-2xl">30%</span>
              </div>
              <p className="font-body text-text-secondary leading-relaxed">
                The ultimate objective of the sport. While crucial, weighing it lower than Win Rate prevents &quot;one-hit wonders&quot; or teams with ancient titles from overshadowing teams that consistently reach semi-finals but fall short. It acknowledges that lifting the trophy requires both skill and a degree of tournament luck.
              </p>
            </div>

            {/* Component 3 */}
            <div className="bg-surface rounded-2xl border border-border p-8 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-xl text-deepblue">Goal Difference Per Match</h3>
                <span className="font-display font-bold text-gold text-2xl">15%</span>
              </div>
              <p className="font-body text-text-secondary leading-relaxed">
                Measures <em>how convincingly</em> a team wins. A team that routinely demolishes opponents is fundamentally more dominant than one that scrapes by on penalty shootouts or narrow 1-0 victories. It serves as a tiebreaker of quality between nations with similar win rates.
              </p>
            </div>

            {/* Component 4 */}
            <div className="bg-surface rounded-2xl border border-border p-8 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-xl text-deepblue">Peak Elo Rating</h3>
                <span className="font-display font-bold text-gold text-2xl">15%</span>
              </div>
              <p className="font-body text-text-secondary leading-relaxed">
                Captures generational spikes in absolute quality. This metric explicitly rewards teams that achieved historically terrifying peaks of performance (like the 1954 Hungarians or 1970 Brazilians) even if their modern or past iterations were significantly weaker. It immortalizes teams that reached the highest ceiling of footballing ability.
              </p>
            </div>

          </div>
        </section>

        <section className="bg-deepblue rounded-2xl p-8 text-center mt-12 shadow-md">
          <h2 className="font-display font-bold text-2xl text-gold mb-4">Explore the Lab</h2>
          <p className="font-body text-white/80 mb-8 max-w-xl mx-auto">
            See how the algorithm ranks all historic nations against each other.
          </p>
          <Link 
            href="/teams" 
            className="inline-block bg-gold text-surface font-display font-bold py-3 px-8 rounded-full hover:bg-gold-light hover:-translate-y-1 transition-all shadow-lg"
          >
            View All Nations
          </Link>
        </section>

      </div>
    </div>
  );
}
