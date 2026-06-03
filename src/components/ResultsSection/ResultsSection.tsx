import { useEffect, useState } from 'react'
import Loader from '../common/Loader'
import ErrorState from '../common/ErrorState'
import styles from './ResultsSection.module.css'

interface User {
  id: number
  name: string
}

const USERS_URL = 'https://jsonplaceholder.typicode.com/users'
const CONCERNS = ['Gaps', 'Crooked Teeth', 'Open Bite', 'Protruding Teeth']

// "Results You'll Love" — a row of before/after case cards.

export default function ResultsSection() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [reload, setReload] = useState(0)

  useEffect(() => {
    let ignore = false

    async function loadCases() {
      try {
        setLoading(true)
        setError(null)
        const response = await fetch(USERS_URL)
        if (!response.ok) throw new Error(`Request failed (${response.status})`)
        const data: User[] = await response.json()
        if (!ignore) setUsers(data.slice(0, CONCERNS.length))
      } catch {
        if (!ignore) setError('Could not load results. Please try again.')
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    loadCases()
    return () => {
      ignore = true
    }
  }, [reload])

  return (
    <section className={`section ${styles.section}`} aria-labelledby="results-title">
      <div className="section-inner">
        <h2 id="results-title" className="section-title">
          Results You&rsquo;ll Love
        </h2>

        {loading && <Loader label="Loading results…" />}
        {error && (
          <ErrorState message={error} onRetry={() => setReload((n) => n + 1)} />
        )}

        {!loading && !error && (
          <ul className={styles.grid}>
            {users.map((user, index) => (
              <li key={user.id} className={styles.card}>
                <div className={styles.images}>
                  <img
                    src={`https://i.pravatar.cc/240?img=${user.id}`}
                    alt={`Before treatment — ${CONCERNS[index]}`}
                    loading="lazy"
                  />
                  <img
                    src={`https://i.pravatar.cc/240?img=${user.id + 10}`}
                    alt={`After treatment — ${CONCERNS[index]}`}
                    loading="lazy"
                  />
                </div>

                <div className={styles.labels}>
                  <span>Before</span>
                  <span>After</span>
                </div>

                <dl className={styles.specs}>
                  <div className={styles.specRow}>
                    <dt>Concern</dt>
                    <dd>{CONCERNS[index]}</dd>
                  </div>
                  <div className={styles.specRow}>
                    <dt>Treatment Duration</dt>
                    <dd>8 months</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
