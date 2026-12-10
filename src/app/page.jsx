import { EXAMPLE_TASKS, STAGES } from '../lib/tasks';

const dateFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

function TaskCard({ task }) {
  return (
    <li className="min-w-0 rounded-card border border-surface-border bg-surface-card p-4">
      <h4 className="break-words font-semibold leading-snug">{task.title}</h4>
      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-meta text-ink-muted">
        <span>{task.assignee}</span>
        {task.dueDate && (
          <time dateTime={task.dueDate}>{dateFormatter.format(new Date(task.dueDate))}</time>
        )}
      </div>
    </li>
  );
}

function BoardColumn({ stage, tasks }) {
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
          {tasks.map(task => <TaskCard key={task.id} task={task} />)}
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
  const finishedCount = EXAMPLE_TASKS.filter(task => task.status === 'done').length;

  return (
    <main className="mx-auto max-w-[90rem] px-4 py-6 lg:p-8">
      <header className="project-header relative isolate flex min-h-56 flex-col gap-7 overflow-hidden rounded-header bg-project p-6 text-ink-inverse sm:flex-row sm:items-end sm:justify-between lg:p-8">
        <div>
          <p className="font-mono text-meta font-medium">Project board</p>
          <h1 className="mt-2 text-page-title font-semibold lg:text-display">VISIONkanban</h1>
          <p className="mt-2 max-w-[38rem]">Pick up any task with the prompt and context you need to keep building.</p>
        </div>
        <div className="mb-1 w-full max-w-48 shrink-0">
          <p className="font-mono text-meta font-medium">Project progress</p>
          <p className="mt-1 text-panel-title font-semibold">{finishedCount} of {EXAMPLE_TASKS.length} done</p>
          <progress
            aria-label="Tasks done"
            className="project-progress mt-2 block h-1.5 w-full appearance-none overflow-hidden rounded-full bg-white/25"
            value={finishedCount}
            max={EXAMPLE_TASKS.length}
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
                tasks={EXAMPLE_TASKS.filter(task => task.status === stage.id)}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
