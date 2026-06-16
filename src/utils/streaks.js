export function getTodayString() {
  return new Date().toLocaleDateString('en-CA');
}

function offsetDate(dateString, days) {
  const d = new Date(dateString + 'T00:00:00');
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString('en-CA');
}

export function calculateStreak(completedDates) {
  if (!completedDates?.length) return 0;

  const today = getTodayString();
  const yesterday = offsetDate(today, -1);
  const sorted = [...completedDates].sort().reverse();

  if (sorted[0] !== today && sorted[0] !== yesterday) return 0;

  let streak = 0;
  let expected = sorted[0];

  for (const date of sorted) {
    if (date === expected) {
      streak++;
      expected = offsetDate(expected, -1);
    } else {
      break;
    }
  }

  return streak;
}

export function isCompletedToday(completedDates) {
  return completedDates?.includes(getTodayString()) ?? false;
}
