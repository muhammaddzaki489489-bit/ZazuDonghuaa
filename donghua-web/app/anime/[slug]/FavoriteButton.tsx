'use client';

import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';

interface Props {
  anime: { slug: string; title: string; poster: string | null };
}

export function FavoriteButton({ anime }: Props) {
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('zuzu-favorites') || '[]');
      setIsFav(stored.some((a: { slug: string }) => a.slug === anime.slug));
    } catch { /* skip */ }
  }, [anime.slug]);

  const toggle = () => {
    try {
      const stored = JSON.parse(localStorage.getItem('zuzu-favorites') || '[]');
      let updated;
      if (isFav) {
        updated = stored.filter((a: { slug: string }) => a.slug !== anime.slug);
      } else {
        updated = [...stored, { ...anime, type: null, status: null, episode: null }];
      }
      localStorage.setItem('zuzu-favorites', JSON.stringify(updated));
      setIsFav(!isFav);
    } catch { /* skip */ }
  };

  return (
    <button
      onClick={toggle}
      className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-xl font-bold text-sm transition-all border ${
        isFav
          ? 'bg-[#c084fc]/20 border-[#c084fc]/50 text-[#c084fc]'
          : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:text-white'
      }`}
    >
      <Heart className={`w-4 h-4 ${isFav ? 'fill-[#c084fc]' : ''}`} />
      {isFav ? 'Hapus Favorit' : 'Tambah Favorit'}
    </button>
  );
}
