'use client';

import { useEffect, useRef, useState } from 'react';
import { TASK_TYPES, TEAM } from '../lib/tasks';
import CopyContextButton from './copy-context-button';
import TaskTypeLabel from './task-type-label';

const fieldClass = 'mt-1 w-full rounded-control border border-surface-control bg-surface-card px-3 py-2 text-body focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary';
const secondaryButtonClass = 'rounded-full px-4 py-2 font-medium hover:bg-surface-column focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary';
const deleteButtonClass = 'rounded-full px-4 py-2 font-semibold text-due-overdue hover:bg-surface-column focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-due-overdue';
const CONTEXT_TOOLS = ['Claude', 'ChatGPT', 'Cursor', 'Lovable', 'Replit', 'Other'];
const CONTEXT_TEMPLATE = '## Background\n\n## Constraints\n\n## Prompt\n\n## Outcome\n\n## Next step\n';
const relativeTime = new Intl.RelativeTimeFormat('en', { style: 'short' });

function ContextUpdatedAt({ value, now }) {
  const updated = Date.parse(value);
  if (!Number.isFinite(updated)) return 'No context updates yet';

  const minutes = Math.max(0, Math.floor(((now ?? Date.now()) - updated) / 60_000));
  let age = 'just now';
  if (minutes >= 1440) {
    age = relativeTime.format(-Math.floor(minutes / 1440), 'day');
  } else if (minutes >= 60) {
    age = relativeTime.format(-Math.floor(minutes / 60), 'hour');
  } else if (minutes > 0) {
    age = relativeTime.format(-minutes, 'minute');
  }

  return <>Last updated <time dateTime={value} title={new Date(updated).toLocaleString('en')}>{age}</time></>;
}

