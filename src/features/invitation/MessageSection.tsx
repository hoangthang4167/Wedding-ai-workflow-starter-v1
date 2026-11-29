import { useId } from 'react'
import type { InvitationData } from '../../types/invitation'
import styles from './MessageSection.module.css'

interface MessageSectionProps {
  /** Complete invitation data contract passed from the page container. */
  invitation: InvitationData
}

export function MessageSection({ invitation }: MessageSectionProps) {
  const { couple, invitationMessage } = invitation
  const headingId = useId()

  const story = couple.story?.trim()

  return (
    <section className={styles.message} aria-labelledby={headingId}>
      <div className={styles.inner}>
        <h2 id={headingId} className={styles.heading}>
          Lời Mời
        </h2>
        <p className={styles.body}>{invitationMessage}</p>
        {story ? <p className={styles.story}>{story}</p> : null}
      </div>
    </section>
  )
}

export default MessageSection