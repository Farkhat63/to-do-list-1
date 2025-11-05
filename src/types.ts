export type TaskId = string;

export type TaskStatusFilter = 'all' | 'active' | 'completed';

export interface Task {
  id: TaskId;
  title: string;
  dueDate?: string; // ISO date string (YYYY-MM-DD)
  completed: boolean;
  createdAt: string; // ISO datetime
}

export interface TasksState {
  tasks: Task[];
  filter: TaskStatusFilter;
}

export type TasksAction =
  | { type: 'add'; payload: { title: string; dueDate?: string } }
  | { type: 'toggle'; payload: { id: TaskId } }
  | { type: 'delete'; payload: { id: TaskId } }
  | { type: 'setFilter'; payload: { filter: TaskStatusFilter } }
  | { type: 'hydrate'; payload: TasksState };

export const initialTasksState: TasksState = {
  tasks: [],
  filter: 'all',
};

export function generateId(): TaskId {
  return crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}


