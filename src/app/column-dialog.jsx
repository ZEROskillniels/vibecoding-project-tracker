'use client';

import { useEffect, useRef, useState } from 'react';

export default function ColumnDialog({ column, onSave, onClose }) {
  const dialogRef = useRef(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const action = column ? 'Delete column' : 'Add column';

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (saving) return;

    const input = event.currentTarget.elements.namedItem('name');
    const name = input?.value.trim();
    if (input && !name) {
      setError('Enter a column name.');
      input.focus();
      return;
    }

    setError(null);
    setSaving(true);
    const message = await onSave(name);
    if (message) {
      setError(message);
      setSaving(false);
      return;
    }
    dialogRef.current.close();
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onCancel={event => { if (saving) event.preventDefault(); }}
      aria-labelledby="column-dialog-title"
      aria-describedby={column ? 'column-delete-description' : undefined}
      className="m-auto w-[calc(100%-2rem)] max-w-[26rem] rounded-dialog border border-surface-border bg-surface-card p-5 text-ink shadow-xl backdrop:bg-ink/60 sm:p-7"
    >
      <h2 id="column-dialog-title" className="text-panel-title font-semibold">{action}</h2>
      <form className="mt-5 grid gap-4" onSubmit={handleSubmit}>
        {column ? (
          <p id="column-delete-description" className="[overflow-wrap:anywhere]">
            Delete <strong>{column.label}</strong>? Tasks in this column will move to <strong>To Do</strong>.
          </p>
        ) : (
          <label className="font-medium">
            Column name
            <input
              name="name"
              placeholder="e.g. Design tasks"
              className="mt-1 w-full rounded-control border border-surface-control bg-surface-card px-3 py-2 text-body focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
              autoFocus
              required
            />
          </label>
        )}
        {error && <p role="alert" className="text-due-overdue">{error}</p>}
        <div className="flex flex-wrap justify-end gap-2 border-t border-surface-border pt-3">
          <button
            type="button"
            className="min-h-11 rounded-full px-4 py-2 font-medium hover:bg-surface-column focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
            onClick={() => dialogRef.current.close()}
            disabled={saving}
            autoFocus={Boolean(column)}
          >
            Cancel
          </button>
          <button
            type="submit"
            className={`min-h-11 rounded-full px-5 py-2 font-semibold text-ink-inverse focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 ${column ? 'bg-due-overdue hover:bg-due-overdue/90 focus-visible:outline-due-overdue' : 'bg-brand-primary hover:bg-brand-berry focus-visible:outline-brand-primary'}`}
            disabled={saving}
          >
            {action}
          </button>
        </div>
      </form>
    </dialog>
  );
}
