export const maxDuration = 60;

import { getHome, getOngoing } from '@/lib/scraper';
import { AnimeCard } from '@/components/AnimeCard';
import { Pagination } from '@/components/Pagination';
import { HorizontalScroller } from '@/components/HorizontalScroller';

export default async function HomePage(props: { searchParams?: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const searchParams = await props.searchParams;
  const page = searchParams?.page ? parseInt(searchParams.page as string) : 1;

  const [homeData, ongoingData] = await Promise.all([
    getHome(page),
    page === 1 ? getOngoing(1) : Promise.resolve({ items: [], currentPage: 1, hasNext: false }),
  ]);

  return (
    <div className="flex flex-col gap-10 overflow-hidden w-full">
      {page === 1 && ongoingData.items.length > 0 && (
        <section>
          <HorizontalScroller title="Sedang Tayang" viewAllHref="/ongoing">
            {ongoingData.items.slice(0, 15).map((item, i) => (
              <div key={i} className="snap-start min-w-[130px] w-[130px] md:min-w-[160px] md:w-[160px] shrink-0">
                <AnimeCard anime={item} />
              </div>
            ))}
          </HorizontalScroller>
        </section>
      )}

      <section>
        <div className="flex items-center justify-between mb-4 px-1">
          <h2 className="text-lg md:text-xl font-bold text-white">
            {page === 1 ? 'Update Terbaru' : `Update Terbaru — Halaman ${page}`}
          </h2>
        </div>
        {homeData.items.length > 0 ? (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-3">
            {homeData.items.map((item, i) => (
              <AnimeCard key={i} anime={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-white/30">Tidak ada data.</div>
        )}
      </section>

      <div className="mt-4">
        <Pagination currentPage={homeData.currentPage} hasNext={homeData.hasNext} basePath="/" />
      </div>
    </div>
  );
}
