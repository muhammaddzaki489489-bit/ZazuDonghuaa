export const maxDuration = 60;

import { getEpisode } from '@/lib/scraper';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, List, AlertCircle, Tv2 } from 'lucide-react';

export default async function EpisodePage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const slug = params.slug;
  const episode = await getEpisode(slug);

  if (!episode.title) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold">Episode Tidak Ditemukan</h1>
        <Link href="/" className="text-[#c084fc] hover:underline mt-4 inline-block">Kembali ke Home</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto">
      {/* Title bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <h1 className="text-xl font-black text-white leading-tight">{episode.title}</h1>
        {episode.allEpisodesSlug && (
          <Link
            href={`/anime/${episode.allEpisodesSlug}`}
            className="flex items-center gap-2 text-sm font-bold text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl transition-colors border border-white/10 shrink-0"
          >
            <List className="w-4 h-4" /> Semua Episode
          </Link>
        )}
      </div>

      {/* Player */}
      <div className="w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl relative border border-white/10">
        {episode.iframeUrl ? (
          <iframe
            src={episode.iframeUrl}
            allowFullScreen
            className="w-full h-full border-0 absolute inset-0"
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-white/30 space-y-3">
            <AlertCircle className="w-12 h-12 opacity-40" />
            <p className="text-sm">Video tidak tersedia.</p>
          </div>
        )}
      </div>

      {/* Stream server list (jika lebih dari 1) */}
      {episode.streams.length > 1 && (
        <div className="flex flex-wrap gap-2">
          <span className="text-xs text-white/40 self-center mr-1">Server:</span>
          {episode.streams.map((s, i) => (
            <a
              key={i}
              href={`/episode/${slug}?server=${i}`}
              className="px-3 py-1 rounded-lg text-xs font-bold border border-white/10 bg-white/5 hover:bg-[#c084fc]/10 hover:border-[#c084fc]/40 text-white/60 hover:text-white transition-all"
            >
              <Tv2 className="w-3 h-3 inline mr-1" />
              {s.server || `Server ${i + 1}`}
            </a>
          ))}
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between pt-2 border-t border-white/10">
        {episode.prevEpisode ? (
          <Link
            href={`/episode/${episode.prevEpisode}`}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-colors font-bold text-sm border border-white/10"
          >
            <ChevronLeft className="w-4 h-4" /> Ep Sebelumnya
          </Link>
        ) : <div />}

        {episode.nextEpisode ? (
          <Link
            href={`/episode/${episode.nextEpisode}`}
            className="flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm text-white shadow-lg transition-all"
            style={{ background: 'linear-gradient(135deg, #c084fc, #818cf8)' }}
          >
            Ep Berikutnya <ChevronRight className="w-4 h-4" />
          </Link>
        ) : null}
      </div>

      {/* Episode list */}
      {episode.episodeList.length > 0 && (
        <div className="mt-4">
          <h3 className="text-lg font-bold mb-4 text-white">Episode Lainnya</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {episode.episodeList.map((ep) => (
              <Link
                key={ep.slug}
                href={`/episode/${ep.slug}`}
                className={`p-3 rounded-xl border text-sm font-semibold transition-all ${
                  ep.slug === slug
                    ? 'border-[#c084fc] bg-[#c084fc]/10 text-[#c084fc]'
                    : 'border-white/10 bg-white/5 hover:border-white/20 text-white/50 hover:text-white'
                }`}
              >
                <div className="truncate">{ep.title}</div>
                {ep.info && <div className="text-[10px] text-white/30 mt-0.5">{ep.info}</div>}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
