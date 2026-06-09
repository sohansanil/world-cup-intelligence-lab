# World Cup Intelligence Lab — Visual Architecture

> **Scope:** Men's FIFA World Cup only (1930–2022, 22 tournaments)  
> **Purpose:** Validate the experience architecture before writing code  
> **Status:** Pending approval

---

# Visual Direction Statement

## The Synthesis

The World Cup Intelligence Lab combines four design influences into a single, coherent visual language:

| Influence | What We Take | What We Leave Behind |
|-----------|-------------|---------------------|
| **FIFA 2026 Branding** | Confidence, scale, bold typography, gold + blue authority | The specific FIFA brand identity (trademark risk) |
| **Collectible Nation Cards** | Cultural identity per nation, crest energy, "artifact you'd collect" feeling | Player ratings, gaming card layouts, fantasy football aesthetic |
| **Sports Almanac** | Editorial density, factual credibility, "reference book" authority | Newspaper-density layout, broadsheet grids |
| **Modern Web Product** | Instant search, smooth transitions, responsive design, Lighthouse 90+ | SaaS patterns, dashboard grids, admin panel aesthetics |

## The One-Sentence Direction

> **"A premium sports almanac that lives on the web — where every nation is a collectible artifact, every stat tells a story, and the engineering is as beautiful as the data."**

## What It Should Feel Like

- Opening a beautifully designed World Cup book for the first time
- The confidence and authority of an ESPN broadcast, but warmer
- The satisfaction of flipping through a Panini sticker album — but intelligent
- A product that a recruiter opens and thinks *"this was designed, not just coded"*

## What It Must NOT Feel Like

- A Bloomberg terminal with football data
- A sports betting platform
- A school database project with a nice coat of paint
- A generic SaaS dashboard that happens to show goals

## The 60/40 Calibration

**60% Playful:** Nation flags, achievement badges, "Insight of the Day," bold gold numbers, search-as-discovery, the collectible feeling of browsing nation cards

**40% Professional:** Clean typography, structured layouts, the Data Lineage page, proper data attribution, consistent spacing, editorial-quality information hierarchy

The playfulness is **built into the content** (badges, insights, discovery), not the chrome (no confetti, no cartoon mascots, no animated backgrounds).

---

# Design System

## Color Palette

### Foundation Colors
```
Background      #FAFBFE    "Paper White" — warm, clean, breathable
Surface         #FFFFFF    Cards, modals — crisp with shadow for elevation
Surface Alt     #F4F5F9    Secondary surfaces, table alternating rows
Border          #E2E6EF    Subtle dividers, card borders at rest
```

### Accent Colors
```
Gold            #C9A227    Champions, trophies, wins, Dominance Index  ★ PRIMARY
Deep Blue       #1B2A4A    Headers, navigation, primary text, hero backgrounds
Azure           #2E7DE8    Links, interactive elements, data annotations
Pitch Green     #1A7A3A    Wins, positive stats, success states
Crimson         #D62839    Losses, red cards, negative stats, error states
```

### Text Colors
```
Text Primary    #1B2A4A    Deep navy — headlines, body, navigation
Text Secondary  #5A6478    Labels, captions, metadata
Text Tertiary   #9CA3B8    Placeholders, disabled states
Text Inverse    #F0F4FF    Text on dark backgrounds (hero sections)
```

### Dark Panel (Accent Use Only)
```
Hero Dark       #0F1628    Hero sections, dossier headers, footer
Hero Surface    #161D33    Elevated elements within dark panels
```

> [!IMPORTANT]
> Dark backgrounds are used ONLY for hero sections and the navigation bar — never as the page background. The product is light-first. Dark panels create dramatic contrast at the top of pages, then yield to the warm white content area below.

### Color Semantics
```
Gold    = "Something was won"    → Titles, DI score, champion badges
Azure   = "This is data"        → Links, chart lines, interactive cues
Green   = "Positive outcome"    → Wins, positive goal differential
Crimson = "Negative outcome"    → Losses, eliminations, red cards
```

---

## Typography

### Font Stack

| Role | Font | Weight | Size Range | Usage |
|------|------|--------|-----------|-------|
| **Display** | Syne | ExtraBold 800 | 48–80px | Nation names, page heroes, "BRAZIL" |
| **Headline** | Syne | Bold 700 | 28–40px | Section titles, H1/H2 headings |
| **Stats** | Space Grotesk | Bold 700 | 32–64px | Dominance Index numbers, key stats, large figures |
| **Body** | Inter | Regular 400 / Medium 500 | 14–16px | Paragraphs, labels, navigation, card text |
| **Caption** | Inter | Regular 400 | 12–13px | Metadata, timestamps, secondary info |
| **Code** | JetBrains Mono | Regular 400 | 13–14px | SQL snippets, Data Lineage page only |

### Type Scale

