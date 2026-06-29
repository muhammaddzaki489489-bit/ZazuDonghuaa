export const maxDuration = 60;

import { getSearch } from '@/lib/scraper';
import { AnimeCard } from '@/components/AnimeCard';
import { Pagination } from '@/components/Pagination';
import { Search } from 'lucide-react';

export default async function SearchPage(props: { searchParams?: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const searchParams = await props.searchParams;
  const query = (searchParams?.q as string) || '';
  const page = searchParams?.page ? parseInt(searchParams.page as string) : 1;

  if (!query) {
    return (
      <div className="text-center py-32 text-white/30">
        <Search className="w-12 h-12 mx-auto mb-4 opacity-30" />
        <p>Masukkan kata kunci pencarian.</p>
      </div>
    );
  }

  const data = await getSearch(query, page);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-black text-white">
          Hasil: <span className="text-[#c084fc]">{query}</span>
        </h1>
        <p className="text-sm text-white/40 mt-1">{data.items.length} donghua ditemukan</p>
      </div>
      {data.items.length > 0 ? (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-3">
          {data.items.map((item, i) => <AnimeCard key={i} anime={item} />)}
        </div>
      ) : (
        <div className="text-center py-20 text-white/30">
          Tidak ada hasil untuk &quot;{query}&quot;.
        </div>
      )}
      <Pagination currentPage={data.currentPage} hasNext={data.hasNext} basePath={`/search?q=${encodeURIComponent(query)}&`} />
    </div>
  );
}
