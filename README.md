# VISIONkanban

**VISIONkanban** is our Vibecoding Project Tracker for the UXDM Hackathon.

The tracker uses Next.js with the App Router, React, and Tailwind CSS. Its four-column board opens with three demo tasks per stage on first use. See [PRD.md](PRD.md) for product requirements and [DESIGN.md](DESIGN.md) for the visual system.

## Quick start

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) or the port printed by Next.js. The board contains To Do, In Progress, Review, and Done. To test a production build, run `npm run build` and then `npm start`.

## Milestone workflow

Each milestone uses the exact name from the hackathon slides as both the commit message and the Git tag. The Hackathon Portal tracks the milestone from the commit message.

```bash
git add .
git commit -m "<tag-name>"
git tag <tag-name>
git push origin main refs/tags/<tag-name>
```

Replace `<tag-name>` with the tag for the milestone you just finished — see the table below. Tag names are lowercase, hyphenated, exact.

| #   | Tag                    | What it means                                                                                    |
| --- | ---------------------- | ------------------------------------------------------------------------------------------------ |
| 1   | `git-linked`           | Repo registered on the portal, webhook delivers test ping                                        |
| 2   | `prd-done`             | PRD reviewed, TODOs filled in (you + your AI teammates)                                          |
| 3   | `design-done`          | DESIGN.md filled in, color tokens pasted into `tailwind.config.js` (right after or alongside M2) |
| 4   | `data-model`           | Four-column board renders with 3-4 mock tasks                                                    |
| 5   | `crud-modal`           | Add / edit / delete tasks via a modal, persisted to localStorage                                 |
| 6   | `tag-style`            | Feature vs. bug visual distinction                                                               |
| 7   | `task-owner`           | Assignee badge on each card (you or an AI teammate) + "Hand off to..." dropdown                  |
| 8   | `due-tint`             | Cards change color as deadlines approach                                                         |
| 9   | `task-context`         | Curated Context field on the task modal (paste-ready briefing)                                   |
| 10  | `copy-context`         | One-click copy formatted prompt to clipboard                                                     |
| 11  | `project-deliverables` | Deliverable Anchor Board pinned above the Kanban                                                 |
| 12  | `secret-sauce`         | The one thing that makes your tracker uniquely yours (open-ended)                                |
| 13  | `pitch-ready`          | Demo dataset loaded, pitch rehearsed                                                             |

## Repo map

```
.
├── PRD.md              ← READ THIS FIRST · review + fill in TODOs for M2
├── DESIGN.md           ← fill this in for M3 (alongside M2)
├── README.md           ← you are here
├── package.json
├── tailwind.config.js  ← design tokens
├── postcss.config.js
├── .gitignore
└── src/
    ├── app/            ← Next.js layout, board route, and global styles
    └── lib/tasks.js    ← Task model, stages, team, and examples
```

## Deploy (any time after M3)

Deploy the Next.js app from the Hackathon fork on Vercel.

1. Go to [vercel.com](https://vercel.com), sign in with GitHub.
2. Import your fork.
3. Check that the selected framework is Next.js and click Deploy.
4. Drop the resulting URL into PRD §11.

Re-deploys happen automatically on every push to `main`.

## Live-Demo und Pitch

| Zeit | Was ich sage oder zeige |
|---|---|
| 0:00–0:45 | „Beim Vibe Coding kommt der nächste gute Prompt oft erst nach mehreren Versuchen. Wenn ich später weitermache oder das KI-Tool wechsle, fehlt mir der Zusammenhang. VISIONkanban hält Aufgabe, Prompt und Ergebnis zusammen.“ |
| 0:45–1:30 | Das Board zeigen. Die vier Spalten machen den Stand sichtbar. Initialen zeigen die Zuständigkeit, und die Kante markiert die Frist. Die vier Abgabelinks stehen direkt über dem Board. |
| 1:30–3:00 | **Write the context template** öffnen. Den Markdown-Kontext, das KI-Tool und **Last updated** zeigen. **Copy Context** drücken und den Text in einen leeren KI-Chat einfügen. Am eingefügten Briefing zeigen, welche Informationen beim Wechsel mitkommen und wo man weiterarbeiten kann. |
| 3:00–4:15 | Zum Board zurückkehren. Die Karte per Drag-and-drop nach **Review** ziehen, über **Hand off to…** an Codex übergeben und die Seite neu laden. Den gespeicherten Status und die neue Zuständigkeit zeigen. |
| 4:15–5:00 | „Ich kann eine Aufgabe mit ihrem gesamten Arbeitsstand übergeben und in einem neuen Chat direkt den nächsten Schritt angehen.“ Die Live-Demo für Rückfragen geöffnet lassen. |

## A word about prompts

Once M9 (`task-context`) is done, keep the Context field of each real task up to date as you work. The curated context blocks can become part of the "Vibe Coding History" deliverable.

---

*UXDM Hackathon 2026 · Prof. Dr. Ignacio Alvarez*
