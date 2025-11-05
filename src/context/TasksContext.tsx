import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import type { ReactNode } from 'react';
import { generateId, initialTasksState } from '../types';
import type { Task, TasksAction, TasksState, TaskStatusFilter, TaskId } from '../types';
import { loadState, saveState } from '../utils/storage';

interface TasksContextValue extends TasksState {
  addTask: (title: string, dueDate?: string) => void;
  toggleTask: (id: TaskId) => void;
  deleteTask: (id: TaskId) => void;
  setFilter: (filter: TaskStatusFilter) => void;
}

const TasksContext = createContext<TasksContextValue | null>(null);

function tasksReducer(state: TasksState, action: TasksAction): TasksState {
  switch (action.type) {
    case 'add': {
      const newTask: Task = {
        id: generateId(),
        title: action.payload.title.trim(),
        dueDate: action.payload.dueDate || undefined,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      if (!newTask.title) return state;
      return { ...state, tasks: [newTask, ...state.tasks] };
    }
    case 'toggle': {
      const tasks = state.tasks.map((t) => (t.id === action.payload.id ? { ...t, completed: !t.completed } : t));
      return { ...state, tasks };
    }
    case 'delete': {
      const tasks = state.tasks.filter((t) => t.id !== action.payload.id);
      return { ...state, tasks };
    }
    case 'setFilter': {
      return { ...state, filter: action.payload.filter };
    }
    case 'hydrate': {
      return action.payload;
    }
    default:
      return state;
  }
}

export function TasksProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(tasksReducer, initialTasksState);

  // Hydrate once from storage
  useEffect(() => {
    const stored = loadState();
    if (stored) {
      dispatch({ type: 'hydrate', payload: stored });
    }
  }, []);

  // Persist on any state change
  useEffect(() => {
    saveState(state);
  }, [state]);

  const value = useMemo<TasksContextValue>(() => ({
    tasks: state.tasks,
    filter: state.filter,
    addTask: (title, dueDate) => dispatch({ type: 'add', payload: { title, dueDate } }),
    toggleTask: (id) => dispatch({ type: 'toggle', payload: { id } }),
    deleteTask: (id) => dispatch({ type: 'delete', payload: { id } }),
    setFilter: (filter) => dispatch({ type: 'setFilter', payload: { filter } }),
  }), [state]);

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error('useTasks must be used within TasksProvider');
  return ctx;
}


