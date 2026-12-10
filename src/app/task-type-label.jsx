import { Rocket, TriangleExclamationPoint } from 'lucide-react';
import { TASK_TYPES } from '../lib/tasks';

const TYPE_ICONS = { feature: Rocket, bug: TriangleExclamationPoint };

export default function TaskTypeLabel({ type }) {
  const Icon = TYPE_ICONS[type];

  return (
    <span
      data-task-type={type}
      className="task-type-label inline-flex items-center gap-1.5 whitespace-nowrap text-meta font-semibold"
    >
      <Icon aria-hidden="true" className="size-4 shrink-0" strokeWidth={2} />
      {TASK_TYPES[type]}
    </span>
  );
}