```
Display Hero:    72px / 80px line-height   Syne ExtraBold    (Nation name in dossier hero)
Display Sub:     48px / 56px               Syne Bold          (Page titles)
Stat Number:     56px / 64px               Space Grotesk Bold (DI score on cards)
Stat Number SM:  36px / 44px               Space Grotesk Bold (Stat blocks in dossier)
H1:              32px / 40px               Syne Bold          (Section headings)
H2:              24px / 32px               Syne Bold          (Sub-sections)
H3:              18px / 28px               Inter SemiBold 600 (Card titles, labels)
Body:            16px / 26px               Inter Regular      (Paragraphs)
Body Small:      14px / 22px               Inter Regular      (Dense info, tables)
Caption:         12px / 18px               Inter Regular      (Metadata)
Code:            14px / 22px               JetBrains Mono     (SQL, pipeline code)
```

### Font Loading Strategy
All fonts loaded via Google Fonts with `display=swap`:
```html
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800
  &family=Space+Grotesk:wght@700
  &family=Inter:wght@400;500;600
  &family=JetBrains+Mono&display=swap" rel="stylesheet">
```

---

## Spacing System

8px base grid:

```
--space-1:    4px     Tight padding within badge chips
--space-2:    8px     Icon gaps, inline spacing
--space-3:    12px    Small card padding, compact elements
--space-4:    16px    Standard card padding, form fields
--space-5:    24px    Section gaps within a card
--space-6:    32px    Between cards/sections
--space-7:    48px    Major section separators
--space-8:    64px    Page section breaks
--space-9:    96px    Hero section vertical padding
```

---

## Card Styles

### Nation Card (Grid View)

```
┌─────────────────────────────────┐
│  Background:    #FFFFFF          │
│  Border:        1px solid #E2E6EF│
│  Border Radius: 12px            │
│  Shadow:        0 1px 3px rgba(27,42,74,0.06), │
│                 0 1px 2px rgba(27,42,74,0.04)   │
│  Padding:       24px            │
│  Hover Shadow:  0 8px 24px rgba(27,42,74,0.10)  │
│  Hover Transform: translateY(-2px)              │
│  Transition:    all 200ms ease  │
└─────────────────────────────────┘
```

**Layout within card:**
```
┌─────────────────────────────────┐
│  🇧🇷  BRAZIL              ←flag + Syne Bold 18px
│                                 │
│          94                ←Space Grotesk Bold 56px, Gold
│     DOMINANCE INDEX        ←Inter 11px uppercase, Text/3
│                                 │
│  73W · 18D · 18L           ←Inter 14px, Text/2
│  5× Champion               ←Inter 14px, Text/2
│                                 │
│  🏆 ⚙️ ⚽                  ←Badge chips (see below)
└─────────────────────────────────┘
```

### Insight Card

```
┌─────────────────────────────────┐
│  Background:    #F4F5F9         │
│  Border:        none            │
│  Border Radius: 12px           │
│  Border Left:   4px solid Gold  │
│  Padding:       24px           │
│  Shadow:        none            │
└─────────────────────────────────┘
```

### Stat Block

```
┌──────────────┐
│      94      │  ← Space Grotesk Bold 36px, Gold on dark / Deep Blue on light
│  DOMINANCE   │  ← Inter 11px uppercase, Text/3
│    INDEX     │
└──────────────┘
```

---

## Badge Styles

Achievement badges appear as small pill-shaped chips:

```
┌────────────────────┐
│  🏆 Most Dominant  │
└────────────────────┘

Background:    Gold at 12% opacity (#C9A227 / 0.12)
Text:          Gold (#C9A227)
Border:        1px solid Gold at 20% opacity
Border Radius: 999px (full pill)
Padding:       4px 12px
Font:          Inter Medium 12px uppercase
Letter Spacing: 0.5px
Icon:          16px emoji or custom SVG inline
```

Badge color variants:
```
Gold chip:     Trophy, Champion, Most Dominant     → Gold bg/text
Blue chip:     Tournament Machine, Stats records   → Azure bg/text
Green chip:    Goal Factory, Positive records       → Pitch Green bg/text
Navy chip:     Iron Curtain, Defensive records      → Deep Blue bg/text
```

---

# Page Wireframes

## 1. Homepage (`/`)

![Homepage concept showing dark hero with gold typography, search bar, and nation cards below on light background](/Users/sohansanil/.gemini/antigravity-ide/brain/78df75ac-5fe0-439e-8b0c-368d8f763498/homepage_concept_1781026700707.png)

### Wireframe Structure

