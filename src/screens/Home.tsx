import { Flame, Snowflake } from 'lucide-react'
import { DurationBadge } from '../components/DurationBadge'
import { English } from '../components/English'
import { PrimaryButton } from '../components/PrimaryButton'
import { useApp } from '../context/AppContext'
import { greetingHe } from '../lib/dates'
import { cefrLabel, cefrProgress } from '../lib/storage'
import { reviewQueue } from '../lib/queue'

export function Home() {
  const { state, setOverlay, setTrack, update } = useApp()
  const progress = cefrProgress(state)
  const due = reviewQueue(state).length
  const ring = 2 * Math.PI * 28
  const dash = ring * (1 - progress)

  return (
    <div className="screen fade-in">
      <p className="text-sm" style={{ color: 'var(--muted)' }}>
        {greetingHe()}
      </p>
      <h1 className="mt-1 text-2xl font-bold">האימון של היום</h1>

      {state.freezeNotice && (
        <div className="card mt-4 px-3 py-3 text-sm" style={{ background: 'var(--streak-dim)' }}>
          {state.freezeNotice}
          <button type="button" className="mr-2 underline" onClick={() => update({ freezeNotice: null })}>
            סגור
          </button>
        </div>
      )}

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="card flex items-center gap-3 p-3">
          <div className="relative h-[68px] w-[68px] shrink-0">
            <svg width="68" height="68" viewBox="0 0 68 68" aria-hidden="true">
              <circle cx="34" cy="34" r="28" fill="none" stroke="var(--bg-soft)" strokeWidth="6" />
              <circle
                cx="34"
                cy="34"
                r="28"
                fill="none"
                stroke="var(--academic)"
                strokeWidth="6"
                strokeDasharray={ring}
                strokeDashoffset={dash}
                strokeLinecap="round"
                transform="rotate(-90 34 34)"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-[11px] font-semibold">
              {Math.round(progress * 100)}%
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-xs" style={{ color: 'var(--muted)' }}>
              רמה
            </p>
            <English className="whitespace-nowrap text-[13px] font-semibold">{cefrLabel(state.cefr)}</English>
          </div>
        </div>
        <div className="card p-3">
          <div className="flex items-center gap-2" style={{ color: 'var(--streak)' }}>
            <Flame size={18} />
            <span className="text-xl font-bold">{state.streak}</span>
          </div>
          <p className="mt-1 text-xs" style={{ color: 'var(--muted)' }}>
            רצף יומי
          </p>
          <div className="mt-2 flex items-center gap-1 text-xs" style={{ color: 'var(--muted)' }}>
            <Snowflake size={14} />
            {state.freezesLeft} הקפאות החודש
          </div>
        </div>
      </div>

      <div className="card mt-4 p-2">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            className="tap rounded-xl px-3 py-3 text-sm font-medium"
            style={{
              background: state.track === 'academic' ? 'var(--academic-dim)' : 'transparent',
              color: state.track === 'academic' ? 'var(--academic)' : 'var(--muted)',
            }}
            onClick={() => setTrack('academic')}
          >
            אקדמי ומבחנים
          </button>
          <button
            type="button"
            className="tap rounded-xl px-3 py-3 text-sm font-medium"
            style={{
              background: state.track === 'everyday' ? 'var(--everyday-dim)' : 'transparent',
              color: state.track === 'everyday' ? 'var(--everyday)' : 'var(--muted)',
            }}
            onClick={() => setTrack('everyday')}
          >
            אנגלית ליום יום
          </button>
        </div>
      </div>

      <div className="card mt-4 p-4">
        <div className="flex items-center justify-between">
          <p className="font-medium">אימון יומי משולב</p>
          <DurationBadge minutes={4} />
        </div>
        <p className="mt-2 text-sm leading-6" style={{ color: 'var(--muted)' }}>
          כרטיסיות לחזרה, תרגיל קצר, ומשימה מהמסלול שבחרתם. יעד היום: {state.dailyGoalMin} דק'.
        </p>
        <p className="mt-2 text-sm">
          ממתינים לחזרה: {due} כרטיסים · הושלמו היום {state.minutesToday} דק'
        </p>
        <div className="mt-4">
          <PrimaryButton tone={state.track === 'academic' ? 'academic' : 'everyday'} onClick={() => setOverlay({ kind: 'daily' })}>
            התחל אימון יומי (~4 דק')
          </PrimaryButton>
        </div>
      </div>
    </div>
  )
}
