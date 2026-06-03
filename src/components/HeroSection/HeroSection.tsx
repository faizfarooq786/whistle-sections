import { useState } from 'react'
import type { FormEvent } from 'react'
import styles from './HeroSection.module.css'

/**
 * Hero section — top of the Whistle landing page.
 *
 * Recreates the navbar, the offer banner, the headline + hero image, and the
 * "Book a Free Scan" lead form. The form is interactive: a Yes/No toggle and
 * controlled inputs, with a small confirmation message on submit.
 */
export default function HeroSection() {
  const [hasConcern, setHasConcern] = useState<'yes' | 'no' | null>(null)
  const [fullName, setFullName] = useState('')
  const [mobile, setMobile] = useState('')
  const [consent, setConsent] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const canSubmit = fullName.trim() !== '' && mobile.trim() !== '' && consent

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!canSubmit) return
    setSubmitted(true)
  }

  return (
    <header className={styles.wrapper}>
      {/* Navbar */}
      <nav className={styles.navbar}>
        <span className={styles.logo}>
          whistle<small>AND SMILE</small>
        </span>
        <button type="button" className={styles.callBtn} aria-label="Call us">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.6a1 1 0 0 1-.25 1L6.6 10.8Z"
              fill="currentColor"
            />
          </svg>
        </button>
      </nav>

      {/* Offer banner */}
      <div className={styles.banner}>
        Starting at <s>Rs 69,999</s> <strong>Rs 47,999</strong>. Hurry! Offer ends
        soon.
      </div>

      {/* Hero */}
      <div className={styles.hero}>
        <div className={styles.heroText}>
          <h1 className={styles.heading}>Invisible Aligners for a dream smile</h1>
          <p className={styles.subheading}>
            Book a Scan and avail a free
            <br />
            Orthodontist Consult <span className={styles.accent}>worth ₹1500</span>
          </p>
        </div>
        <div className={styles.heroImageWrap}>
          <img
            className={styles.heroImage}
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=520&q=80"
            alt="A person with a confident smile"
            loading="lazy"
          />
        </div>
      </div>

      {/* Lead form */}
      <div className={styles.formArea}>
        <h2 className={styles.formTitle}>Do you have Teeth Gaps or Crooked Teeth?</h2>

        <div className={styles.choices} role="radiogroup" aria-label="Do you have teeth gaps or crooked teeth?">
          <label className={styles.choice}>
            <input
              type="radio"
              name="concern"
              checked={hasConcern === 'yes'}
              onChange={() => setHasConcern('yes')}
            />
            Yes
          </label>
          <label className={styles.choice}>
            <input
              type="radio"
              name="concern"
              checked={hasConcern === 'no'}
              onChange={() => setHasConcern('no')}
            />
            No
          </label>
        </div>

        {submitted ? (
          <p className={styles.success} role="status">
            Thanks{fullName ? `, ${fullName.split(' ')[0]}` : ''}! Our team will
            call you shortly to book your free scan. 🦷
          </p>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>Full Name*</span>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your name"
              />
            </label>

            <label className={styles.field}>
              <span className={styles.fieldLabel}>Mobile number*</span>
              <div className={styles.phoneInput}>
                <span className={styles.prefix}>+91</span>
                <input
                  type="tel"
                  value={mobile}
                  onChange={(e) =>
                    setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))
                  }
                  placeholder="10-digit number"
                />
              </div>
            </label>

            <button type="submit" className={styles.submit} disabled={!canSubmit}>
              Book a Free Scan
            </button>

            <label className={styles.consent}>
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
              />
              <span>
                I hereby consent to receive calls / messages from Whistle and its
                partners and override DND settings.
              </span>
            </label>
          </form>
        )}
      </div>
    </header>
  )
}
