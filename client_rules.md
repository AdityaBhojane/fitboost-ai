# 📐 Client-Side Development Rules

> **These rules must be strictly followed for all frontend changes.**

---

## 1. 📁 Folder Structure

```
src/
├── components/       # Reusable UI components (Button, Modal, Card…)
├── pages/            # Route-level page components
│   └── <PageName>/   # Each page gets its own folder
│       ├── sections/ # Page-specific sections (HeroSection, Features…)
│       └── index.tsx
├── hooks/            # Custom React hooks (useAuth, useFetch…)
├── api/              # All API call functions grouped by feature
├── store/            # State management (Zustand / Redux slices)
├── utils/            # Helper / utility functions
├── assets/           # Images, fonts, icons
├── styles/           # Global & shared CSS / theme files
└── types/            # TypeScript types & interfaces
```

---

## 2. 🧩 Components

- One component per file — name matches the file (`Button.tsx` → `Button`)
- Keep components **small & reusable**
- Co-locate component-specific styles alongside the component
- Use a barrel `index.ts` for clean imports

---

## 3. 📄 Pages & Sections

- Each page lives in `pages/<PageName>/`
- Break page UI into **section components** inside `pages/<PageName>/sections/`
- Page file only composes sections — **no raw HTML/JSX sprawl**

---

## 4. 🌐 API Layer

- All API calls go in `api/` — **never call APIs directly inside components**
- Group by feature: `api/auth.ts`, `api/user.ts`, etc.
- Use **Axios** or a configured fetch wrapper
- Handle errors centrally

---

## 5. 🪝 Custom Hooks

- Place in `hooks/` folder
- Prefix with `use` (e.g., `useDebounce`, `useAuth`)
- Encapsulate logic — components should stay **declarative**

---

## 6. 🗃️ Store / State Management

- Global state lives in `store/`
- One slice per feature: `store/authSlice.ts`, `store/cartSlice.ts`
- **Avoid prop-drilling** — use the store for shared state
- Keep store logic out of components

---

## 7. ✨ Clean Code

- **No magic numbers or strings** — use constants
- **No unused imports or variables**
- Meaningful naming: `handleSubmit` not `fn1`
- Consistent formatting (Prettier / ESLint)
- Avoid deep nesting — extract early returns & helpers

---

## 8. 📝 General

- Use **TypeScript** for type safety
- Keep files **< 200 lines** — split if larger
- Write **self-documenting code** — comments only for *why*, not *what*
- Follow **DRY** — extract repeated logic into hooks or utils

---

> ⚡ *Every frontend change must respect this structure. No exceptions.*
