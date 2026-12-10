import { Calendar, Check, CircleExclamationPoint, Clock } from 'lucide-react';

const dateFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

const STATES = {
  safe: { icon: Calendar },
  warning: { icon: Clock, label: 'Due soon' },
  overdue: { icon: CircleExclamationPoint, label: 'Overdue' },
  neutral: { icon: Check, label: 'Done' },
};

export default function TaskDeadline({ dueDate, state }) {
  if (!state) return null;

  const { icon: Icon, label } = STATES[state];
  const date = Date.parse(dueDate);

  return (
    <span className="task-deadline inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-sm font-semibold">
      <Icon aria-hidden="true" className="size-3.5 shrink-0" />
      {label && <span>{label}</span>}
      {Number.isFinite(date) && (
        <time dateTime={dueDate}>
          {label && <span aria-hidden="true">· </span>}
          {dateFormatter.format(date)}
        </time>
      )}
    </span>
  );
}
