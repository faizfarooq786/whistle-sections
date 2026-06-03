import { useEffect, useState } from 'react'
import Loader from '../common/Loader'
import ErrorState from '../common/ErrorState'
import styles from './FaqSection.module.css'

interface Faq {
  id: number
  question: string
  answer: string
}

const FAQS_URL = '/data/faqs.json'

export default function FaqSection() {
  const [faqs, setFaqs] = useState<Faq[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [reload, setReload] = useState(0)
  const [openId, setOpenId] = useState<number | null>(null)

  useEffect(() => {
    let ignore = false

    async function loadFaqs() {
      try {
        setLoading(true)
        setError(null)
        const response = await fetch(FAQS_URL)
        if (!response.ok) throw new Error(`Request failed (${response.status})`)
        const data: Faq[] = await response.json()
        if (!ignore) setFaqs(data)
      } catch {
        if (!ignore) setError('Could not load questions. Please try again.')
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    loadFaqs()
    return () => {
      ignore = true
    }
  }, [reload])

  const toggle = (id: number) =>
    setOpenId((current) => (current === id ? null : id))

  return (
    <section className={`section ${styles.section}`} aria-labelledby="faq-title">
      <div className="section-inner">
        <h2 id="faq-title" className={`section-title ${styles.title}`}>
          <span className={styles.accent}>Got Questions?</span> We&rsquo;ve got
          answers
        </h2>

        {loading && <Loader label="Loading questions…" />}
        {error && (
          <ErrorState message={error} onRetry={() => setReload((n) => n + 1)} />
        )}

        {!loading && !error && (
          <ul className={styles.list}>
            {faqs.map((faq) => {
              const isOpen = openId === faq.id
              return (
                <li key={faq.id} className={styles.item}>
                  <button
                    type="button"
                    className={styles.question}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    onClick={() => toggle(faq.id)}
                  >
                    <span>{faq.question}</span>
                    <span
                      className={`${styles.icon} ${isOpen ? styles.iconOpen : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id={`faq-answer-${faq.id}`}
                    role="region"
                    className={`${styles.answer} ${isOpen ? styles.answerOpen : ''}`}
                  >
                    <p>{faq.answer}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}
