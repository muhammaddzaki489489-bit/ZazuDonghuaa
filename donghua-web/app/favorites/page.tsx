'use client';

import { useState, useEffect } from 'react';
import { AnimeCard } from '@/components/AnimeCard';
import { Heart } from 'lucide-react';
import type { DonghuaItem } from '@/lib/scraper';

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<DonghuaItem[]>([]);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('zuzu-favorites') || '[]');
      setFavorites(stored);
    } catch { setFavorites([]); }
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-black text-white flex items-center gap-2">
        <Heart className="w-6 h-6 text-[#c084fc] fill-[#c084fc]" /> Favorit Saya
      </h1>
      {favorites.length > 0 ? (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-3">
          {favorites.map((item, i) => <AnimeCard key={i} anime={item} />)}
        </div>
      ) : (
        <div className="text-center py-32 text-white/30">
          <Heart className="w-12 h-12 mx-auto mb-4 opacity-20" />
          <p>Belum ada favorit. Tambahkan dari halaman detail donghua!</p>
        </div>
      )}
    </div>
  );
}
