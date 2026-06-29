import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface Props {
  title: string;
  viewAllHref?: string;
  children: React.ReactNode;
}

export function HorizontalScroller({ title, viewAllHref, children }: Props) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4 px-1">
        <h2 className="text-lg md:text-xl font-bold text-white">{title}</h2>
        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="flex items-center gap-1 text-sm font-semibold text-[#c084fc] hover:text-white transition-colors"
          >
            Lihat Semua <ChevronRight className="w-4 h-4" />
          </Link>
        )}
      </div>
      <div className="flex gap-3 overflow-x-auto pb-3 snap-x scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
        {children}
      </div>
    </div>
  );
}
