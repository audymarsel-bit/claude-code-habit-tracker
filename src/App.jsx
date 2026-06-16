import { useHabits } from './hooks/useHabits';
import { AddHabitForm } from './components/AddHabitForm';
import { Dashboard } from './components/Dashboard';
import { HabitList } from './components/HabitList';

function App() {
  const { habits, addHabit, deleteHabit, toggleHabit } = useHabits();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-2xl px-4 py-10">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Habit Tracker</h1>
          <p className="mt-1 text-sm text-gray-400">Build streaks, one day at a time.</p>
        </header>

        <div className="flex flex-col gap-6">
          <Dashboard habits={habits} />

          <section>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-gray-400">
              Add a new habit
            </h2>
            <AddHabitForm onAddHabit={addHabit} />
          </section>

          <section>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-gray-400">
              Today's habits
            </h2>
            <HabitList habits={habits} onToggle={toggleHabit} onDelete={deleteHabit} />
          </section>
        </div>
      </div>
    </div>
  );
}

export default App;