```
┌──────────────────────────────────────────────────────────────┐
│ NAVBAR (Dark: #0F1628)                                       │
│ [THE LAB logo]     [Explore]  [Discover]  [Lab Notes]  [🔍] │
├──────────────────────────────────────────────────────────────┤
│ HERO SECTION (Dark: #0F1628, padding: 96px vertical)         │
│                                                              │
│  "94 YEARS OF WORLD CUP HISTORY"   ← Syne ExtraBold 64px   │
│  "One Search Away."                ← Syne Bold 28px, Gold   │
│                                                              │
│  ┌──────────────────────────────────────────┐                │
│  │ 🔍  Search nations, tournaments...       │  ← Fuse.js    │
│  └──────────────────────────────────────────┘                │
│                                                              │
│  💡 "Only 8 nations have ever won the       ← Rotating      │
│      FIFA World Cup"                          insight        │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ FEATURED NATIONS (Light: #FAFBFE, padding: 64px top)         │
│                                                              │
│  GREATEST NATIONS          [View All →]     ← H2, linked    │
│                                                              │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐    │
│  │ 🇧🇷     │ │ 🇩🇪     │ │ 🇦🇷     │ │ 🇮🇹     │ │ 🇫🇷     │    │
│  │ BRAZIL │ │ GERMANY│ │ ARGENT │ │ ITALY  │ │ FRANCE │    │
│  │  94    │ │  88    │ │  85    │ │  82    │ │  79    │    │
│  │ 🏆⚙️⚽  │ │ 🏆⚙️   │ │ 🏆     │ │ 🏆🛡️   │ │ 🏆     │    │
│  └────────┘ └────────┘ └────────┘ └────────┘ └────────┘    │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ INSIGHTS (padding: 48px top)                                 │
│                                                              │
│  DID YOU KNOW?                              ← H2            │
│                                                              │
│  ┌─────────────────────────┐ ┌─────────────────────────┐    │
│  │ ▌ Brazil has won the    │ │ ▌ European nations have │    │
│  │   World Cup on 3        │ │   won 12 of 22 World   │    │
│  │   different continents  │ │   Cups — but CONMEBOL  │    │
│  │                         │ │   wins more finals      │    │
│  │   Explore Brazil →     │ │   View Rankings →      │    │
│  └─────────────────────────┘ └─────────────────────────┘    │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ FOOTER (Dark: #0F1628)                                       │
│  Built by Sohan Aravind Sanil · Data: jfjelstul/worldcup    │
│  [GitHub] [LinkedIn]                                         │
└──────────────────────────────────────────────────────────────┘
```

### Data Requirements
- Server Component: `mv_team_all_time_stats` → top 5 by DI
- Server Component: 3–5 pre-written insight texts (hardcoded in V1)
- Client Component: Fuse.js search over ~80 nations + 22 tournaments (static JSON)

---

## 2. Nation Card Component

The most-reused component. Appears on Homepage, Teams Explorer, and search results.

### States

**Default:**
```
White bg, subtle border, gentle shadow
Flag small (24px), name in Syne Bold 18px
DI number in gold Space Grotesk 56px
Record in Inter 14px secondary text
Badge chips at bottom
```

**Hover:**
```
Shadow deepens (0 8px 24px)
Card lifts 2px (translateY)
Border becomes slightly stronger
Cursor: pointer
Transition: 200ms ease
```

**Champion Variant:**
```
Same layout, but a thin gold top border (3px solid #C9A227)
appears on cards where titles > 0
Subtle visual distinction without being loud
```

### Responsive Behavior
```
Desktop:     4 columns, 280px min card width
Tablet:      3 columns
Mobile:      2 columns, stacked vertically
Small phone: 1 column, full width
```

---

## 3. Nation Dossier (`/teams/[slug]`)

![Dossier concept showing dark hero with Brazil flag and stats, then content sections below](/Users/sohansanil/.gemini/antigravity-ide/brain/78df75ac-5fe0-439e-8b0c-368d8f763498/dossier_concept_1781026712642.png)

### Wireframe Structure

