import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Navbar } from '@/components/Navbar';
import { Inter } from 'next/font/google';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ZuzuDonghua - Nonton Donghua Online',
  description: 'Nonton donghua (animasi China) online gratis subtitle Indonesia.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-[#06060a] text-[#e0e0e0] font-sans flex flex-col`} suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} forcedTheme="dark">
          <Navbar />
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {children}
          </main>
          <footer className="mt-20 relative w-full bg-gradient-to-t from-[#06060a] to-transparent py-14">
            <div className="absolute inset-0 bg-black/60 z-0"></div>
            <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
              <Link href="/" className="inline-block mb-8 text-4xl font-black tracking-tight" style={{
                background: 'linear-gradient(to right, #c084fc, #818cf8)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                ZuzuDonghua
              </Link>
              <div className="grid grid-cols-2 max-w-[320px] mx-auto gap-y-4 gap-x-12 text-left mb-10 text-[15px] font-medium text-[#e6e6e6]">
                <div className="flex flex-col gap-4 items-start ml-auto">
                  <Link href="/ongoing" className="hover:text-[#c084fc] transition-colors">Ongoing</Link>
                  <Link href="/completed" className="hover:text-[#c084fc] transition-colors">Completed</Link>
                  <Link href="/schedule" className="hover:text-[#c084fc] transition-colors">Jadwal</Link>
                  <Link href="/favorites" className="hover:text-[#c084fc] transition-colors">Favorit</Link>
                </div>
                <div className="flex flex-col gap-4 items-start">
                  <Link href="/genres" className="hover:text-[#c084fc] transition-colors">Genre</Link>
                  <Link href="/search" className="hover:text-[#c084fc] transition-colors">Cari</Link>
                </div>
              </div>
              <div className="w-full h-px bg-gradient-to-r from-transparent via-[#c084fc]/60 to-transparent mb-8"></div>
              <div className="text-[#a9b7c6] space-y-3 text-[14px] leading-relaxed">
                <p>
                  <span className="text-[#c084fc]">ZuzuDonghua</span> — Nonton donghua animasi China online gratis subtitle Indonesia.
                </p>
                <p>
                  Situs ini tidak menyimpan file apapun di server kami. Semua konten berasal dari layanan pihak ketiga.
                </p>
              </div>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
