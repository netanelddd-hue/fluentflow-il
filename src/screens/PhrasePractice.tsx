import { useState } from 'react'
import { phrases } from '../data/phrases'
import { English } from '../components/English'
import { PrimaryButton } from '../components/PrimaryButton'
import { SessionShell } from '../components/SessionShell'
import { SpeakButton } from '../components/SpeakButton'
import { useApp } from '../context/AppContext'

export function PhrasePractice() {
  const { setOverlay, completeSession } = useApp()
  const [index, setIndex] = useState(0)
  const phrase = phrases[index]
  const done = index >= phrases.length

  if (done) {
    return (
      <SessionShell title="ביטויים" minutes={3} progress={1} onClose={() => setOverlay(null)}>
        <div className="card p-5 text-center">
          <p className="font-semibold">סיימתם את הביטויים</p>
          <div className="mt-4">
            <PrimaryButton
              onClick={() => {
                completeSession(3)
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
    <SessionShell title="ביטויים ליום יום" minutes={3} progress={index / phrases.length} onClose={() => setOverlay(null)}>
      <div className="card p-4">
        <English block className="text-xl font-semibold">
          {phrase.en}
        </English>
        <English block className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>
          {phrase.ipa}
        </English>
        <p className="mt-3">{phrase.he}</p>
        <div className="mt-3">
          <SpeakButton text={phrase.en} />
        </div>
      </div>
      <div className="mt-4">
        <PrimaryButton onClick={() => setIndex((value) => value + 1)}>הביטוי הבא</PrimaryButton>
      </div>
    </SessionShell>
  )
}
