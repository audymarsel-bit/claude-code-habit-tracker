import { HabitCard } from './HabitCard';

export function HabitList({ habits, onToggle, onDelete }) {
  if (habits.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-gray-200 py-16 text-center">
        <span className="text-4xl">🌱</span>
        <p className="text-sm text-gray-400">No habits yet. Add one above to get started!</p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {habits.map((habit) => (
        <li key={habit.id}>
          <HabitCard habit={habit} onToggle={onToggle} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  );
}