```
┌──────────────────────────────────────────────────────────────┐
│ NAVBAR                                                       │
├──────────────────────────────────────────────────────────────┤
│ DOSSIER HERO (Dark: #0F1628, padding: 64px vertical)         │
│                                                              │
│  🇧🇷                                        ← Flag 80px      │
│  BRAZIL                                    ← Syne XBold 72px│
│  CONMEBOL · South America                  ← Inter 16px     │
│                                                              │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐             │
│  │  5   │ │  22  │ │  73  │ │  18  │ │  18  │             │
│  │TITLES│ │ APPS │ │ WINS │ │DRAWS │ │LOSSES│             │
│  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘             │
│                                                              │
│  [🏆 Most Dominant] [⚙️ Tournament Machine] [⚽ Goal Factory]│
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ CONTENT AREA (Light: #FAFBFE)                                │
│                                                              │
│ ┌─ SECTION: DOMINANCE PROFILE ──────────────────────────────┐│
│ │                                                            ││
│ │  ┌─────────────────────┐  ┌───────────────────────────┐  ││
│ │  │    RADAR CHART       │  │     KEY STATISTICS        │  ││
│ │  │                      │  │                           │  ││
│ │  │   Attack ●           │  │  Dominance Index     94   │  ││
│ │  │  /       \           │  │  ELO Rating (2022)  1847  │  ││
│ │  │ History   Defense    │  │  Win Rate           65.2% │  ││
│ │  │  \       /           │  │  Goals Scored       229   │  ││
│ │  │   Consistency        │  │  Goals Conceded     106   │  ││
│ │  │                      │  │  Goal Differential  +123  │  ││
│ │  └─────────────────────┘  └───────────────────────────┘  ││
│ │                                                            ││
│ └────────────────────────────────────────────────────────────┘│
│                                                              │
│ ┌─ SECTION: ELO TRAJECTORY ─────────────────────────────────┐│
│ │                                                            ││
│ │  RATING OVER TIME                                         ││
│ │                                                            ││
│ │  1800 ─ ─ ─ ─ ─ ─ ─ ·  ·  · ─ ─ ─ ─ ─ ─ ─ ─            ││
│ │  1600 ─ ─ ·  ─ ─ · ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─             ││
│ │  1400 ·  ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─             ││
│ │  1200 ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─              ││
│ │  1000 ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─              ││
│ │       1930    1950    1970    1990    2010    2022          ││
│ │                                                            ││
│ │  Gold line (#C9A227) on white bg                           ││
│ │  Key moments annotated: "1st Title 1958" "7-1 Loss 2014"  ││
│ │                                                            ││
│ └────────────────────────────────────────────────────────────┘│
│                                                              │
│ ┌─ SECTION: TOURNAMENT HISTORY ─────────────────────────────┐│
│ │                                                            ││
│ │  Year   Host           Result          Stage               ││
│ │  ────   ────           ──────          ─────               ││
│ │  2022   Qatar          🟡 Quarter      Quarterfinals       ││
│ │  2018   Russia         🟡 Quarter      Quarterfinals       ││
│ │  2014   Brazil         🔴 4th Place    Semifinals          ││
│ │  2010   South Africa   🟡 Quarter      Quarterfinals       ││
│ │  2006   Germany        🟡 Quarter      Quarterfinals       ││
│ │  2002   Korea/Japan    🏆 CHAMPION     Final               ││
│ │  ...    ...            ...             ...                 ││
│ │  1958   Sweden         🏆 CHAMPION     Final               ││
│ │  1950   Brazil         🔴 Runner-Up    Final Round         ││
│ │  1930   Uruguay        ─  Group Stage  Group Stage         ││
│ │                                                            ││
│ │  🏆 = Gold row highlight                                   ││
│ │  Trophies/gold text for champion years                     ││
│ │  Each row links to tournament page (V1)                    ││
│ │                                                            ││
│ └────────────────────────────────────────────────────────────┘│
│                                                              │
│ FOOTER                                                       │
└──────────────────────────────────────────────────────────────┘
```

### Radar Chart Dimensions (5 axes)

| Axis | Source | Normalization |
|------|--------|--------------|
| **Attack** | Goals scored per game | 0–100 relative to all nations |
| **Defense** | Goals conceded per game (inverted) | 0–100, fewer = higher |
| **Consistency** | Std dev of tournament stage (inverted) | 0–100, more consistent = higher |
| **History** | Number of tournament appearances normalized | 0–100 |
| **Success** | Weighted titles + finals + semis | 0–100 |

### Data Requirements
- Server Component: `analytics.nation_all_time_stats` for this team
- Server Component: `analytics.achievement_badges` for this team
- Client Component: `analytics.elo_ratings_history` for ELO chart (ECharts)
- Server Component: `analytics.tournament_performance` for history table

---

## 4. Data Lineage Page (`/lab`)

![Data Lineage concept showing pipeline flowchart, dataset overview table, and SQL code snippet](/Users/sohansanil/.gemini/antigravity-ide/brain/78df75ac-5fe0-439e-8b0c-368d8f763498/data_lineage_concept_1781026792722.png)

### Wireframe Structure

