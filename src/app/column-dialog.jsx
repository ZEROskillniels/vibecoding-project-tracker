'use client';

import { useEffect, useRef, useState } from 'react';

export default function ColumnDialog({ onSave, onClose }) {
  const dialogRef = useRef(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (saving) return;

    const input = event.currentTarget.elements.namedItem('name');
    const name = input.value.trim();
    if (!name) {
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
      className="m-auto w-[calc(100%-2rem)] max-w-[26rem] rounded-dialog border border-surface-border bg-surface-card p-5 text-ink shadow-xl backdrop:bg-ink/60 sm:p-7"
    >
      <h2 id="column-dialog-title" className="text-panel-title font-semibold">Add column</h2>
      <form className="mt-5 grid gap-4" onSubmit={handleSubmit}>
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
        {error && <p role="alert" className="text-due-overdue">{error}</p>}
        <div className="flex flex-wrap justify-end gap-2 border-t border-surface-border pt-3">
          <button
            type="button"
            className="min-h-11 rounded-full px-4 py-2 font-medium hover:bg-surface-column focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
            onClick={() => dialogRef.current.close()}
            disabled={saving}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="min-h-11 rounded-full bg-brand-primary px-5 py-2 font-semibold text-ink-inverse hover:bg-brand-berry focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary disabled:opacity-60"
            disabled={saving}
          >
            Add column
          </button>
        </div>
      </form>
    </dialog>
  );
}
