import { memo, useRef } from 'react'
import styles from './Cards.module.css'

export const MemoizedPanel = memo(function MemoizedPanel() {
  const renders = useRef(1)
  renders.current++

  return (
    <div className={styles.card}>
      <h3 className={styles.cardTitle}>Memoized panel</h3>
      <p className={styles.cardBody}>
        This card does not subscribe to theme context. Parent toggles should
        not thrash unrelated UI.
      </p>
      <p className={styles.renderCount}>
        Render count:{' '}
        <span className={styles.badge}>{renders.current}</span>
      </p>
    </div>
  )
})
