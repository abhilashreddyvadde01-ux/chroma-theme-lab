import { SurfaceCard } from './components/SurfaceCard'
import { MemoizedPanel } from './components/MemoizedPanel'
import { ThemeToggle } from './components/ThemeToggle'
import styles from './App.module.css'

function App() {
  return (
    <main className={styles.main}>
      <p className={styles.label}>Assignment 7</p>
      <h1 className={styles.heading}>Chroma theme lab</h1>
      <p className={styles.subtitle}>
        Context API · persistence · system sync · no flash
      </p>
      <ThemeToggle />
      <div className={styles.grid}>
        <SurfaceCard />
        <MemoizedPanel />
      </div>
    </main>
  )
}

export default App
