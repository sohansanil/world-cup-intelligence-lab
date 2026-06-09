# World Cup Intelligence Lab — Critical Review

> **Reviewer posture:** Senior Product Manager + Technical Architect + UX Designer + Startup Founder  
> **Review date:** June 2026  
> **Verdict:** This is an excellent PRD with a clear product philosophy. It is also ~30% overscoped for MVP, has a design direction that drifts from its own stated identity, and contains several assumptions about the dataset that are incorrect. All fixable. This review exists to make the shipped version as strong as possible.

---

# Table of Contents

1. [Critical Review of PRD](#1-critical-review-of-prd)
2. [Critical Review of Design References](#2-critical-review-of-design-references)
3. [Revised Product Vision](#3-revised-product-vision)
4. [Revised MVP](#4-revised-mvp)
5. [Revised Architecture](#5-revised-architecture)
6. [Revised Roadmap](#6-revised-roadmap)
7. [Design Direction Recommendation](#7-design-direction-recommendation)
8. [Asset Checklist](#8-asset-checklist)
9. [Skill Checklist](#9-skill-checklist)
10. [Risk Assessment](#10-risk-assessment)
11. [Recommended Next Actions](#11-recommended-next-actions)

---

# 1. Critical Review of PRD

## What Is Genuinely Excellent

The PRD gets several things right that most student projects miss entirely:

- **"The database is the engine, the experience is the product"** — this is the single best sentence in the document. It correctly frames data engineering as a means, not an end. Most portfolio projects reverse this.
- **Two-schema architecture** (raw → analytics) — this is legitimately how production analytics systems work. It will impress recruiters who know data infrastructure.
- **Data Lineage page as MVP requirement** — the PRD is correct that this is the single biggest portfolio differentiator. A student who documents their pipeline is immediately more credible than one who doesn't.
- **User personas that aren't generic** — Rishi the Debate Settler and Alex the Recruiter are specific, actionable personas. The product decisions flow from them.
- **Badges driven by SQL criteria** — elegant. No admin panel, no manual assignment. Data-driven gamification that also demonstrates SQL skills.
- **ELO as first "ML" feature** — correct choice. Interpretable, SQL-computable, visually compelling.

## What Is Flawed

### Flaw 1: The Dataset Is Better Than You Think

> [!IMPORTANT]
> **The PRD states the dataset covers 1930–2018. This is wrong.** The jfjelstul/worldcup database covers all 22 men's tournaments (1930–**2022**) and all 8 women's tournaments (1991–2019). It contains **27 datasets** with over 1.58 million data points.

This changes scope meaningfully:
- You do NOT need to manually add Qatar 2022 — it's already there
- You have **women's tournament data** — a major untapped angle nobody is building for
- The dataset is larger and more complex than the PRD accounts for

**Action:** Clone the repo immediately. Audit every CSV. Update the PRD's dataset section.

### Flaw 2: The Design Direction Contradicts the Product Philosophy

You asked me to evaluate whether the PRD drifted toward "Dark Stadium Analytics Dashboard" and away from "Football Intelligence Lab."

**Your concern is valid. Here's where it happened:**

The drift starts in Section 7.1 (Visual Direction):

> *"The visual direction is: Stadium at Night meets Intelligence Terminal."*

This is the moment the product stopped being what you described (Football Intelligence Lab, World Cup Museum, Interactive Encyclopedia, Premium Sticker Book) and started becoming what you explicitly said you didn't want (SaaS Dashboard, Enterprise Analytics Tool).

**Specific indicators of dashboard drift:**
- `#080B14` background ("Stadium Night") — this is the color of a Bloomberg terminal, not a football museum
- "Intelligence Terminal" language — this pulls toward corporate analytics, not discovery
- Typography that prioritizes "technical" over "warm" — Space Grotesk is great for data, but the overall system skews cold
- No mention of color, warmth, or joy anywhere in the design system
- Card wireframes are pure information hierarchy — no personality, no delight, no sticker-book energy
- The 60/40 playful/professional split is stated but not reflected in any design decision

**Why this happened:** The PRD was likely written (or influenced by a model) optimizing for "what looks impressive to engineers" rather than "what would delight Rishi the Debate Settler." The recruiter persona pulled the design toward corporate. The football fan persona got underserved.

### Flaw 3: Metric Overengineering

The PRD defines 10+ custom metrics across three tiers. Several are redundant or meaningless:

| Metric | Verdict |
|--------|---------|
| **Dominance Index** | ✅ Excellent — clear, composite, headline-worthy |
| **ELO Ratings** | ✅ Excellent — universally understood, visually stunning |
| **Tournament Consistency Index** | ⚠️ Marginal — std dev of finish position is mathematically fine but tells no story. "Germany reaches the semis every time" is better said with words + a simple chart than a TCI score of 87 |
| **Historical Performance Index** | ❌ Remove — DI adjusted for era strength sounds smart but is circular. What is "era strength"? Average ELO of opponents? That's just ELO with extra steps. It won't produce meaningfully different rankings from DI |
| **Giant Killer Index** | ⚠️ Marginal — interesting but V2 at best. Requires ELO data to define "upset" |
| **Knockout Performance Index** | ⚠️ Marginal — could be a simple stat on the dossier (knockout W/L record) without being a formal "Index" |
| **Clutch Factor** | ❌ Remove — semifinal + final win rate for nations with 3+ semifinals is a sample size of ~8 countries. Statistically meaningless |
| **Era Strength Index** | ❌ Remove (V2 tier anyway) — circular dependency with ELO |
| **Scoring Creativity Index** | ❌ Remove — goals per shot attempt requires data that likely isn't in the dataset |
| **Defensive Solidity Index** | ⚠️ Fine as a simple stat, not a formal metric |

**Recommendation:** Ship with **two** headline metrics (Dominance Index + ELO) and **raw stats** for everything else. A nation's dossier showing "73 Wins · 18 Losses · 5 Titles" is more powerful than "KPI: 67.3 · TCI: 84.1 · GKI: 12.7." Numbers without stories are noise.

### Flaw 4: The PRD Is a Plan for 3 Months, Not a Portfolio Sprint

The roadmap proposes:
- MVP: Weeks 1–3 (13 major deliverables)
- V1: Weeks 4–6 (10 more features)
- V2: Weeks 7–9 (8 more features including ML)

This is aggressive for a student working alongside other commitments. The MVP alone includes: ETL pipeline, full schema design, 3 materialized views, metric computation, ELO system, homepage, team grid, nation dossier, data lineage page, and deployment. That's ~6-8 focused full-time weeks of work for an experienced engineer. For someone learning Next.js, Supabase, and ECharts simultaneously, it's more.

### Flaw 5: Two Chart Libraries Is Unnecessary

The PRD proposes ECharts for "hero charts" and Recharts for "inline charts." This means:
- Two libraries to learn
- Two styling systems to maintain
- Two bundle sizes to ship
- Inconsistent animation/interaction patterns

**Recommendation:** Pick one. ECharts can do everything Recharts can, and it's better at the complex visualizations (radar, timeline, bar race). Recharts adds nothing that justifies doubling your charting dependencies.

### Flaw 6: Zustand Is Unnecessary

For a read-only data product with no user authentication, no user-generated content, and no complex client-side state, Zustand adds complexity for zero value. Server components + URL query params handle everything. If you need shared client state (e.g., a comparison tool), React context or URL state is sufficient.

---

# 2. Critical Review of Design References

## The Four References

````carousel
![Reference 1 — FIFA 2026 Branding: Bold, confident, massive typography. Vivid blue + gold. Unapologetic scale. This is the energy of "World Cup."](/Users/sohansanil/.gemini/antigravity-ide/brain/78df75ac-5fe0-439e-8b0c-368d8f763498/ref_01_fifa.png)
<!-- slide -->
![Reference 2 — Modular Sports Dashboard: Clean cards, clear hierarchy, generous whitespace. Light theme. Good structure, but this is a betting/fantasy product — NOT the right tone.](/Users/sohansanil/.gemini/antigravity-ide/brain/78df75ac-5fe0-439e-8b0c-368d8f763498/ref_02_dashboard.png)
<!-- slide -->
![Reference 3 — Football Sticker Pack: Pure delight. Playful illustrations, hand-drawn energy, bright colors. This is the "personality" ingredient — but must be used sparingly.](/Users/sohansanil/.gemini/antigravity-ide/brain/78df75ac-5fe0-439e-8b0c-368d8f763498/ref_03_stickers.png)
<!-- slide -->
![Reference 4 — Collectible Nation Cards: Rich illustration, cultural identity per nation, badge/crest energy. The "collectible history" feeling you described. Each nation feels like a unique artifact.](/Users/sohansanil/.gemini/antigravity-ide/brain/78df75ac-5fe0-439e-8b0c-368d8f763498/ref_04_cards.png)
````

## Common Themes Across All References

1. **Bold typography at large scale** — every reference uses oversized, confident type
2. **Strong color identity** — nothing is muted or corporate; every reference commits to a palette
3. **Cards as the primary unit** — information is always in contained, self-sufficient card units
4. **Cultural visual identity** — nation flags, crests, and cultural patterns appear everywhere
5. **Visual density balanced with breathing room** — none of these are sparse minimalist designs, but none are cluttered either

## Conflicts Between References

| Conflict | References | Resolution |
|----------|-----------|------------|
| **Light vs Dark theme** | Ref 2 is light; PRD proposes dark | Go **light with dark accents**. More on this below |
| **Illustration style** | Ref 3 is cartoon/playful; Ref 4 is stylized/artistic | Use Ref 4's style language. Ref 3 is too childish for portfolio credibility |
| **Information density** | Ref 2 is dashboard-dense; Ref 1 is hero-sparse | Follow the page: homepages are hero-sparse, dossier pages are information-rich |
| **Player imagery** | Ref 4 uses illustrated players; dataset has no player images | This is a real constraint — lean into crests, flags, and typography instead |

## Which Reference Should Dominate

**Reference 1 (FIFA 2026 Branding) should set the emotional foundation:**
- Confidence, scale, boldness, gold
- This is what makes it feel like *World Cup*, not "sports database project"
- The oversized typography and bold color commit are what separate this from generic

**Reference 4 (Collectible Nation Cards) should define the card language:**
- Each nation is a unique visual artifact
- Cultural patterns and color per nation
- Badge/crest energy for achievements
- This is the "collectible football history" feeling, not FIFA Ultimate Team

**Reference 2 (Dashboard) plays a structural role only:**
- Card grid layout, whitespace, information hierarchy
- Do NOT adopt its visual tone (it looks like a betting app)

**Reference 3 (Stickers) is accent only:**
- Empty states, 404 pages, loading states, badge iconography
- Should appear in <5% of the interface
- If it dominates, the product loses credibility

## The Critical Design Insight You Haven't Articulated

Looking at all four references together, the missing synthesis is:

> **The product should feel like a beautifully designed sports almanac that lives on the web — not a dashboard, not a SaaS tool, not a mobile app. It should feel like an artifact you'd want on your bookshelf if it were physical.**

Think of it as: **ESPN's visual confidence × Panini sticker album's collectibility × Bloomberg's data density** (without Bloomberg's visual coldness).

---

# 3. Revised Product Vision

## The Actual Product (Being Honest)

Strip away the feature list. What is the core experience?

**A user types "Brazil" and within 2 seconds sees a rich, beautiful, collectible-feeling dossier of Brazil's entire World Cup history — stats, badges, tournament timeline, ELO trajectory. They think "wow" and share it.**

That's it. That's the product.

Everything else — Era Explorer, Discover insights, Head-to-Head, Prediction — is expansion on that core loop:

```
Search → Discover → Be Delighted → Share → Explore More
```

## What Is Exciting

- **Nation Dossiers** — the hero page. If this is beautiful and fast, the project succeeds
- **Achievement Badges** — SQL-driven gamification that's genuinely clever
- **ELO Trajectory Charts** — showing Brazil's rise in the 1950s, Germany's 1970s dominance, France emerging in the 1990s — this is actual data storytelling
- **Confederation Analysis** — "Only 8 nations have ever won" is the kind of insight people share
- **Data Lineage Page** — this is what separates a portfolio project from a tutorial output
- **The search-first homepage** — "query football history" is a strong product identity

## What Is Boring

- TCI, HPI, GKI, KPI as formal indices — nobody cares about acronyms. Show the raw stats, tell the story in words
- Tournament Explorer as separate pages — unless the UI is extraordinary, these are Wikipedia with worse formatting
- Player profile pages — with no photos and sparse historical data, these will feel empty
- Era definitions as a standalone page — the eras are interesting as a lens applied to other data, not as their own destination

## What Is Differentiated

- Two-schema architecture documented transparently via Data Lineage page
- Achievement badges earned by SQL criteria (not manually curated)
- "Intelligence Lab" framing (vs. generic sports stats)
- Confederation-level insights (genuinely unexplored on this dataset)
- Women's World Cup data (if you include it — nobody else does)

## What Feels Generic

- Tournament timeline pages
- Top scorers list
- Match prediction (everyone does this)
- K-means team clustering (sounds good on paper, adds little to UX)

## What Creates Discovery

- Badges — "wait, Brazil has *this* badge but not *that* one?"
- Confederation comparisons — "CONMEBOL has won more finals than UEFA?"
- Insight of the Day cards — low-effort feature, high share rate
- Cross-linking between dossiers — "Brazil beat Germany in 2002? Show me Germany's dossier"

## What Creates Delight

- Beautiful nation cards with cultural color palettes
- Fast, instant search results
- Achievement badges appearing like collected items
- "Insight of the Day" that's actually surprising
- The Data Lineage page itself — the *existence* of it is delightful to technical visitors

---

# 4. Revised MVP

## Ruthless Feature Categorization

### ✅ MVP — Must exist to ship

| Feature | Why It's Essential |
|---------|-------------------|
| ETL pipeline (Python → PostgreSQL) | Core engineering artifact |
| Raw schema (all 27 datasets) | Foundation; do it right once |
| Analytics schema (nation stats + ELO) | Powers the product |
| 1 materialized view (`mv_team_all_time_stats`) | Demonstrates the concept |
| Dominance Index computation | Headline metric |
| ELO ratings computation + storage | Second headline metric + charts |
| 4 achievement badges | Demonstrates SQL-driven gamification |
| Homepage (search + featured nations + insight card) | First impression |
| Nation Card Grid (`/teams`) | Browsing entry point |
| Nation Dossier (`/teams/[slug]`) | Hero page of the entire product |
| ELO trajectory chart on dossier | The single most impressive visualization |
| Data Lineage page (`/lab`) | Portfolio differentiator — non-negotiable |
| Deployment (Vercel + Supabase) | Must be live |
| Responsive design (mobile-first) | Rishi uses his phone |

### 📋 V1 — Valuable but not essential for launch

| Feature | Why It Waits |
|---------|-------------|
| Full 9-badge achievement system | 4 badges prove the concept; rest is iteration |
| Discover section (10+ insight cards) | High value but requires content curation work |
| Confederation analysis layer | 2–3 hours of SQL; high shareability |
| Era Explorer (interactive) | Complex interactive UI; not needed for core loop |
| Head-to-head comparison | Most complex queries + most complex UI |
| Tournament Explorer pages | Low differentiation; historical record pages |
| Top Scorers list | Simple to build; just not core |
| HPI / TCI metrics | Marginal analytical value |
| Women's World Cup integration | Differentiator but doubles ETL work |

### 🔮 V2 — Future ideas

| Feature | Notes |
|---------|-------|
| AI-generated narrative on dossiers | Compelling; requires Claude API cost |
| Match outcome prediction UI | Common but expected; use stored ELO |
| Player profile pages | Only for top scorers with rich data |
| Animated ELO bar race | Visually stunning; technically complex |
| Social sharing cards | High virality; moderate effort |
| Tournament bracket visualizer | Interesting but niche |

### ❌ Remove — Not worth building

| Feature | Why |
|---------|-----|
| Historical Performance Index | Circular with ELO; adds confusion |
| Clutch Factor metric | Sample size too small to be meaningful |
| Scoring Creativity Index | Data likely unavailable |
| K-means team clustering | Sounds impressive; adds nothing to UX |
| Neural network anything | 2,500 matches is not enough data |
| Gradient boosting predictor | Overengineered for this context |
| "Build Your Historical XI" | Fun idea; massive scope; zero portfolio value |

---

# 5. Revised Architecture

## Current Stack (from PRD)

| Layer | Technology | Verdict |
|-------|-----------|---------|
| Frontend | Next.js 14 (App Router) | ✅ Keep — SSR + API routes + Vercel deploy is correct |
| Database | PostgreSQL via Supabase | ✅ Keep — right choice |
| ETL | Python (pandas + SQLAlchemy) | ✅ Keep — industry standard |
| Styling | Tailwind CSS | ⚠️ Reconsider — see below |
| Components | shadcn/ui | ⚠️ Reconsider — see below |
| Hero Charts | Apache ECharts | ✅ Keep — but use for ALL charts |
| Inline Charts | Recharts | ❌ Remove — one chart library |
| Search | Fuse.js + Supabase FTS | ✅ Keep — hybrid approach is smart |
| State | Zustand | ❌ Remove — unnecessary for read-only product |
| DB Client | @supabase/supabase-js | ✅ Keep |

### On Tailwind + shadcn/ui

This is where I need to be honest about trade-offs:

**Argument for Tailwind + shadcn/ui:** Fast iteration, consistent spacing, accessible components out of the box. If you're already comfortable with Tailwind, it's the fastest path to a shipped product.

**Argument against:** Your design ambition (collectible cards, cultural nation palettes, sticker-book energy) requires heavy visual customization. You'll fight against shadcn's opinionated defaults and write extensive Tailwind overrides. The resulting code will be harder to read than clean CSS.

**My recommendation:** Use Tailwind for layout and spacing utility. Use custom CSS for the signature components (nation cards, dossier hero, badges, insight cards). This gives you Tailwind's speed for the boring parts and full control for the parts that need to feel crafted.

Do NOT use shadcn/ui. Your components are too custom for pre-built primitives. You'll spend more time overriding defaults than you save.

### Simplified Architecture

```
jfjelstul/worldcup (27 CSV files, 1.58M data points)
         ↓ Python ETL (pandas + SQLAlchemy)
PostgreSQL on Supabase
  ├── raw.* schema (faithful to source)
  └── analytics.* schema (precomputed by SQL)
         ↓ Supabase PostgREST + Next.js API Routes
Next.js 14 (App Router)
  ├── Server Components (data-heavy pages)
  ├── Client Components (charts, search)
  └── ECharts (all visualizations)
         ↓
Vercel (deployment)
```

**What a senior engineer would choose:** Exactly this. There's nothing to add and nothing to remove. The stack is justified because every layer serves a purpose:
- PostgreSQL demonstrates database skills (the point of the project)
- Python ETL demonstrates data engineering (the point of the project)
- Next.js provides SSR for SEO + fast first paint (important for portfolio link sharing)
- Supabase eliminates DevOps (correct for a solo builder)
- Vercel eliminates deployment complexity (correct for a solo builder)

The architecture is **not** overengineered. It's right-sized.

---

# 6. Revised Roadmap

## Phase 0: Foundation (Days 1–3)
- Clone dataset, audit all 27 CSVs
- Set up Supabase project
- Write and test ETL pipeline for raw schema
- Validate data: row counts, null checks, historical nations
- Initialize Next.js project, connect Supabase client

## Phase 1: Data Layer (Days 4–8)
- Design and implement raw schema (all tables, constraints, indexes)
- Write SQL transforms for analytics schema
- Compute Dominance Index, validate against Brazil ≈ 94
- Implement ELO computation in Python, store history
- Create `mv_team_all_time_stats` materialized view
- Compute 4 achievement badges via SQL
- Write schema migration files (`/etl/migrations/`)

## Phase 2: Core Product (Days 9–16)
- Build design system (colors, typography, card components)
- Homepage: search bar + featured nations + insight card
- Nation Card Grid (`/teams`)
- Nation Dossier (`/teams/[slug]`) — stats, badges, tournament history
- ELO trajectory chart (ECharts)
- Radar chart for nation profile
- Data Lineage page (`/lab`)
- Mobile responsiveness pass

## Phase 3: Polish + Ship MVP (Days 17–20)
- Loading states / skeleton screens
- Error states / empty states
- SEO: meta tags, Open Graph images
- Lighthouse audit (target: 90+)
- Deploy to Vercel
- Write README with architecture diagram, tech stack badges, screenshots
- **Ship. Tell people. Get feedback.**

## Phase 4: V1 Expansion (Days 21–30)
- Discover section (insight cards)
- Confederation analysis
- Full 9-badge system
- Era Explorer (interactive)
- Top Scorers list
- Mobile optimization polish
- Demo video (2-min Loom)

---

# 7. Design Direction Recommendation

## The Problem With "Stadium at Night"

Dark themes are:
- Harder to design well (contrast errors, readability issues)
- Associated with developer tools, terminals, and dashboards
- NOT associated with museums, almanacs, or collectibles
- Fatiguing for long reading sessions (which your Data Explorer persona does)

Your inspiration references are split — FIFA 2026 is vivid blue on white, the dashboard is light cream, the stickers are bright multi-color, the nation cards are varied pastels. **None of them are dark-mode-first.**

## Recommended Visual Direction: "Sunlit Stadium"

Imagine the World Cup final at 4pm — golden hour light, vivid green pitch, flags everywhere, electric atmosphere. That's the energy. Not midnight. Not neon. Not terminal.

### Color System

```
Background:     #FAFBFE    Warm white — clean, breathable
Surface:        #FFFFFF    Cards — crisp, elevated with subtle shadow  
Elevated:       #F0F2F7    Secondary surfaces, hover states
Border:         #E2E6EF    Subtle dividers

Gold:           #C9A227    Primary accent — champions, trophies, titles  ★
Deep Blue:      #1B2A4A    Text primary, navigation, headers
Pitch Green:    #1A7A3A    Wins, positive trends, success
Crimson:        #D62839    Losses, red cards, negative stats
Azure:          #2E7DE8    Links, data elements, interactive cues

Text/1:         #1B2A4A    Deep blue-black — primary text
Text/2:         #5A6478    Secondary text, labels
Text/3:         #9CA3B8    Disabled, placeholders

Dark Panel:     #0F1628    Reserved for hero sections, dossier headers
                           — NOT the entire background
```

**The key insight:** Use dark backgrounds as **accent**, not as the foundation. A Nation Dossier hero section with a `#0F1628` background and gold stat numbers, transitioning into a light content area below, is more dramatic than a fully dark page. The contrast creates visual weight.

### Typography

I largely agree with the PRD's font choices, with one adjustment:

| Role | Font | Weight | Notes |
|------|------|--------|-------|
| Display/Hero | **Syne** | ExtraBold (800) | ✅ Keep — distinctive, bold |
| Stats Numbers | **Space Grotesk** | Bold (700) | ✅ Keep — technical but warm |
| Body | **Inter** | Regular/Medium | ✅ Keep — reliable workhorse |
| Code/Data | **JetBrains Mono** | Regular | ✅ Keep — for Data Lineage only |

### Card Design Language

Nation cards should have:
- **White background** with subtle shadow (not dark surface)
- **Nation flag as a small accent element** (not hero-sized)
- **Bold stat numbers in gold** (Dominance Index as the hero number)
- **Achievement badges as small colored chips** at bottom
- **Subtle border** that uses a color derived from the nation's flag palette on hover
- **No gradients, no glassmorphism** — clean and editorial

### Navigation Structure

```
[Logo: "THE LAB"]  [Explore]  [Discover]  [Lab Notes]  [🔍]

Explore → /teams (default), /tournaments
Discover → /discover (insights, rankings, records)  
Lab Notes → /lab (Data Lineage)
🔍 → Opens full-screen search overlay
```

Keep it to 3 navigation items + search. The current PRD has 5+ top-level routes. That's too many for the amount of content at MVP.

### Homepage Experience

```
┌─────────────────────────────────────────────────────┐
│  [Dark hero section, ~40vh]                         │
│                                                     │
│  "94 Years of World Cup History.                    │
│   One Search Away."                                 │
│                                                     │
│  [═══════════ Search bar ═══════════]               │
│                                                     │
│  "Insight: Only 8 nations have ever                 │
│   won the FIFA World Cup."                          │
│                                                     │
├─────────────────────────────────────────────────────┤
│  [Light section]                                    │
│                                                     │
│  FEATURED NATIONS                                   │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐     │
│  │ 🇧🇷   │ │ 🇩🇪   │ │ 🇦🇷   │ │ 🇮🇹   │ │ 🇫🇷   │     │
│  │ BRA  │ │ GER  │ │ ARG  │ │ ITA  │ │ FRA  │     │
│  │ DI:94│ │ DI:88│ │ DI:85│ │ DI:82│ │ DI:78│     │
│  │ 🏆×5 │ │ 🏆×4 │ │ 🏆×3 │ │ 🏆×4 │ │ 🏆×2 │     │
│  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘     │
│                                                     │
│  RECENT INSIGHTS                                    │
│  ┌─────────────────┐ ┌─────────────────┐           │
│  │ "Brazil has won  │ │ "European teams  │           │
│  │  on 3 different  │ │  have won 12 of  │           │
│  │  continents"     │ │  22 World Cups"  │           │
│  └─────────────────┘ └─────────────────┘           │
└─────────────────────────────────────────────────────┘
```

**What users should FEEL:**
1. Arriving → "This is beautiful and confident — this isn't a school project"
2. Searching → "It found it instantly — this feels like a real product"
3. Opening a dossier → "Wow, look at all this data presented so cleanly"
4. Seeing badges → "Ha, Germany is the 'Tournament Machine' — that's perfect"
5. Finding Data Lineage → "Wait, they built all of this? The whole pipeline?"
6. Sharing → "You have to see Brazil's stats, here's the link"

---

# 8. Asset Checklist

## Required for MVP

| Asset | Source | Status | Notes |
|-------|--------|--------|-------|
| **National flags** (all FIFA nations) | flagcdn.com CDN | 🟡 Available, needs integration | Use `w80` size for cards, `w160` for dossier hero |
| **Historical nation flags** | Custom SVG | 🔴 Must create | Yugoslavia, West Germany, Soviet Union, Czechoslovakia — create simple text/crest placeholders |
| **Trophy icon** (SVG) | Custom or Lucide | 🟡 Design needed | Single most-used icon in the product |
| **Badge icons** (4 for MVP) | Custom SVG | 🔴 Must create | 🏆 Most Dominant, ⚙️ Tournament Machine, ⚽ Goal Factory, 🛡️ Iron Curtain |
| **Syne font** | Google Fonts | 🟢 Ready | Load ExtraBold (800) + Bold (700) |
| **Space Grotesk font** | Google Fonts | 🟢 Ready | Load Bold (700) only |
| **Inter font** | Google Fonts | 🟢 Ready | Load Regular (400) + Medium (500) + SemiBold (600) |
| **JetBrains Mono font** | Google Fonts | 🟢 Ready | Load Regular (400) only |
| **Lucide React icons** | npm package | 🟢 Ready | Navigation, UI chrome, search |
| **OG image template** | Custom design | 🔴 Must create | For social sharing when dossier links are posted |
| **Favicon** | Custom SVG | 🔴 Must create | Simple "WC" or lab beaker |

## Optional for MVP (nice to have)

| Asset | Source | Notes |
|-------|--------|-------|
| Football pitch pattern (SVG) | Custom | Subtle decorative background for hero sections |
| Confederation logos | Custom SVG | UEFA, CONMEBOL, CONCACAF, CAF, AFC, OFC |
| Empty state illustrations | unDraw.co | For pages with no results |
| Loading skeleton animation | CSS | Shimmer effect for data-heavy components |

## Can Wait (V1/V2)

| Asset | Notes |
|-------|-------|
| Player silhouette avatars | Only needed if player pages are built |
| Stadium illustrations | Only needed for tournament pages |
| Era-themed decorative elements | Only needed for Era Explorer |
| Social card templates | Needed for sharing feature |
| Demo GIF/screenshots for README | Create after MVP is polished |

**Collect now:** Flags, fonts, Lucide icons, and design your 4 badge SVGs. Everything else can wait.

---

# 9. Skill Checklist

| Skill | Difficulty | Learning Time | Required for MVP | Notes |
|-------|-----------|---------------|:---:|-------|
| **PostgreSQL (beyond SQLite)** | Medium | 2–3 days | ✅ | CTEs, window functions, materialized views. You know SQL; this is dialect-switching + advanced features |
| **Python ETL (pandas + SQLAlchemy)** | Medium | 2–3 days | ✅ | pandas you likely know. SQLAlchemy `create_engine` + `to_sql` is the new part |
| **Supabase setup + PostgREST** | Low | 1 day | ✅ | Dashboard is intuitive. JS client SDK has good docs |
| **Next.js 14 App Router** | High | 5–7 days | ✅ | Server vs Client components, layouts, loading states, API routes. This is the steepest learning curve in the stack |
| **ECharts in React** | Medium | 2–3 days | ✅ | `echarts-for-react` wrapper simplifies integration. Main challenge: responsive sizing |
| **ELO implementation** | Low | 1 day | ✅ | ~50 lines of Python. The math is simple; the data wrangling is the work |
| **Fuse.js** | Low | 2 hours | ✅ | Tiny API surface. Set up once, works forever |
| **CSS custom properties for theming** | Low-Medium | 1 day | ✅ | If you know CSS, this is straightforward |
| **Vercel deployment** | Low | 2 hours | ✅ | Push to GitHub, connect to Vercel, done |
| **SQL migration management** | Low | 1 day | ✅ | Numbered SQL files in `/etl/migrations/` — no framework needed |
| **Data storytelling** | Medium | Ongoing | ✅ | Not a "learn once" skill. Practice by writing insight card copy and dossier narrative |
| **Responsive design** | Medium | 2–3 days | ✅ | CSS Grid + media queries. Test on actual phone |
| **Tailwind CSS** | Low-Medium | 2–3 days | ⚠️ Recommended | If you don't know it already, the utility-class paradigm takes getting used to |
| **Git branching strategy** | Low | 1 day | ✅ | Feature branches + main. No complex flow needed for solo project |
| **Writing a strong README** | Low | 3–4 hours | ✅ | Follow GitHub repo best practices. Architecture diagram, badges, demo GIF |

**Total estimated learning time before first line of code:** ~2 weeks of focused study on Next.js, PostgreSQL advanced features, and Supabase.

**Recommended approach:** Don't study everything upfront. Learn PostgreSQL + Supabase + ETL first (Phase 0-1 of roadmap). Learn Next.js + ECharts when you start building the frontend (Phase 2). Just-in-time learning is more effective than comprehensive pre-study.

---

# 10. Risk Assessment

## Ranked by Severity (Highest → Lowest)

### 🔴 Critical Risk: Scope Creep

**Probability: Very High | Impact: Project-Killing**

This is the #1 way this project fails. The PRD is 1,235 lines long. It describes a 9-week, 3-phase product. It has 10+ custom metrics, 5 feature layers, 27 database tables, and ML integration.

**What happens:** You build the ETL pipeline (excellent). You start the frontend. You realize Next.js App Router is harder than expected. You get stuck on ECharts responsive sizing. You spend 3 days on the search bar. You never ship.

**Mitigation:**
- Define MVP as **maximum 20 days** of actual building
- Cut any feature that isn't in the MVP table above — no exceptions
- Ship ugly before you ship late. Polish comes after deployment
- Set a hard deadline. Write it on a sticky note. Do NOT move it

### 🟠 High Risk: Design Ambition vs. Execution Speed

**Probability: High | Impact: High**

The gap between the design vision (collectible cards, cultural nation palettes, premium sticker book energy) and the reality of implementing it in Next.js + CSS while learning both is significant. Beautiful design takes iteration time.

**Mitigation:**
- Build functional-first, beautiful-second
- Get the Dossier page working with ugly data before making it beautiful
- Identify 3 "visual moments" that must be exceptional (dossier hero, nation cards, homepage hero). Everything else can be clean-but-simple
- Use one visual reference as your north star (Reference 4 — nation cards) and copy its patterns

### 🟡 Medium Risk: Next.js App Router Complexity

**Probability: Medium | Impact: Medium**

Server Components vs. Client Components, the new caching model, layouts, loading.tsx, error.tsx — App Router has a steep learning curve. You'll encounter confusing errors about "use client" vs. server-side data fetching.

**Mitigation:**
- Read the Next.js App Router docs end-to-end before writing code
- Start with a simple page (Data Lineage — it's static) before building data-heavy pages
- When stuck, fall back to Client Components — they always work, even if they're not optimal

### 🟡 Medium Risk: Data Modeling Historical Nations

**Probability: Certain | Impact: Medium**

Yugoslavia, West Germany, Soviet Union, Czechoslovakia, etc. These are real data modeling challenges. The PRD's Option 3 (separate entities + `successor_team_id`) is correct, but implementation is tricky: do you merge their stats or keep them separate? What does a "Germany" dossier show — just post-1990, or including West Germany?

**Mitigation:**
- Decide your policy before writing ETL code — document it in the Data Lineage page
- Recommended: Keep historical entities separate. Show "Germany" dossier with a note linking to "West Germany" historical record. Don't merge stats — that's historically dishonest

### 🟢 Low Risk: Supabase Limitations

**Probability: Low | Impact: Low**

The dataset is ~1.58M data points, well within Supabase's free tier (500MB database, 2GB bandwidth). Materialized views and indexes will keep queries fast.

### 🟢 Low Risk: Dataset Quality

**Probability: Low | Impact: Low**

The Fjelstul dataset is well-maintained, has been featured by major publications (Washington Post, FiveThirtyEight, The Times), and includes a proper codebook. Data quality will be high. Expect minor issues with pre-1950 records (sparse player data, missing details).

---

## If This Project Fails, Here's Why (In Order)

1. **Scope creep** — tried to build V2 before shipping MVP
2. **Design perfectionism** — spent 2 weeks on card border-radius instead of shipping
3. **Learning curve overwhelm** — Next.js + Supabase + ECharts + PostgreSQL simultaneously
4. **Lost motivation** — the 1,235-line PRD feels insurmountable and the builder stalls at 60%

**The single most important mitigation:** Ship the ugliest working version of the Nation Dossier within 10 days. Then make it beautiful. Then add features. In that order.

---

# 11. Recommended Next Actions

## Immediately (Today)

1. **Clone `jfjelstul/worldcup`** and audit the actual data files
   - How many CSVs? (27)
   - Which tournaments are covered? (Men's 1930–2022, Women's 1991–2019)
   - What's the column structure of `matches`, `goals`, `teams`?
   - Are there nulls? Encoding issues? Historical nation handling?
2. **Decide:** Men's only for MVP, or include Women's? (Recommendation: Men's only for MVP, Women's in V1 — it's a powerful differentiator but doubles ETL complexity)

## This Week

3. **Set up Supabase project** — create the database, run a test query
4. **Write ETL for 3 tables** — `tournaments`, `teams`, `matches` — to prove the pipeline works
5. **Write your first materialized view** — `mv_team_all_time_stats`
6. **Compute Dominance Index** — validate against Brazil ≈ 94

## Before Starting Frontend

7. **Initialize Next.js project** with App Router
8. **Build the Data Lineage page first** — it's static, requires no data fetching, and lets you set up your design system without fighting async data
9. **Build a single Nation Card component** — this is your most-reused component
10. **Build the Nation Dossier for Brazil** — hardcode the data if needed. Get the layout right before wiring up the database

## Ongoing

11. **Write the README as you build** — don't save it for the end
12. **Screenshot your progress** — you'll want before/after images for the portfolio
13. **Set a ship date and keep it** — even if it's ugly, even if it's incomplete

---

> [!TIP]
> **The project's greatest strength** is that the PRD already has the right philosophy. The database IS the engine. The experience IS the product. The risk is not a lack of vision — it's an excess of scope. Cut aggressively, ship early, iterate visibly. The best portfolio project is a finished one.

