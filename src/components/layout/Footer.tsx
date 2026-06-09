import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full bg-deepblue text-white/70 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-body text-sm text-center md:text-left">
          <p className="text-text-inverse mb-1">World Cup Intelligence Lab</p>
          <p>Built by Sohan Aravind Sanil &middot; Data: jfjelstul/worldcup</p>
        </div>
        
        <div className="flex items-center space-x-6 text-sm font-medium">
          <Link href="https://github.com/jfjelstul/worldcup" target="_blank" rel="noreferrer" className="hover:text-text-inverse transition-colors">
            Dataset
          </Link>
          <Link href="/lab" className="hover:text-text-inverse transition-colors">
            Lab Notes
          </Link>
        </div>
      </div>
    </footer>
  );
}
