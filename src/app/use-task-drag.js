import { useRef, useState } from 'react';

const TASK_DRAG_TYPE = 'application/x-visionkanban-task';

export default function useTaskDrag(onMove) {
  const activeTask = useRef(null);
  const [drag, setDrag] = useState(null);

  function start(event, task) {
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData(TASK_DRAG_TYPE, task.id);
    activeTask.current = task;
    setDrag({ taskId: task.id, target: null });
  }

  function end() {
    activeTask.current = null;
    setDrag(null);
  }

  function over(event, stage) {
    const task = activeTask.current;
    if (!task || !event.dataTransfer.types.includes(TASK_DRAG_TYPE)) return;

    event.preventDefault();
    const target = task.status === stage.id ? null : stage.id;
    event.dataTransfer.dropEffect = target ? 'move' : 'none';
    setDrag(current => !current || current.target === target ? current : { ...current, target });
  }

  function leave(event, stage) {
    const next = event.relatedTarget;
    if (next instanceof Node && event.currentTarget.contains(next)) return;
    setDrag(current => current?.target === stage.id ? { ...current, target: null } : current);
  }

  function drop(event, stage) {
    const task = activeTask.current;
    if (!task || event.dataTransfer.getData(TASK_DRAG_TYPE) !== task.id) return;

    event.preventDefault();
    end();
    if (task.status !== stage.id) onMove(task, stage);
  }

  function scrollAtEdge(event) {
    if (!activeTask.current) return;
    const viewport = event.currentTarget;
    if (viewport.scrollWidth <= viewport.clientWidth) return;

    const { left, right } = viewport.getBoundingClientRect();
    const edge = 48;
    if (event.clientX > right - edge) viewport.scrollLeft += 32;
    else if (event.clientX < left + edge) viewport.scrollLeft -= 32;
  }

  return { taskId: drag?.taskId, target: drag?.target, start, end, over, leave, drop, scrollAtEdge };
}
