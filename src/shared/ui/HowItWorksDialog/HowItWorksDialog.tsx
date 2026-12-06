import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, Image, LayoutDashboard, ShoppingBag, X } from 'lucide-react'
import { HOME_COPY } from '../../config/home-copy'
import { Button } from '../Button/Button'
import styles from './HowItWorksDialog.module.css'

interface HowItWorksDialogProps {
  readonly open: boolean
  readonly onClose: () => void
  readonly onChoose: () => void
}

export function HowItWorksDialog({
  open,
  onClose,
  onChoose,
}: HowItWorksDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const completionTimerRef = useRef<number | undefined>(undefined)
  const closingRef = useRef(false)
  const [isClosing, setIsClosing] = useState(false)

  const completeClose = useCallback(
    (chooseDestination: boolean) => {
      if (completionTimerRef.current !== undefined) {
        window.clearTimeout(completionTimerRef.current)
      }
      closingRef.current = false
      setIsClosing(false)
      dialogRef.current?.close()
      if (chooseDestination) {
        onChoose()
      } else {
        onClose()
      }
    },
    [onClose, onChoose],
  )

  const requestClose = useCallback(
    (chooseDestination: boolean) => {
      if (closingRef.current) {
        return
      }

      const dialog = dialogRef.current
      if (!dialog?.open) {
        if (chooseDestination) {
          onChoose()
        } else {
          onClose()
        }
        return
      }

      closingRef.current = true
      const reducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (reducedMotion) {
        completeClose(chooseDestination)
        return
      }

      setIsClosing(true)
      completionTimerRef.current = window.setTimeout(
        () => completeClose(chooseDestination),
        180,
      )
    },
    [completeClose, onClose, onChoose],
  )

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) {
      return
    }

    if (open && !dialog.open) {
      dialog.showModal()
      closeRef.current?.focus()
    } else if (!open && dialog.open) {
      requestClose(false)
    }
  }, [open, requestClose])

  useEffect(
    () => () => {
      if (completionTimerRef.current !== undefined) {
        window.clearTimeout(completionTimerRef.current)
      }
    },
    [],
  )

  return (
    <dialog
      ref={dialogRef}
      className={`${styles.dialog} ${isClosing ? styles.closing : ''}`}
      aria-labelledby="how-it-works-dialog-heading"
      onCancel={(event) => {
        event.preventDefault()
        requestClose(false)
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          requestClose(false)
        }
      }}
    >
      <div className={styles.panel} dir="rtl">
        <button
          ref={closeRef}
          type="button"
          className={styles.closeButton}
          aria-label="סגירת חלון"
          onClick={() => requestClose(false)}
        >
          <X aria-hidden="true" strokeWidth={1.5} />
        </button>

        <h2 id="how-it-works-dialog-heading" className={styles.heading}>
          {HOME_COPY.howHeading}
        </h2>

        <div className={styles.steps}>
          <article className={styles.step}>
            <div className={styles.iconSurface}>
              <Image aria-hidden="true" strokeWidth={1.5} />
            </div>
            <span className={styles.stepNumber} dir="ltr">
              01
            </span>
            <h3 className={styles.stepTitle}>{HOME_COPY.stepOneTitle}</h3>
            <p className={styles.stepDescription}>
              {HOME_COPY.stepOneDescription}
            </p>
          </article>
          <article className={styles.step}>
            <div className={styles.iconSurface}>
              <LayoutDashboard aria-hidden="true" strokeWidth={1.5} />
            </div>
            <span className={styles.stepNumber} dir="ltr">
              02
            </span>
            <h3 className={styles.stepTitle}>{HOME_COPY.stepTwoTitle}</h3>
            <p className={styles.stepDescription}>
              {HOME_COPY.stepTwoDescription}
            </p>
          </article>
          <article className={styles.step}>
            <div className={styles.iconSurface}>
              <ShoppingBag aria-hidden="true" strokeWidth={1.5} />
            </div>
            <span className={styles.stepNumber} dir="ltr">
              03
            </span>
            <h3 className={styles.stepTitle}>{HOME_COPY.stepThreeTitle}</h3>
            <p className={styles.stepDescription}>
              {HOME_COPY.stepThreeDescription}
            </p>
          </article>
        </div>

        <Button
          className={styles.chooseAction}
          onClick={() => requestClose(true)}
        >
          <ArrowLeft aria-hidden="true" strokeWidth={1.5} />
          {HOME_COPY.chooseAction}
        </Button>
      </div>
    </dialog>
  )
}
