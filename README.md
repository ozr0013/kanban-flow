# Kanban Flow

A clean, modern kanban task board built with React, TypeScript, and Tailwind CSS. Designed with a dark-mode-first SF startup aesthetic inspired by Linear and Vercel.

![Screenshot](screenshot-placeholder.png)

## Tech Stack

- **React 18** — Component-based UI with hooks
- **TypeScript** — Full type safety, no `any` types
- **Tailwind CSS 3** — Utility-first styling with custom glass morphism
- **Vite 6** — Fast dev server and optimized builds

## Features

- **4-column board** — Backlog, In Progress, Review, Done
- **Drag and drop** — Native HTML5 drag/drop API (zero dependencies)
- **Task management** — Create, edit, and delete tasks
- **Priority levels** — Low, Medium, High, Urgent with color coding
- **Labels** — Bug, Feature, Improvement, Design, DevOps, Docs
- **Filtering** — Filter by priority or label
- **Glass morphism UI** — Semi-transparent cards with backdrop blur
- **Responsive layout** — Horizontal scroll for smaller screens
- **Keyboard accessible** — Cards are focusable and activatable

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
kanban-flow/
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── tailwind.config.js
├── postcss.config.js
├── index.html
├── .gitignore
└── src/
    ├── main.tsx              # App entry point
    ├── App.tsx               # Root component
    ├── index.css             # Tailwind directives + custom styles
    ├── types/
    │   └── index.ts          # TypeScript interfaces
    ├── hooks/
    │   ├── useLocalStorage.ts # Persistence hook (in-memory)
    │   └── useBoard.ts       # Board state logic with useReducer
    ├── context/
    │   └── BoardContext.tsx   # Global state provider
    ├── components/
    │   ├── Layout.tsx        # Page shell
    │   ├── Header.tsx        # Top bar with filters and add button
    │   ├── Board.tsx         # Column grid container
    │   ├── Column.tsx        # Single column with drop zone
    │   ├── TaskCard.tsx      # Draggable task card
    │   ├── AddTaskModal.tsx  # New task creation modal
    │   ├── TaskDetail.tsx    # Task view/edit modal
    │   └── EmptyState.tsx    # Empty column placeholder
    └── utils/
        ├── constants.ts      # Column config, priorities, mock data
        └── helpers.ts        # ID generation, filtering, formatting
```

## Architecture

- **State management** — `useReducer` in a custom `useBoard` hook, shared via React Context
- **Drag and drop** — Native HTML5 API with `dataTransfer` for task IDs
- **Component design** — Each component is focused and under 150 lines
- **Type safety** — Discriminated union for reducer actions, strict interfaces throughout

## License

MIT
