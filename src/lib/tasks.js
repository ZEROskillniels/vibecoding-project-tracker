/**
 * @typedef {Object} Task
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {'feature'|'bug'} type
 * @property {'todo'|'in-progress'|'review'|'done'} status
 * @property {string} assignee
 * @property {string|null} dueDate ISO YYYY-MM-DD
 * @property {string} createdDate ISO YYYY-MM-DD
 * @property {string} [context] Markdown briefing
 * @property {string|null} [contextTool] AI tool used for the context
 * @property {string|null} [contextUpdatedAt] ISO timestamp of the last context change
 */

export const STAGES = [
  { id: 'todo', label: 'To Do' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'review', label: 'Review' },
  { id: 'done', label: 'Done' },
];

export const TASK_TYPES = { feature: 'Feature', bug: 'Bug' };

export const TEAM = ['Niels Dusle', 'Codex'];
const [owner, aiTeammate] = TEAM;

/** @type {Task[]} */
export const EXAMPLE_TASKS = [
  {
    id: 'example-context-template',
    title: 'Write the context template',
    description: 'Draft a short briefing with background, constraints, and the next step.',
    type: 'feature',
    status: 'todo',
    assignee: owner,
    dueDate: '2026-12-14',
    createdDate: '2026-12-10',
  },
  {
    id: 'example-task-dialog',
    title: 'Build the task dialog',
    description: 'Use the same form to add a task and open an existing one.',
    type: 'feature',
    status: 'in-progress',
    assignee: aiTeammate,
    dueDate: '2026-12-11',
    createdDate: '2026-12-10',
  },
  {
    id: 'example-task-title-wrap',
    title: 'Check long task titles',
    description: 'Verify that multi-line titles stay readable in every lane.',
    type: 'bug',
    status: 'review',
    assignee: owner,
    dueDate: '2026-12-11',
    createdDate: '2026-12-10',
  },
  {
    id: 'example-design-tokens',
    title: 'Set up the Tailwind tokens',
    description: 'Add the palette, type scale, and radii to the project configuration.',
    type: 'feature',
    status: 'done',
    assignee: aiTeammate,
    dueDate: null,
    createdDate: '2026-12-10',
  },
];
