import { useMemo, useState } from 'react'
import { phrases } from '../data/phrases'
import { English } from '../components/English'
import { FeedbackBanner } from '../components/FeedbackBanner'
import { PrimaryButton } from '../components/PrimaryButton'
import { SessionShell } from '../components/SessionShell'
import { useApp } from '../context/AppContext'
import { listenOnce, recognitionAvailable, similarEnough, speakEnglish, type SpeakRate } from '../lib/speech'

export function ShadowingLab() {
  const { setOverlay, completeSession } = useApp()
  const deck = useMemo(() => phrases, [])
  const [index, setIndex] = useState(0)
  const [rate, setRate] = useState<SpeakRate>(1)
  const [status, setStatus] = useState('')
  const [heard, setHeard] = useState('')
  const [fallback, setFallback] = useState(!recognitionAvailable())
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null)
  const phrase = deck[index]
  const done = index >= deck.length

  const play = () => {
    void speakEnglish(phrase.en, rate)
  }

  const practiceMic = async () => {
    setStatus('מאזינים...')
    setFeedback(null)
    const result = await listenOnce()
    if (!result.ok) {
      setFallback(true)
      setStatus('המיקרופון או זיהוי הדיבור לא זמינים. אפשר להאזין ולדרג ידנית.')
      return
    }
    setHeard(result.transcript)
    const ok = similarEnough(phrase.en, result.transcript)
    setFeedback({
      ok,
      text: ok ? 'נשמע קרוב למשפט המקורי. אפשר לעבור הלאה.' : 'כדאי להאזין שוב ולחזור על המשפט לאט יותר.',
    })
    setStatus('')
  }

  if (done) {
    return (
      <SessionShell title="מעבדת הגייה" minutes={4} progress={1} onClose={() => setOverlay(null)}>
        <div className="card p-5 text-center">
          <p className="text-lg font-semibold">סיימתם את סבב ההגייה</p>
          <div className="mt-4">
            <PrimaryButton
              onClick={() => {
                completeSession(4)
                setOverlay(null)
              }}
            >
              חזרה
            </PrimaryButton>
          </div>
        </div>
      </SessionShell>
    )
  }

  return (
    <SessionShell title="מעבדת הגייה" minutes={4} progress={index / deck.length} onClose={() => setOverlay(null)}>
      <div className="card p-4">
        <English block className="text-xl font-semibold">
          {phrase.en}
        </English>
        <English block className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>
          {phrase.ipa}
        </English>
        <p className="mt-2 text-sm">{phrase.he}</p>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {([0.75, 1, 1.25] as SpeakRate[]).map((value) => (
          <button
            key={value}
            type="button"
            className="tap rounded-xl py-2 text-sm"
            style={{ background: rate === value ? 'var(--everyday-dim)' : 'var(--bg-soft)' }}
            onClick={() => setRate(value)}
          >
            <English>{value.toFixed(2)}x</English>
          </button>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <PrimaryButton tone="neutral" onClick={play}>
          השמע
        </PrimaryButton>
        <PrimaryButton tone="neutral" onClick={() => setFallback((value) => !value)}>
          {fallback ? 'נסו מיקרופון' : 'דירוג ידני'}
        </PrimaryButton>
      </div>

      {!fallback && (
        <div className="mt-3">
          <PrimaryButton onClick={() => void practiceMic()}>דברו עכשיו</PrimaryButton>
        </div>
      )}

      {status && (
        <p className="mt-3 text-sm" style={{ color: 'var(--muted)' }}>
          {status}
        </p>
      )}
      {heard && (
        <p className="mt-2 text-sm">
          זוהה:{' '}
          <English>{heard}</English>
        </p>
      )}
      {feedback && <FeedbackBanner ok={feedback.ok} text={feedback.text} />}

      {fallback && (
        <div className="mt-4">
          <p className="text-sm" style={{ color: 'var(--muted)' }}>
            האזינו, חזרו בקול, ואז דרגו את עצמכם.
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {['עוד לא', 'כמעט', 'ברור'].map((label, score) => (
              <button
                key={label}
                type="button"
                className="tap rounded-xl py-3 text-sm"
                style={{ background: 'var(--bg-soft)' }}
                onClick={() => {
                  setFeedback({
                    ok: score > 0,
                    text: score === 2 ? 'מצוין. ההגייה ברורה.' : score === 1 ? 'קרוב. חזרו פעם אחת לאט יותר.' : 'האזינו שוב במהירות 0.75x וחזרו על כל מילה.',
                  })
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-4">
        <PrimaryButton
          onClick={() => {
            setIndex((value) => value + 1)
            setHeard('')
            setFeedback(null)
            setStatus('')
          }}
        >
          הביטוי הבא
        </PrimaryButton>
      </div>
    </SessionShell>
  )
}
