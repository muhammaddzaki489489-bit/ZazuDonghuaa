import Image from 'next/image';
import Link from 'next/link';
import { PlayCircle, Bookmark, Star } from 'lucide-react';
import type { DonghuaItem } from '@/lib/scraper';

export function AnimeCard({ anime }: { anime: DonghuaItem }) {
  return (
    <Link href={`/anime/${anime.slug}`} className="group relative flex flex-col gap-2">
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl bg-neutral-900 transition-all">
        {anime.poster ? (
          <Image
            src={anime.poster.startsWith('http') ? anime.poster : `https:${anime.poster}`}
            alt={anime.title}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-white/20">
            No Image
          </div>
        )}

        {/* Play Overlay */}
        <div className="absolute inset-0 bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center pointer-events-none">
          <PlayCircle className="w-11 h-11 text-white/90 drop-shadow-lg scale-75 group-hover:scale-100 transition-transform duration-300" />
        </div>

        {/* Bookmark */}
        <div className="absolute top-2 left-2 flex items-center justify-center w-7 h-7 bg-black/60 backdrop-blur rounded-md border border-white/10">
          <Bookmark className="w-3.5 h-3.5 text-white" />
        </div>

        {/* Badge */}
        {(anime.episode || anime.status) && (
          <div className="absolute top-2 right-2">
            <span className="flex items-center gap-1 px-1.5 py-0.5 bg-black/70 backdrop-blur text-[10px] text-white font-bold rounded-md border border-white/10">
              <Star className="w-2.5 h-2.5 text-[#c084fc] fill-[#c084fc]" />
              {anime.episode || anime.status}
            </span>
          </div>
        )}

        {/* Bottom gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3 pointer-events-none">
          <span className="text-xs text-white/70 truncate">{anime.type || 'Donghua'}</span>
        </div>
      </div>

      <div className="px-0.5">
        <h3 className="line-clamp-2 text-xs font-semibold text-[#e0e0e0] group-hover:text-white transition-colors leading-tight">
          {anime.title}
        </h3>
        {anime.type && (
          <p className="text-[10px] text-white/40 mt-0.5 font-medium">
            {anime.type}{anime.status ? ` • ${anime.status}` : ''}
          </p>
        )}
      </div>
    </Link>
  );
}
