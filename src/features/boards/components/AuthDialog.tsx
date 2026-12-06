import { useEffect, useRef, useState } from 'react'
import { Square, SquareCheck, X } from 'lucide-react'
import type { AuthService } from '../../auth'
import styles from './AuthDialog.module.css'

interface AuthDialogProps {
  readonly service: AuthService
  readonly onClose: () => void
  readonly onSuccess: () => void
}

type Mode = 'login' | 'register' | 'reset'

export function AuthDialog({ service, onClose, onSuccess }: AuthDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const request = useRef<AbortController | null>(null)
  const [mode, setMode] = useState<Mode>('login')
  const [consent, setConsent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(false)
  const [resetSent, setResetSent] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    const previous = document.activeElement
    dialog?.showModal()
    return () => {
      request.current?.abort()
      request.current = null
      dialog?.close()
      if (previous instanceof HTMLElement && previous.isConnected) {
        previous.focus({ preventScroll: true })
      }
    }
  }, [])

  const changeMode = (next: Mode) => {
    setMode(next)
    setError(false)
    setResetSent(false)
  }

  const authenticate = async () => {
    if (request.current) return
    const controller = new AbortController()
    request.current = controller
    setBusy(true)
    setError(false)
    try {
      await service.authenticateDemo(controller.signal)
      if (!controller.signal.aborted) onSuccess()
    } catch {
      if (!controller.signal.aborted) setError(true)
    } finally {
      if (!controller.signal.aborted) {
        request.current = null
        setBusy(false)
      }
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="auth-heading"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className={styles.panel} dir="rtl">
        <header className={styles.header}>
          <span className={styles.brand} dir="ltr">
            design market<span>.</span>
          </span>
          <button
            type="button"
            className={styles.close}
            aria-label="סגירת חלון"
            onClick={onClose}
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </header>
        <div className={styles.intro}>
          <h2 id="auth-heading">
            {mode === 'login'
              ? 'ברוכים הבאים'
              : mode === 'register'
                ? 'יצירת חשבון'
                : 'איפוס סיסמה'}
          </h2>
          <p>
            {mode === 'login'
              ? 'התחברו כדי להמשיך לעיצוב שבחרתם.'
              : mode === 'register'
                ? 'הצטרפו והתחילו לעצב.'
                : 'הזינו את כתובת האימייל של החשבון.'}
          </p>
        </div>
        {mode !== 'reset' && (
          <>
            <button
              type="button"
              className={styles.google}
              disabled={busy}
              onClick={() => void authenticate()}
            >
              <svg
                viewBox="0 0 48 48"
                width="20"
                height="20"
                aria-hidden="true"
              >
                <path
                  fill="#4285F4"
                  d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.1v5.1h6.6c3.9-3.6 6.1-8.8 6.1-14.9z"
                />
                <path
                  fill="#34A853"
                  d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.2 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44z"
                />
                <path
                  fill="#FBBC05"
                  d="M12.6 27.6a12 12 0 0 1 0-7.2v-5.3H5.8a20 20 0 0 0 0 17.8z"
                />
                <path
                  fill="#EA4335"
                  d="M24 12c3 0 5.7 1 7.8 3.1l5.8-5.8A19.3 19.3 0 0 0 24 4 20 20 0 0 0 5.8 15.1l6.8 5.3C14.2 15.6 18.7 12 24 12z"
                />
              </svg>
              המשך עם Google
            </button>
            <div className={styles.separator}>או</div>
          </>
        )}
        <form
          className={styles.form}
          onSubmit={(event) => {
            event.preventDefault()
            if (mode === 'reset') setResetSent(true)
            else void authenticate()
          }}
        >
          <label className={styles.field}>
            כתובת אימייל
            <input
              type="email"
              dir="ltr"
              value="demo@example.com"
              readOnly
              autoComplete="off"
            />
          </label>
          {mode !== 'reset' && (
            <label className={styles.field}>
              סיסמה
              <input type="text" value="••••••••" readOnly autoComplete="off" />
            </label>
          )}
          {mode === 'login' && (
            <button
              type="button"
              className={styles.textButton}
              disabled={busy}
              onClick={() => changeMode('reset')}
            >
              שכחת סיסמה?
            </button>
          )}
          <button
            className={styles.primary}
            type="submit"
            disabled={busy || (mode === 'reset' && resetSent)}
          >
            {busy
              ? 'מתחבר...'
              : mode === 'login'
                ? 'התחברות'
                : mode === 'register'
                  ? 'יצירת חשבון'
                  : 'שליחת קישור לאיפוס'}
          </button>
        </form>
        {resetSent && (
          <p role="status" className={styles.notice}>
            הפעולה הושלמה בהדגמה. לא נשלח אימייל.
          </p>
        )}
        {error && (
          <p role="alert" className={styles.error}>
            לא ניתן להתחבר כרגע. אפשר לנסות שוב.
          </p>
        )}
        <div className={styles.switchMode}>
          {mode === 'login' && 'אין לך חשבון? '}
          <button
            type="button"
            className={styles.textButton}
            disabled={busy}
            onClick={() => changeMode(mode === 'login' ? 'register' : 'login')}
          >
            {mode === 'login' ? 'הרשמה' : 'חזרה להתחברות'}
          </button>
        </div>
        {mode !== 'reset' && (
          <label className={styles.consent}>
            <input
              type="checkbox"
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
              disabled={busy}
            />
            <span className={styles.consentIcon} aria-hidden="true">
              {consent ? (
                <SquareCheck size={22} strokeWidth={1.5} />
              ) : (
                <Square size={22} strokeWidth={1.5} />
              )}
            </span>
            <span className={styles.consentCopy}>
              <span>אשמח לקבל מ-Design Market עדכונים בדוא״ל.</span>
              {/* <span className={styles.consentHint}>ניתן להסיר את ההרשמה בכל עת.</span> */}
            </span>
          </label>
        )}
        <p className={styles.notice}>מצב הדגמה · ללא התחברות אמיתית</p>
      </div>
    </dialog>
  )
}
