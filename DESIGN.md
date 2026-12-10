# VISIONkanban — Design system

## 1. Visual direction

VISIONkanban feels like a focused studio workspace, with a saturated blackberry-to-berry gradient framing groups of warm white cards.

The first reference dashboard informs the large title, colored header and rounded cards. The second informs the warm page surface, capsule buttons and consistent gutters. Cockpit informs the card hierarchy and click-to-edit interaction. Repeat the project header gradient at full saturation in each Kanban lane.

## 2. Color palette

| Tailwind color | Hex | Role |
|---|---|---|
| `brand-primary` | `#451A37` | Blackberry for primary actions on light surfaces and the start of the header gradient |
| `brand-berry` | `#8A315D` | Berry for the end of the header gradient and hover states for filled buttons |
| `brand-glow` | `#A84372` | Berry highlight at the bottom right of the header and lanes |
| `brand-accent` | `#DDF47A` | Chartreuse for the primary action inside the header |
| `surface-page` | `#F7F2F1` | Warm off-white canvas |
| `surface-column` | `#F1E8EB` | Pale mauve for initials and quiet hover surfaces |
| `surface-card` | `#FFFCFA` | Task cards, deliverable cards and dialogs |
| `surface-border` | `#D9C9D1` | Decorative dividers and card edges |
| `surface-control` | `#8B7481` | Input borders and dashed empty-state boundaries |
| `ink` | `#211923` | Primary text on light surfaces and chartreuse |
| `ink-muted` | `#635460` | Secondary labels, dates and helper text on light surfaces |
| `ink-inverse` | `#FFF9F7` | Text over blackberry, berry and the header gradient |

Use `bg-project` for the header and each lane. Set lane headings and counts in `text-ink-inverse` and keep task cards warm white. Pair a chartreuse button with `text-ink`. Pair a blackberry button with `text-ink-inverse`. The keyboard focus ring uses blackberry against light surfaces and chartreuse against the gradient, with a 2 px outline and 2 px offset.

### Task type and due date

| Meaning | Foreground | Icon and label |
|---|---|---|
| Feature | `type-feature` `#31592D` | Rocket · Feature |
| Bug | `type-bug` `#7C2C59` | Warning triangle · Bug |
| Scheduled | `due-safe` `#395746` | Calendar · due date |
| Due soon | `due-warning` `#62530C` | Clock · Due soon |
| Overdue | `due-overdue` `#8C2141` | Circle alert · Overdue |
| Done | `due-neutral` `#5C5058` | Check · Done |

Use colored icon-and-text labels directly on the card surface. Put task type above the title and deadline below it. Repeat the deadline color along the card's leading edge. A date remains open until the next midnight in the viewer's local time zone. A deadline under 24 hours uses the warning treatment. Upcoming deadlines outside that window use the calm treatment, including the 24–48 hour interval. Overdue tasks use the alarm treatment. Done takes precedence over all date states. Open tasks without dates omit the deadline marker. Use the same icon and label wherever a state appears.

## 3. Typography

The scale uses a 16 px base and Major Third (1.250). Sizes below are shown at a 16 px root size. The Tailwind tokens use rem units. [Typescale](https://typescale.com/)

- **Geist** for headings, body and controls. Use weights 400, 500, 600 and 700 for a consistent hierarchy.
- **Geist Mono** for task IDs and inline code. Use Geist for longer descriptions and the Markdown context editor.

| Tailwind utility | Size | Line height | Weight | Use |
|---|---:|---:|---:|---|
| `text-display` | 48.83 px | 1.08 | 600 | VISIONkanban page title on wide screens |
| `text-page-title` | 39.06 px | 1.12 | 600 | Page title below the large breakpoint |
| `text-panel-title` | 25 px | 1.24 | 600 | Section and dialog titles |
| `text-column-title` | 20 px | 1.30 | 600 | Kanban lane headings and the wordmark |
| `text-body` | 16 px | 1.50 | 400–600 | Body and inputs at 400, controls at 500, card titles at 600 |
| `text-meta` | 12.8 px | 1.40 | 500 | Dates, task counts, initials and short badges |

The display title uses slightly tighter tracking at −0.045 em. Keep labels and validation messages in sentence case. Body text and editable fields use at least 16 px. Task titles can wrap so the full task remains readable.

## 4. Layout and components

- **Board.** Use a centered workspace up to 1440 px wide, with 32 px outer padding on wide screens and 16 px gutters. Give the header a 28 px radius and 32 px inner padding. Place the deliverables directly below it and align them with the four equal-width lanes. Give the lanes 13 px of padding so the full-strength gradient remains visible around the cards. Keep lanes at least 224 px wide and allow horizontal board scrolling when needed.
- **Cards.** Set task and deliverable cards to 16 px padding and an 18 px radius. Use a fine border and a light surface. Task cards show a readable title, labeled type, assignee initials and date when set. Open the handoff choices with a round blackberry switch icon. The adjacent “Hand off to…” label uses the assignee name’s type size, weight, and muted color. Use a text label or icon with every status color.
- **Card hover.** Task-card corners straighten clockwise in a staggered transition. With reduced motion enabled, the corners change immediately.
- **Drag and drop.** Use a grip on the card's main area and highlight the target lane in chartreuse during the drag. The Status dropdown in the task dialog provides the same move by keyboard or touch.
- **Buttons and inputs.** Main actions use a pill radius, a 44 px minimum height and one clear verb. Inputs use a 12 px radius, a visible label and a control border. Use labeled Lucide icons where they help identify an action.
- **Task dialog.** Use a light panel up to 560 px wide with a 24 px radius and clear field groups. Keep the task status near the assignee and due date. Put save and cancel together in the footer and give delete its own labeled action. The status select is the first way to move a task.
- **Empty and feedback states.** Use a quiet dashed outline for an empty lane. Keep keyboard focus visible, restore focus to the card or trigger when the dialog closes, and confirm copy and handoff with short status text.

## 5. Voice and microcopy

Use short, direct English copy that matches the four Kanban stages.

| Where | Text |
|---|---|
| Primary action | Add task |
| Empty column | No tasks in this stage. |
| Clipboard action | Copy Context |
| Copy confirmation | Context copied. |
| Delete confirmation | Delete this task? This action is permanent. |
| Handoff confirmation | Task assigned to {name}. |
| Empty deliverable | Add link |

## 6. Wordmark

Set **VISIONkanban** in Geist at 20 px and weight 700, preserving the mixed-case spelling. Use blackberry on the page and the inverse text color inside the header. The page title uses the larger display style.
