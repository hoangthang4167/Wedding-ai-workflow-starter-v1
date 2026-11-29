import { useId, useState } from 'react'
import type { InvitationData } from '../../types/invitation'
import heroFallback from '../../assets/hero.png'
import styles from './HeroSection.module.css'

interface HeroSectionProps {
  /** Complete invitation data contract passed from the page container. */
  invitation: InvitationData
}

/**
 * Formats an ISO 8601 date string (e.g. "2025-12-20") into a
 * human-readable, locale-aware label without timezone drift.
 * Falls back to the raw value when the input cannot be parsed.
 */
function formatWeddingDate(isoDate: string): string {
  const normalized = isoDate.includes('T') ? isoDate : `${isoDate}T00:00:00`
  const date = new Date(normalized)
  if (Number.isNaN(date.getTime())) {
    return isoDate
  }
  return new Intl.DateTimeFormat('vi-VN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export function HeroSection({ invitation }: HeroSectionProps) {
  const { couple, weddingDate, invitationMessage, heroImageUrl } = invitation
  const headingId = useId()
  const [imageFailed, setImageFailed] = useState(false)

  const firstName = couple.person1.name
  const secondName = couple.person2.name
  const imageAlt = `${firstName} và ${secondName}`

  // Prefer the invitation-supplied image; otherwise use the bundled asset.
  const resolvedImageSrc = heroImageUrl ?? heroFallback

  return (
    <section className={styles.hero} aria-labelledby={headingId}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>Thiệp Mời Cưới</p>
        <h1 id={headingId} className={styles.names}>
          <span className={styles.name}>{firstName}</span>
          <span className={styles.ampersand} aria-hidden="true">
            &amp;
          </span>
          <span className={styles.name}>{secondName}</span>
        </h1>
        <p className={styles.date}>
          <time dateTime={weddingDate}>{formatWeddingDate(weddingDate)}</time>
        </p>
        <p className={styles.message}>{invitationMessage}</p>
      </div>

      <figure className={styles.figure}>
        {imageFailed ? (
          <div className={styles.placeholder} role="img" aria-label={imageAlt}>
            <span className={styles.ornament} aria-hidden="true" />
          </div>
        ) : (
          <img
            className={styles.image}
            src={resolvedImageSrc}
            alt={imageAlt}
            onError={() => setImageFailed(true)}
          />
        )}
      </figure>
    </section>
  )
}

export default HeroSection