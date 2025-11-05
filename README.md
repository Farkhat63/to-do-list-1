# To-Do List (React + TypeScript + Vite)

Feature-rich to-do list built with React, TypeScript, Context API + `useReducer`, and CSS Modules. Tasks support title, optional due date, complete toggle, deletion, filtering (all/active/completed), and persistence in LocalStorage.

## Tech Stack
- **React 18** with **TypeScript**
- **Context API + useReducer** for global state
- **Functional components + Hooks** (`useState`, `useEffect`, `useContext`, `useReducer`, `useMemo`)
- **CSS Modules** for styling
- **Vite** for fast dev/build

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start dev server:
   ```bash
   npm run dev
   ```
   Then open the URL shown in the terminal (e.g., `http://localhost:5173`).
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview production build:
   ```bash
   npm run preview
   ```

## Project Structure
```
src/
  components/
    FilterBar.tsx
    FilterBar.module.css
    TaskForm.tsx
    TaskForm.module.css
    TaskItem.tsx
    TaskItem.module.css
    TaskList.tsx
    TaskList.module.css
  context/
    TasksContext.tsx
  utils/
    storage.ts
  types.ts
  App.module.css
  App.tsx
  main.tsx
  index.css
```

## Key Concepts
- **Global State**: Managed via Context + `useReducer`, exposing `addTask`, `toggleTask`, `deleteTask`, `setFilter`.
- **Persistence**: Entire state persisted to LocalStorage on changes; hydrated on load.
- **Separation of Concerns**: Presentational components (`TaskItem`, `TaskList`, `TaskForm`, `FilterBar`) consume context via `useTasks`.
- **Accessibility**: Buttons and inputs with labels and `aria-*` where helpful.

## Notes
- Optimistic updates are used for toggling and deletion (no async server).
- Date handling uses native input `type="date"` and ISO strings.

## License
MIT
