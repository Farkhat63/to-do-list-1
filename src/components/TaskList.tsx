import { useMemo } from 'react';
import { useTasks } from '../context/TasksContext';
import TaskItem from './TaskItem';
import styles from './TaskList.module.css';

export default function TaskList() {
  const { tasks, filter } = useTasks();

  const filtered = useMemo(() => {
    if (filter === 'active') return tasks.filter((t) => !t.completed);
    if (filter === 'completed') return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, filter]);

  if (filtered.length === 0) {
    return <div className={styles.empty}>No tasks to show</div>;
  }

  return (
    <ul className={styles.list}>
      {filtered.map((t) => (
        <TaskItem key={t.id} task={t} />
      ))}
    </ul>
  );
}


