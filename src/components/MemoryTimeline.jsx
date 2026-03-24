import { format } from 'date-fns';
import { CalendarDays, Heart } from 'lucide-react';

export default function MemoryTimeline({ cards }) {
  const sortedCards = [...cards].sort((a, b) => new Date(a.memoryDate) - new Date(b.memoryDate));

  return (
    <div className="space-y-4">
      {sortedCards.map((card, index) => (
        <div key={card.id} className="relative rounded-[28px] bg-white p-5 shadow-sm ring-1 ring-rose-100 md:p-6">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-brand-200 via-brand-100 to-transparent md:block" />
          <div className="relative md:pl-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full bg-cream-100 px-3 py-1 text-sm font-semibold text-brand-600">
                  <Heart className="h-4 w-4" />
                  {card.category}
                </p>
                <h3 className="mt-3 text-xl font-bold text-ink-900">{card.prompt}</h3>
              </div>
              <p className="inline-flex items-center gap-2 text-sm font-medium text-ink-500">
                <CalendarDays className="h-4 w-4" />
                {format(new Date(card.memoryDate), 'MMMM d, yyyy')}
              </p>
            </div>
            <p className="mt-4 text-base leading-relaxed text-ink-600">{card.answer}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-500">{card.note}</p>
            <div className="mt-4 text-sm font-semibold text-brand-500">Memory #{index + 1}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
