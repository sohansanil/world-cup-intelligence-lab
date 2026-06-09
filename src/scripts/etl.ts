/* eslint-disable @typescript-eslint/no-explicit-any */
import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import path from 'path';
import csvParser from 'csv-parser';

const prisma = new PrismaClient();

const DATA_DIR = path.join(process.cwd(), 'data/worldcup/data-csv');

async function parseCsv<T>(filename: string): Promise<T[]> {
  const results: T[] = [];
  return new Promise((resolve, reject) => {
    fs.createReadStream(path.join(DATA_DIR, filename))
      .pipe(csvParser())
      .on('data', (data) => results.push(data))
      .on('end', () => resolve(results))
      .on('error', (error) => reject(error));
  });
}

// ELO Calculation Constants
const INITIAL_ELO = 1500;
const K_FACTOR = 50;

const TEAM_MERGE_MAP: Record<string, string> = {
  'T-86': 'T-31', // West Germany -> Germany
  'T-72': 'T-62', // Soviet Union -> Russia
  'T-87': 'T-66'  // Yugoslavia -> Serbia
};

const FEATURED_SLUGS = new Set(['brazil', 'germany', 'argentina', 'france', 'england', 'spain', 'portugal', 'uruguay']);

function calculateExpected(eloA: number, eloB: number) {
  return 1 / (1 + Math.pow(10, (eloB - eloA) / 400));
}

