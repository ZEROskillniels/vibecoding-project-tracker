import { TASK_TYPES } from '../lib/tasks';

export default function TaskTypeLabel({ type }) {
  return (
    <span
      data-task-type={type}
      className="task-type-label inline-flex items-center gap-1.5 whitespace-nowrap text-meta font-semibold"
    >
      <span aria-hidden="true" className="task-type-mark size-3 shrink-0 bg-current" />
      {TASK_TYPES[type]}
    </span>
  );
}
