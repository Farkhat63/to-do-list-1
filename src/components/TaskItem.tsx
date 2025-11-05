import { useTasks } from '../context/TasksContext';
import type { Task } from '../types';
import styles from './TaskItem.module.css';

export default function TaskItem({ task }: { task: Task }) {
  const { toggleTask, deleteTask } = useTasks();

  return (
    <li className={styles.item}>
      <label className={styles.label}>
        <input
          className={styles.checkbox}
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
          aria-label={`Toggle ${task.title}`}
        />
        <span className={task.completed ? styles.completed : ''}>{task.title}</span>
      </label>
      <div className={styles.meta}>
        {task.dueDate && <span className={styles.due}>Due: {task.dueDate}</span>}
        <button className={styles.delete} onClick={() => deleteTask(task.id)} aria-label={`Delete ${task.title}`}>
          Delete
        </button>
      </div>
    </li>
  );
}


