# Flowdesk

A small SaaS-style demo app used as a **test target** for `docs-manager-agent`.

The agent reads this repo's source (via GitHub MCP) and the live site (via Playwright) to auto-generate Docusaurus MDX documentation.

## Why this exists

Most docs-pipeline tests need a controlled UI to point at:
- a stable URL the agent can navigate
- a tidy `src/modules/{name}/` layout the agent can recurse
- explicit form validation rules so the agent can produce field tables
- multi-screen modules (list / create / detail / edit / search) so phase 1~3 of the docs pipeline get fully exercised

Flowdesk supplies all of the above.

## Modules

| Module | Screens |
|---|---|
| **Projects** (full) | Card/Table list, filters, search, Create modal (8 fields w/ validation), Detail drawer (overview/members/activity tabs), Edit, Delete confirm |
| **Tasks** (kanban + list toggle) | 4-column board, priority/assignee badges |
| **Members** | List, role badges, manage actions |
| **Dashboard** | Stats + recent activity |

## Stack

- React 19 + Vite + TypeScript
- Tailwind 4 (CSS-config), `@tailwindcss/vite`
- Zustand (state)
- lucide-react (icons)

## Dev

```bash
npm install
npm run dev   # http://localhost:5173
```

## Folder layout (mirrors studio-ui pattern)

```
src/
├── App.tsx
├── lib/                     mock data + zustand store + utils
├── components/{layout,ui}/  Sidebar, Header, EmptyState + primitives
├── modules/                 ★ what the agent recurses into
│   ├── projects/
│   │   ├── index.tsx
│   │   ├── components/      Card / Table / Filters / Modals / Drawer
│   │   ├── hooks/           useProjects (memoized selectors)
│   │   ├── validations/     schema (rules + slugify + validateProject)
│   │   └── types/           Project / ProjectFormValues
│   ├── tasks/
│   └── members/
└── routes/Dashboard.tsx
```

## Form validation rules (Projects example)

| Field | Required | Rule |
|---|---|---|
| Name | ✓ | 3–50, allow `[A-Za-z0-9가-힣 -]` |
| Slug | ✓ auto | lowercase + digits + hyphen, ≤ 50 |
| Description | ✗ | ≤ 500 |
| Status | ✓ | one of active / paused / archived |
| Priority | ✓ | low / medium / high / critical |
| Due Date | ✗ | future only |
| Owner | ✓ | from members |
| Tags | ✗ | up to 5 |

The agent reads `src/modules/projects/validations/schema.ts` to extract this table.
