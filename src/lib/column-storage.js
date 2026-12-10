import { createLocalStorageStore } from './local-storage.js';
import { STAGES } from './tasks.js';

const columnKey = 'vibetracker.columns';
const columnStore = createLocalStorageStore(columnKey);

export const readColumnSnapshot = columnStore.read;
export const subscribeToColumns = columnStore.subscribe;

export function isCustomColumn(id) {
  return id.startsWith('column-');
}

export function columnsFromSnapshot(snapshot) {
  try {
    const stored = JSON.parse(snapshot);
    if (Array.isArray(stored)) {
      const ids = new Set(STAGES.map(stage => stage.id));
      const customColumns = stored.filter(column => {
        if (typeof column?.id !== 'string' || typeof column.label !== 'string' ||
          !isCustomColumn(column.id) || !column.label.trim() || ids.has(column.id)) {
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

async function updateStoredColumns(update) {
  function writeColumns() {
    const customColumns = columnsFromSnapshot(readColumnSnapshot()).slice(STAGES.length);
    columnStore.write(update(customColumns));
  }

  try {
    if (navigator.locks) await navigator.locks.request(columnKey, writeColumns);
    else writeColumns();
  } catch {
    return 'Your browser could not save the change. Check that site storage is available and try again.';
  }
  return null;
}

export function addStoredColumn(label) {
  return updateStoredColumns(columns => [...columns, { id: `column-${crypto.randomUUID()}`, label }]);
}

export function removeStoredColumn(id) {
  if (!isCustomColumn(id)) return 'Only custom columns can be deleted.';
  return updateStoredColumns(columns => columns.filter(column => column.id !== id));
}
