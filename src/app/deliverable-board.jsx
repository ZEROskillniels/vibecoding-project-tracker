'use client';

import { ExternalLink } from 'lucide-react';
import { useState, useSyncExternalStore } from 'react';
import { anchorsFromSnapshot, anchorStore, saveAnchorUrl } from '../lib/deliverables';
import { readServerSnapshot } from '../lib/local-storage';

function DeliverableCard({ anchor }) {
  const [draft, setDraft] = useState(null);
  const [error, setError] = useState(null);
  const inputId = `deliverable-${anchor.id}`;

  function updateDraft(event) {
    const value = event.currentTarget.value;
    setDraft(current => ({ value, previousUrl: current ? current.previousUrl : anchor.url }));
    setError(null);
  }

  function save() {
    if (!draft) return;
    const message = saveAnchorUrl(anchor.id, draft.previousUrl, draft.value);
    setError(message);
    if (!message) setDraft(null);
  }

  return (
    <form
      className="min-w-0 rounded-card border border-surface-border bg-surface-card p-4"
      noValidate
      onSubmit={event => {
        event.preventDefault();
        save();
      }}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
        <label htmlFor={inputId} className="font-semibold">{anchor.label}</label>
        <span role="status" className={`inline-flex items-center gap-1.5 whitespace-nowrap text-meta ${anchor.url ? 'text-due-safe' : 'text-ink-muted'}`}>
          <span aria-hidden="true" className={`size-2 rounded-full border ${anchor.url ? 'border-due-safe bg-due-safe' : 'border-surface-control'}`} />
          {anchor.url ? 'Linked' : 'No link'}
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <input
          id={inputId}
          type="url"
          inputMode="url"
          autoComplete="url"
          spellCheck={false}
          placeholder="https://…"
          value={draft?.value ?? anchor.url ?? ''}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-error` : 'deliverables-help'}
          className="min-h-11 w-full min-w-0 rounded-control border border-surface-control bg-surface-card px-3 py-2 text-body focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          onChange={updateDraft}
          onBlur={save}
          onKeyDown={event => {
            if (event.key !== 'Escape') return;
            setDraft(null);
            setError(null);
          }}
        />
        {anchor.url && (
          <a
            href={anchor.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${anchor.label} link in a new tab`}
            className="grid size-11 shrink-0 place-items-center rounded-control text-brand-primary hover:bg-surface-column focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          >
            <ExternalLink aria-hidden="true" className="size-4" />
          </a>
        )}
      </div>
      {error && <p id={`${inputId}-error`} role="alert" className="mt-2 text-meta text-due-overdue">{error}</p>}
    </form>
  );
}

export default function DeliverableBoard() {
  const snapshot = useSyncExternalStore(anchorStore.subscribe, anchorStore.read, readServerSnapshot);
  const anchors = anchorsFromSnapshot(snapshot);

  return (
    <section aria-labelledby="deliverables-title" className="mt-6">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="deliverables-title" className="text-panel-title font-semibold">Deliverables</h2>
        <p id="deliverables-help" className="text-meta text-ink-muted">Press Enter or leave the field to save a link.</p>
      </div>
      <div className="grid gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
        {anchors.map(anchor => <DeliverableCard key={anchor.id} anchor={anchor} />)}
      </div>
    </section>
  );
}
