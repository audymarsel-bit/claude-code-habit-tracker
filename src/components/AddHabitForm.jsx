import { useState } from 'react';

export function AddHabitForm({ onAddHabit }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter a habit name.');
      return;
    }
    onAddHabit(name);
    setName('');
    setError('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <div className="flex gap-2">
        <input
          type="text"
          value={name}
          onChange={(e) => { setName(e.target.value); setError(''); }}
          placeholder="e.g. Read 20 pages, Drink 2L water…"
          className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 transition"
        />
        <button
          type="submit"
          className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700 active:scale-95 transition"
        >
          Add Habit
        </button>
      </div>
      {error && <p className="text-xs text-red-500 pl-1">{error}</p>}
    </form>
  );
}
