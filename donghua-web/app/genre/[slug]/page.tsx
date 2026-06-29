export const maxDuration = 60;

import { getGenre } from '@/lib/scraper';
import { AnimeCard } from '@/components/AnimeCard';
import { Pagination } from '@/components/Pagination';

export default async function GenrePage(props: { params: Promise<{ slug: string }>; searchParams?: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const page = searchParams?.page ? parseInt(searchParams.page as string) : 1;
  const data = await getGenre(params.slug, page);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black text-white capitalize">Genre: {params.slug.replace(/-/g, ' ')}</h1>
        <span className="text-sm text-white/40">Halaman {data.currentPage}</span>
      </div>
      {data.items.length > 0 ? (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-3">
          {data.items.map((item, i) => <AnimeCard key={i} anime={item} />)}
        </div>
      ) : (
        <div className="text-center py-20 text-white/30">Tidak ada data untuk genre ini.</div>
      )}
      <Pagination currentPage={data.currentPage} hasNext={data.hasNext} basePath={`/genre/${params.slug}`} />
    </div>
  );
}
