import { useTasks } from '../context/TasksContext';
import type { TaskStatusFilter } from '../types';
import styles from './FilterBar.module.css';

const options: { key: TaskStatusFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
];

export default function FilterBar() {
  const { filter, setFilter, tasks } = useTasks();
  const counts = {
    all: tasks.length,
    active: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  };

  return (
    <div className={styles.bar}>
      {options.map((opt) => (
        <button
          key={opt.key}
          className={opt.key === filter ? styles.active : styles.btn}
          onClick={() => setFilter(opt.key)}
          aria-pressed={opt.key === filter}
        >
          {opt.label}
          <span className={styles.count}>{counts[opt.key]}</span>
        </button>
      ))}
    </div>
  );
}


