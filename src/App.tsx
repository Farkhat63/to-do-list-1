import { TasksProvider } from './context/TasksContext'
import TaskForm from './components/TaskForm'
import FilterBar from './components/FilterBar'
import TaskList from './components/TaskList'
import styles from './App.module.css'

function App() {
  return (
    <TasksProvider>
      <div className={styles.app}>
        <div className={styles.header}>
          <h1 className={styles.title}>To-Do List</h1>
        </div>

        <TaskForm />

        <div className={styles.panel}>
          <FilterBar />
        </div>

        <TaskList />
      </div>
    </TasksProvider>
  )
}

export default App
