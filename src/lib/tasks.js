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
export const STARTER_TASKS = [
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

/** @type {Task[]} */
export const EXAMPLE_TASKS = [
  {
    ...STARTER_TASKS[0],
    context: [
      '## Background',
      'VISIONkanban keeps the task, prompt, and outcome together so a different AI tool can continue the work.',
      '## Constraints',
      '- Keep the four existing Kanban stages and the task model.',
      '- Preserve Markdown line breaks when copying.',
      '## Prompt',
      'Draft a short handoff template with background, constraints, the original prompt, outcome, and next step.',
      '## Outcome',
      'The outline is ready. The task dialog already stores Markdown, the tool, and the last update.',
      '## Next step',
      'Review the wording, then paste this briefing into a fresh AI chat to verify it stands on its own.',
    ].join('\n\n'),
    contextTool: 'ChatGPT',
    contextUpdatedAt: '2026-12-10T14:00:00+01:00',
  },
  ...STARTER_TASKS.slice(1),
  {
    id: 'example-record-walkthrough',
    title: 'Record the demo walkthrough',
    description: 'Capture the context copy and card move in a short screen recording.',
    type: 'feature',
    status: 'todo',
    assignee: owner,
    dueDate: '2026-12-14',
    createdDate: '2026-12-10',
  },
  {
    id: 'example-check-keyboard-flow',
    title: 'Check the keyboard handoff flow',
    description: 'Verify the handoff disclosure, focus return, and status selection without a mouse.',
    type: 'feature',
    status: 'todo',
    assignee: aiTeammate,
    dueDate: '2026-12-15',
    createdDate: '2026-12-10',
  },
  {
    id: 'example-practice-live-handoff',
    title: 'Practice the live handoff',
    description: 'Copy the task context, paste it into a fresh chat, and assign the task to Codex.',
    type: 'feature',
    status: 'in-progress',
    assignee: owner,
    dueDate: '2026-12-10',
    createdDate: '2026-12-10',
  },
  {
    id: 'example-check-invalid-link',
    title: 'Check the invalid-link message',
    description: 'Confirm that the deliverable card explains which URL formats it accepts.',
    type: 'bug',
    status: 'in-progress',
    assignee: aiTeammate,
    dueDate: '2026-12-09',
    createdDate: '2026-12-10',
  },
  {
    id: 'example-review-copied-briefing',
    title: 'Review the copied briefing',
    description: 'Verify that title, description, headings, and code blocks survive pasting.',
    type: 'feature',
    status: 'review',
    assignee: owner,
    dueDate: '2026-12-10',
    createdDate: '2026-12-10',
  },
  {
    id: 'example-review-deadline-labels',
    title: 'Review the deadline labels',
    description: 'Check the scheduled, due soon, overdue, and done treatments.',
    type: 'bug',
    status: 'review',
    assignee: aiTeammate,
    dueDate: '2026-12-12',
    createdDate: '2026-12-10',
  },
  {
    id: 'example-save-deliverable-slots',
    title: 'Save the four deliverable slots',
    description: 'Verify that links for Presentation, Demo, Report, and Documentation persist.',
    type: 'feature',
    status: 'done',
    assignee: owner,
    dueDate: '2026-12-09',
    createdDate: '2026-12-10',
  },
  {
    id: 'example-drag-kanban-card',
    title: 'Move a card by dragging',
    description: 'Highlight the target lane, persist the move, and confirm the new status.',
    type: 'feature',
    status: 'done',
    assignee: aiTeammate,
    dueDate: '2026-12-10',
    createdDate: '2026-12-10',
  },
];
