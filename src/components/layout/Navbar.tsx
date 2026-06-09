import Link from 'next/link';
import SearchBar from '../shared/SearchBar';
import { prisma } from '@/lib/prisma';

export default async function Navbar() {
  const teams = await prisma.team.findMany({
    select: { name: true, slug: true },
    orderBy: { name: 'asc' }
  });

  return (
    <nav className="sticky top-0 z-50 w-full h-16 bg-deepblue text-white flex items-center shadow-md">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="font-display font-bold text-xl tracking-wide flex items-center gap-1">
          THE <span className="text-gold">LAB</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8 font-body font-medium text-[15px]">
          <Link href="/teams" className="hover:text-gold transition-colors">
            Explore
          </Link>
          <Link href="/discover" className="hover:text-gold transition-colors">
            Discover
          </Link>
          <Link href="/lab" className="hover:text-gold transition-colors">
            Lab Notes
          </Link>
        </div>

        {/* Search Trigger */}
        <div className="flex items-center">
          <SearchBar teams={teams} />
        </div>

      </div>
    </nav>
  );
}
