import { useLocalStorage } from './useLocalStorage';
import { getTodayString } from '../utils/streaks';

export function useHabits() {
  const [habits, setHabits] = useLocalStorage('habits', []);

  const addHabit = (name) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setHabits((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        name: trimmed,
        createdAt: getTodayString(),
        completedDates: [],
      },
    ]);
  };

  const deleteHabit = (id) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  };

  const toggleHabit = (id) => {
    const today = getTodayString();
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        const dateSet = new Set(h.completedDates);
        if (dateSet.has(today)) {
          dateSet.delete(today);
        } else {
          dateSet.add(today);
        }
        return { ...h, completedDates: [...dateSet].sort() };
      })
    );
  };

  return { habits, addHabit, deleteHabit, toggleHabit };
}
