import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, HeartHandshake, RotateCcw } from 'lucide-react';
import clsx from 'clsx';

export default function FlashcardPlayer({ cards }) {
  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const card = useMemo(() => cards[index] ?? null, [cards, index]);

  if (!cards.length) {
    return <div className="rounded-[28px] bg-white p-6 shadow-sm">No cards yet.</div>;
  }

  const nextCard = () => {
    setShowAnswer(false);
    setIndex((current) => (current + 1) % cards.length);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1.4fr_0.8fr]">
      <motion.div layout className="rounded-[32px] bg-white p-6 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.45)] ring-1 ring-rose-100 md:p-8">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-500">{card.category}</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-900 md:text-3xl">{card.prompt}</h2>
          </div>
          <span className="rounded-full bg-cream-100 px-4 py-2 text-sm font-semibold text-ink-700">
            {index + 1}/{cards.length}
          </span>
        </div>

        <div className="mt-6 rounded-[28px] bg-gradient-to-br from-cream-50 to-rose-50 p-6">
          <p className="text-base leading-relaxed text-ink-700">{showAnswer ? card.answer : 'Think about it first, then reveal the answer when you are ready.'}</p>
          {showAnswer && card.note ? (
            <p className="mt-4 rounded-2xl bg-white px-4 py-3 text-sm leading-relaxed text-ink-600 shadow-sm">
              {card.note}
            </p>
          ) : null}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => setShowAnswer((current) => !current)}
            className="min-h-[48px] flex-1 rounded-full bg-brand-500 px-6 py-3 text-base font-semibold text-white transition hover:brightness-110"
          >
            {showAnswer ? 'Hide answer' : 'Reveal answer'}
          </button>
          <button
            type="button"
            onClick={nextCard}
            className="min-h-[48px] flex-1 rounded-full bg-ink-900 px-6 py-3 text-base font-semibold text-white transition hover:bg-ink-800"
          >
            Next card
          </button>
        </div>
      </motion.div>

      <div className="space-y-4">
        <div className="rounded-[28px] bg-white p-5 shadow-sm ring-1 ring-rose-100">
          <div className="flex items-center gap-3">
            <HeartHandshake className="h-5 w-5 text-brand-500" />
            <h3 className="text-lg font-bold text-ink-900">Study tips</h3>
          </div>
          <ul className="mt-4 space-y-3 text-base leading-relaxed text-ink-600">
            <li className="flex gap-3"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent-500" />Say the answer out loud before flipping.</li>
            <li className="flex gap-3"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent-500" />Mix categories to make recall stronger.</li>
            <li className="flex gap-3"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent-500" />Add tiny details she loves, not just big dates.</li>
          </ul>
        </div>

        <div className="rounded-[28px] bg-ink-900 p-5 text-white shadow-sm">
          <p className="text-sm uppercase tracking-[0.2em] text-white/60">Current card vibe</p>
          <p className="mt-3 text-xl font-semibold">{card.difficultyLabel}</p>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">
            <div
              className={clsx('h-full rounded-full bg-gradient-to-r from-brand-400 to-accent-400', card.masteryWidth)}
            />
          </div>
          <button
            type="button"
            onClick={() => {
              setIndex(0);
              setShowAnswer(false);
            }}
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            <RotateCcw className="h-4 w-4" />
            Restart deck
          </button>
        </div>
      </div>
    </div>
  );
}
