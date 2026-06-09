# WORLD CUP INTELLIGENCE LAB
## Master Product Requirements Document

> *"The database is the engine. The experience is the product."*

**Version:** 1.0  
**Status:** Planning  
**Author:** Sohan Aravind Sanil  
**Dataset:** jfjelstul/worldcup (GitHub)

---

# TABLE OF CONTENTS

1. [Product Strategy](#1-product-strategy)
2. [Users & Experience](#2-users--experience)
3. [Product Map](#3-product-map)
4. [Analytics Architecture](#4-analytics-architecture)
5. [Database & Backend](#5-database--backend)
6. [Frontend Architecture](#6-frontend-architecture)
7. [Design System](#7-design-system)
8. [Machine Learning](#8-machine-learning)
9. [Data Lineage Page](#9-data-lineage-page)
10. [Build Plan & Roadmap](#10-build-plan--roadmap)
11. [Risk Register](#11-risk-register)
12. [Skills & Learning](#12-skills--learning)
13. [What You May Be Overlooking](#13-what-you-may-be-overlooking)

---

# 1. PRODUCT STRATEGY

## 1.1 Name Decision

**Recommended Name: World Cup Intelligence Lab**  
**Short Form: The Lab**  
**Suggested URL: worldcuplab.vercel.app** (or wclab.io if you buy a domain)

Rationale:
- "Intelligence Lab" signals data science, not a sports scores site
- "Lab" is aspirational and portfolio-friendly — it implies experiments, systems, engineering
- The other candidates either sound like static archives ("Museum", "Atlas") or are too generic ("Hub", "Explorer")

**One thing to check immediately:** "FIFA" in a product name carries trademark risk. "World Cup" in an unofficial, educational context is generally fine. Do not use any FIFA logos, official badges, or licensed tournament branding.

---

## 1.2 Product Vision

> World Cup Intelligence Lab transforms 94 years of FIFA World Cup history into a living, explorable intelligence platform — where nations have dossiers, eras have personalities, and every statistic tells a story.

This is not a dashboard. It is not a stats site. It is a data product designed to make football history feel like something you can explore, not just look up.

---

## 1.3 What This Project Proves to Recruiters

Every design and engineering decision should serve this secondary goal alongside the primary one. Here is what this project demonstrates, layer by layer:

| Layer | What It Proves |
|-------|----------------|
| ETL Pipeline (Python) | You can ingest and transform real-world datasets |
| Raw PostgreSQL Schema | You can design normalized relational databases |
| Analytics Schema | You understand the difference between transactional and analytical data |
| Materialized Views | You know how to engineer for performance at the database layer |
| SQL Window Functions | You can write non-trivial, real-world queries |
| Metric Design | You can translate business questions into quantifiable formulas |
| Next.js + Supabase | You can build and deploy a full-stack data product |
| ECharts Visualization | You can communicate data visually and accessibly |
| Data Lineage Page | You can document and explain a system end-to-end |
| Product Thinking | You build for users, not for resumes |

Most students can show one or two of these. This project shows all ten.

---

# 2. USERS & EXPERIENCE

## 2.1 User Personas

### Persona A: The Debate Settler (Primary)
- **Who:** Rishi, 22, engineering student, passionate football fan
- **Goal:** Quickly find data to settle arguments
- **Behavior:** Mobile-first, 2–5 minute sessions, high share rate
- **Core Need:** Fast, credible answers to specific questions ("Has Brazil ever beaten Germany?")
- **Frustration:** Sports stats sites are either ugly, slow, or both
- **Success Moment:** Shares a Brazil Dossier link in a WhatsApp group

### Persona B: The Data Explorer (Primary)
- **Who:** Priya, 24, data analyst, casual football fan
- **Goal:** Understand long-term patterns and historical trends
- **Behavior:** Desktop, 15–30 minute sessions, reads everything
- **Core Need:** Analytical depth that surfaces non-obvious insights
- **Frustration:** Interesting football analytics require SQL knowledge she doesn't have
- **Success Moment:** Discovers that CONMEBOL nations have won more finals than UEFA nations despite qualifying fewer teams

### Persona C: The Recruiter (Secondary — Critical)
- **Who:** Alex, 35, engineering manager at a product company
- **Goal:** Quickly assess Sohan's real engineering capabilities
- **Behavior:** Opens portfolio link, gives 10–20 seconds per project
- **Core Need:** Evidence of systems thinking, not just tutorial projects
- **Frustration:** Most student projects are indistinguishable CRUD dashboards
- **Success Moment:** Opens the Data Lineage page and says "this person actually thinks like an engineer"

### Persona D: The Football Historian (Secondary)
- **Who:** Carlos, 50, lifelong football fan
- **Goal:** Explore and relive World Cup history in depth
- **Behavior:** Desktop, long sessions, appreciates historical accuracy
- **Success Moment:** Uses Era Explorer to compare the 1970 and 1982 Brazil squads

---

## 2.2 User Journeys

### Journey 1: Settle a Debate (2 minutes)
```
Homepage → Types "Brazil" in search bar
→ Brazil Dossier loads instantly
→ Sees: 5 Titles, Dominance Index 94, 73 Wins, Achievements
→ Taps H2H vs Germany preview
→ Screenshots the stat block and shares it
```

### Journey 2: Historical Deep Dive (20 minutes)
```
Homepage → Opens Era Explorer
→ Selects "The Golden Age (1962–1970)"
→ Sees era statistics, dominant nations, goals per game trend
→ Clicks Brazil dossier within the era filter
→ Navigates to Discover → Greatest Nations ranking
→ Examines the Dominance Index methodology
```

### Journey 3: Recruiter Assessment (5 minutes)
```
Portfolio link → Homepage loads (first impression: design)
→ Types "Germany" in search bar
→ Germany Dossier: stats, badges, ELO chart, tournament history
→ Navigation → "Lab Notes" (Data Lineage page)
→ Reads architecture pipeline diagram
→ Sees raw → analytics → API → UI pipeline with actual row counts
→ Opens GitHub repository link
→ Reads README with architecture diagram
→ Closes tab with a strong impression
```

---

## 2.3 The 10-Second Test

A visitor must experience a "wow" moment within 10 seconds. This is the single most important UX constraint.

**What creates the wow:**
1. Search bar appears to be a direct query interface into football history (Intelligence Lab feeling)
2. Below search: a rotating "Insight of the Day" card (e.g., "Only Brazil has won the World Cup on 3 different continents")
3. Below that: Featured Nation Cards with visual richness — flag, key stat, achievement badges

**What kills the wow:**
- Load time above 2 seconds
- A plain table of data
- "Welcome to World Cup Intelligence Lab" as the hero copy
- A generic sports header with navigation links

---

# 3. PRODUCT MAP

## 3.1 Site Map

```
/                             Homepage (search-first)
├── /teams                    All Nations Grid
│   └── /teams/[slug]         Nation Dossier
│       └── ?compare=[slug]   Head-to-Head Comparison
├── /tournaments              Tournament Timeline
│   └── /tournaments/[year]   Individual Tournament Page
├── /discover                 Insight Hub
│   ├── /discover/rankings    Greatest Nations
│   ├── /discover/upsets      Biggest Upsets
│   ├── /discover/records     Records & Milestones
│   └── /discover/eras        Era Comparisons
├── /era-explorer             Era Explorer (interactive)
├── /players                  All-Time Top Scorers (list only — MVP)
│   └── /players/[slug]       Player Profile (V2, not MVP)
└── /lab                      Data Lineage Page
```

**Navigation philosophy:** Every page should naturally link outward. A user on the Brazil Dossier should be one click from the 1970 Tournament page, Germany's H2H page, and the Era Explorer. Design navigation as a web, not a hierarchy.

---

## 3.2 Feature Layers

### Layer 1: Explore
Nation cards, tournament timelines, player lists. The browsing layer.

**Requirement:** Every Explore page links naturally into Compare, Discover, or a Dossier. The goal is serendipitous discovery — users should keep finding new things.

### Layer 2: Compare
Head-to-head tool. Input: two nations. Output: complete historical record, goals breakdown, tournament performance side-by-side.

**Critical constraint:** Do not build this in the MVP. It requires the most complex queries and the most complex UI. A simpler product shipped on time is worth more than a complex product half-finished.

### Layer 3: Discover
Pre-computed insight cards. Shareable. Formatted for screenshots.

**This layer has the highest virality potential.** An insight like "Argentina has converted 83% of World Cup penalties since 2002" is something people share. Design these cards to be screenshot-friendly with strong visual framing.

### Layer 4: Intelligence Reports (Nation Dossiers)
Template-generated reports powered by the analytics layer. Every nation gets a Dossier.

**Challenge to your assumption:** You said Dossiers can be "template-generated." That is correct and appropriate for MVP. But do not underinvest here — the Dossier is your hero page. It's what users and recruiters remember.

**V2 recommendation:** A Claude API integration on the Dossier that generates a paragraph of narrative from structured analytics data:

> *"Brazil's World Cup record reveals a nation of two distinct eras: explosive creative dominance from 1958–1970, and a technically consistent but emotionally volatile modern era, defined most sharply by the 7–1 semifinal loss in 2014."*

That kind of AI-generated narrative, grounded in your data, is genuinely memorable and demonstrates prompt engineering + AI integration — skills you already have from IsSheMadAtMe.

### Layer 5: Prediction (Future Phase)
Noted. However — **compute ELO ratings in Phase 1 of your analytics build.** The prediction UI comes later. The underlying data work is the same, and ELO ratings produce a beautiful historical chart immediately.

---

## 3.3 Achievement System (Badges)

Badges are earned by quantifiable SQL criteria, not manually assigned. Each badge has a precise threshold stored in `analytics.achievement_badges`.

| Badge | Icon | Criterion |
|-------|------|-----------|
| Most Dominant Champion | 🏆 | Highest Dominance Index score |
| Tournament Machine | ⚙️ | Most World Cup appearances |
| Giant Killer | ⚔️ | Top 3 Giant Killer Index — most wins vs higher-rated opponents |
| Goal Factory | ⚽ | Top goals per game (min. 5 tournaments) |
| Iron Curtain | 🛡️ | Fewest goals conceded per game (min. 5 tournaments) |
| Era Overlord | 👑 | Highest Dominance Index within any single era |
| Penalty Kings | 🎯 | Highest shootout win rate (min. 3 shootouts) |
| Heartbreaker | 💔 | Most finals losses (at least 2 finals lost) |
| Comeback Nation | 📈 | Biggest positive ELO swing in last 2 tournaments vs previous 2 |

**Design principle:** Badges appear as small chips on the Nation Dossier. A nation with 5 badges looks collected; a nation with 1 badge still looks curated. The criteria should be discoverable (a "How are badges earned?" tooltip).

---

## 3.4 Era Explorer

Define eras by historical consensus about the tournament's character, not just by decade.

| Era Name | Years | Defining Character |
|----------|-------|--------------------|
| The Pioneer Era | 1930–1938 | South American dominance, 13-team fields |
| The Return | 1950–1958 | Post-war revival, Pelé's arrival |
| The Golden Age | 1962–1970 | Greatest football ever played |
| The European Rise | 1974–1982 | Germany, Netherlands, Italy dominate |
| The American Century | 1986–1998 | Maradona, USA 94, Zidane's France |
| The Tactical Era | 2002–2014 | Tiki-taka, Brazil's collapse |
| The Modern Era | 2018–present | VAR, high-press systems, Mbappé |

**For each era, show:**
- Dominant nation and their statistics
- Average goals per game (visualized as a trend across eras)
- Biggest surprise result
- Most decorated individual
- ELO ratings snapshot at the era's end

---

# 4. ANALYTICS ARCHITECTURE

## 4.1 Analytics Philosophy

There are two types of data in this project:

**Transactional data** (what happened): Match results, goals, cards. Lives in the raw schema.

**Analytical data** (what it means): Dominance scores, rankings, era statistics. Lives in the analytics schema.

**Critical rule:** The analytics schema is NEVER populated by application code. It is populated by SQL — scheduled refreshes and precomputed tables from the ETL pipeline. This distinction is what makes this a data engineering project, not just a web app.

---

## 4.2 Analytics Metrics Catalog

### Tier 1: Core Metrics (build in Phase 1)

**Dominance Index (DI)**

The headline metric. Composite score on a 0–100 scale.

```
DI = (
  (Titles          × 15) +
  (Finals          × 8)  +
  (Semifinals      × 4)  +
  (Quarterfinals   × 2)  +
  (Win_Rate        × 25) +
  (Goal_Diff_Per_Game × 10) +
  (Tournaments_Normalized  × 5)
)
→ Normalize the result to 0–100 across all nations
```

Brazil should score ~94. Validate your formula against public perception as a sanity check.

**Historical Performance Index (HPI)**

DI adjusted for era strength. Rewards nations that dominated stronger competition.

```
HPI = DI × (Era_Average_ELO / Global_Average_ELO)
```

**Tournament Consistency Index (TCI)**

How reliably does a nation reach late rounds? Standard deviation of tournament finish position.

```
TCI = 100 − (StdDev(Tournament_Stage_Rank) × 10)
Capped 0–100
```

A nation reaching quarterfinals every tournament scores higher than one that won once and exited in the group stage twice.

---

### Tier 2: Secondary Metrics (build in V1)

**Giant Killer Index (GKI)**

```sql
-- Wins where opponent had a higher ELO rating
SELECT
  winner_team_id,
  COUNT(*)                           AS upset_wins,
  AVG(opponent_elo - winner_elo)     AS avg_elo_overcome
FROM analytics.elo_match_results
WHERE winner_elo < loser_elo
GROUP BY winner_team_id;
```

**Knockout Performance Index (KPI)**

Win rate specifically in elimination rounds (not group stage). Separate from overall win rate. Nations that are strong in groups but fragile in knockouts score differently — and that distinction is analytically interesting.

**Clutch Factor**

Win rate in semifinals and finals only. Separate from KPI. Germany's Clutch Factor is historically extraordinary.

---

### Tier 3: Advanced Metrics (V2)

- Era Strength Index (weighted competition difficulty per era)
- Scoring Creativity Index (goals per shot attempt — if data is available)
- Defensive Solidity Index
- Host Nation Effect (home tournament performance vs away)

---

### Bonus: Confederation Layer

Your dataset includes confederation data (UEFA, CONMEBOL, CONCACAF, CAF, AFC, OFC). This enables a layer of insights nobody has surfaced on this dataset cleanly:

- "European nations have won 12 of 22 World Cups"
- "CONMEBOL teams win 67% of their matches against CAF teams"
- "Average UEFA qualification → quarterfinal rate over all tournaments"

This is a 2–3 hour analytics task that produces your most shareable Discover insights.

---

## 4.3 Materialized Views Strategy

The materialized views layer is one of the most important engineering decisions in this project. Without it, every page load triggers expensive JOIN queries across 50,000+ rows. With it, expensive computation happens at data-refresh time, and page loads hit simple indexed lookups.

**Views to create:**

```sql
-- All-time team statistics
CREATE MATERIALIZED VIEW mv_team_all_time_stats AS
SELECT
  t.team_name,
  t.fifa_code,
  t.confederation,
  COUNT(DISTINCT m.tournament_id)                       AS tournaments,
  COUNT(CASE WHEN m.result = 'W' THEN 1 END)           AS wins,
  COUNT(CASE WHEN m.result = 'D' THEN 1 END)           AS draws,
  COUNT(CASE WHEN m.result = 'L' THEN 1 END)           AS losses,
  SUM(m.goals_for)                                      AS goals_for,
  SUM(m.goals_against)                                  AS goals_against,
  SUM(m.goals_for) - SUM(m.goals_against)               AS goal_differential
FROM raw.teams t
JOIN raw.matches m ON t.team_id = m.team_id
GROUP BY t.team_name, t.fifa_code, t.confederation
WITH DATA;

CREATE UNIQUE INDEX ON mv_team_all_time_stats (fifa_code);
```

```sql
-- Precomputed head-to-head matrix
CREATE MATERIALIZED VIEW mv_head_to_head AS
SELECT
  home_team_id,
  away_team_id,
  COUNT(*)                                              AS matches_played,
  COUNT(CASE WHEN winner_id = home_team_id THEN 1 END) AS home_wins,
  COUNT(CASE WHEN winner_id = away_team_id THEN 1 END) AS away_wins,
  COUNT(CASE WHEN winner_id IS NULL THEN 1 END)        AS draws,
  SUM(home_goals)                                       AS home_goals_total,
  SUM(away_goals)                                       AS away_goals_total
FROM raw.matches
GROUP BY home_team_id, away_team_id
WITH DATA;
```

```sql
-- Era-level statistics per nation
CREATE MATERIALIZED VIEW mv_era_stats AS
SELECT
  e.era_name,
  e.year_start,
  e.year_end,
  t.team_name,
  t.fifa_code,
  COUNT(DISTINCT m.tournament_id)  AS tournaments_in_era,
  SUM(m.goals_for)                 AS goals_scored,
  COUNT(CASE WHEN m.result = 'W' THEN 1 END) AS wins
FROM raw.matches m
JOIN raw.tournaments trn ON m.tournament_id = trn.tournament_id
JOIN era_definitions e ON trn.year BETWEEN e.year_start AND e.year_end
JOIN raw.teams t ON m.team_id = t.team_id
GROUP BY e.era_name, e.year_start, e.year_end, t.team_name, t.fifa_code
WITH DATA;
```

**Refresh strategy:** Run `REFRESH MATERIALIZED VIEW CONCURRENTLY mv_*;` as part of your ETL pipeline. For a static historical dataset, this runs once per data update. For the V2 moment when you add 2022 data, the pipeline reruns and everything updates automatically.

---

## 4.4 ELO Ratings System

**Why ELO over logistic regression or gradient boosting:**

1. Computable entirely in Python within the ETL pipeline (no separate ML framework or model file)
2. Produces a beautiful historical timeline of every nation's rise and fall — the single most visually impressive chart in the project
3. Is interpretable: a team rated 1800 is visibly stronger than a team rated 1200
4. Naturally handles era normalization — all teams start equal, ELO diverges from results
5. Directly powers the prediction feature without additional modeling

**Formula:**
```
K = 40  (World Cup matches carry high weight)

Expected = 1 / (1 + 10 ^ ((Opponent_ELO − Team_ELO) / 400))
New_ELO  = Old_ELO + K × (Actual_Result − Expected)

Actual_Result:
  Win  = 1.0
  Draw = 0.5
  Loss = 0.0
```

**Implementation sketch (Python/ETL):**

```python
from collections import defaultdict

def compute_elo(matches_df, k=40, starting_elo=1000):
    elo_ratings = defaultdict(lambda: starting_elo)
    elo_history = []

    for _, match in matches_df.sort_values('match_date').iterrows():
        home_id   = match['home_team_id']
        away_id   = match['away_team_id']
        home_elo  = elo_ratings[home_id]
        away_elo  = elo_ratings[away_id]

        expected_home = 1 / (1 + 10 ** ((away_elo - home_elo) / 400))
        if match['home_goals'] > match['away_goals']:
            actual = 1.0
        elif match['home_goals'] == match['away_goals']:
            actual = 0.5
        else:
            actual = 0.0

        elo_ratings[home_id] += k * (actual - expected_home)
        elo_ratings[away_id] += k * ((1 - actual) - (1 - expected_home))

        elo_history.append({
            'tournament_id': match['tournament_id'],
            'match_id':      match['match_id'],
            'team_id':       home_id,
            'elo_before':    home_elo,
            'elo_after':     elo_ratings[home_id]
        })
        # Repeat for away team

    return dict(elo_ratings), elo_history
```

Store `elo_before` and `elo_after` per match in `analytics.elo_ratings_history`. This gives you the full trajectory chart.

---

## 4.5 Search Architecture

The search bar is the product's opening statement. It must feel instant and intelligent.

**Recommended: Two-tier hybrid search**

**Tier 1 — Client-side (nations, tournaments):**
- Dataset: ~80 nations, ~22 tournaments — fits in a small JSON payload fetched on app load
- Library: Fuse.js (fuzzy search, ~10KB, no server round-trip)
- Speed: <10ms

**Tier 2 — Server-side (players):**
- Dataset: Thousands of players — too large for client-side
- Implementation: PostgreSQL full-text search (`to_tsvector`)
- Speed: ~50–100ms (perfectly acceptable)

**Search result design — categorized groups:**
```
🌍 Nations         Brazil, Germany, France...
📅 Tournaments     1970 Mexico, 2002 Korea/Japan...
👤 Players         Ronaldo (Brazil), Müller (Germany)...
```

Results should be navigable by keyboard. The "search as query" feeling is central to the Intelligence Lab identity.

---

# 5. DATABASE & BACKEND

## 5.1 Technology Decision Table

| Concern | Technology | Justification |
|---------|-----------|---------------|
| Database | PostgreSQL via Supabase | Real production-grade PostgreSQL, managed, free tier |
| Backend API | Supabase PostgREST + Next.js API routes | No separate server; thin backend is correct architecture |
| ETL | Python (pandas + SQLAlchemy) | Industry-standard DS stack; ETL script is a portfolio artifact |
| Frontend | Next.js 14 (App Router) | SSR, API routes, Vercel deploy |
| Hosting | Vercel (frontend) + Supabase (DB) | Free tier, fast, professional |

### Why Supabase Over Self-Hosted PostgreSQL

Do not self-host PostgreSQL for a builder journey project. The DevOps time is not worth it.

Supabase gives you:
- Real PostgreSQL (all your SQL is production-grade and transferable)
- PostgREST: your schema auto-generates a REST API
- Connection pooling via pgBouncer (enterprise concept learned for free)
- Dashboard for exploring and debugging data during development
- 500MB storage, 2GB bandwidth/month — more than enough for this dataset

### Why No Separate Express/Fastify Server

There is no separate backend in this project. This is a deliberate architectural choice.

- Supabase PostgREST handles read-heavy, simple queries automatically
- Next.js API routes handle complex aggregations requiring multiple queries or custom caching headers
- This means you manage one deployment (Vercel) instead of two
- For a data portfolio project, the intelligence lives in the database layer, not application code

---

## 5.2 Raw Schema Design

Import the jfjelstul dataset into a `raw` PostgreSQL schema with minimal transformation. The goal of the raw schema is faithful representation of source data.

```sql
-- Key tables from the jfjelstul/worldcup dataset
raw.tournaments       -- Tournament metadata (year, host, champion, format)
raw.teams             -- National teams (name, FIFA code, confederation)
raw.players           -- Player records (name, nationality, position)
raw.matches           -- All match results (scores, stage, stadium)
raw.goals             -- Goal records (scorer, minute, type, penalty flag)
raw.bookings          -- Yellow/red card records
raw.managers          -- Team managers per tournament
raw.referees          -- Match referees
raw.stadiums          -- Stadium info (name, city, capacity)
raw.awards            -- Golden Boot, Golden Ball, etc.
raw.qualified_teams   -- Which teams qualified per tournament
raw.group_standings   -- Group stage final standings
raw.knockout_results  -- Knockout bracket results
raw.penalty_kicks     -- Shootout records
raw.substitutions     -- Substitution records
raw.confederations    -- FIFA confederation definitions
```

**Critical data modeling decision — Historical Nations:**

The dataset includes Yugoslavia, West Germany, Soviet Union, Czechoslovakia, and others that no longer exist as nations. You have three options:

1. Keep as separate historical entities (most historically accurate)
2. Map to successor nations (e.g., Yugoslavia → Serbia/Croatia)
3. Keep separate + add a `successor_team_id` foreign key

**Recommendation:** Option 3. Preserve historical accuracy, but allow the application to display "West Germany (Germany from 1990)" on the Dossier page. This is a real data modeling problem worth documenting explicitly in your Data Lineage page.

---

## 5.3 Analytics Schema Design

Nothing in the analytics schema is inserted by application code. It is populated by ETL and SQL refreshes only.

```sql
analytics.nation_all_time_stats     -- DI, HPI, TCI, all-time aggregates
analytics.tournament_performance    -- Per-tournament team performance
analytics.head_to_head_records      -- Precomputed H2H matrix
analytics.era_statistics            -- Stats grouped by era
analytics.elo_ratings_history       -- ELO rating per team per match
analytics.player_career_stats       -- Aggregated career statistics
analytics.achievement_badges        -- Which badge each team earned
analytics.dominance_scores          -- DI component breakdown
analytics.era_definitions           -- Era name, year range, character note
analytics.confederation_stats       -- Confederation-level aggregates
```

**The two-schema data pipeline:**

```
jfjelstul/worldcup (CSV, 16 files, ~50,000 rows)
         ↓ Python/pandas ETL
raw.*  (PostgreSQL, normalized, faithful to source)
         ↓ SQL Transforms + Materialized Views + ELO computation
analytics.*  (Precomputed, query-optimized, insight-ready)
         ↓ Supabase PostgREST / Next.js API routes
React Frontend
```

This pipeline is the architecture diagram for your Data Lineage page.

---

# 6. FRONTEND ARCHITECTURE

## 6.1 Technology Stack

| Concern | Technology | Notes |
|---------|-----------|-------|
| Framework | Next.js 14 (App Router) | SSR + API routes + Vercel deploy |
| Styling | Tailwind CSS | Utility-first, fast iteration |
| Components | shadcn/ui | Unstyled primitives to customize fully |
| Hero Charts | Apache ECharts | Radar, timeline, geo, animated bar race |
| Inline Charts | Recharts | Lightweight React-native for small charts |
| Search | Fuse.js + Supabase FTS | Hybrid client/server |
| State | Zustand | Simple, no boilerplate |
| DB Client | @supabase/supabase-js | Type-safe queries to Supabase |

**Why Not Plain React SPA:**
Managing routing, data fetching, and state for a 10+ page multi-section product in a SPA becomes painful quickly. Next.js API routes also eliminate an entire Express server you'd otherwise need to build, secure, and deploy separately.

**Why Not D3:**
D3 is a tool for building visualization libraries, not a ready-to-use chart library. The setup cost per chart is high. ECharts + Recharts cover every visualization you need with a fraction of the code.

---

## 6.2 Page Architecture

**Homepage (`/`)**
- Server Component fetches: 5 featured nations, insight of the day, 3 records
- Client Component: Fuse.js search bar
- No client-side data fetching on load — first paint is instant

**Nation Dossier (`/teams/[slug]`)**
- Server Component: all static dossier data (fast, SEO-indexed by Vercel)
- Client Components: ECharts radar chart, tournament timeline, ELO chart, H2H preview

**Era Explorer (`/era-explorer`)**
- Full Client Component (filter-heavy, interactive)
- All era data fetched once on load; filtering is client-side

**Data Lineage (`/lab`)**
- Static page — no data fetching
- Interactive SVG pipeline diagram
- Real SQL snippets and Python ETL code snippets

---

## 6.3 Key SQL Patterns This Project Teaches

```sql
-- Window function: Rank nations within each era
SELECT
  team_name,
  era_name,
  total_points,
  RANK() OVER (PARTITION BY era_name ORDER BY total_points DESC) AS era_rank
FROM analytics.era_statistics;

-- CTE: Multi-step analytics query for DI computation
WITH team_matches AS (
  SELECT team_id, COUNT(*) AS total, SUM(goals_for) AS scored
  FROM raw.matches GROUP BY team_id
),
team_wins AS (
  SELECT team_id, COUNT(*) AS wins
  FROM raw.matches WHERE result = 'W' GROUP BY team_id
)
SELECT
  t.team_name,
  tm.total       AS matches_played,
  tw.wins,
  tm.scored      AS goals_scored,
  ROUND(tw.wins::numeric / NULLIF(tm.total, 0) * 100, 1) AS win_rate
FROM raw.teams t
JOIN team_matches tm ON t.team_id = tm.team_id
JOIN team_wins tw    ON t.team_id = tw.team_id
ORDER BY win_rate DESC;

-- LAG for ELO trend analysis
SELECT
  team_name,
  tournament_year,
  elo_after,
  elo_after - LAG(elo_after) OVER (
    PARTITION BY team_id ORDER BY tournament_year
  ) AS elo_change
FROM analytics.elo_ratings_history
JOIN raw.teams USING (team_id);
```

---

# 7. DESIGN SYSTEM

## 7.1 Visual Direction

The visual direction is: **Stadium at Night meets Intelligence Terminal.**

The signature element is **scoreboard-scale typography**. Every key statistic is displayed in a large, technical display face — the kind of number you'd see on a stadium jumbotron. This is specific to the world of football and specific to the intelligence-lab aesthetic.

**Three generic design defaults to actively avoid:**
1. Cream background + high-contrast serif + terracotta accent (editorial default)
2. Near-black + acid-green (tech startup default — everywhere right now)
3. Broadsheet-dense layout (newspaper default)

This design occupies a different space: dark and technical, with warmth from **championship gold** — not cyan, not green, not generic blue. Gold is specific to football culture (trophies, medals, winners). Reserve electric blue for data and analytics elements. This color language rewards users who engage deeply.

**60% Playful / 40% Professional — a calibration note:**

The ratio is right, but "playful" can easily become "loud." A better frame: **clean and intelligent baseline, with deliberate moments of delight.** The delight lives in achievement badges, the search experience, the ELO trajectory charts, and the Insight of the Day cards. The rest of the product stays clean and precise. Let the data be the showpiece.

---

## 7.2 Typography System

| Role | Font | Weight | Use Case |
|------|------|--------|----------|
| Display/Hero | **Syne** | ExtraBold (800) | Nation names, page titles, hero headlines |
| Stats Numbers | **Space Grotesk** | Bold (700) | All numeric statistics, ratings, counts |
| Body | **Inter** | Regular/Medium | Paragraphs, labels, navigation |
| Code/Data | **JetBrains Mono** | Regular | SQL snippets, raw data, technical elements |

**Why this combination:**
Syne has a designed, deliberate quality not seen on most sports sites. Space Grotesk gives numbers a slightly technical-yet-friendly feel. Together they read as: "This was made by someone who cares about both design and data." All four are available on Google Fonts.

**Type Scale:**
```
Display:    72–96px  Syne ExtraBold  (nation names, hero stats)
H1:         48px     Syne Bold
H2:         32px     Syne Bold
H3:         24px     Inter SemiBold
Body:       16px     Inter Regular
Caption:    12–14px  Inter Regular
Stat Number: 40–64px  Space Grotesk Bold
Mono:       14px     JetBrains Mono
```

---

## 7.3 Color Palette

```
Background:   #080B14   "Stadium Night" — deep navy-black
Surface:      #0F1420   Card backgrounds
Elevated:     #141928   Hover states, modals
Border:       #1E2640   Subtle dividers

Gold:         #C9A227   Primary accent — trophies, wins, champions  ★
Blue:         #4299FF   Secondary — data, analytics, links
Crimson:      #E63946   Cards, losses, critical alerts
Green:        #2DC653   Wins, positive trends

Text/1:       #F0F4FF   Primary text
Text/2:       #8B90AA   Labels, secondary text
Text/3:       #4A4F6A   Disabled, placeholders
```

**Color semantics in the product:**
- Gold: used for titles, wins, achievements — the "this means something was won" color
- Blue: used for data queries, analytics links, precision elements — "this is a number from the database"
- Crimson: losses, red cards, negative stats
- The combination reinforces the product's identity: you are inside an intelligence system that cares about who won

---

## 7.4 Component Patterns

**Nation Card (grid view):**
```
╔═══════════════════════════════╗
║  🇧🇷  BRAZIL                  ║
║                               ║
║  DI: 94  ·  Titles: 5        ║
║  22 Appearances               ║
║                               ║
║  🏆  ⚙️  ⚽                   ║
╚═══════════════════════════════╝
```

**Stat Block (Dossier page):**
```
╔══════════════╗
║      94      ║  ← Space Grotesk Bold, 48px, Gold
║  DOMINANCE   ║  ← Inter, 11px, uppercase, Text/3
║    INDEX     ║
╚══════════════╝
```

**Dossier Hero (top of Nation page):**
```
╔═══════════════════════════════════════════════╗
║  🇧🇷                                           ║
║  BRAZIL                 [94 DI]  [5 🏆]      ║
║  ─────────────────────────────────────────── ║
║  5 Titles  ·  22 Apps  ·  73W  ·  18L  ·  19D║
║                                               ║
║  🏆 Most Dominant   ⚙️ Tournament Machine   ⚽ ║
╚═══════════════════════════════════════════════╝
```

**Insight Card (Discover section):**
```
╔═══════════════════════════════════════════════╗
║  🌍 CONFEDERATION INSIGHT                     ║
║                                               ║
║  Only 8 nations have ever won the World Cup   ║
║  — all from Europe or South America           ║
║                                               ║
║  Browse Greatest Nations →                   ║
╚═══════════════════════════════════════════════╝
```

---

## 7.5 Asset Inventory

**Flags:**
- Source: `https://flagcdn.com/w80/{iso2}.png`
- Example: `https://flagcdn.com/w80/br.png` (Brazil)
- Free CDN, covers all FIFA member nations
- For historical nations (Yugoslavia, West Germany): use placeholder SVG with country text initials

**Icons:**
- Primary: Lucide React (consistent, open-source)
- Football-specific: custom SVG for ball, trophy, stadium, whistle

**Fonts:**
- All via Google Fonts CDN (Syne, Space Grotesk, Inter, JetBrains Mono)

**Player visuals:**
- Do NOT use licensed player photos
- Use jersey number avatars or geometric player silhouettes
- This avoids copyright issues entirely and looks intentionally designed

**Illustrations:**
- Empty states: unDraw.co (free, primary color customizable)
- Minimize decorative illustration — the data is the visual story

**Stadium imagery:**
- Use abstract gradient cards with stadium name and city
- Avoids licensing while maintaining visual richness

---

# 8. MACHINE LEARNING

## 8.1 Opportunities Ranked by Portfolio Value vs Cost

| Feature | Portfolio Value | Implementation Cost | Verdict |
|---------|----------------|---------------------|---------|
| ELO Ratings (historical) | ★★★★★ | Low (Python + SQL) | **Build in Phase 1** |
| Team Clustering (K-means) | ★★★★ | Medium (scikit-learn) | **V2** |
| Match Outcome Prediction UI | ★★★ | High (model + interface) | V2/V3 |
| Gradient Boosting Predictor | ★★★ | Very High | Stretch only |
| Neural Networks | ★★ | Extreme | Do not build |

## 8.2 ELO: The Right Starting Point

ELO is the correct first ML feature because:
- Computed in Python within the ETL pipeline (no separate model file, no API, no complexity)
- Produces historical trajectory charts immediately — the most visually impressive chart in the project
- Is universally understandable (chess rating system analogy)
- Directly powers the prediction feature when you're ready
- The historical ELO chart — showing Brazil's rise in the 1950s, Germany's dominance in the 1970s, France's emergence in the 1990s — is genuinely compelling data storytelling

See Section 4.4 for implementation details.

## 8.3 V2: Team Clustering

Use K-means (3–5 clusters) to classify nations by playing style based on computed metrics:

**Features:** goals_per_game, goals_conceded_per_game, knockout_win_rate, avg_tournament_stage_reached

**Output labels:** "Defensive Champions", "Goal Machines", "Consistent Achievers", "Inconsistent Giants", "Emerging Forces"

Display on Dossier page: `Playing Style: Goal Machine 🔥`

This is one afternoon of scikit-learn work on top of your already-computed SQL data. High visual impact for low implementation cost.

## 8.4 What to Avoid

- **Neural networks:** The dataset has ~2,500 matches. Far too small for meaningful deep learning.
- **"Real-time" predictions:** The dataset is historical. Don't misrepresent it.
- **Opaque feature engineering:** Every feature in any model you build should be explainable in plain language to a football fan.

---

# 9. DATA LINEAGE PAGE

## 9.1 Why This Page is Non-Negotiable

Most portfolio projects show a product. The Data Lineage page shows a **system**. The difference is enormous.

A recruiter who sees only the frontend thinks: "Nice design."
A recruiter who sees the Data Lineage page thinks: "This person actually built something."

This page belongs in the MVP, not V1. It is the single most important portfolio differentiator in this project.

## 9.2 Architecture Visualization

The page should show an interactive, clickable pipeline diagram. Each node expands to reveal row counts, table names, and a real code snippet.

```
┌─────────────────────────────┐
│  SOURCE DATASET             │
│  jfjelstul/worldcup         │
│  16 CSV files               │
│  ~50,000 rows               │
│  Coverage: 1930–2018        │
└─────────────┬───────────────┘
              │ Download + Parse
┌─────────────▼───────────────┐
│  ETL PIPELINE               │
│  Python / pandas            │
│  Data cleaning              │
│  Type normalization         │
│  Historical nation mapping  │
│  ELO computation            │
└─────────────┬───────────────┘
              │ INSERT via SQLAlchemy
┌─────────────▼───────────────┐
│  RAW SCHEMA                 │
│  PostgreSQL (Supabase)      │
│  16 tables                  │
│  Proper foreign keys        │
│  Indexed on key columns     │
└─────────────┬───────────────┘
              │ SQL Transforms + Materialized Views
┌─────────────▼───────────────┐
│  ANALYTICS LAYER            │
│  8 materialized views       │
│  Dominance Index            │
│  ELO history table          │
│  Achievement badges         │
│  Era statistics             │
└─────────────┬───────────────┘
              │ PostgREST + API Routes
┌─────────────▼───────────────┐
│  API LAYER                  │
│  Supabase PostgREST         │
│  Next.js API Routes         │
└─────────────┬───────────────┘
              │ fetch()
┌─────────────▼───────────────┐
│  PRESENTATION               │
│  React + Next.js            │
│  ECharts + Recharts         │
│  Nation Dossiers            │
│  Era Explorer               │
└─────────────────────────────┘
```

## 9.3 Content Plan for `/lab`

1. **Architecture Diagram** (interactive, as above — built with ECharts or SVG)
2. **Dataset Overview** — Row counts per table, source link, coverage years
3. **Data Challenges** — Historical nations, missing pre-1950 records, data quality notes
4. **Analytics Methodology** — How Dominance Index is computed with the formula
5. **ELO System** — How ratings are computed and what they mean in context
6. **Tech Stack** — With logos and relevant documentation links
7. **Lessons Learned** — What surprised you about the data (write this authentically)
8. **GitHub Repository** — Prominent CTA linking to the repo

---

# 10. BUILD PLAN & ROADMAP

## 10.1 MVP (Ship in Weeks 1–3)

The MVP proves the core technical loop: data → database → analytics → product.

**In scope:**
- [ ] ETL pipeline (Python → PostgreSQL, all 16 tables)
- [ ] Raw schema with proper constraints and indexes
- [ ] 3 materialized views: `mv_team_all_time_stats`, `mv_era_stats`, `mv_head_to_head`
- [ ] Dominance Index computation
- [ ] 4 achievement badges (Most Dominant, Tournament Machine, Goal Factory, Iron Curtain)
- [ ] ELO ratings computed and stored (chart is optional for MVP)
- [ ] Homepage: search bar + 5 featured nations + rotating insight card
- [ ] Team Explorer: all nations in a card grid
- [ ] Nation Dossier: stats, badges, tournament history, radar chart
- [ ] Data Lineage page (`/lab`)
- [ ] Deployment: Vercel + Supabase

**Explicitly out of scope for MVP:**
- Head-to-head comparison tool
- Era Explorer (interactive)
- Full Discover section
- Player profile pages
- AI-generated narrative on Dossiers
- Prediction/ELO UI
- Animated charts
- Full 9-badge achievement system

## 10.2 Version 1.0 (Weeks 4–6)

- [ ] Head-to-head comparison tool
- [ ] Era Explorer (interactive, filterable)
- [ ] Full Discover section (10+ insights)
- [ ] Full achievement system (all 9 badges)
- [ ] HPI and TCI metrics
- [ ] ELO trajectory chart on Dossier pages
- [ ] Tournament Explorer pages
- [ ] Top Scorers list (static, no individual player pages)
- [ ] Mobile optimization pass
- [ ] README and GitHub documentation polish

## 10.3 Version 2.0 (Weeks 7–9)

- [ ] AI-generated narrative on Nation Dossiers (Claude API integration)
- [ ] Team clustering / playing style analysis (K-means, scikit-learn)
- [ ] Match outcome prediction UI (using stored ELO ratings)
- [ ] 2022 Qatar World Cup data addition (if not in source dataset)
- [ ] Lighthouse performance audit (target: 90+)
- [ ] Player profile pages (selected top scorers only)
- [ ] SEO optimization for team pages
- [ ] Confederation-level insight layer

## 10.4 Stretch Goals

- [ ] Animated ELO bar chart race (1930–2022)
- [ ] Tournament bracket visualizer
- [ ] "Build Your Historical XI" feature
- [ ] Social sharing cards (optimized for screenshots)
- [ ] Loom walkthrough video (for portfolio use)

---

# 11. RISK REGISTER

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Dataset covers 1930–2018 only | **Certain** | Medium | Add 2022 data manually in V2; document the gap clearly |
| Scope creep beyond MVP | High | High | Strict feature list per phase; defer anything not in the current phase |
| Complex queries causing slow page loads | Medium | High | Materialized views solve this by design |
| Historical nations (Yugoslavia, etc.) | High | Medium | Document handling; use `successor_team_id` FK; note in Data Lineage |
| Supabase free tier limitations | Low | Low | Dataset is ~50K rows, well within 500MB limit |
| FIFA trademark concern | Low | Low | No official logos or licensed branding; educational context |
| Player photo copyright | Certain | Medium | Use jersey number avatars; zero licensed photos |
| Next.js App Router learning curve | Medium | Medium | Start with simpler pages; read docs before building |
| Analysis paralysis on metric formulas | High | High | Ship a formula, validate against intuition, iterate later |
| Missing player data for historical tournaments | Medium | Medium | Document gaps; skip player pages in MVP entirely |

---

# 12. SKILLS & LEARNING

## New Skills This Project Directly Teaches

| Skill | Where It Appears |
|-------|-----------------|
| PostgreSQL (production vs SQLite) | Entire database layer |
| SQL Window Functions: `RANK`, `LAG`, `LEAD`, `PARTITION BY` | Analytics queries |
| CTEs: `WITH` clause | Complex analytical queries |
| Materialized Views | Analytics performance layer |
| Database indexing strategy | Raw schema design |
| Python ETL: pandas + SQLAlchemy | Data ingestion pipeline |
| Next.js App Router (RSC + client components) | Frontend architecture |
| ECharts in React | Dossier and Era Explorer visualizations |
| Supabase JS client SDK | Frontend data fetching |
| ELO rating algorithm | Analytics ETL pipeline |
| Data pipeline documentation | Data Lineage page |
| OLTP vs OLAP schema design | Two-schema architecture decision |

## Skills Built Upon from Previous Projects

| Existing Skill | How It's Extended |
|---------------|------------------|
| SQL fundamentals (SQLite/AeroIntel) | Upgraded to PostgreSQL with complex joins and window functions |
| JavaScript/React | Upgraded to Next.js App Router with SSR |
| API integration | Upgraded to designing your own API structure via Supabase |
| Deployment/Vercel | Same platform, more complex application |
| Prompt engineering | Applied in V2 for Claude API Dossier narratives |
| Product thinking | Applied from day one: data serves the experience |

## Recommended Learning Order (Before Building)

1. Supabase quickstart — create a project, run a query in the dashboard
2. Import one CSV from jfjelstul into PostgreSQL manually
3. Write a 3-table JOIN query in the Supabase SQL editor
4. Write one window function query (`RANK() OVER PARTITION BY`)
5. Create your first materialized view
6. Write the Python ETL script for one table
7. Import all 16 tables via ETL
8. Compute Dominance Index in SQL, validate against Brazil = ~94
9. Set up Next.js, connect Supabase JS client
10. Build Nation Card component
11. Ship the MVP

---

# 13. WHAT YOU MAY BE OVERLOOKING

### 13.1 Verify the Dataset's Date Range — Before Anything Else

Clone `jfjelstul/worldcup` and check which tournaments are included. The dataset is known to cover 1930–2018. If 2022 Qatar data is absent, decide immediately: add it manually (a real data engineering task worth doing), or document the limitation in the Data Lineage page (which is actually fine — acknowledging limitations is engineering maturity, not a weakness).

### 13.2 Schema Migrations From Day One

Your schema will change as you iterate. Keep a `/etl/migrations/` folder with numbered SQL files:

```
/etl/migrations/
  001_create_raw_schema.sql
  002_create_analytics_schema.sql
  003_add_elo_history_table.sql
  004_add_achievement_badges.sql
```

This is how production databases are managed. It makes your repository significantly more impressive than "just delete and recreate the schema."

### 13.3 The GitHub README is a Portfolio Artifact

The README is frequently the first thing a recruiter sees before the live product. It must include:
- Architecture diagram
- Tech stack badges (shields.io)
- Demo GIF or screenshots
- Data lineage summary (one paragraph)
- "How to run locally" section

Invest 3–4 hours in the README at MVP launch.

### 13.4 The Demo Video

A 2–3 minute Loom walkthrough dramatically increases recruiter engagement compared to a static link. Film it at V1 launch. Narrate the technical decisions (why materialized views, how DI is computed) — not just the features.

### 13.5 Loading States Are Part of the Product

With PostgreSQL queries, expect 100–500ms load times. Design skeleton screens for every data-heavy component. A beautiful skeleton screen that resolves into a Nation Dossier feels premium. A blank white flash does not. Plan for this before building — skeleton states are not an afterthought.

### 13.6 Do Not Build Full Player Pages in the MVP

You listed Players as a Layer 1 Explore feature. This is a trap. There are thousands of players in the dataset. Building a compelling player profile requires:
- Licensed photos you cannot use
- Career stats that are sparse for historical players (1930s, 1940s)
- A complex search experience

Focus on nations. Nations are the primary unit of World Cup history. Build the world's best nation experience. A static "All-Time Top Scorers" list is sufficient for MVP. Individual player profile pages belong in V2 or later.

### 13.7 Confederation Analysis is an Untapped Differentiator

Very few projects mine the confederation layer from this dataset. It takes 2–3 hours of SQL work and produces your most shareable Discover insights. Add this in V1.

### 13.8 Target Lighthouse 90+ From the Start

Specifically:
- Use Next.js `<Image>` for all flag images
- Lazy-load ECharts on client components only
- Materialized views keep all queries fast
- Static generation for Dossier pages via Next.js ISR

A recruiter who opens DevTools and sees Lighthouse 93 gets a secondary signal about your engineering standards.

### 13.9 Write "Why I Built This" Authentically

On the Data Lineage page or README, write one section answering: why did you build this? What surprised you about the data? What would you do differently?

This is the section recruiters actually read when deciding whether to reach out. It distinguishes "a project someone built from a tutorial" from "a project someone designed and shipped."

### 13.10 The Claudeception Opportunity in V2

You have prompt engineering experience from IsSheMadAtMe. The AI-narrative feature on Nation Dossiers (see Layer 4) is a natural V2 feature. A paragraph of narrative analysis — generated from structured data by the Claude API — is genuinely impressive and differentiating. You know how to do this. Don't forget it exists when you get to V2.

---

# APPENDIX: QUICK REFERENCE

## Decision Summary

| Decision | Recommendation | Rationale |
|----------|---------------|-----------|
| Product name | World Cup Intelligence Lab | Signals DS&E identity |
| Database | PostgreSQL via Supabase | Real production Postgres, zero DevOps |
| Backend | Supabase + Next.js API routes | No separate server needed |
| Frontend | Next.js 14 (App Router) | SSR + routing + Vercel |
| ETL | Python (pandas + SQLAlchemy) | Industry-standard DS pipeline |
| Analytics compute | Materialized views + precomputed tables | Performance + portfolio value |
| First ML feature | ELO ratings | Interpretable, SQL-computable, visually stunning |
| V2 ML | K-means clustering | Playing style analysis, one afternoon |
| Search | Fuse.js (client) + Supabase FTS (server) | Hybrid: instant + scalable |
| Primary accent color | Championship Gold #C9A227 | Specific to football culture |
| Display font | Syne ExtraBold | Distinctive, not a default reach |
| Stats font | Space Grotesk Bold | Technical-yet-friendly for numbers |
| Player pages | V2 at earliest | Nations first; players are a trap in MVP |
| Data Lineage page | In MVP | Non-negotiable portfolio differentiator |

## The Single Most Important Decision

The Data Lineage page belongs in the MVP.

Every other feature can be deferred, simplified, or cut. The Data Lineage page cannot. It is the only thing that proves to a recruiter that this is a data engineering project — not just a pretty website with a football theme.

---

*End of Document*

---

**Next action:** Clone jfjelstul/worldcup → verify tournament coverage → set up Supabase project → start ETL.

The first line of real code should be in Python, not JavaScript.