```
┌──────────────────────────────────────────────────────────────┐
│ NAVBAR                                                       │
├──────────────────────────────────────────────────────────────┤
│ PAGE HERO (Dark: #0F1628, shorter than dossier)              │
│                                                              │
│  LAB NOTES                                 ← Syne XBold 48px│
│  How the data pipeline works               ← Inter 18px     │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ CONTENT (Light: #FAFBFE)                                     │
│                                                              │
│ ┌─ SECTION: ARCHITECTURE ───────────────────────────────────┐│
│ │                                                            ││
│ │  ┌──────────────────┐                                     ││
│ │  │ 📄 SOURCE DATA   │  jfjelstul/worldcup                 ││
│ │  │ 27 CSV files     │  Coverage: 1930–2022                ││
│ │  │ ~50,000 rows     │  22 Men's World Cup tournaments     ││
│ │  └────────┬─────────┘                                     ││
│ │           │ Download + Parse                              ││
│ │  ┌────────▼─────────┐                                     ││
│ │  │ 🐍 ETL PIPELINE  │  Python / pandas                    ││
│ │  │ Data cleaning    │  Type normalization                 ││
│ │  │ Nation mapping   │  ELO computation                    ││
│ │  └────────┬─────────┘                                     ││
│ │           │ INSERT via SQLAlchemy                          ││
│ │  ┌────────▼─────────┐                                     ││
│ │  │ 🗄️ RAW SCHEMA    │  PostgreSQL (Supabase)              ││
│ │  │ 16 tables        │  Foreign keys + indexes             ││
│ │  └────────┬─────────┘                                     ││
│ │           │ SQL Transforms                                ││
│ │  ┌────────▼─────────┐                                     ││
│ │  │ 📊 ANALYTICS     │  Materialized views                 ││
│ │  │ Dominance Index  │  ELO history                        ││
│ │  │ Achievement badges│  Nation statistics                  ││
│ │  └────────┬─────────┘                                     ││
│ │           │ PostgREST + API Routes                        ││
│ │  ┌────────▼─────────┐                                     ││
│ │  │ 🌐 FRONTEND      │  Next.js + ECharts                  ││
│ │  │ Nation Dossiers  │  Interactive explorer               ││
│ │  └─────────────────┘                                      ││
│ │                                                            ││
│ │  Each node: white card, navy border, gold connecting line  ││
│ │  Nodes clickable → expand to show code snippet + details   ││
│ │                                                            ││
│ └────────────────────────────────────────────────────────────┘│
│                                                              │
│ ┌─ SECTION: DATASET OVERVIEW ───────────────────────────────┐│
│ │                                                            ││
│ │  Table Name           Rows     Description                ││
│ │  ─────────           ────     ───────────                ││
│ │  tournaments          22       Tournament metadata         ││
│ │  teams                ~80      National teams              ││
│ │  matches              ~900     All match results           ││
│ │  goals                ~2,500   Every goal scored           ││
│ │  players              ~10,000  Player records              ││
│ │  bookings             ~2,000   Yellow/red cards            ││
│ │  ...                  ...      ...                         ││
│ │                                                            ││
│ └────────────────────────────────────────────────────────────┘│
│                                                              │
│ ┌─ SECTION: ANALYTICS METHODOLOGY ──────────────────────────┐│
│ │                                                            ││
│ │  HOW DOMINANCE INDEX WORKS                                ││
│ │                                                            ││
│ │  The Dominance Index (DI) is a composite metric...         ││
│ │                                                            ││
│ │  ┌──────────────────────────────────────────┐             ││
│ │  │ // DI Formula                            │   ← Dark    ││
│ │  │ DI = (                                   │     code     ││
│ │  │   (Titles        × 15) +                 │     block    ││
│ │  │   (Finals        × 8)  +                 │             ││
│ │  │   (Semifinals    × 4)  +                 │             ││
│ │  │   (Win_Rate      × 25) +                 │             ││
│ │  │   (Goal_Diff     × 10) +                 │             ││
│ │  │   (Tournaments   × 5)                    │             ││
│ │  │ ) → Normalized to 0–100                  │             ││
│ │  └──────────────────────────────────────────┘             ││
│ │                                                            ││
│ └────────────────────────────────────────────────────────────┘│
│                                                              │
│ ┌─ SECTION: ELO SYSTEM ─────────────────────────────────────┐│
│ │  How historical ELO ratings are computed...                ││
│ │  [Python code snippet showing ELO computation]             ││
│ └────────────────────────────────────────────────────────────┘│
│                                                              │
│ ┌─ SECTION: DATA CHALLENGES ────────────────────────────────┐│
│ │  Historical nations (Yugoslavia → Serbia/Croatia)          ││
│ │  Sparse pre-1950 records                                   ││
│ │  How we handled these decisions                            ││
│ └────────────────────────────────────────────────────────────┘│
│                                                              │
│ ┌─ SECTION: TECH STACK ─────────────────────────────────────┐│
│ │  [PostgreSQL] [Python] [Next.js] [Supabase] [ECharts]     ││
│ │  with logos + version numbers                              ││
│ └────────────────────────────────────────────────────────────┘│
│                                                              │
│ ┌─ SECTION: WHY I BUILT THIS ───────────────────────────────┐│
│ │  Authentic 2–3 paragraph reflection                        ││
│ │  What surprised you about the data                         ││
│ │  What you'd do differently                                 ││
│ └────────────────────────────────────────────────────────────┘│
│                                                              │
│  [⭐ View on GitHub]    ← Prominent CTA, Deep Blue button    │
│                                                              │
│ FOOTER                                                       │
└──────────────────────────────────────────────────────────────┘
```

### Data Requirements
- **None.** This is a fully static page — no database queries. All content is hardcoded or imported from markdown. This makes it the ideal first page to build (no data-fetching complexity).

---

## 5. Navigation Structure

### Desktop Navigation Bar

