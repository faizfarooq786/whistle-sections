import { useEffect, useState } from 'react'
import Loader from '../common/Loader'
import ErrorState from '../common/ErrorState'
import styles from './HappySmilers.module.css'

interface User {
  id: number
  name: string
  address: { city: string }
}

const USERS_URL = 'https://jsonplaceholder.typicode.com/users'

export default function HappySmilers() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [reload, setReload] = useState(0)

  useEffect(() => {
    let ignore = false

    async function loadUsers() {
      try {
        setLoading(true)
        setError(null)
        const response = await fetch(USERS_URL)
        if (!response.ok) throw new Error(`Request failed (${response.status})`)
        const data: User[] = await response.json()
        if (!ignore) setUsers(data.slice(0, 5))
      } catch {
        if (!ignore) setError('Could not load happy smilers. Please try again.')
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    loadUsers()
    return () => {
      ignore = true
    }
  }, [reload])

  return (
    <section
      className={`section ${styles.section}`}
      aria-labelledby="smilers-title"
    >
      <div className="section-inner">
        <h2 id="smilers-title" className="section-title">
          Happy Smilers!
        </h2>

        {loading && <Loader label="Loading happy smilers…" />}
        {error && (
          <ErrorState message={error} onRetry={() => setReload((n) => n + 1)} />
        )}

        {!loading && !error && (
          <ul className={styles.row}>
            {users.map((user) => (
              <li key={user.id} className={styles.card} tabIndex={0}>
                <span className={styles.logo}>
                  whistle<small>AND SMILE</small>
                </span>

                <div className={styles.photoWrap}>
                  <span className={`${styles.quote} ${styles.quoteOpen}`} aria-hidden="true">
                    &ldquo;
                  </span>
                  <img
                    className={styles.photo}
                    src={`https://i.pravatar.cc/440?img=${user.id}`}
                    alt={`${user.name}, a happy Whistle customer`}
                    loading="lazy"
                  />
                  <span className={`${styles.quote} ${styles.quoteClose}`} aria-hidden="true">
                    &rdquo;
                  </span>
                </div>

                <div className={styles.caption}>
                  <p className={styles.brand}>
                    HAPPY-MONIALS
                    <span>BY WHISTLE</span>
                  </p>
                  <p className={styles.name}>
                    {user.name} · {user.address.city}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
