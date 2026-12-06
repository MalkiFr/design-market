import { useState, type RefObject } from 'react'
import { Check, Copy, X } from 'lucide-react'
import type { DesignResult } from '../../features/design-result'
import type { Pin } from '../../features/pins'
import { ImagePlaceholder } from '../../shared/ui/ImagePlaceholder'
import { DesignCollage } from './DesignCollage'
import styles from './DesignWorkspacePage.module.css'

interface ConversationSectionProps {
  readonly confirmed: boolean
  readonly onConfirm: () => void
  readonly onDecline: () => void
  readonly pin: Pin
  readonly analysisStatus:
    'idle' | 'loading' | 'success' | 'error' | 'awaiting-auth'
  readonly result?: DesignResult | undefined
  readonly resultRef: RefObject<HTMLDivElement | null>
  readonly onRetry: () => void
  readonly sectionRef: RefObject<HTMLElement | null>
}

export function ConversationSection({
  pin,
  confirmed,
  onConfirm,
  onDecline,
  sectionRef,
  analysisStatus,
  onRetry,
  result,
  resultRef,
}: ConversationSectionProps) {
  const [copyFeedback, setCopyFeedback] = useState<{
    result: DesignResult
    hex: string
    ok: boolean
  }>()
  const feedback = copyFeedback?.result === result ? copyFeedback : undefined

  const copyColor = async (hex: string) => {
    if (!result) return
    try {
      await navigator.clipboard.writeText(hex)
      setCopyFeedback({ result, hex, ok: true })
    } catch {
      setCopyFeedback({ result, hex, ok: false })
    }
  }

  return (
    <section
      ref={sectionRef}
      className={styles.conversation}
      aria-label="השראה שנבחרה"
    >
      <div className={styles.dialogue}>
        <article className={styles.userMessage}>
          <div
            className={styles.messageImage}
            style={{
              aspectRatio: `${pin.image.width} / ${pin.image.height}`,
            }}
          >
            <ImagePlaceholder
              image={pin.image}
              loading="eager"
              fill
              className={styles.conversationImage}
            />
          </div>
          <p className={styles.messageText}>כזה עיצוב אני רוצה</p>
        </article>
        <div className={styles.chatAssistant}>
          <span className={styles.chatAvatar} dir="ltr" aria-hidden="true">
            d.
          </span>
          <div className={styles.chatBubbleGroup}>
            <p className={styles.chatQuestion}>לחפש לך פריטים לעיצוב הזה?</p>
            {!confirmed && (
              <div className={styles.quickReplies}>
                <button
                  type="button"
                  className={styles.quickYes}
                  onClick={onConfirm}
                  aria-label="כן, חיפוש פריטים"
                  title="כן, קדימה"
                >
                  <span className={styles.replyIcon}>
                    <Check size={20} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                </button>
                <button
                  type="button"
                  className={styles.quickNo}
                  onClick={onDecline}
                  aria-label="לא, חזרה לגלריה"
                  title="לא עכשיו"
                >
                  <span className={styles.replyIcon}>
                    <X size={20} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
        {confirmed && (
          <p className={styles.chatReply}>
            <Check size={18} strokeWidth={1.5} aria-hidden="true" />
            כן, קדימה!
          </p>
        )}
        {confirmed &&
          (analysisStatus === 'loading' ||
            analysisStatus === 'idle' ||
            analysisStatus === 'awaiting-auth') && (
            <div className={styles.chatAssistant} role="status">
              <span className={styles.chatAvatar} dir="ltr" aria-hidden="true">
                d.
              </span>
              <div className={styles.chatBubble}>
                {analysisStatus === 'awaiting-auth'
                  ? 'התחברו כדי להתחיל בהתאמה.'
                  : 'מחפש לך פריטים מתאימים...'}
                {analysisStatus !== 'awaiting-auth' && (
                  <span className={styles.typingDots} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                )}
              </div>
            </div>
          )}
      </div>
      {confirmed &&
        (analysisStatus === 'success' || analysisStatus === 'error') && (
          <div className={styles.assistantMessage}>
            <div>
              {analysisStatus === 'success' && result && (
                <div ref={resultRef} className={styles.resultContent}>
                  <h2 className={styles.resultHeading}>הנה מה שמצאתי בשבילך</h2>
                  <DesignCollage result={result} />
                  <section
                    className={styles.paletteSection}
                    aria-label="פלטת הצבעים"
                  >
                    <h3>פלטת הצבעים</h3>
                    <p>הגוונים שמרכיבים את העיצוב שבחרת.</p>
                    <div
                      className={styles.previewPalette}
                      style={{
                        gridTemplateColumns: `repeat(${Math.max(1, result.palette.length)}, minmax(0, 1fr))`,
                      }}
                    >
                      {result.palette.map((color, index) => (
                        <button
                          key={`${color.hex}-${index}`}
                          type="button"
                          className={styles.paletteColor}
                          onClick={() => void copyColor(color.hex)}
                          aria-label={`העתקת קוד הצבע ${color.hex}`}
                        >
                          <span
                            className={styles.paletteSwatch}
                            style={{ backgroundColor: color.hex }}
                          >
                            {feedback?.ok && feedback.hex === color.hex && (
                              <span className={styles.paletteCheck}>
                                <Check
                                  size={16}
                                  strokeWidth={1.5}
                                  aria-hidden="true"
                                />
                              </span>
                            )}
                          </span>
                          <small dir="ltr">{color.hex}</small>
                        </button>
                      ))}
                    </div>
                    <p className={styles.paletteHint} role="status">
                      {feedback?.ok ? (
                        <Check size={14} aria-hidden="true" />
                      ) : (
                        <Copy size={14} aria-hidden="true" />
                      )}
                      {feedback
                        ? feedback.ok
                          ? `קוד הצבע ${feedback.hex} הועתק`
                          : 'לא ניתן להעתיק. אפשר להעתיק את הקוד ידנית.'
                        : 'לחיצה על צבע להעתקת הקוד'}
                    </p>
                  </section>
                  <p className={styles.analysisDescription}>
                    נתוני הדגמה · הגוונים להמחשה בלבד
                  </p>
                </div>
              )}
              {analysisStatus === 'error' && <p>לא הצלחתי להשלים את ההתאמה.</p>}
            </div>
            {analysisStatus === 'error' && (
              <button
                type="button"
                className={styles.retryAction}
                onClick={onRetry}
              >
                לנסות שוב
              </button>
            )}
          </div>
        )}
    </section>
  )
}
