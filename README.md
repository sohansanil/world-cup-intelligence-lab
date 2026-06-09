# World Cup Intelligence Lab

![World Cup Intelligence Lab](public/hero/world-cup-lab.png)

## Project Overview

The **World Cup Intelligence Lab** is a full-stack, data-driven web application that uncovers the mathematical truth behind 94 years of FIFA World Cup history. By integrating an extensive historical dataset, the lab calculates a proprietary **Dominance Index** and traces the historical **Peak Elo** ratings for every nation that has ever competed. 

The application is built with a premium "Collector's Edition Football Book" aesthetic—utilizing glassmorphism, responsive typography, and sophisticated data visualization.

## Features

- **The Dominance Index**: A proprietary algorithm ranking all historic nations based on a weighted calculation of Win Rate (40%), Titles (30%), Goal Difference (15%), and Peak Elo (15%).
- **Nation Dossiers**: In-depth individual pages for every World Cup nation featuring historical records, proprietary metrics, and interactive ELO tracking charts.
- **Discover Showcase**: A statistical leaderboards page highlighting the extremes of World Cup history (Most Dominant, Highest Peak ELO, Most Consistent, etc.).
- **Global Search**: An instant, client-side global search bar seamlessly integrated into the navigation.
- **Confederation Filters**: Server-side URL filtering to explore nations by their respective FIFA confederations.
- **Historical Entity Normalization**: Resolves historical football entities (e.g., West Germany to Germany, Soviet Union to Russia) for accurate modern tracking.

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, Tailwind CSS, Recharts, Framer Motion
- **Backend & Database**: PostgreSQL, Prisma ORM
- **Styling**: Tailwind CSS with custom thematic design system (Oxanium, Inter, Warm Paper Palette, Deep Navy framing)
- **Data Pipeline**: Custom TypeScript ETL Scripts processing raw World Cup Datasets

## Architecture Overview

The project relies on a strictly typed, full-stack architecture.
- **Data Layer**: A PostgreSQL database modeled via Prisma ORM holds the normalized historical dataset.
- **ETL Pipeline**: The `src/scripts/etl.ts` script cleanses, processes, and migrates raw CSV/JSON historical data into the normalized relational models, computing the Elo ratings and Dominance Index on the fly.
- **Application Layer**: A Next.js App Router application utilizing React Server Components (RSC) to query the database directly via Prisma, minimizing client-side loading times.

## Database Design

The database revolves around the core `Team` entity, which tracks lifetime World Cup statistics.

```prisma
model Team {
  id                     String  @id @default(cuid())
  name                   String  @unique
  slug                   String  @unique
  confederation          String
  titles                 Int
  appearances            Int
  winRate                Float
  goalDifferencePerMatch Float
  peakElo                Float
  dominanceIndex         Float

  // Relations
  eloHistory             EloRating[]
  tournamentHistory      Tournament[]
}
```

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- PostgreSQL (Local or Cloud instance)

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/world-cup-intelligence-lab.git
   cd world-cup-intelligence-lab
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Update `DATABASE_URL` to point to your PostgreSQL instance.

4. **Initialize Database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the ETL Pipeline**
   ```bash
   npx tsx src/scripts/etl.ts
   ```

6. **Start the Development Server**
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3000`.

## Project Structure

```text
├── data/                    # Raw historical datasets
├── prisma/                  # Prisma schema and migrations
├── public/                  # Static assets (images, textures)
└── src/
    ├── app/                 # Next.js App Router pages
    ├── components/          # Reusable React components
    │   ├── charts/          # Recharts visualizations
    │   ├── layout/          # Navbar, Footer, PageLayout
    │   └── shared/          # NationCards, SearchBars, StatBlocks
    ├── lib/                 # Utilities and Prisma client
    └── scripts/             # ETL data pipeline
```
