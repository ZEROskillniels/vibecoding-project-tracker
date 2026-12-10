import { createLocalStorageStore } from './local-storage.js';
import { EXAMPLE_TASKS, STARTER_TASKS } from './tasks.js';

const taskStore = createLocalStorageStore('vibetracker.tasks');
const starterSnapshot = JSON.stringify(STARTER_TASKS);
export const readTaskSnapshot = taskStore.read;
export const subscribeToTasks = taskStore.subscribe;

export function tasksFromSnapshot(snapshot) {
  try {
    const stored = JSON.parse(snapshot);
    if (Array.isArray(stored)) {
      // Upgrade the original examples only when the board is still untouched.
      if (stored.length === STARTER_TASKS.length && JSON.stringify(stored) === starterSnapshot) {
        return EXAMPLE_TASKS;
      }
      return stored;
    }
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
    taskStore.write(update(tasks));
  } catch {
    return 'Your browser could not save the change. Check that site storage is available and try again.';
  }

  return null;
}
