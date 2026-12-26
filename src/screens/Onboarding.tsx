import { useState } from 'react'
import { English } from '../components/English'
import { PrimaryButton } from '../components/PrimaryButton'
import { useApp } from '../context/AppContext'

export function Onboarding() {
  const { update, setOverlay } = useApp()
  const [step, setStep] = useState(0)

  return (
    <div className="screen-session fade-in flex min-h-[100dvh] flex-col justify-between">
      <div>
        <p className="text-sm" style={{ color: 'var(--muted)' }}>
          FluentFlow IL
        </p>
        <h1 className="mt-3 text-3xl font-bold leading-tight">אנגלית שמתאימה ליום ולתואר</h1>
        <p className="mt-3 text-base leading-7" style={{ color: 'var(--muted)' }}>
          מתחילים מ־Pre-A1 / A1. אפשר לדלג על בדיקת הרמה ולהתחיל מיד באימון קצר של כמה דקות.
        </p>
        <div className="card mt-6 p-4">
          <p className="text-sm leading-6">שני מסלולים בלחיצה אחת:</p>
          <p className="mt-2 text-sm">אקדמי ומבחנים · אנגלית ליום יום</p>
          <p className="mt-3 text-sm" style={{ color: 'var(--muted)' }}>
            כל ההתקדמות נשמרת במכשיר. אין צורך בחשבון או במפתח בתשלום.
          </p>
        </div>
        {step === 1 && (
          <div className="card mt-4 p-4">
            <p className="font-medium">בדיקת רמה של כ־60 שניות</p>
            <p className="mt-2 text-sm leading-6" style={{ color: 'var(--muted)' }}>
              שמונה שאלות קצרות. אפשר לדלג ולהישאר ב־
              <English className="mx-1">Pre-A1</English>.
            </p>
          </div>
        )}
      </div>
      <div className="mt-8 space-y-3">
        {step === 0 ? (
          <PrimaryButton onClick={() => setStep(1)}>המשך</PrimaryButton>
        ) : (
          <>
            <PrimaryButton
              onClick={() => {
                setOverlay({ kind: 'placement' })
              }}
            >
              התחל בדיקת רמה
            </PrimaryButton>
            <PrimaryButton
              tone="neutral"
              onClick={() => update({ onboarded: true, cefr: 'Pre-A1', placementDone: false })}
            >
              דלג והתחל ב־Pre-A1
            </PrimaryButton>
          </>
        )}
      </div>
    </div>
  )
}
