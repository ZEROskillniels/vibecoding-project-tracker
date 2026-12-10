# VISIONkanban — PRD

**Status:** Reviewed for M2 (`prd-done`).

---

## 1. Problem

Vibecoders have two recurring pains with large projects, even when they work alone:

1. **They lose track of tasks.** One designer, several AI tools, a hundred small things, no single view. Nothing tells them what state each task is actually in, or who (human or AI) is working on it.
2. **They lose track of prompts.** The AI gave them working code two days ago but no one remembers the prompt that produced it. When they need to iterate, they start from scratch.

A spreadsheet doesn't solve this. A real project tool (Linear, Jira, Notion) is overkill, doesn't know about prompts, and takes hours to set up.

## 2. Target users

- **Primary:** you, for the remaining weeks of the semester.
- **Secondary:** future cohorts of vibecoders taking the same class.

You are designing the tool you yourself will use. The pitch demo is also its first real user test.

## 3. Product overview

A single-page web app with two persistent surfaces:

- A **Kanban board** where vibecoding tasks move through four states.
- An **Anchor Board** above it that pins the four final-project deliverables (Presentation, Demo, Report, Documentation).

Each task carries the prompt context that produced it, so you (or whichever AI teammate picks it up next) can click a button and copy the task + prompt history back into an AI chat to continue work.

## 4. Primary user flow

1. Open the web app. The board loads from local storage. Each card shows its title, assignee and due date when set.
2. Click "+" to add a task. Click an existing card to open the same dialog with its values filled in. Use the dialog to save or delete the task.
3. Use the status dropdown in the dialog to move the task to another column.
4. Record the prompt, AI tool and outcome in the task context. Click "Copy Context" on the card or in the dialog and paste the Markdown briefing into an AI tool to continue.
5. Hand off a task to an AI teammate (or take it back) with one dropdown. The card updates and the app confirms the change.
6. Drop final deliverable links into the Anchor Board as you produce them.

## 5. Data model

Locked. Do not change it; the later milestones build on it.

```js
// A single vibecoding task.
Task = {
  id: string,                    // uuid or timestamp string
  title: string,
  description: string,
  type: 'feature' | 'bug',       // visual color coding
  status: 'todo' | 'in-progress' | 'review' | 'done',
  assignee: string,              // you or one of your AI teammates from §8
  dueDate: string | null,        // ISO date 'YYYY-MM-DD'
  createdDate: string,           // ISO date 'YYYY-MM-DD'

  // Added in later milestones:
  context: string,               // M9 context — curated briefing for the next AI teammate (or future you)
  contextTool: string | null,    // M9 context — 'Claude' | 'ChatGPT' | 'Cursor' | 'Lovable' | 'Replit' | 'Other'
  contextUpdatedAt: string|null, // M9 context — ISO timestamp set automatically on save
}

// One of four pinned deliverable slots.
Anchor = {
  id: 'presentation' | 'demo' | 'report' | 'documentation',
  label: string,                 // human-readable
  url: string | null,            // the link you paste in
}
```

## 6. Technical requirements

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js with React and the App Router | Serve the tracker at `/` from the Hackathon fork. |
| Styling | Tailwind CSS | Apply the tokens defined in `DESIGN.md` consistently across cards, the dialog and the Anchor Board. |
| State | React `useState` and a `useLocalStorage` hook | Use client components for the interactive board, task dialog and clipboard access. |
| Persistence | **`localStorage`** | Read and write task and deliverable state in the browser. Confirm that edits survive a reload. |
| Deploy | Vercel | Deploy the Hackathon fork and verify that the hosted board loads. |

Next.js is the framework choice for this submission. The task fields in §5 and the four stages in §7 apply to the Next.js implementation.

## 7. Stage names

Four columns, in this order, with these exact labels in the UI:

1. **To Do**
2. **In Progress**
3. **Review**
4. **Done**

## 8. Team (you + your AI teammates)

The team includes the project owner and the AI teammate that can receive task handoffs.

| Slot | Name | Role |
|---|---|---|
| You | Niels Dusle | GitHub handle: `ZEROskillniels` |
| AI teammate 1 | Codex | Drafts and implements milestone changes, then checks them locally. |

These names become the **only** allowed values for `Task.assignee`. Use the names from this table as the choices in the assignee dropdown.

`assignee` and `contextTool` are different things: `assignee` says who owns the task right now, `contextTool` says where its context was last used. An AI teammate's name may match a `contextTool` value, but it doesn't have to.

## 9. Build order

Use the milestone names from the hackathon slides. Once a milestone is verified, create one commit with the exact name as its message, create a Git tag with that same name on the commit, and push the branch and tag to the Hackathon fork. Check the milestone in the portal dashboard.

| # | Tag | Title | Lead AI teammate (optional) |
|---|---|---|---|
| 1 | `git-linked` | Register the fork and verify the link on the dashboard | |
| 2 | `prd-done` | Review and complete this PRD | |
| 3 | `design-done` | Design system + voice (DESIGN.md) | none: design taste is yours |
| 4 | `data-model` | Task model + board view | Codex |
| 5 | `crud-modal` | Add / edit / delete modal | Codex |
| 6 | `tag-style` | Feature / bug colors | — |
| 7 | `task-owner` | Owner indicator + handoff (you or an AI teammate) | — |
| 8 | `due-tint` | Due-date color tinting | — |
| 9 | `task-context` | Context field on the task modal | Codex |
| 10 | `copy-context` | "Copy Context" button | Codex |
| 11 | `project-deliverables` | Deliverable Anchor Board | — |
| 12 | `secret-sauce` | The one thing that makes it yours | none: the idea is yours |
| 13 | `pitch-ready` | Demo + pitch rehearsal | none: your own voice |

**Dependency note.** Complete M2 and M3 before M4. Add the palette to `tailwind.config.js` during M3. M6 / M7 / M8 / M11 all depend on M4 + M5 being done first. While an AI teammate is generating M4 + M5, draft the Markdown template for "Copy Context" (M10). M12 `secret-sauce` should add an interaction you can show in the demo.

## 10. AI / vibe coding angle

Where AI will be heavily used:
- M4, M5: scaffold the board and the modal from a single prompt each.
- M9, M10: write the Markdown serialization helper for the Context field.
- M7: animation polish for the handoff toast.

Where AI will **not** save you time:
- M2 (this PRD review) — read it yourself.
- M3 (DESIGN.md) — design taste is yours, not the model's.
- M12 (secret-sauce) — the whole point is that AI can't predict it.
- M13 (pitch) — write the script in your own voice.

Keep the Context field of each real task up to date as you work. By the end of the hackathon you should have a handful of curated context blocks — those become part of your Module 5 "Vibe Coding History" deliverable.

## 11. Project identity

- **Tracker name:** VISIONkanban
- **Tagline:** Pick up any task with the prompt and context you need to keep building.
- **Tracker URL:** [VISIONkanban live demo](https://visionkanban.vercel.app/)

## 12. Out of scope (do not build)

- Authentication / accounts.
- Real GitHub integration.
- A real backend / shared database.
- Mobile responsive — desktop only is fine.
- Multi-user support.
- Real-time collaboration.

## 13. Definition of done

The hackathon is "done" when all 13 milestone tags are pushed to your repo and visible on the dashboard. The pitch is "done" when:

- The board loads on Vercel without errors.
- The "Copy Context" demo works on stage.
- 5 min pitch is rehearsed.

---

*PRD version: hackathon-starter v1 · maintained by Prof. Dr. Ignacio Alvarez*
