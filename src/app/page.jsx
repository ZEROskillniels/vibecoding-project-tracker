'use client';

import { useRef, useState, useSyncExternalStore } from 'react';
import { STAGES } from '../lib/tasks';
import { readServerTaskSnapshot, readTaskSnapshot, subscribeToTasks, tasksFromSnapshot, updateStoredTasks } from '../lib/task-storage';
import TaskDialog from './task-dialog';
import TaskTypeLabel from './task-type-label';

const dateFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

function TaskCard({ task, onOpen }) {
  return (
    <li className="min-w-0">
      <button
        type="button"
        className="block w-full rounded-card border border-surface-border bg-surface-card p-4 text-left hover:border-surface-control focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
        onClick={() => onOpen(task)}
      >
        <TaskTypeLabel type={task.type} />
        <span className="mt-1.5 block break-words font-semibold leading-snug">{task.title}</span>
        <span className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-meta text-ink-muted">
          <span>{task.assignee}</span>
          {task.dueDate && (
            <time dateTime={task.dueDate}>{dateFormatter.format(new Date(task.dueDate))}</time>
          )}
        </span>
      </button>
    </li>
  );
}

function BoardColumn({ stage, tasks, onOpen }) {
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
          {tasks.map(task => <TaskCard key={task.id} task={task} onOpen={onOpen} />)}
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
  const snapshot = useSyncExternalStore(subscribeToTasks, readTaskSnapshot, readServerTaskSnapshot);
  const tasks = tasksFromSnapshot(snapshot);
  const [editing, setEditing] = useState(null);
  const addButtonRef = useRef(null);
  const finishedCount = tasks.filter(task => task.status === 'done').length;

  function saveTask(fields) {
    const task = editing.task;
    if (task) {
      return updateStoredTasks(task, current => current.map(item => (
        item.id === task.id ? { ...item, ...fields } : item
      )));
    }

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
                onOpen={task => setEditing({ task })}
              />
            ))}
          </div>
        </div>
      </section>
      {editing && (
        <TaskDialog
          task={editing.task}
          onSave={saveTask}
          onDelete={deleteTask}
          onClose={closeDialog}
        />
      )}
    </main>
  );
}
