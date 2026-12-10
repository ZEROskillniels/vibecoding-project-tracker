import { EXAMPLE_TASKS } from './tasks';

const STORAGE_KEY = 'vibetracker.tasks';
const TASKS_CHANGED = 'visionkanban:tasks-changed';

export function readTaskSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function readServerTaskSnapshot() {
  return null;
}

export function subscribeToTasks(onChange) {
  function onStorage(event) {
    if (event.key === STORAGE_KEY || event.key === null) onChange();
  }

  window.addEventListener('storage', onStorage);
  window.addEventListener(TASKS_CHANGED, onChange);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(TASKS_CHANGED, onChange);
  };
}

export function tasksFromSnapshot(snapshot) {
  try {
    const stored = JSON.parse(snapshot);
    if (Array.isArray(stored)) return stored;
  } catch {
    // A malformed snapshot can still fall back to the example board.
  }
  return EXAMPLE_TASKS;
}

export function updateStoredTasks(expectedTask, update) {
  const tasks = tasksFromSnapshot(readTaskSnapshot());

  if (expectedTask) {
    const currentTask = tasks.find(task => task.id === expectedTask.id);
    if (!currentTask) return 'This task was already deleted.';
    if (JSON.stringify(currentTask) !== JSON.stringify(expectedTask)) {
      return 'This task changed in another tab. Close it and open it again to see the latest version.';
    }
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(update(tasks)));
  } catch {
    return 'Your browser could not save the change. Check that site storage is available and try again.';
  }

  window.dispatchEvent(new Event(TASKS_CHANGED));
  return null;
}
