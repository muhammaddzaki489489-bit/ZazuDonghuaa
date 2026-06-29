export const maxDuration = 60;

import { getDetail } from '@/lib/scraper';
import Image from 'next/image';
import Link from 'next/link';
import { Star, Clock, Calendar, Play } from 'lucide-react';
import { FavoriteButton } from './FavoriteButton';

export default async function AnimeDetailPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const anime = await getDetail(params.slug);

  if (!anime.title || anime.title === 'Unknown') {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold">Donghua Tidak Ditemukan</h1>
        <Link href="/" className="text-[#c084fc] hover:underline mt-4 inline-block">Kembali ke Home</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-56 max-w-xs mx-auto md:mx-0 shrink-0">
          <div className="relative aspect-[2/3] w-full overflow-hidden rounded-2xl shadow-lg border border-white/10 bg-neutral-900">
            {anime.poster ? (
              <Image
                src={anime.poster.startsWith('http') ? anime.poster : `https:${anime.poster}`}
                alt={anime.title}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white/20 text-sm">No Image</div>
            )}
          </div>
          <div className="mt-3">
            <FavoriteButton anime={{ slug: anime.slug, title: anime.title, poster: anime.poster }} />
          </div>
          {anime.episodes.length > 0 && (
            <Link
              href={`/episode/${anime.episodes[0].slug}`}
              className="mt-2 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl font-bold text-sm text-white transition-all"
              style={{ background: 'linear-gradient(135deg, #c084fc, #818cf8)' }}
            >
              <Play className="w-4 h-4 fill-white" /> Mulai Nonton
            </Link>
          )}
        </div>

        <div className="flex-1 space-y-5">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-white mb-3">{anime.title}</h1>
            <div className="flex flex-wrap gap-2 items-center text-sm">
              {anime.rating && (
                <span className="flex items-center gap-1 text-[#c084fc] bg-[#c084fc]/10 px-2 py-1 rounded-lg font-bold">
                  <Star className="w-3.5 h-3.5 fill-[#c084fc]" /> {anime.rating}
                </span>
              )}
              {anime.status && (
                <span className="bg-white/5 border border-white/10 px-2 py-1 rounded-lg text-white/70 text-xs uppercase tracking-widest font-bold">
                  {anime.status}
                </span>
              )}
              {anime.duration && (
                <span className="flex items-center gap-1 bg-white/5 border border-white/10 px-2 py-1 rounded-lg text-white/60 text-xs">
                  <Clock className="w-3.5 h-3.5" /> {anime.duration}
                </span>
              )}
              {anime.released && (
                <span className="flex items-center gap-1 bg-white/5 border border-white/10 px-2 py-1 rounded-lg text-white/60 text-xs">
                  <Calendar className="w-3.5 h-3.5" /> {anime.released}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {anime.genres.map((g) => (
              <Link
                key={g.slug}
                href={`/genre/${g.slug}`}
                className="text-xs font-bold px-3 py-1 rounded-full bg-[#c084fc]/10 text-[#c084fc] border border-[#c084fc]/20 hover:bg-[#c084fc]/20 transition-colors"
              >
                {g.name}
              </Link>
            ))}
          </div>

          {anime.synopsis && (
            <div>
              <h3 className="text-sm font-bold text-white/50 uppercase tracking-widest mb-2">Sinopsis</h3>
              <p className="text-white/70 leading-relaxed text-sm">{anime.synopsis}</p>
            </div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
            {anime.type && (
              <div>
                <span className="text-white/30 block text-xs uppercase tracking-wider mb-1">Tipe</span>
                <span className="font-bold text-white">{anime.type}</span>
              </div>
            )}
            {anime.studio && (
              <div>
                <span className="text-white/30 block text-xs uppercase tracking-wider mb-1">Studio</span>
                <span className="font-bold text-white">{anime.studio}</span>
              </div>
            )}
            {anime.totalEps && (
              <div>
                <span className="text-white/30 block text-xs uppercase tracking-wider mb-1">Episode</span>
                <span className="font-bold text-white">{anime.totalEps}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Episode List */}
      <div>
        <h3 className="text-xl font-bold mb-4 text-white flex items-center gap-2">
          Daftar Episode
          <span className="text-sm font-normal text-white/30">({anime.episodes.length})</span>
        </h3>
        {anime.episodes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {anime.episodes.map(ep => (
              <Link
                key={ep.slug}
                href={`/episode/${ep.slug}`}
                className="flex items-center gap-3 p-3 rounded-xl border border-white/10 bg-white/5 hover:border-[#c084fc]/40 hover:bg-[#c084fc]/5 transition-all group"
              >
                <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/5 text-white/50 font-bold text-sm group-hover:bg-[#c084fc] group-hover:text-white transition-colors shrink-0">
                  {ep.number}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white/80 truncate group-hover:text-white transition-colors">
                    {ep.title}
                  </p>
                  {ep.date && <p className="text-xs text-white/30 mt-0.5">{ep.date}</p>}
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 text-white/30 border border-white/10 rounded-xl">
            Belum ada episode.
          </div>
        )}
      </div>
    </div>
  );
}
