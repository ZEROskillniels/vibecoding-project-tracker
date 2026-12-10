import { createLocalStorageStore } from './local-storage.js';
import { STAGES } from './tasks.js';

const columnKey = 'vibetracker.columns';
const columnStore = createLocalStorageStore(columnKey);

export const readColumnSnapshot = columnStore.read;
export const subscribeToColumns = columnStore.subscribe;

export function columnsFromSnapshot(snapshot) {
  try {
    const stored = JSON.parse(snapshot);
    if (Array.isArray(stored)) {
      const ids = new Set(STAGES.map(stage => stage.id));
      const customColumns = stored.filter(column => {
        if (typeof column?.id !== 'string' || typeof column.label !== 'string' ||
          !column.id.startsWith('column-') || !column.label.trim() || ids.has(column.id)) {
          return false;
        }
        ids.add(column.id);
        return true;
      });
      return [...STAGES, ...customColumns];
    }
  } catch {
    // The original stages are still available if stored columns cannot be read.
  }
  return STAGES;
}

export async function addStoredColumn(label) {
  function appendColumn() {
    const customColumns = columnsFromSnapshot(readColumnSnapshot()).slice(STAGES.length);
    const column = { id: `column-${crypto.randomUUID()}`, label };
    columnStore.write([...customColumns, column]);
  }

  try {
    if (navigator.locks) await navigator.locks.request(columnKey, appendColumn);
    else appendColumn();
  } catch {
    return 'Your browser could not save the column. Check that site storage is available and try again.';
  }
  return null;
}
