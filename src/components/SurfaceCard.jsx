import styles from './Cards.module.css'

export function SurfaceCard() {
  return (
    <div className={styles.card}>
      <h3 className={styles.cardTitle}>Surface tokens</h3>
      <p className={styles.cardBody}>
        Cards use CSS variables. An inline script in{' '}
        <code className={styles.code}>index.html</code> applies the correct
        class before paint to avoid flash.
      </p>
      <div className={styles.swatches}>
        <div className={styles.swatch} style={{ background: 'var(--bg)' }} />
        <div className={styles.swatch} style={{ background: 'var(--surface)' }} />
        <div className={styles.swatch} style={{ background: 'var(--text-muted)' }} />
        <div className={styles.swatch} style={{ background: 'var(--accent)' }} />
      </div>
    </div>
  )
}
