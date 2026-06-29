'use client';

import Link from 'next/link';
import { Search, Menu, X, Bell, Film } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsMenuOpen(false);
    }
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Ongoing', href: '/ongoing' },
    { name: 'Completed', href: '/completed' },
    { name: 'Genre', href: '/genres' },
    { name: 'Jadwal', href: '/schedule' },
    { name: 'Favorit', href: '/favorites' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#06060a]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2.5 text-xl font-black tracking-tight">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #c084fc, #818cf8)' }}>
                <Film className="w-4 h-4 text-white" />
              </div>
              <span style={{ background: 'linear-gradient(to right, #c084fc, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                ZuzuDonghua
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-5 text-sm font-medium">
              {navLinks.map(link => (
                <Link key={link.name} href={link.href} className="text-white/60 hover:text-white transition-colors">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <form onSubmit={handleSearch} className="hidden md:flex relative items-center">
              <input
                type="text"
                placeholder="Cari donghua..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2 rounded-full bg-white/5 border border-white/10 focus:border-[#c084fc] focus:ring-1 focus:ring-[#c084fc] focus:outline-none text-sm w-56 transition-all text-[#e0e0e0] placeholder:text-white/30"
              />
              <Search className="w-4 h-4 absolute left-3 text-white/30" />
            </form>

            <Link href="/schedule" className="relative p-2 text-white/60 hover:text-white transition-colors" title="Jadwal Rilis">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#c084fc] rounded-full"></span>
            </Link>

            <button
              className="p-2 md:hidden text-white/60 hover:text-white transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#06060a] px-4 py-4 space-y-4 shadow-lg pb-6">
          <form onSubmit={handleSearch} className="relative flex items-center">
            <input
              type="text"
              placeholder="Cari donghua..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 w-full rounded-md bg-white/5 border border-white/10 focus:border-[#c084fc] focus:outline-none text-sm text-[#e0e0e0] placeholder:text-white/30"
            />
            <Search className="w-4 h-4 absolute left-3 text-white/30" />
          </form>
          <div className="flex flex-col space-y-1">
            {navLinks.map(link => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="px-3 py-2.5 rounded-md hover:bg-white/5 text-white/60 hover:text-white font-medium transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
