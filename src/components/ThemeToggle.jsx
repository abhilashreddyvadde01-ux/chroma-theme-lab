import { useTheme } from '../hooks/useTheme'
import styles from './ThemeToggle.module.css'

const options = ['light', 'dark', 'system']

export function ThemeToggle() {
  const { mode, resolvedTheme, setTheme } = useTheme()

  return (
    <div className={styles.wrapper}>
      <div className={styles.group} role="group" aria-label="Theme selection">
        {options.map((opt) => (
          <button
            key={opt}
            className={`${styles.btn} ${mode === opt ? styles.active : ''}`}
            onClick={() => setTheme(opt)}
            aria-pressed={mode === opt}
          >
            {opt.charAt(0).toUpperCase() + opt.slice(1)}
          </button>
        ))}
        <button
          className={styles.btn}
          onClick={() => setTheme('system')}
          aria-label="Reset to system preference"
        >
          Reset to system
        </button>
      </div>
      <p className={styles.status}>
        Active appearance:{' '}
        <strong style={{ color: 'var(--accent)' }}>{resolvedTheme}</strong>
        {mode === 'system' && <span className={styles.note}> (following OS)</span>}
      </p>
    </div>
  )
}
