import { calculateStreak, isCompletedToday } from '../utils/streaks';

export function HabitCard({ habit, onToggle, onDelete }) {
  const streak = calculateStreak(habit.completedDates);
  const doneToday = isCompletedToday(habit.completedDates);

  return (
    <div
      className={`flex items-center gap-4 rounded-2xl border p-4 transition ${
        doneToday
          ? 'border-violet-200 bg-violet-50'
          : 'border-gray-100 bg-white hover:border-gray-200'
      }`}
    >
      <button
        onClick={() => onToggle(habit.id)}
        aria-label={doneToday ? 'Mark incomplete' : 'Mark complete'}
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition ${
          doneToday
            ? 'border-violet-600 bg-violet-600 text-white'
            : 'border-gray-300 hover:border-violet-400'
        }`}
      >
        {doneToday && (
          <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none">
            <path d="M3 8l3.5 3.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      <span className={`flex-1 text-sm font-medium ${doneToday ? 'text-violet-900' : 'text-gray-800'}`}>
        {habit.name}
      </span>

      <div className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-600">
        <span>🔥</span>
        <span>{streak}</span>
        <span className="text-amber-400 font-normal">day{streak !== 1 ? 's' : ''}</span>
      </div>

      <button
        onClick={() => onDelete(habit.id)}
        aria-label="Delete habit"
        className="rounded-lg p-1.5 text-gray-300 hover:bg-red-50 hover:text-red-400 transition"
      >
        <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none">
          <path d="M2 4h12M5 4V2h6v2M6 7v5M10 7v5M3 4l1 10h8l1-10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