```
┌──────────────────────────────────────────────────────────────┐
│                                                              │
│  THE LAB           Explore    Discover    Lab Notes     🔍   │
│  (logo)              ↓                                       │
│               ┌──────────────┐                               │
│               │ All Nations  │ ← /teams                      │
│               │ Tournaments  │ ← /tournaments (V1)           │
│               └──────────────┘                               │
│                                                              │
└──────────────────────────────────────────────────────────────┘

Background: #0F1628 (dark)
Text: #F0F4FF (inverse white)
Active indicator: 2px gold underline
Logo: "THE LAB" in Syne Bold, gold accent on "LAB"
Height: 64px
Position: sticky top
```

### Mobile Navigation

```
┌──────────────────────────┐
│  THE LAB           ☰    │  ← Hamburger menu
├──────────────────────────┤
│  Explore               → │
│  Discover              → │
│  Lab Notes             → │
│  ─────────────────────── │
│  GitHub                → │
│  About                 → │
└──────────────────────────┘

Full-screen overlay on dark background
Items are Inter Medium 18px
Gold arrow indicators
```

### Search Overlay

When 🔍 is clicked (or Cmd+K on desktop):

```
┌──────────────────────────────────────────────────────────────┐
│  [Semi-transparent dark overlay]                             │
│                                                              │
│  ┌────────────────────────────────────────┐                  │
│  │ 🔍  Search nations, tournaments...     │  ← Focused      │
│  └────────────────────────────────────────┘                  │
│                                                              │
│  🌍 NATIONS                                                  │
│  ┌────────────────────────────────────────┐                  │
│  │ 🇧🇷  Brazil                             │                  │
│  │ 🇩🇪  Germany                            │                  │
│  │ 🇫🇷  France                             │                  │
│  └────────────────────────────────────────┘                  │
│                                                              │
│  📅 TOURNAMENTS                                              │
│  ┌────────────────────────────────────────┐                  │
│  │ 🏟️  2022 Qatar                         │                  │
│  │ 🏟️  2018 Russia                        │                  │
│  └────────────────────────────────────────┘                  │
│                                                              │
│  Keyboard navigable (↑↓ arrows, Enter to select)            │
│  Results update as user types (Fuse.js, <10ms)              │
│  ESC or click outside to close                              │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### URL Structure (MVP)

```
/                         Homepage
/teams                    All Nations grid
/teams/brazil             Brazil Dossier
/teams/germany            Germany Dossier
/lab                      Data Lineage
```

### URL Structure (V1 additions)

```
/discover                 Insights hub
/discover/rankings        Greatest Nations ranking
/tournaments              Tournament timeline (V1)
/tournaments/2022         Individual tournament (V1)
```

---

## 6. Component Hierarchy

```mermaid
graph TD
    A["App Layout"] --> B["Navbar"]
    A --> C["Footer"]
    A --> D["Page Content"]

    B --> B1["Logo"]
    B --> B2["NavLinks"]
    B --> B3["SearchTrigger"]
    B --> B4["MobileMenu"]

    D --> E["HomePage"]
    D --> F["TeamsPage"]
    D --> G["DossierPage"]
    D --> H["LabPage"]

    E --> E1["HeroSection"]
    E --> E2["SearchBar ★ Client"]
    E --> E3["NationCardRow"]
    E --> E4["InsightCards"]
    E1 --> E1a["RotatingInsight ★ Client"]
    E3 --> NC["NationCard ★★"]

    F --> F1["PageHeader"]
    F --> F2["FilterBar ★ Client"]
    F --> F3["NationCardGrid"]
    F3 --> NC

    G --> G1["DossierHero"]
    G --> G2["BadgeChips"]
    G --> G3["DominanceProfile"]
    G --> G4["EloChart ★ Client"]
    G --> G5["TournamentHistory"]
    G1 --> G1a["StatBlock ★★"]
    G3 --> G3a["RadarChart ★ Client"]
    G3 --> G3b["KeyStats"]
    G3b --> G1a

    H --> H1["LabHero"]
    H --> H2["PipelineDiagram"]
    H --> H3["DatasetOverview"]
    H --> H4["MethodologySection"]
    H --> H5["TechStack"]
    H --> H6["WhyIBuiltThis"]

    style NC fill:#C9A227,color:#1B2A4A
    style G1a fill:#C9A227,color:#1B2A4A
