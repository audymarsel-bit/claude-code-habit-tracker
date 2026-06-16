import { calculateStreak, isCompletedToday } from '../utils/streaks';

function StatCard({ label, value, icon }) {
  return (
    <div className="flex flex-1 flex-col items-center gap-1 rounded-2xl bg-white border border-gray-100 py-5 px-4">
      <span className="text-2xl">{icon}</span>
      <span className="text-2xl font-bold text-gray-900">{value}</span>
      <span className="text-xs text-gray-400 text-center">{label}</span>
    </div>
  );
}

export function Dashboard({ habits }) {
  const total = habits.length;
  const completedToday = habits.filter((h) => isCompletedToday(h.completedDates)).length;
  const bestStreak = habits.reduce((max, h) => Math.max(max, calculateStreak(h.completedDates)), 0);

  return (
    <div className="flex gap-3">
      <StatCard icon="📋" label="Total habits" value={total} />
      <StatCard icon="✅" label="Done today" value={`${completedToday}/${total}`} />
      <StatCard icon="🔥" label="Best streak" value={`${bestStreak}d`} />
    </div>
  );
}
