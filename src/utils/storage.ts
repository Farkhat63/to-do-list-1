import type { TasksState } from '../types';

const STORAGE_KEY = 'todo-app-state-v1';

export function loadState(): TasksState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed !== 'object' || !parsed) return null;
    return parsed as TasksState;
  } catch {
    return null;
  }
}

export function saveState(state: TasksState): void {
  try {
    const raw = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    // ignore quota/serialization errors
  }
}


