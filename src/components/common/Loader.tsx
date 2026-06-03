import styles from './Loader.module.css'

interface LoaderProps {
  label?: string
}

/** Simple accessible spinner used as the loading state for every section. */
export default function Loader({ label = 'Loading…' }: LoaderProps) {
  return (
    <div className={styles.wrap} role="status" aria-live="polite">
      <span className={styles.spinner} aria-hidden="true" />
      <span className={styles.label}>{label}</span>
    </div>
  )
}
