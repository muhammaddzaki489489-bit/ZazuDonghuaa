import Link from 'next/link';

const GENRES = [
  { name: 'Action', slug: 'action' },
  { name: 'Adventure', slug: 'adventure' },
  { name: 'Comedy', slug: 'comedy' },
  { name: 'Drama', slug: 'drama' },
  { name: 'Fantasy', slug: 'fantasy' },
  { name: 'Historical', slug: 'historical' },
  { name: 'Horror', slug: 'horror' },
  { name: 'Isekai', slug: 'isekai' },
  { name: 'Martial Arts', slug: 'martial-arts' },
  { name: 'Mecha', slug: 'mecha' },
  { name: 'Military', slug: 'military' },
  { name: 'Mystery', slug: 'mystery' },
  { name: 'Romance', slug: 'romance' },
  { name: 'School', slug: 'school' },
  { name: 'Sci-Fi', slug: 'sci-fi' },
  { name: 'Slice of Life', slug: 'slice-of-life' },
  { name: 'Sports', slug: 'sports' },
  { name: 'Supernatural', slug: 'supernatural' },
  { name: 'Thriller', slug: 'thriller' },
  { name: 'Xianxia', slug: 'xianxia' },
  { name: 'Xuanhuan', slug: 'xuanhuan' },
  { name: 'Wuxia', slug: 'wuxia' },
];

export default function GenresPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-black text-white">Semua Genre</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {GENRES.map(g => (
          <Link
            key={g.slug}
            href={`/genre/${g.slug}`}
            className="flex items-center justify-center p-4 rounded-xl border border-white/10 bg-white/5 hover:border-[#c084fc]/50 hover:bg-[#c084fc]/10 transition-all font-semibold text-sm text-white/70 hover:text-white"
          >
            {g.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
