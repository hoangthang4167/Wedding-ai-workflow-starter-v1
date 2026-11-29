import { useId, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type {
  AttendanceStatus,
  InvitationData,
  MealPreference,
  RsvpSubmission,
} from '../../types/invitation'
import styles from './RsvpSection.module.css'

interface RsvpSectionProps {
  /** Complete invitation data contract passed from the page container. */
  invitation: InvitationData
}

interface RsvpFormState {
  guestName: string
  email: string
  attendanceStatus: AttendanceStatus
  guestCount: string
  mealPreference: MealPreference | ''
  dietaryNotes: string
  message: string
}

const ATTENDANCE_OPTIONS: ReadonlyArray<{
  value: AttendanceStatus
  label: string
}> = [
  { value: 'attending', label: 'Tham dự' },
  { value: 'not-attending', label: 'Không tham dự' },
  { value: 'maybe', label: 'Có thể' },
]

const MEAL_OPTIONS: ReadonlyArray<{ value: MealPreference; label: string }> = [
  { value: 'standard', label: 'Tiêu chuẩn' },
  { value: 'vegetarian', label: 'Ăn chay' },
  { value: 'vegan', label: 'Thuần chay' },
  { value: 'gluten-free', label: 'Không gluten' },
  { value: 'other', label: 'Khác' },
]

function isMealPreference(value: string): value is MealPreference {
  return (
    value === 'standard' ||
    value === 'vegetarian' ||
    value === 'vegan' ||
    value === 'gluten-free' ||
    value === 'other'
  )
}

const INITIAL_FORM: RsvpFormState = {
  guestName: '',
  email: '',
  attendanceStatus: 'attending',
  guestCount: '1',
  mealPreference: '',
  dietaryNotes: '',
  message: '',
}

export function RsvpSection({ invitation }: RsvpSectionProps) {
  const { rsvpEnabled, rsvpDeadline } = invitation
  const headingId = useId()
  const baseId = useId()
  const [form, setForm] = useState<RsvpFormState>(INITIAL_FORM)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const guestNameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)

  const fieldId = (name: string) => `${baseId}-${name}`

  const clearCustomValidity = () => {
    guestNameRef.current?.setCustomValidity('')
    emailRef.current?.setCustomValidity('')
  }

  const updateField = <K extends keyof RsvpFormState>(
    name: K,
    value: RsvpFormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [name]: value }))
    setIsSubmitted(false)
    clearCustomValidity()
  }

  const handleMealChange = (value: string) => {
    updateField('mealPreference', isMealPreference(value) ? value : '')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!rsvpEnabled) return

    const guestName = form.guestName.trim()
    const email = form.email.trim()

    if (guestName === '') {
      guestNameRef.current?.setCustomValidity('Vui lòng nhập họ và tên.')
      guestNameRef.current?.reportValidity()
      return
    }
    if (email === '') {
      emailRef.current?.setCustomValidity('Vui lòng nhập email.')
      emailRef.current?.reportValidity()
      return
    }

    const guestCount = Number(form.guestCount)
    if (!Number.isSafeInteger(guestCount) || guestCount < 1) {
      return
    }

    const submission: RsvpSubmission = {
      guestName,
      email,
      attendanceStatus: form.attendanceStatus,
      guestCount,
    }

    if (form.mealPreference !== '') {
      submission.mealPreference = form.mealPreference
    }
    if (form.dietaryNotes.trim() !== '') {
      submission.dietaryNotes = form.dietaryNotes.trim()
    }
    if (form.message.trim() !== '') {
      submission.message = form.message.trim()
    }

    // Local mock only: the typed submission is intentionally discarded.
    // Do not log, persist, or transmit it.
    void submission
    setIsSubmitted(true)
  }

  const deadline = rsvpDeadline?.trim()

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div className={styles.inner}>
        <h2 id={headingId} className={styles.heading}>
          Xác Nhận Tham Dự
        </h2>

        {deadline ? (
          <p className={styles.deadline}>
            Hạn phản hồi: <time dateTime={rsvpDeadline}>{deadline}</time>
          </p>
        ) : null}

        {!rsvpEnabled ? (
          <p className={styles.note}>
            Phần xác nhận tham dự chưa được mở. Đây là bản demo.
          </p>
        ) : null}

        <form className={styles.form} onSubmit={handleSubmit}>
          <fieldset className={styles.fieldset} disabled={!rsvpEnabled}>
            <legend className={styles.legend}>Thông tin của bạn</legend>

            <div className={styles.field}>
              <label className={styles.label} htmlFor={fieldId('guestName')}>
                Họ và tên
              </label>
              <input
                ref={guestNameRef}
                id={fieldId('guestName')}
                className={styles.control}
                type="text"
                name="guestName"
                autoComplete="name"
                required
                value={form.guestName}
                onChange={(e) => updateField('guestName', e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor={fieldId('email')}>
                Email
              </label>
              <input
                ref={emailRef}
                id={fieldId('email')}
                className={styles.control}
                type="email"
                name="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
              />
            </div>

            <fieldset className={styles.fieldset}>
              <legend className={styles.legend}>Bạn có tham dự không?</legend>
              <div className={styles.radioGroup}>
                {ATTENDANCE_OPTIONS.map((option) => (
                  <label
                    key={option.value}
                    className={styles.radioLabel}
                    htmlFor={fieldId(`attendance-${option.value}`)}
                  >
                    <input
                      id={fieldId(`attendance-${option.value}`)}
                      className={styles.radio}
                      type="radio"
                      name="attendanceStatus"
                      value={option.value}
                      required
                      checked={form.attendanceStatus === option.value}
                      onChange={() =>
                        updateField('attendanceStatus', option.value)
                      }
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className={styles.field}>
              <label className={styles.label} htmlFor={fieldId('guestCount')}>
                Số lượng khách
              </label>
              <input
                id={fieldId('guestCount')}
                className={styles.control}
                type="number"
                name="guestCount"
                min={1}
                step={1}
                required
                value={form.guestCount}
                onChange={(e) => updateField('guestCount', e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor={fieldId('mealPreference')}>
                Món ăn ưa thích
              </label>
              <select
                id={fieldId('mealPreference')}
                className={styles.control}
                name="mealPreference"
                value={form.mealPreference}
                onChange={(e) => handleMealChange(e.target.value)}
              >
                <option value="">—</option>
                {MEAL_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor={fieldId('dietaryNotes')}>
                Ghi chú ăn uống
              </label>
              <textarea
                id={fieldId('dietaryNotes')}
                className={styles.control}
                name="dietaryNotes"
                rows={3}
                value={form.dietaryNotes}
                onChange={(e) => updateField('dietaryNotes', e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor={fieldId('message')}>
                Lời nhắn
              </label>
              <textarea
                id={fieldId('message')}
                className={styles.control}
                name="message"
                rows={3}
                value={form.message}
                onChange={(e) => updateField('message', e.target.value)}
              />
            </div>

            <button
              className={styles.submit}
              type="submit"
              disabled={!rsvpEnabled}
            >
              Gửi xác nhận
            </button>
          </fieldset>
        </form>

        <div
          className={styles.success}
          role="status"
          aria-live="polite"
          hidden={!isSubmitted}
        >
          {isSubmitted ? (
            <p>
              Cảm ơn! Đây là bản demo — thông tin của bạn không được lưu lại.
            </p>
          ) : null}
        </div>
      </div>
    </section>
  )
}

export default RsvpSection