```

> **★ Client** = React Client Component (needs `"use client"`)  
> **★★** = Reusable component used on multiple pages  
> All other components are React Server Components by default

### Component Count for MVP

| Category | Components | Notes |
|----------|-----------|-------|
| **Layout** | 3 | Navbar, Footer, PageLayout |
| **Shared** | 5 | NationCard, StatBlock, BadgeChip, InsightCard, SearchOverlay |
| **Homepage** | 4 | HeroSection, SearchBar, NationCardRow, RotatingInsight |
| **Teams** | 3 | PageHeader, FilterBar, NationCardGrid |
| **Dossier** | 6 | DossierHero, BadgeChips, RadarChart, EloChart, KeyStats, TournamentHistory |
| **Lab** | 6 | LabHero, PipelineDiagram, DatasetOverview, Methodology, TechStack, WhyIBuiltThis |
| **Total** | **~27** | Manageable for MVP |

---

## 7. Database-to-UI Data Flow

```mermaid
flowchart LR
    subgraph Source["📄 Source"]
        CSV["jfjelstul/worldcup<br/>27 CSV files"]
    end

    subgraph ETL["🐍 ETL Pipeline"]
        PY["Python Script<br/>pandas + SQLAlchemy"]
        ELO["ELO Computation<br/>~50 lines Python"]
    end

    subgraph DB["🗄️ PostgreSQL (Supabase)"]
        subgraph Raw["raw schema"]
            RT["tournaments (22)"]
            RTM["teams (~80)"]
            RM["matches (~900)"]
            RG["goals (~2,500)"]
            RP["players (~10K)"]
            RO["+ 11 more tables"]
        end

        subgraph Analytics["analytics schema"]
            AN["nation_all_time_stats"]
            AE["elo_ratings_history"]
            AB["achievement_badges"]
            AT["tournament_performance"]
            AD["dominance_scores"]
        end

        subgraph MV["Materialized Views"]
            MV1["mv_team_all_time_stats"]
        end
    end

    subgraph API["🌐 API Layer"]
        PR["Supabase PostgREST<br/>Auto-generated REST"]
        NR["Next.js API Routes<br/>Complex aggregations"]
    end

    subgraph FE["⚛️ Frontend"]
        subgraph SC["Server Components"]
            HP["Homepage"]
            TP["Teams Page"]
            DP["Dossier Page"]
            LP["Lab Page (static)"]
        end
        subgraph CC["Client Components"]
            SB["SearchBar (Fuse.js)"]
            EC["ELO Chart (ECharts)"]
            RC["Radar Chart (ECharts)"]
            FB["Filter Bar"]
        end
    end

    CSV --> PY
    PY --> Raw
    PY --> ELO
    ELO --> AE
    Raw -->|"SQL transforms"| Analytics
    Raw -->|"SQL aggregations"| MV

    AN --> PR
    AE --> PR
    AB --> PR
    AT --> PR
    MV1 --> PR

    PR --> SC
    NR --> CC
    PR --> CC
```

### Per-Page Data Fetching Strategy

| Page | Fetch Method | Data Sources | Render Type |
|------|-------------|-------------|------------|
| **Homepage** | Server Component `fetch()` at build/request time | `mv_team_all_time_stats` (top 5) | SSR |
| **Teams Grid** | Server Component `fetch()` | `mv_team_all_time_stats` (all nations) | SSR |
| **Teams Grid Filters** | Client-side filter on already-fetched data | None (filter in browser) | CSR |
| **Dossier (static data)** | Server Component `fetch()` | `nation_all_time_stats`, `achievement_badges`, `tournament_performance` | SSR |
| **Dossier (charts)** | Client Component `fetch()` on mount | `elo_ratings_history` | CSR |
| **Search** | Client-side Fuse.js | Static JSON (~80 nations, 22 tournaments) loaded on app init | CSR |
| **Lab Notes** | None | Hardcoded content | Static |

### Key Architecture Rule

> The database does the heavy computation. The API passes the results. The frontend only renders and filters. No analytics logic lives in JavaScript.

---

# Three Detailed Example Screens

## Screen 1: Homepage

### What the user sees (first 3 seconds)

The page loads instantly (SSR). A dark navy hero fills the top ~40% of the viewport. In massive Syne ExtraBold gold text: **"94 Years of World Cup History"**. Below, in lighter text: **"One Search Away."** A centered search bar with a subtle glow invites interaction.

Beneath the search bar, a single rotating insight in small white text: *"Only 8 nations have ever won the FIFA World Cup."* This changes every 8 seconds with a gentle fade transition.

### What the user sees (scrolling down)

The dark hero ends. The background becomes warm white. A section title **"GREATEST NATIONS"** appears with a **"View All →"** link.

Five nation cards sit in a row: Brazil (94), Germany (88), Argentina (85), Italy (82), France (79). Each card has a flag, the nation name, a large gold DI number, their W/D/L record, and 2–3 badge chips. Hovering lifts the card with a smooth shadow transition.

Below, two insight cards with a gold left-border accent share surprising facts about World Cup history. Each links to a relevant dossier.

The footer is dark navy with a credit line, GitHub link, and LinkedIn link.

### Interaction details

- **Search bar focus:** Typing opens the search overlay. Results appear categorized (Nations, Tournaments). All fuzzy-matched via Fuse.js — no server roundtrip.
- **Nation card click:** Navigates to `/teams/brazil` with a fast page transition.
- **Insight card CTA:** "Explore Brazil →" links to the Brazil dossier.
- **Cmd+K shortcut:** Opens search overlay from anywhere on the page.

### Emotional tone

*"This is beautiful. This isn't a school project. I want to search for my country."*

---

## Screen 2: Brazil Nation Dossier

### What the user sees (first 3 seconds)

The dark hero section dominates the viewport. A large Brazilian flag (80px) sits above the name **"BRAZIL"** rendered in Syne ExtraBold 72px gold. Below, the confederation tag: "CONMEBOL · South America."

Five stat blocks span the width in a row — each a white-on-dark mini-card:

```
    5           22          73          18          18
  TITLES    APPEARANCES    WINS       DRAWS      LOSSES
