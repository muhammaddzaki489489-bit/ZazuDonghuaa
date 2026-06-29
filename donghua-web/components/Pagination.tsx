import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Props {
  currentPage: number;
  hasNext: boolean;
  basePath: string;
}

export function Pagination({ currentPage, hasNext, basePath }: Props) {
  if (currentPage <= 1 && !hasNext) return null;

  const sep = basePath.includes('?') ? '&' : '?';
  const prevHref = currentPage > 2 ? `${basePath}${sep}page=${currentPage - 1}` : basePath;
  const nextHref = `${basePath}${sep}page=${currentPage + 1}`;

  return (
    <div className="flex items-center justify-center gap-3 py-6">
      {currentPage > 1 && (
        <Link
          href={prevHref}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/10 bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-all font-bold text-sm"
        >
          <ChevronLeft className="w-4 h-4" /> Sebelumnya
        </Link>
      )}
      <span className="px-4 py-2 rounded-xl border border-white/10 bg-white/5 text-white/60 text-sm font-bold">
        {currentPage}
      </span>
      {hasNext && (
        <Link
          href={nextHref}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-sm text-white transition-all"
          style={{ background: 'linear-gradient(135deg, #c084fc, #818cf8)' }}
        >
          Berikutnya <ChevronRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}
