import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { AnimatePresence, motion } from 'framer-motion';
import { Brain, Heart, RefreshCcw, Sparkles, Star } from 'lucide-react';
import clsx from 'clsx';
import DeckCard from './components/DeckCard';
import FlashcardPlayer from './components/FlashcardPlayer';
import MemoryTimeline from './components/MemoryTimeline';
import NewCardForm from './components/NewCardForm';

const tabs = [
  { id: 'study', label: 'Study deck' },
  { id: 'timeline', label: 'Sweet timeline' },
  { id: 'create', label: 'Add memory' },
];

export default function App() {
  const [cards, setCards] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('study');
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      setError('');
      const [cardsResponse, statsResponse] = await Promise.all([
        axios.get('/api/cards'),
        axios.get('/api/stats'),
      ]);
      setCards(cardsResponse.data);
      setStats(statsResponse.data);
    } catch (err) {
      setError('Could not load your memory deck just yet. Try again in a moment.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const featuredCards = useMemo(() => cards.filter((card) => card.isFeatured), [cards]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  const handleCreated = async () => {
    setActiveTab('study');
    setRefreshing(true);
    await fetchData();
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(244,114,182,0.18),_transparent_35%),linear-gradient(180deg,#fffdf8_0%,#fff7fb_45%,#fffdf8_100%)]">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-6 sm:px-5 lg:px-8">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="overflow-hidden rounded-[32px] bg-gradient-to-br from-brand-500 via-brand-600 to-accent-500 p-6 text-white shadow-[0_24px_80px_-30px_rgba(190,24,93,0.75)] md:p-8"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium backdrop-blur">
                <Heart className="h-4 w-4" />
                Heartnote Memory
              </div>
              <div className="space-y-3">
                <h1 className="text-3xl font-extrabold tracking-tight md:text-5xl">
                  Turn your favorite moments with her into a study game.
                </h1>
                <p className="max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
                  Review dates, inside jokes, dream trips, and tiny details that matter. Built like a cozy flashcard app, but made for love.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 md:min-w-[280px]">
              <DeckCard icon={Brain} label="Cards ready" value={stats?.totalCards ?? '—'} />
              <DeckCard icon={Star} label="Featured" value={featuredCards.length} />
              <DeckCard icon={Sparkles} label="Mastered" value={stats?.masteredCards ?? '—'} />
              <DeckCard icon={Heart} label="Categories" value={stats?.categories ?? '—'} />
            </div>
          </div>
        </motion.section>

        <section className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={clsx(
                  'min-h-[44px] rounded-full px-5 py-3 text-base font-semibold transition-all duration-200',
                  activeTab === tab.id
                    ? 'bg-ink-900 text-white shadow-lg shadow-rose-200/60'
                    : 'bg-white/80 text-ink-700 shadow-sm ring-1 ring-rose-100 backdrop-blur hover:-translate-y-0.5 hover:bg-white'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-base font-semibold text-ink-800 shadow-sm ring-1 ring-rose-100 transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <RefreshCcw className={clsx('h-4 w-4', refreshing && 'animate-spin')} />
            Refresh deck
          </button>
        </section>

        {loading ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[...Array(4)].map((_, index) => (
              <div key={index} className="h-40 animate-pulse rounded-[28px] bg-white/70 shadow-sm" />
            ))}
          </div>
        ) : error ? (
          <div className="mt-6 rounded-[28px] bg-white p-6 text-center shadow-sm ring-1 ring-rose-100">
            <p className="text-base font-semibold text-ink-900">{error}</p>
            <button
              type="button"
              onClick={handleRefresh}
              className="mt-4 min-h-[44px] rounded-full bg-brand-500 px-6 py-3 text-base font-semibold text-white transition hover:brightness-110"
            >
              Try again
            </button>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.section
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="mt-6"
            >
              {activeTab === 'study' && <FlashcardPlayer cards={cards} />}
              {activeTab === 'timeline' && <MemoryTimeline cards={cards} />}
              {activeTab === 'create' && <NewCardForm onCreated={handleCreated} />}
            </motion.section>
          </AnimatePresence>
        )}
      </div>
    </main>
  );
}