export default function TaskDialog({ task, columns, now, onSave, onDelete, onClose }) {
  const dialogRef = useRef(null);
  const formRef = useRef(null);
  const deleteButtonRef = useRef(null);
  const confirmDeleteRef = useRef(null);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  useEffect(() => {
    if (confirmingDelete) confirmDeleteRef.current.focus();
  }, [confirmingDelete]);

  function readContext(fields) {
    const draft = fields.get('context');
    return !task && draft === CONTEXT_TEMPLATE ? '' : draft;
  }

  function readDraftForCopy() {
    const fields = new FormData(formRef.current);
    return {
      title: fields.get('title').trim(),
      description: fields.get('description').trim(),
      context: readContext(fields),
    };
  }

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const title = fields.get('title').trim();

    if (!title) {
      setError('Enter a task title.');
      form.elements.namedItem('title').focus();
      return;
    }

    const context = readContext(fields);
    const contextTool = fields.get('contextTool') || null;
    const contextChanged = context !== (task?.context ?? '') || contextTool !== (task?.contextTool ?? null);

    const message = onSave({
      title,
      description: fields.get('description').trim(),
      type: fields.get('type'),
      status: fields.get('status'),
      assignee: fields.get('assignee'),
      dueDate: fields.get('dueDate') || null,
      context,
      contextTool,
      contextUpdatedAt: contextChanged ? new Date().toISOString() : (task?.contextUpdatedAt ?? null),
    });

    if (message) {
      setError(message);
      return;
    }
    dialogRef.current.close();
  }

  function handleDelete() {
    const message = onDelete();
    if (message) {
      setError(message);
      return;
    }
    dialogRef.current.close();
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="task-dialog-title"
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[35rem] overflow-y-auto rounded-dialog border border-surface-border bg-surface-card p-5 text-ink shadow-xl backdrop:bg-ink/60 sm:p-7"
    >
      <h2 id="task-dialog-title" className="text-panel-title font-semibold">
        {task ? 'Edit task' : 'Add task'}
      </h2>
      {task && (
        <p className="mt-1 break-words text-meta text-ink-muted">
          Created <time dateTime={task.createdDate}>{task.createdDate}</time>
        </p>
      )}
      <form ref={formRef} className="mt-5 grid gap-4" onSubmit={handleSubmit}>
        <label className="font-medium">
          Title
          <input name="title" className={fieldClass} defaultValue={task?.title} required autoFocus />
        </label>
        <label className="font-medium">
          Description
          <textarea name="description" rows={3} className={fieldClass} defaultValue={task?.description} />
        </label>
        <div className="grid gap-4 min-[480px]:grid-cols-2">
          <fieldset className="min-w-0">
            <legend className="font-medium">Type</legend>
            <div className="mt-1 grid grid-cols-2 gap-2">
              {Object.keys(TASK_TYPES).map(type => (
                <label key={type} className="relative cursor-pointer">
                  <input
                    type="radio"
                    name="type"
                    value={type}
                    className="peer sr-only"
                    defaultChecked={type === (task?.type ?? 'feature')}
                    required
                  />
                  <span className="flex min-h-11 items-center justify-center rounded-control border border-surface-control px-2 py-2 peer-checked:border-brand-primary peer-checked:ring-1 peer-checked:ring-inset peer-checked:ring-brand-primary peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-primary">
                    <TaskTypeLabel type={type} />
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className="font-medium">
            Status
            <select name="status" className={fieldClass} defaultValue={task?.status ?? columns[0].id}>
              {columns.map(column => <option key={column.id} value={column.id}>{column.label}</option>)}
            </select>
          </label>
          <label className="font-medium">
            Assignee
            <select name="assignee" className={fieldClass} defaultValue={task?.assignee ?? TEAM[0]}>
              {TEAM.map(name => <option key={name}>{name}</option>)}
            </select>
          </label>
          <label className="font-medium">
            Due date
            <input name="dueDate" type="date" className={fieldClass} defaultValue={task?.dueDate ?? ''} />
          </label>
        </div>
        <div className="grid gap-3 border-t border-surface-border pt-4">
          <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
            <div>
              <label htmlFor="task-context" className="text-column-title font-semibold">Task context</label>
              <p className="text-meta text-ink-muted">
                <ContextUpdatedAt value={task?.contextUpdatedAt} now={now} />
              </p>
            </div>
            <CopyContextButton getTask={readDraftForCopy} />
          </div>
          <p id="context-help" className="text-meta text-ink-muted">
            Capture your prompt, outcome, and next step in Markdown.
          </p>
          <textarea
            id="task-context"
            name="context"
            aria-describedby="context-help"
            rows={9}
            className={fieldClass}
            defaultValue={task ? (task.context ?? '') : CONTEXT_TEMPLATE}
            placeholder={CONTEXT_TEMPLATE}
          />
          <label className="font-medium">
            AI tool <span className="text-meta font-normal text-ink-muted">(optional)</span>
            <select name="contextTool" className={fieldClass} defaultValue={task?.contextTool ?? ''}>
              <option value="">Select a tool</option>
              {CONTEXT_TOOLS.map(tool => (
                <option key={tool} value={tool}>{tool === 'Other' ? 'Other (e.g. Codex)' : tool}</option>
              ))}
            </select>
          </label>
        </div>
        {error && <p role="alert" className="text-due-overdue">{error}</p>}
        {confirmingDelete ? (
          <div className="grid gap-3 border-t border-surface-border pt-3">
            <p>Delete this task? This action is permanent.</p>
            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                ref={confirmDeleteRef}
                className={secondaryButtonClass}
                onClick={() => {
                  setConfirmingDelete(false);
                  requestAnimationFrame(() => deleteButtonRef.current?.focus());
                }}
              >
                Keep task
              </button>
              <button type="button" className={deleteButtonClass} onClick={handleDelete}>
                Confirm delete
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap justify-between gap-2 border-t border-surface-border pt-3">
            {task && (
              <button
                type="button"
                ref={deleteButtonRef}
                className={deleteButtonClass}
                onClick={() => setConfirmingDelete(true)}
              >
                Delete task
              </button>
            )}
            <div className="ml-auto flex flex-wrap gap-2">
              <button type="button" className={secondaryButtonClass} onClick={() => dialogRef.current.close()}>
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-11 rounded-full bg-brand-primary px-5 py-2 font-semibold text-ink-inverse hover:bg-brand-berry focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
              >
                Save task
              </button>
            </div>
          </div>
        )}
      </form>
    </dialog>
  );
}
