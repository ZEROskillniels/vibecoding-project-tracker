const ONE_DAY_MS = 24 * 60 * 60 * 1000;

export function getDueState(task, now) {
  if (task.status === 'done') return 'neutral';
  if (!task.dueDate) return null;

  const endOfDueDate = new Date(`${task.dueDate}T00:00:00`);
  if (Number.isNaN(endOfDueDate.getTime())) return null;
  endOfDueDate.setDate(endOfDueDate.getDate() + 1);

  // The due date is a calendar date, so it remains valid until local midnight.
  if (now === null) return 'safe';
  const remaining = endOfDueDate.getTime() - now;
  if (remaining <= 0) return 'overdue';
  if (remaining < ONE_DAY_MS) return 'warning';
  return 'safe';
}