async function main() {
  console.log('Starting ETL Pipeline with Historical Entity Normalization...');

  // 1. Read CSVs
  const tournamentsRaw = await parseCsv<any>('tournaments.csv');
  const matchesRaw = await parseCsv<any>('matches.csv');
  const teamsRaw = await parseCsv<any>('teams.csv');
  const teamAppearancesRaw = await parseCsv<any>('team_appearances.csv');
  const standingsRaw = await parseCsv<any>('tournament_standings.csv');

  // Filter Men's Tournaments
  const mensTournaments = tournamentsRaw.filter(t => t.tournament_name && t.tournament_name.includes("Men's"));
  const mensTournamentIds = new Set(mensTournaments.map(t => t.tournament_id));

  // 2. Build Teams
  console.log('Processing Teams...');
  const teamsMap = new Map<string, any>();
  const teamsStats = new Map<string, any>();
  const teamTitles = new Map<string, number>();

  for (const t of teamsRaw) {
    if (TEAM_MERGE_MAP[t.team_id]) continue; // Skip old entities
    
    const slug = t.team_name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const cardImage = FEATURED_SLUGS.has(slug) ? `/nation-cards/${slug}-card.png` : '/nation-cards/generic-card.png';
    
    teamsMap.set(t.team_id, {
      id: t.team_id,
      slug,
      name: t.team_name,
      code: t.team_code,
      confederation: t.confederation_code || t.confederation_name || 'UNKNOWN',
      cardImage
    });
  }

  // Calculate Titles
  for (const standing of standingsRaw) {
    const tid = TEAM_MERGE_MAP[standing.team_id] || standing.team_id;
    if (mensTournamentIds.has(standing.tournament_id) && parseInt(standing.position) === 1) {
      teamTitles.set(tid, (teamTitles.get(tid) || 0) + 1);
    }
  }

  // Calculate Appearances, W, D, L, Goals
  const mensAppearances = teamAppearancesRaw.filter(a => mensTournamentIds.has(a.tournament_id));
  const teamTournamentsAppeared = new Map<string, Set<string>>();

  for (const app of mensAppearances) {
    const tid = TEAM_MERGE_MAP[app.team_id] || app.team_id;
    if (!teamsStats.has(tid)) {
      teamsStats.set(tid, { wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0 });
      teamTournamentsAppeared.set(tid, new Set());
    }
    const stats = teamsStats.get(tid);
    stats.wins += parseInt(app.win) || 0;
    stats.draws += parseInt(app.draw) || 0;
    stats.losses += parseInt(app.lose) || 0;
    stats.goalsFor += parseInt(app.goals_for) || 0;
    stats.goalsAgainst += parseInt(app.goals_against) || 0;
    
    teamTournamentsAppeared.get(tid)!.add(app.tournament_id);
  }

  const activeTeamIds = Array.from(teamsStats.keys());

  // 3. Process Matches and Calculate ELO
  console.log('Processing Matches and ELO...');
  const mensMatches = matchesRaw.filter(m => mensTournamentIds.has(m.tournament_id))
    .sort((a, b) => new Date(a.match_date).getTime() - new Date(b.match_date).getTime());

  const currentElos = new Map<string, number>();
  activeTeamIds.forEach(id => currentElos.set(id, INITIAL_ELO));
  const peakElos = new Map<string, number>();
  activeTeamIds.forEach(id => peakElos.set(id, INITIAL_ELO));

  const historicalEloRecords: any[] = [];
  const matchRecords: any[] = [];

  for (const m of mensMatches) {
    const homeId = TEAM_MERGE_MAP[m.home_team_id] || m.home_team_id;
    const awayId = TEAM_MERGE_MAP[m.away_team_id] || m.away_team_id;
    
    if (!currentElos.has(homeId) || !currentElos.has(awayId)) continue;

    const eloHomeBefore = currentElos.get(homeId)!;
    const eloAwayBefore = currentElos.get(awayId)!;

    let homeOutcome = 0.5;
    if (parseInt(m.home_team_win) === 1) homeOutcome = 1;
    else if (parseInt(m.away_team_win) === 1) homeOutcome = 0;

    const expHome = calculateExpected(eloHomeBefore, eloAwayBefore);
    const expAway = calculateExpected(eloAwayBefore, eloHomeBefore);

    const newEloHome = eloHomeBefore + K_FACTOR * (homeOutcome - expHome);
    const newEloAway = eloAwayBefore + K_FACTOR * ((1 - homeOutcome) - expAway);

    currentElos.set(homeId, newEloHome);
    currentElos.set(awayId, newEloAway);

    if (newEloHome > peakElos.get(homeId)!) peakElos.set(homeId, newEloHome);
    if (newEloAway > peakElos.get(awayId)!) peakElos.set(awayId, newEloAway);

    historicalEloRecords.push({
      teamId: homeId,
      matchId: m.match_id,
      date: new Date(m.match_date),
      eloBefore: eloHomeBefore,
      eloAfter: newEloHome
    });
    historicalEloRecords.push({
      teamId: awayId,
      matchId: m.match_id,
      date: new Date(m.match_date),
      eloBefore: eloAwayBefore,
      eloAfter: newEloAway
    });

    matchRecords.push({
      id: m.match_id,
      tournamentId: m.tournament_id,
      matchDate: new Date(m.match_date + "T" + (m.match_time || "00:00:00") + "Z"),
      stageName: m.stage_name || 'Unknown',
      homeTeamId: homeId,
      awayTeamId: awayId,
      homeScore: parseInt(m.home_team_score) || 0,
      awayScore: parseInt(m.away_team_score) || 0,
      result: m.result || '',
      isExtraTime: parseInt(m.extra_time) === 1,
      isPenaltyShootout: parseInt(m.penalty_shootout) === 1
    });
  }

  // 4. Compute Dominance Index & Form Final Team Records
  const teamRecords: any[] = [];
  
  for (const id of activeTeamIds) {
    const base = teamsMap.get(id);
    if (!base) continue; // Safety check

    const stats = teamsStats.get(id);
    const titles = teamTitles.get(id) || 0;
    const appearances = teamTournamentsAppeared.get(id)!.size;
    const peakElo = peakElos.get(id) || INITIAL_ELO;

    const totalMatches = stats.wins + stats.draws + stats.losses;
    const winRate = totalMatches > 0 ? stats.wins / totalMatches : 0;
    const gd = stats.goalsFor - stats.goalsAgainst;
    const gdPerMatch = totalMatches > 0 ? gd / totalMatches : 0;

    const wrScore = winRate * 40;
    const titleScoreContribution = Math.min(titles / 5, 1) * 30;
    const gdScore = Math.min(Math.max(gdPerMatch, 0) / 1.5, 1) * 15;
    const eloScore = Math.min(Math.max((peakElo - 1500) / 700, 0), 1) * 15;
    const dominanceIndex = Math.round((wrScore + titleScoreContribution + gdScore + eloScore) * 10) / 10;

    teamRecords.push({
      id: base.id,
      slug: base.slug,
      name: base.name,
      code: base.code,
      confederation: base.confederation,
      titles,
      appearances,
      wins: stats.wins,
      draws: stats.draws,
      losses: stats.losses,
      goalsFor: stats.goalsFor,
      goalsAgainst: stats.goalsAgainst,
      winRate: Math.round(winRate * 1000) / 1000,
      goalDifferencePerMatch: Math.round(gdPerMatch * 100) / 100,
      peakElo: Math.round(peakElo * 10) / 10,
      titleScoreContribution: Math.round(titleScoreContribution * 10) / 10,
      dominanceIndex,
      cardImage: base.cardImage
    });
  }

  // 5. Database Insertion
  console.log('Clearing DB...');
  await prisma.historicalElo.deleteMany({});
  await prisma.match.deleteMany({});
  await prisma.team.deleteMany({});
  await prisma.tournament.deleteMany({});

  console.log('Inserting Tournaments...');
  await prisma.tournament.createMany({
    data: mensTournaments.map(t => ({
      id: t.tournament_id,
      name: t.tournament_name,
      year: parseInt(t.year),
      hostCountry: t.host_country,
      winner: t.winner
    }))
  });

  console.log('Inserting Teams...');
  await prisma.team.createMany({ data: teamRecords });

  console.log('Inserting Matches...');
  const CHUNK_SIZE = 500;
  for (let i = 0; i < matchRecords.length; i += CHUNK_SIZE) {
    await prisma.match.createMany({ data: matchRecords.slice(i, i + CHUNK_SIZE) });
  }

  console.log('Inserting Historical ELO...');
  for (let i = 0; i < historicalEloRecords.length; i += CHUNK_SIZE) {
    await prisma.historicalElo.createMany({ data: historicalEloRecords.slice(i, i + CHUNK_SIZE) });
  }

  console.log('✅ ETL Pipeline Complete!');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
