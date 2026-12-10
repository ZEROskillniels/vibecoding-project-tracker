'use client';

import { ArrowLeftRight, GripVertical, Plus, Trash2 } from 'lucide-react';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { addStoredColumn, columnsFromSnapshot, isCustomColumn, readColumnSnapshot, removeStoredColumn, subscribeToColumns } from '../lib/column-storage';
import { getDueState } from '../lib/due-date';
import { readServerSnapshot } from '../lib/local-storage';
import { TEAM } from '../lib/tasks';
import { readTaskSnapshot, subscribeToTasks, tasksFromSnapshot, updateStoredTasks } from '../lib/task-storage';
import ColumnDialog from './column-dialog';
import CopyContextButton from './copy-context-button';
import DeliverableBoard from './deliverable-board';
import TaskDeadline from './task-deadline';
import TaskDialog from './task-dialog';
import TaskTypeLabel from './task-type-label';
import useTaskDrag from './use-task-drag';

function TaskCard({ task, now, onOpen, onHandoff, drag }) {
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
    <li
      data-due-state={dueState ?? undefined}
      data-dragging={drag.taskId === task.id ? 'true' : undefined}
      className="task-card min-w-0 rounded-card border border-surface-border bg-surface-card transition-colors hover:border-surface-control data-[dragging=true]:opacity-60"
    >
      <button
        type="button"
        draggable
        className="block w-full cursor-grab p-4 pb-3 text-left active:cursor-grabbing focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-primary"
        onClick={() => onOpen(task)}
        onDragStart={event => drag.start(event, task)}
        onDragEnd={drag.end}
      >
        <span className="flex items-center justify-between gap-2">
          <TaskTypeLabel type={task.type} />
          <span aria-hidden="true" className="flex items-center gap-2">
            <GripVertical className="size-4 text-ink-muted" />
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface-column text-meta font-bold text-brand-primary">
              {initials}
            </span>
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

function BoardColumn({ stage, tasks, now, onOpen, onHandoff, onDelete, drag }) {
  const headingId = `stage-${stage.id}`;

  return (
    <section
      aria-labelledby={headingId}
      data-drop-target={drag.target === stage.id ? 'true' : undefined}
      className="min-h-48 min-w-0 rounded-card bg-project p-[13px] data-[drop-target=true]:ring-2 data-[drop-target=true]:ring-inset data-[drop-target=true]:ring-brand-accent"
      onDragOver={event => drag.over(event, stage)}
      onDragLeave={event => drag.leave(event, stage)}
      onDrop={event => drag.drop(event, stage)}
    >
      <div className="mb-3 flex items-center justify-between gap-2 px-1 text-ink-inverse">
        <h3 id={headingId} className="min-w-0 text-column-title font-semibold [overflow-wrap:anywhere]">{stage.label}</h3>
        <div className="flex shrink-0 items-center gap-1">
          <span className="grid size-7 place-items-center rounded-full bg-brand-primary font-mono text-meta">
            {tasks.length}
          </span>
          {isCustomColumn(stage.id) && (
            <button
              type="button"
              aria-label={`Delete column ${stage.label}`}
              title="Delete column"
              className="grid size-7 place-items-center rounded-full hover:bg-brand-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ink-inverse"
              onClick={() => onDelete(stage)}
            >
              <Trash2 aria-hidden="true" className="size-4" />
            </button>
          )}
        </div>
      </div>
      {tasks.length > 0 ? (
        <ul className="grid gap-3">
          {tasks.map(task => (
            <TaskCard key={task.id} task={task} now={now} onOpen={onOpen} onHandoff={onHandoff} drag={drag} />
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
  const columnSnapshot = useSyncExternalStore(subscribeToColumns, readColumnSnapshot, readServerSnapshot);
  const columns = columnsFromSnapshot(columnSnapshot);
  const tasks = tasksFromSnapshot(snapshot, columns);
  const [now, setNow] = useState(null);
  const [editing, setEditing] = useState(null);
  const [columnDialog, setColumnDialog] = useState(null);
  const [notice, setNotice] = useState(null);
  const addButtonRef = useRef(null);
  const addColumnButtonRef = useRef(null);
  const boardViewportRef = useRef(null);
  const finishedCount = tasks.filter(task => task.status === 'done').length;
  const drag = useTaskDrag(moveTask);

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
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 6500);
    return () => clearTimeout(timer);
  }, [notice]);

  function updateTask(task, fields) {
    const message = updateStoredTasks(task, current => current.map(item => (
      item.id === task.id ? { ...item, ...fields } : item
    )));

    if (!message && fields.assignee && fields.assignee !== task.assignee) {
      setNotice({ message: `Task assigned to ${fields.assignee}.` });
    }

    return message;
  }

  function handOffTask(task, assignee) {
    if (!TEAM.includes(assignee) || assignee === task.assignee) return;
    const message = updateTask(task, { assignee });
    if (message) setNotice({ message, error: true });
  }

  function moveTask(task, stage) {
    const message = updateTask(task, { status: stage.id });
    setNotice(message
      ? { message, error: true }
      : { message: `Task moved to ${stage.label}.` });
  }

  async function saveColumn(name) {
    const column = columnDialog.column;
    if (column) {
      const message = await removeStoredColumn(column.id);
      if (message) return message;

      setNotice({ message: `Deleted the “${column.label}” column.` });
      requestAnimationFrame(() => {
        if (document.activeElement === document.body) addColumnButtonRef.current?.focus({ preventScroll: true });
      });
      return null;
    }

    const message = await addStoredColumn(name);
    if (message) return message;

    setNotice({ message: `Added the “${name}” column.` });
    requestAnimationFrame(() => {
      const viewport = boardViewportRef.current;
      if (viewport) viewport.scrollLeft = viewport.scrollWidth;
    });
    return null;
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
        <div className="mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h2 id="board-title" className="text-panel-title font-semibold">Tasks</h2>
            <p id="board-help" className="text-meta text-ink-muted">
              Drag a card to move it, or use Status in the task dialog.
            </p>
          </div>
          <button
            type="button"
            ref={addColumnButtonRef}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-accent px-4 font-semibold text-ink hover:bg-brand-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
            onClick={() => setColumnDialog({ column: null })}
          >
            <Plus aria-hidden="true" className="size-4" /> Add column
          </button>
        </div>
        <div
          ref={boardViewportRef}
          role="region"
          aria-label="Kanban columns"
          aria-describedby="board-help"
          tabIndex={0}
          className="relative overflow-x-auto rounded-card pb-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          onDragOver={drag.scrollAtEdge}
        >
          <div className="kanban-grid">
            {columns.map(stage => (
              <BoardColumn
                key={stage.id}
                stage={stage}
                tasks={tasks.filter(task => task.status === stage.id)}
                now={now}
                onOpen={task => setEditing({ task })}
                onHandoff={handOffTask}
                onDelete={column => setColumnDialog({ column })}
                drag={drag}
              />
            ))}
          </div>
        </div>
      </section>
      {editing && (
        <TaskDialog
          task={editing.task}
          columns={columns}
          now={now}
          onSave={saveTask}
          onDelete={deleteTask}
          onClose={closeDialog}
        />
      )}
      {columnDialog && (
        <ColumnDialog column={columnDialog.column} onSave={saveColumn} onClose={() => setColumnDialog(null)} />
      )}
      <div role="status" aria-atomic="true" className="pointer-events-none fixed inset-x-4 bottom-4 z-10 flex justify-end">
        {notice && (
          <p className={`max-w-sm break-words rounded-card px-4 py-3 text-ink-inverse shadow-lg ${notice.error ? 'bg-due-overdue' : 'bg-brand-primary'}`}>
            {notice.message}
          </p>
        )}
      </div>
    </main>
  );
}
