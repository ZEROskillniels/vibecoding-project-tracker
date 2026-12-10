'use client';

import { ArrowLeftRight } from 'lucide-react';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { getDueState } from '../lib/due-date';
import { readServerSnapshot } from '../lib/local-storage';
import { STAGES, TEAM } from '../lib/tasks';
import { readTaskSnapshot, subscribeToTasks, tasksFromSnapshot, updateStoredTasks } from '../lib/task-storage';
import CopyContextButton from './copy-context-button';
import DeliverableBoard from './deliverable-board';
import TaskDeadline from './task-deadline';
import TaskDialog from './task-dialog';
import TaskTypeLabel from './task-type-label';

function TaskCard({ task, now, onOpen, onHandoff }) {
  const initials = task.assignee.trim().split(/\s+/).slice(0, 2).map(part => part.charAt(0)).join('').toUpperCase();
  const otherAssignees = TEAM.filter(name => name !== task.assignee);
  const dueState = getDueState(task, now);

  function chooseAssignee(event, name) {
    const disclosure = event.currentTarget.closest('details');
    disclosure.open = false;
    disclosure.querySelector('summary').focus();
    onHandoff(task, name);
  }

  return (
    <li data-due-state={dueState ?? undefined} className="task-card min-w-0 rounded-card border border-surface-border bg-surface-card transition-colors hover:border-surface-control">
      <button
        type="button"
        className="block w-full rounded-card p-4 pb-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-primary"
        onClick={() => onOpen(task)}
      >
        <span className="flex items-center justify-between gap-2">
          <TaskTypeLabel type={task.type} />
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-full bg-surface-column text-meta font-bold text-brand-primary"
          >
            {initials}
          </span>
        </span>
        <span className="mt-1.5 block break-words font-semibold leading-snug">{task.title}</span>
        <span className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-meta text-ink-muted">
          <span>{task.assignee}</span>
          <TaskDeadline dueDate={task.dueDate} state={dueState} />
        </span>
      </button>
      <div className="flex flex-wrap items-start justify-between gap-x-1 border-t border-surface-border px-4 py-2">
        {otherAssignees.length > 0 && (
          <details name="task-handoff">
            <summary
              aria-label={`Hand off to another owner for ${task.title}`}
              className="group flex min-h-11 cursor-pointer list-none items-center gap-2.5 rounded-control text-meta text-ink-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary [&::-webkit-details-marker]:hidden"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-primary text-ink-inverse group-hover:bg-brand-berry">
                <ArrowLeftRight aria-hidden="true" className="size-4" />
              </span>
              <span>Hand off to…</span>
            </summary>
            <ul className="mt-1 grid gap-1">
              {otherAssignees.map(name => (
                <li key={name}>
                  <button
                    type="button"
                    className="min-h-11 w-full rounded-control px-3 text-left font-medium hover:bg-surface-column focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary"
                    onClick={event => chooseAssignee(event, name)}
                  >
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          </details>
        )}
        <CopyContextButton getTask={() => task} taskTitle={task.title} />
      </div>
    </li>
  );
}

function BoardColumn({ stage, tasks, now, onOpen, onHandoff }) {
  const headingId = `stage-${stage.id}`;

  return (
    <section aria-labelledby={headingId} className="min-h-48 rounded-card bg-project p-[13px]">
      <div className="mb-3 flex items-center justify-between gap-2 px-1 text-ink-inverse">
        <h3 id={headingId} className="text-column-title font-semibold">{stage.label}</h3>
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-primary font-mono text-meta">
          {tasks.length}
        </span>
      </div>
      {tasks.length > 0 ? (
        <ul className="grid gap-3">
          {tasks.map(task => (
            <TaskCard key={task.id} task={task} now={now} onOpen={onOpen} onHandoff={onHandoff} />
          ))}
        </ul>
      ) : (
        <p className="rounded-card border border-dashed border-ink-inverse/50 p-4 text-meta text-ink-inverse">
          No tasks in this stage.
        </p>
      )}
    </section>
  );
}

export default function ProjectBoard() {
  const snapshot = useSyncExternalStore(subscribeToTasks, readTaskSnapshot, readServerSnapshot);
  const tasks = tasksFromSnapshot(snapshot);
  const [now, setNow] = useState(null);
  const [editing, setEditing] = useState(null);
  const [handoffNotice, setHandoffNotice] = useState(null);
  const addButtonRef = useRef(null);
  const finishedCount = tasks.filter(task => task.status === 'done').length;

  useEffect(() => {
    const refreshTime = () => setNow(Date.now());
    refreshTime();
    const timer = setInterval(refreshTime, 30_000);
    document.addEventListener('visibilitychange', refreshTime);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refreshTime);
    };
  }, []);

  useEffect(() => {
    if (!handoffNotice) return;
    const timer = setTimeout(() => setHandoffNotice(null), 6500);
    return () => clearTimeout(timer);
  }, [handoffNotice]);

  function updateTask(task, fields) {
    const message = updateStoredTasks(task, current => current.map(item => (
      item.id === task.id ? { ...item, ...fields } : item
    )));

    if (!message && fields.assignee !== task.assignee) {
      setHandoffNotice({ message: `Task assigned to ${fields.assignee}.` });
    }

    return message;
  }

  function handOffTask(task, assignee) {
    if (!TEAM.includes(assignee) || assignee === task.assignee) return;
    const message = updateTask(task, { assignee });
    if (message) setHandoffNotice({ message, error: true });
  }

  function saveTask(fields) {
    const task = editing.task;
    if (task) return updateTask(task, fields);

    const today = new Date();
    const createdDate = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0'),
    ].join('-');
    const newTask = { ...fields, id: crypto.randomUUID(), createdDate };
    return updateStoredTasks(null, current => [...current, newTask]);
  }

  function deleteTask() {
    const task = editing.task;
    return updateStoredTasks(task, current => current.filter(item => item.id !== task.id));
  }

  function closeDialog() {
    setEditing(null);
    requestAnimationFrame(() => {
      if (document.activeElement === document.body) addButtonRef.current?.focus();
    });
  }

  return (
    <main className="mx-auto max-w-[90rem] px-4 py-6 lg:p-8">
      <header className="project-header relative isolate flex min-h-56 flex-col gap-7 overflow-hidden rounded-header bg-project p-6 text-ink-inverse sm:flex-row sm:items-end sm:justify-between lg:p-8">
        <div>
          <p className="font-mono text-meta font-medium">Project board</p>
          <h1 className="mt-2 text-page-title font-semibold lg:text-display">VISIONkanban</h1>
          <p className="mt-2 max-w-[38rem]">Pick up any task with the prompt and context you need to keep building.</p>
          <button
            type="button"
            ref={addButtonRef}
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-accent px-5 py-2 font-semibold text-ink hover:bg-brand-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
            onClick={() => setEditing({ task: null })}
          >
            <span aria-hidden="true">+</span> Add task
          </button>
        </div>
        <div className="mb-1 w-full max-w-48 shrink-0">
          <p className="font-mono text-meta font-medium">Project progress</p>
          <p className="mt-1 text-panel-title font-semibold">{finishedCount} of {tasks.length} done</p>
          <progress
            aria-label="Tasks done"
            className="project-progress mt-2 block h-1.5 w-full appearance-none overflow-hidden rounded-full bg-white/25"
            value={finishedCount}
            max={Math.max(tasks.length, 1)}
          />
        </div>
      </header>

      <DeliverableBoard />

      <section aria-labelledby="board-title" className="mt-6">
        <h2 id="board-title" className="mb-3 text-panel-title font-semibold">Tasks</h2>
        <div
          role="region"
          aria-label="Kanban columns"
          tabIndex={0}
          className="overflow-x-auto rounded-card pb-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
        >
          <div className="grid min-w-[59rem] grid-cols-4 gap-4">
            {STAGES.map(stage => (
              <BoardColumn
                key={stage.id}
                stage={stage}
                tasks={tasks.filter(task => task.status === stage.id)}
                now={now}
                onOpen={task => setEditing({ task })}
                onHandoff={handOffTask}
              />
            ))}
          </div>
        </div>
      </section>
      {editing && (
        <TaskDialog
          task={editing.task}
          now={now}
          onSave={saveTask}
          onDelete={deleteTask}
          onClose={closeDialog}
        />
      )}
      <div role="status" aria-atomic="true" className="pointer-events-none fixed inset-x-4 bottom-4 z-10 flex justify-end">
        {handoffNotice && (
          <p className={`max-w-sm rounded-card px-4 py-3 text-ink-inverse shadow-lg ${handoffNotice.error ? 'bg-due-overdue' : 'bg-brand-primary'}`}>
            {handoffNotice.message}
          </p>
        )}
      </div>
    </main>
  );
}
