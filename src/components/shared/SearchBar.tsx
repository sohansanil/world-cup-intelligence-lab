'use client';
import { useState, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import Link from 'next/link';

export default function SearchBar({ teams }: { teams: { name: string, slug: string }[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const filteredTeams = query 
    ? teams.filter(t => t.name.toLowerCase().includes(query.toLowerCase())).slice(0, 8)
    : [];

  return (
    <div className="relative">
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="p-2 hover:text-gold transition-colors"
          aria-label="Search"
        >
          <Search className="w-5 h-5" />
        </button>
      ) : (
        <div className="flex items-center bg-surface border border-border rounded-full px-3 py-1.5 w-48 md:w-64 transition-all">
          <Search className="w-4 h-4 text-text-secondary mr-2" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search nations..."
            className="bg-transparent border-none outline-none text-sm text-text-primary w-full placeholder:text-text-tertiary"
          />
          <button onClick={() => { setIsOpen(false); setQuery(''); }} className="ml-2 text-text-tertiary hover:text-text-primary">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {isOpen && query && filteredTeams.length > 0 && (
        <div className="absolute top-full right-0 mt-2 w-48 md:w-64 bg-surface border border-border rounded-lg shadow-xl overflow-hidden z-50">
          {filteredTeams.map(t => (
            <Link 
              key={t.slug} 
              href={`/teams/${t.slug}`}
              onClick={() => { setIsOpen(false); setQuery(''); }}
              className="block px-4 py-3 text-sm font-medium text-text-primary hover:bg-surface-alt hover:text-gold transition-colors border-b border-border last:border-b-0"
            >
              {t.name}
            </Link>
          ))}
        </div>
      )}
      
      {isOpen && query && filteredTeams.length === 0 && (
        <div className="absolute top-full right-0 mt-2 w-48 md:w-64 bg-surface border border-border rounded-lg shadow-xl overflow-hidden z-50">
          <div className="px-4 py-3 text-sm text-text-tertiary text-center">
            No nations found.
          </div>
        </div>
      )}
    </div>
  );
}
