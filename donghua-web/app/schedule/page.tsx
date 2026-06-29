export const maxDuration = 60;

import { getSchedule } from '@/lib/scraper';
import { AnimeCard } from '@/components/AnimeCard';

const DAYS_ID: Record<string, string> = {
  sunday: 'Minggu', monday: 'Senin', tuesday: 'Selasa',
  wednesday: 'Rabu', thursday: 'Kamis', friday: 'Jumat', saturday: 'Sabtu',
};

export default async function SchedulePage() {
  const data = await getSchedule();
  const days = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];

  return (
    <div className="flex flex-col gap-10">
      <h1 className="text-2xl font-black text-white">Jadwal Rilis</h1>
      {days.map(day => {
        const items = data.schedule[day];
        if (!items || items.length === 0) return null;
        return (
          <section key={day}>
            <h2 className="text-lg font-bold text-[#c084fc] mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-[#c084fc] rounded-full inline-block"></span>
              {DAYS_ID[day]}
            </h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
              {items.map((item, i) => (
                <AnimeCard key={i} anime={{ ...item, type: null, episode: item.episode || null, status: item.sub || null }} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
