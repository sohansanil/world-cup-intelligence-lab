import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const teams = await prisma.team.findMany({
    where: { name: { in: ['Brazil', 'Switzerland', 'Germany'] } },
    select: { name: true, titles: true, dominanceIndex: true, peakElo: true, cardImage: true }
  });
  console.log(teams);
  
  const eloCount = await prisma.historicalElo.count({
    where: { team: { name: 'Switzerland' } }
  });
  console.log('Switzerland ELO records:', eloCount);
}
main().then(() => process.exit(0));
