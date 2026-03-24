import { useState } from 'react';
import axios from 'axios';
import { PlusCircle } from 'lucide-react';

const initialState = {
  prompt: '',
  answer: '',
  category: 'Favorite things',
  note: '',
  memoryDate: '',
};

export default function NewCardForm({ onCreated }) {
  const [form, setForm] = useState(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage('');

    try {
      await axios.post('/api/cards', form);
      setForm(initialState);
      setMessage('New memory card added to the deck.');
      onCreated();
    } catch (error) {
      setMessage('Could not save that memory card.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-[32px] bg-white p-6 shadow-sm ring-1 ring-rose-100 md:p-8">
      <div className="flex items-center gap-3">
        <PlusCircle className="h-6 w-6 text-brand-500" />
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-ink-900">Add a new memory card</h2>
          <p className="mt-1 text-base text-ink-600">Capture the details you want to remember for her.</p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-base font-medium text-ink-700 md:col-span-2">
          Prompt
          <input name="prompt" value={form.prompt} onChange={handleChange} required className="min-h-[48px] w-full rounded-2xl border-0 bg-cream-50 px-4 py-3 text-base text-ink-900 ring-1 ring-rose-100 outline-none transition focus:ring-2 focus:ring-brand-300" />
        </label>
        <label className="space-y-2 text-base font-medium text-ink-700 md:col-span-2">
          Answer
          <textarea name="answer" value={form.answer} onChange={handleChange} required rows="4" className="w-full rounded-2xl border-0 bg-cream-50 px-4 py-3 text-base text-ink-900 ring-1 ring-rose-100 outline-none transition focus:ring-2 focus:ring-brand-300" />
        </label>
        <label className="space-y-2 text-base font-medium text-ink-700">
          Category
          <select name="category" value={form.category} onChange={handleChange} className="min-h-[48px] w-full rounded-2xl border-0 bg-cream-50 px-4 py-3 text-base text-ink-900 ring-1 ring-rose-100 outline-none transition focus:ring-2 focus:ring-brand-300">
            <option>Favorite things</option>
            <option>Important dates</option>
            <option>Dream plans</option>
            <option>Inside jokes</option>
          </select>
        </label>
        <label className="space-y-2 text-base font-medium text-ink-700">
          Memory date
          <input type="date" name="memoryDate" value={form.memoryDate} onChange={handleChange} required className="min-h-[48px] w-full rounded-2xl border-0 bg-cream-50 px-4 py-3 text-base text-ink-900 ring-1 ring-rose-100 outline-none transition focus:ring-2 focus:ring-brand-300" />
        </label>
        <label className="space-y-2 text-base font-medium text-ink-700 md:col-span-2">
          Extra note
          <textarea name="note" value={form.note} onChange={handleChange} rows="3" className="w-full rounded-2xl border-0 bg-cream-50 px-4 py-3 text-base text-ink-900 ring-1 ring-rose-100 outline-none transition focus:ring-2 focus:ring-brand-300" />
        </label>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-medium text-ink-500">{message || 'Tip: add sensory details so the memory sticks better.'}</p>
        <button type="submit" disabled={submitting} className="min-h-[48px] rounded-full bg-brand-500 px-6 py-3 text-base font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70">
          {submitting ? 'Saving...' : 'Save memory card'}
        </button>
      </div>
    </form>
  );
}