```

The stat numbers are Space Grotesk Bold 48px in white. "TITLES" uses gold. Below the stat blocks, a row of badge chips:

```
[🏆 Most Dominant]  [⚙️ Tournament Machine]  [⚽ Goal Factory]
```

Each chip is a pill in gold-tinted background with gold text.

### What the user sees (scrolling down)

**Dominance Profile section** — two columns:
- Left: A radar chart (ECharts) with 5 axes (Attack, Defense, Consistency, History, Success). Brazil's shape is filled with a semi-transparent gold. The chart has no grid clutter — just clean axes and the data polygon.
- Right: Key statistics in a clean table format, each row showing the metric name and a large number.

**ELO Rating Timeline** — full-width line chart showing Brazil's ELO from 1930 to 2022. The line is gold on a white background. Key moments are annotated with small labels: "1st Title (1958)", "3 in a Row (1970)", "7–1 (2014)", "5th Title (2002)". The Y-axis shows ELO values. Hovering on the line shows the exact rating at each tournament.

**Tournament History** — a clean, scannable table showing every World Cup Brazil participated in:
- Years descending (2022 → 1930)
- Host country
- Result (color-coded: 🏆 gold row for champion years, red tint for early exits)
- Stage reached
- Champion rows have a subtle gold left-border and gold text for "CHAMPION"

### Interaction details

- **Radar chart:** ECharts tooltip on hover shows exact values per axis
- **ELO chart:** Cursor tracking shows exact ELO at any point in time
- **Tournament rows:** In V1, each row links to the tournament page
- **Badges:** Hovering a badge shows a tooltip: "Earned by: Highest Dominance Index score of all nations"
- **Back navigation:** Breadcrumb "← All Nations" in the content area

### Emotional tone

*"This is like opening a page in a beautifully designed sports almanac. I want to find my country and compare."*

---

## Screen 3: Teams Explorer

![Teams explorer concept showing a 4-column grid of nation cards with filter buttons](/Users/sohansanil/.gemini/antigravity-ide/brain/78df75ac-5fe0-439e-8b0c-368d8f763498/teams_explorer_concept_1781026722745.png)

### What the user sees

A clean page with the warm white background. The page title **"ALL NATIONS"** in Syne Bold 40px dark navy. Below it, a subtitle: *"Every nation that has competed in the FIFA World Cup"* in Inter 16px secondary text.

A row of filter pills allows sorting/filtering:

```
[All]  [Champions]  [UEFA]  [CONMEBOL]  [CONCACAF]  [CAF]  [AFC]
```

The active filter has a gold background with dark text. Inactive filters are bordered pills with secondary text.

Below, a responsive grid of nation cards — 4 columns on desktop, ranked by Dominance Index descending. Champions have a subtle gold top-border on their card. Each card follows the standard NationCard component design.

A sort dropdown in the top-right allows switching between:
- Dominance Index (default)
- Alphabetical
- Most Appearances
- Most Titles

### Interaction details

- **Filter pills:** Client-side instant filter (no server roundtrip — all data already loaded)
- **Sort dropdown:** Client-side re-sort of the same data
- **Card click:** Navigates to the nation's dossier
- **Card hover:** Lift + shadow animation (200ms ease)
- **Responsive:** 4 cols → 3 cols → 2 cols → 1 col as viewport narrows

### Emotional tone

*"This is like browsing a collection. I want to find my country and see where they rank."*

---

# Summary: MVP Build Order

Based on this architecture, the recommended build order is:

| Order | What | Why |
|-------|------|-----|
| 1 | Design tokens (CSS custom properties) | Foundation for everything |
| 2 | Navbar + Footer + PageLayout | Shell that wraps all pages |
| 3 | Lab Notes page (`/lab`) | Static — no data. Tests your layout system |
| 4 | NationCard component | Most-reused component. Get it right early |
| 5 | Teams Explorer page (`/teams`) | Tests data fetching + card grid |
| 6 | StatBlock + BadgeChip components | Reused on dossier |
| 7 | Dossier page (`/teams/[slug]`) | Hero page — invest the most time here |
| 8 | ELO chart + Radar chart | Client components with ECharts |
| 9 | SearchOverlay + Fuse.js | Ties the whole experience together |
| 10 | Homepage | Built last because it assembles existing components |

> [!TIP]
> Build the homepage LAST. It's the most visible page but it's composed entirely of components you've already built (NationCard, SearchBar, InsightCard). Build the pieces first, then assemble.

