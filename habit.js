function isActiveDay(habit, weekday) {
  if (habit.schedule === 'daily') return true;
  if (habit.schedule === 'weekdays') return weekday >= 0 && weekday <= 4;
  if (habit.schedule === 'custom') {
    return Array.isArray(habit.activeDays) && habit.activeDays.includes(weekday);
  }
  return true;
}

function getPlannedDaysCountPerWeek(habit) {
  if (habit.schedule === 'daily') return 7;
  if (habit.schedule === 'weekdays') return 5;
  if (habit.schedule === 'custom') {
    return Array.isArray(habit.activeDays) ? habit.activeDays.length : 0;
  }
  return 7;
}

function getMaxGoalForHabit(habit) {
  return getPlannedDaysCountPerWeek(habit) * 3;
}

function calculateStreak(habit) {
  const completions = Array.isArray(habit.completions)
    ? habit.completions
    : Array(21).fill(false);

  let lastDoneIndex = -1;

  for (let i = 20; i >= 0; i--) {
    const weekday = i % 7;
    if (!isActiveDay(habit, weekday)) continue;
    if (completions[i]) {
      lastDoneIndex = i;
      break;
    }
  }
  if (lastDoneIndex === -1) return 0;

  let streak = 0;
  for (let i = lastDoneIndex; i >= 0; i--) {
    const weekday = i % 7;
    if (!isActiveDay(habit, weekday)) continue;
    if (completions[i]) streak++;
    else break;
  }
  return streak;
}

function normalizeHabit(habit) {

  const normalized = { ...habit };
 
  if (!Array.isArray(normalized.activeDays)) {
    if (normalized.schedule === 'daily') {
      normalized.activeDays = [0, 1, 2, 3, 4, 5, 6];
    } else if (normalized.schedule === 'weekdays') {
      normalized.activeDays = [0, 1, 2, 3, 4];
    } else {
      normalized.activeDays = [];
    }
  }
  if (!Array.isArray(normalized.completions) || normalized.completions.length !== 21) {
    normalized.completions = Array(21).fill(false);
  }
  const maxGoal = getMaxGoalForHabit(normalized);
  const g = Number(normalized.goal) || 0;
  normalized.goal = Math.max(0, Math.min(g, maxGoal));

  return normalized;
}
