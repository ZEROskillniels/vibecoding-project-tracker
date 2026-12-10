import { columnsFromSnapshot, readColumnSnapshot } from './column-storage.js';
import { createLocalStorageStore } from './local-storage.js';
import { EXAMPLE_TASKS, STARTER_TASKS } from './tasks.js';

const taskStore = createLocalStorageStore('vibetracker.tasks');
const starterSnapshot = JSON.stringify(STARTER_TASKS);
export const readTaskSnapshot = taskStore.read;
export const subscribeToTasks = taskStore.subscribe;

function recoverTasksInMissingColumns(tasks, columns) {
  const columnIds = new Set(columns.map(column => column.id));
  const firstColumn = columns[0].id;
  // Deleting a column only changes the column snapshot. Its tasks land in To Do
  // immediately and use that status in storage the next time tasks are saved.
  return tasks.map(task => columnIds.has(task.status) ? task : { ...task, status: firstColumn });
}

export function tasksFromSnapshot(snapshot, columns) {
  try {
    const stored = JSON.parse(snapshot);
    if (Array.isArray(stored)) {
      // Upgrade the original examples only when the board is still untouched.
      if (stored.length === STARTER_TASKS.length && JSON.stringify(stored) === starterSnapshot) {
        return EXAMPLE_TASKS;
      }
      return recoverTasksInMissingColumns(stored, columns);
    }
  } catch {
    // A malformed snapshot can still fall back to the example board.
  }
  return EXAMPLE_TASKS;
}

export function updateStoredTasks(expectedTask, update) {
  const columns = columnsFromSnapshot(readColumnSnapshot());
  const tasks = tasksFromSnapshot(readTaskSnapshot(), columns);

  if (expectedTask) {
    const currentTask = tasks.find(task => task.id === expectedTask.id);
    if (!currentTask) return 'This task was already deleted.';
    if (JSON.stringify(currentTask) !== JSON.stringify(expectedTask)) {
      return 'This task changed in another tab. Close it and open it again to see the latest version.';
    }
  }

  try {
    taskStore.write(recoverTasksInMissingColumns(update(tasks), columns));
  } catch {
    return 'Your browser could not save the change. Check that site storage is available and try again.';
  }

  return null;
}
